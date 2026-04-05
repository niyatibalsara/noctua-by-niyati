const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const mysql = require("mysql2/promise");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "root",
  database: "noctua_chat",
};

let pool;

async function initDB() {
  pool = mysql.createPool({
    ...dbConfig,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  console.log("Connected to MySQL.");
}

function isValidUsername(username) {
  return /^[a-zA-Z0-9_.:-]{2,20}$/.test(username);
}

function isValidMessage(message) {
  return typeof message === "string" && message.trim().length > 0 && message.trim().length <= 400;
}

app.post("/register", async (req, res) => {
  try {
    const username = (req.body.username || "").trim();

    if (!isValidUsername(username)) {
      return res.status(400).json({
        success: false,
        message: "Username must be 2-20 characters and only contain letters, numbers, _ . : -",
      });
    }

    const sql = "INSERT INTO users (username) VALUES (?)";
    await pool.execute(sql, [username]);

    return res.json({
      success: true,
      message: "Username registered successfully.",
      username,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "This username is already taken.",
      });
    }

    console.error("Register error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while registering username.",
    });
  }
});

app.get("/messages", async (req, res) => {
  try {
    const sql = `
      SELECT id, username, message, created_at
      FROM messages
      ORDER BY id ASC
      LIMIT 300
    `;
    const [rows] = await pool.execute(sql);

    return res.json({
      success: true,
      messages: rows,
    });
  } catch (error) {
    console.error("Fetch messages error:", error);
    return res.status(500).json({
      success: false,
      message: "Could not fetch messages.",
    });
  }
});

app.post("/messages", async (req, res) => {
  try {
    const username = (req.body.username || "").trim();
    const message = (req.body.message || "").trim();

    if (!isValidUsername(username)) {
      return res.status(400).json({
        success: false,
        message: "Invalid username.",
      });
    }

    if (!isValidMessage(message)) {
      return res.status(400).json({
        success: false,
        message: "Invalid message.",
      });
    }

    const checkUserSql = "SELECT id FROM users WHERE username = ?";
    const [userRows] = await pool.execute(checkUserSql, [username]);

    if (userRows.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Username is not registered.",
      });
    }

    const insertSql = "INSERT INTO messages (username, message) VALUES (?, ?)";
    const [result] = await pool.execute(insertSql, [username, message]);

    const [rows] = await pool.execute(
      "SELECT id, username, message, created_at FROM messages WHERE id = ?",
      [result.insertId]
    );

    const newMessage = rows[0];

    io.emit("new_message", newMessage);

    return res.json({
      success: true,
      message: newMessage,
    });
  } catch (error) {
    console.error("Send message error:", error);
    return res.status(500).json({
      success: false,
      message: "Could not send message.",
    });
  }
});

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("join_room", async (username) => {
    try {
      const cleanUsername = (username || "").trim();

      if (!isValidUsername(cleanUsername)) {
        socket.emit("chat_error", "Invalid username.");
        return;
      }

      const [userRows] = await pool.execute("SELECT id FROM users WHERE username = ?", [cleanUsername]);

      if (userRows.length === 0) {
        socket.emit("chat_error", "Username is not registered.");
        return;
      }

      socket.username = cleanUsername;

      io.emit("system_message", {
        id: `sys-${Date.now()}`,
        text: `${cleanUsername} has entered the Dream Room ✦`,
        created_at: new Date(),
      });
    } catch (error) {
      console.error("Join room error:", error);
      socket.emit("chat_error", "Could not join chat room.");
    }
  });

  socket.on("send_message", async (payload) => {
    try {
      const username = (payload.username || "").trim();
      const message = (payload.message || "").trim();

      if (!isValidUsername(username)) {
        socket.emit("chat_error", "Invalid username.");
        return;
      }

      if (!isValidMessage(message)) {
        socket.emit("chat_error", "Message must be between 1 and 400 characters.");
        return;
      }

      const [userRows] = await pool.execute("SELECT id FROM users WHERE username = ?", [username]);

      if (userRows.length === 0) {
        socket.emit("chat_error", "Username is not registered.");
        return;
      }

      const [result] = await pool.execute(
        "INSERT INTO messages (username, message) VALUES (?, ?)",
        [username, message]
      );

      const [rows] = await pool.execute(
        "SELECT id, username, message, created_at FROM messages WHERE id = ?",
        [result.insertId]
      );

      io.emit("new_message", rows[0]);
    } catch (error) {
      console.error("Socket send error:", error);
      socket.emit("chat_error", "Could not send message.");
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = 5000;

(async () => {
  try {
    await initDB();
    server.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Startup error:", error);
  }
})();