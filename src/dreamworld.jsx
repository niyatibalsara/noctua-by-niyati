// // ============================================================
// // NOCTUA — Complete Dreamworld App  |  Chat-Fixed Build
// // ============================================================

// import { useState, useEffect, useRef, useCallback } from "react";

// // ─────────────────────────────────────────────
// // GLOBAL STYLES
// // ─────────────────────────────────────────────
// const GlobalStyles = () => (
//   <style>{`
//     @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=Shadows+Into+Light&display=swap');

//     :root {
//       --ink:#0a0812; --deep:#0f0a1e; --void:#07050f;
//       --moon:#e8d5b0; --moonsoft:#f0e6c8;
//       --glow:#7c5cbf; --glowsoft:rgba(124,92,191,0.18);
//       --teal:#3ecfb0;
//       --rose:#c97aa0;
//       --star:#ffe8a3;
//       --border:rgba(232,213,176,0.12);
//       --chat-bg:#0b0918;
//     }

//     *{margin:0;padding:0;box-sizing:border-box;}
//     html{scroll-behavior:smooth;}
//     body{background:var(--void);color:var(--moon);font-family:'Crimson Pro',Georgia,serif;overflow-x:hidden;cursor:none;}
//     ::-webkit-scrollbar{width:4px;}
//     ::-webkit-scrollbar-track{background:var(--void);}
//     ::-webkit-scrollbar-thumb{background:var(--glow);border-radius:2px;}

//     .cursor{position:fixed;width:18px;height:18px;background:radial-gradient(circle,var(--star) 0%,var(--glow) 60%,transparent 100%);border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);mix-blend-mode:screen;}
//     .cursor-trail{position:fixed;width:8px;height:8px;background:var(--glow);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);opacity:0.4;transition:all 0.22s ease;mix-blend-mode:screen;}

//     #starfield{position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;}

//     /* NAVBAR */
//     .navbar{position:fixed;top:0;left:0;right:0;z-index:1000;padding:18px 48px;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(180deg,rgba(7,5,15,0.97) 0%,transparent 100%);backdrop-filter:blur(2px);border-bottom:1px solid var(--border);transition:all 0.4s;}
//     .navbar.scrolled{background:rgba(7,5,15,0.96);padding:12px 48px;border-bottom-color:rgba(124,92,191,0.2);}
//     .nav-logo{font-family:'Cinzel Decorative',serif;font-size:1.15rem;color:var(--star);letter-spacing:0.04em;text-shadow:0 0 18px rgba(255,232,163,0.5);cursor:pointer;user-select:none;background:none;border:none;}
//     .nav-links{display:flex;gap:24px;list-style:none;align-items:center;}
//     .nav-links a{font-family:'Crimson Pro',serif;font-size:0.9rem;font-weight:300;letter-spacing:0.12em;color:rgba(232,213,176,0.65);text-decoration:none;text-transform:uppercase;transition:color 0.3s;position:relative;cursor:pointer;}
//     .nav-links a::after{content:'';position:absolute;bottom:-3px;left:0;right:0;height:1px;background:var(--glow);transform:scaleX(0);transition:transform 0.3s;transform-origin:center;}
//     .nav-links a:hover{color:var(--moon);}
//     .nav-links a:hover::after{transform:scaleX(1);}
//     .nav-chat-btn{font-family:'Crimson Pro',serif;font-size:0.82rem;letter-spacing:0.1em;color:var(--teal);text-transform:uppercase;cursor:pointer;padding:6px 16px;border:1px solid rgba(62,207,176,0.3);border-radius:20px;transition:all 0.3s;background:rgba(62,207,176,0.05);}
//     .nav-chat-btn:hover,.nav-chat-btn.active{background:rgba(62,207,176,0.15);border-color:var(--teal);box-shadow:0 0 16px rgba(62,207,176,0.2);}
//     .nav-mob-btn{display:none;background:none;border:1px solid var(--border);color:var(--moon);padding:6px 12px;border-radius:8px;cursor:pointer;font-size:1.1rem;}
//     @media(max-width:900px){
//       .navbar{padding:14px 20px;}
//       .nav-links{display:none;}
//       .nav-links.open{display:flex;flex-direction:column;position:fixed;top:58px;left:0;right:0;background:rgba(7,5,15,0.98);padding:20px 24px;gap:16px;border-bottom:1px solid var(--border);z-index:999;}
//       .nav-mob-btn{display:block;}
//     }

//     section{position:relative;overflow:hidden;}
//     .sw{position:relative;z-index:1;padding:100px 64px;}
//     @media(max-width:768px){.sw{padding:80px 24px;}}
//     .s-eye{font-family:'Shadows Into Light',cursive;font-size:0.95rem;letter-spacing:0.25em;text-transform:uppercase;margin-bottom:10px;}
//     .s-title{font-family:'Cinzel Decorative',serif;font-size:clamp(1.8rem,4vw,3rem);line-height:1.2;margin-bottom:16px;color:var(--moonsoft);}
//     .s-desc{font-size:1.1rem;font-weight:300;font-style:italic;color:rgba(232,213,176,0.6);max-width:580px;line-height:1.75;margin-bottom:56px;text-align:center;margin-left:auto;margin-right:auto;}
//     .sep{height:1px;background:linear-gradient(90deg,transparent,rgba(124,92,191,0.3),rgba(62,207,176,0.2),transparent);}
//     .reveal{opacity:0;transform:translateY(28px);transition:opacity 0.8s ease,transform 0.8s ease;}
//     .reveal.visible{opacity:1;transform:translateY(0);}
//     .section-header{text-align:center;}

//     /* HOME */
//     .home{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;z-index:1;padding:120px 40px 80px;text-align:center;}
//     .home-bg{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(124,92,191,0.18) 0%,transparent 70%),radial-gradient(ellipse 60% 80% at 20% 100%,rgba(62,207,176,0.08) 0%,transparent 60%);z-index:0;}
//     .big-moon{position:absolute;top:80px;right:8%;width:200px;height:200px;background:radial-gradient(circle at 38% 38%,#fffbe6 0%,#f0d88a 40%,#c8a94a 75%,transparent 100%);border-radius:50%;box-shadow:0 0 60px 20px rgba(255,230,100,0.18),0 0 120px 40px rgba(200,169,74,0.1);animation:moonFloat 7s ease-in-out infinite;z-index:1;}
//     .moon-crater{position:absolute;border-radius:50%;background:rgba(0,0,0,0.08);}
//     @keyframes moonFloat{0%,100%{transform:translateY(0) rotate(-4deg);}50%{transform:translateY(-16px) rotate(4deg);}}
//     .ghost{position:absolute;animation:ghostFloat 4s ease-in-out infinite;filter:drop-shadow(0 0 10px rgba(255,255,255,0.4));z-index:2;}
//     .ghost-1{top:22%;left:6%;animation-delay:0s;}
//     .ghost-2{top:55%;right:7%;animation-delay:1.2s;}
//     .ghost-3{top:35%;left:18%;animation-delay:2.4s;opacity:0.7;}
//     @keyframes ghostFloat{0%,100%{transform:translateY(0) rotate(-5deg);opacity:0.8;}50%{transform:translateY(-22px) rotate(5deg);opacity:1;}}
//     .cloud{position:absolute;background:rgba(255,255,255,0.04);border-radius:60px;filter:blur(12px);animation:cloudDrift linear infinite;z-index:1;}
//     .cloud-1{width:200px;height:60px;top:18%;left:-200px;animation-duration:40s;}
//     .cloud-2{width:140px;height:40px;top:40%;left:-140px;animation-duration:55s;animation-delay:10s;}
//     @keyframes cloudDrift{from{left:-200px;}to{left:110%;}}
//     .home-content{position:relative;z-index:3;}
//     .home-eyebrow{font-family:'Shadows Into Light',cursive;font-size:1.1rem;color:var(--teal);letter-spacing:0.2em;margin-bottom:16px;opacity:0.9;}
//     .home-title{font-family:'Cinzel Decorative',serif;font-size:clamp(2.8rem,7vw,5.5rem);line-height:1.1;background:linear-gradient(135deg,var(--moonsoft) 0%,var(--star) 40%,var(--rose) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:24px;}
//     .home-sub{font-size:1.25rem;font-weight:300;font-style:italic;color:rgba(232,213,176,0.7);max-width:540px;margin:0 auto 44px;line-height:1.7;}
//     .home-cta{display:inline-flex;align-items:center;gap:10px;padding:14px 36px;background:linear-gradient(135deg,rgba(124,92,191,0.25),rgba(62,207,176,0.15));border:1px solid rgba(124,92,191,0.45);border-radius:40px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:1.05rem;letter-spacing:0.1em;cursor:pointer;transition:all 0.35s;text-decoration:none;backdrop-filter:blur(4px);}
//     .home-cta:hover{background:linear-gradient(135deg,rgba(124,92,191,0.45),rgba(62,207,176,0.3));border-color:var(--glow);box-shadow:0 0 30px rgba(124,92,191,0.3);transform:translateY(-2px);}
//     .fstar{position:absolute;color:var(--star);animation:starTwinkle ease-in-out infinite;pointer-events:none;font-size:0.9rem;z-index:2;}
//     @keyframes starTwinkle{0%,100%{opacity:0.3;transform:scale(0.8);}50%{opacity:1;transform:scale(1.2);}}
//     .girl-scene{position:relative;height:220px;margin-top:40px;}
//     .dream-girl{position:absolute;bottom:0;left:50%;transform:translateX(-50%);z-index:2;opacity:0.85;animation:girlBreathe 5s ease-in-out infinite;}
//     @keyframes girlBreathe{0%,100%{transform:translateX(-50%) translateY(0);}50%{transform:translateX(-50%) translateY(-8px);}}

//     /* STORIES */
//     .stories-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:28px;}
//     .story-card{position:relative;background:linear-gradient(135deg,rgba(124,92,191,0.08),rgba(15,10,30,0.8));border:1px solid var(--border);border-radius:20px;padding:32px 28px;cursor:pointer;transition:all 0.4s;overflow:hidden;text-align:center;}
//     .story-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(124,92,191,0.12),transparent);opacity:0;transition:opacity 0.4s;border-radius:inherit;}
//     .story-card:hover{transform:translateY(-6px);border-color:rgba(124,92,191,0.4);box-shadow:0 20px 60px rgba(124,92,191,0.15);}
//     .story-card:hover::before{opacity:1;}
//     .story-icon{font-size:2.5rem;margin-bottom:16px;display:block;}
//     .story-tag{display:inline-block;padding:3px 12px;background:rgba(124,92,191,0.2);border:1px solid rgba(124,92,191,0.3);border-radius:20px;font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--glow);margin-bottom:14px;}
//     .story-card h3{font-family:'Cinzel Decorative',serif;font-size:1.05rem;color:var(--moon);margin-bottom:12px;line-height:1.3;}
//     .story-card p{font-size:0.95rem;color:rgba(232,213,176,0.55);line-height:1.75;font-style:italic;}
//     .story-glow{position:absolute;bottom:-20px;right:-20px;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle,rgba(124,92,191,0.25),transparent 70%);transition:all 0.4s;}
//     .story-card:hover .story-glow{width:150px;height:150px;}

//     /* MODAL */
//     .modal-overlay{position:fixed;inset:0;background:rgba(7,5,15,0.88);z-index:2000;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(10px);animation:fadeIn 0.3s ease;}
//     @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
//     .modal-box{background:linear-gradient(160deg,#110c22,#0d0820);border:1px solid rgba(124,92,191,0.3);border-radius:24px;padding:48px 44px;max-width:680px;width:100%;max-height:82vh;overflow-y:auto;position:relative;animation:slideUp 0.35s ease;}
//     @keyframes slideUp{from{transform:translateY(30px);opacity:0;}to{transform:translateY(0);opacity:1;}}
//     .modal-box::-webkit-scrollbar{width:3px;}
//     .modal-box::-webkit-scrollbar-thumb{background:var(--glow);border-radius:3px;}
//     .modal-close{position:absolute;top:16px;right:20px;background:none;border:none;color:rgba(232,213,176,0.4);font-size:1.4rem;cursor:pointer;transition:color 0.2s;}
//     .modal-close:hover{color:var(--moon);}
//     .modal-tag{display:inline-block;padding:3px 12px;background:rgba(124,92,191,0.2);border:1px solid rgba(124,92,191,0.3);border-radius:20px;font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--glow);margin-bottom:16px;}
//     .modal-icon{font-size:3rem;margin-bottom:16px;}
//     .modal-title{font-family:'Cinzel Decorative',serif;font-size:1.4rem;color:var(--moon);margin-bottom:24px;line-height:1.3;text-align:center;}
//     .modal-body{font-size:1.05rem;color:rgba(232,213,176,0.78);line-height:1.95;font-style:italic;text-align:center;}
//     .modal-body p{margin-bottom:1.4em;}
//     .modal-body p:last-child{margin-bottom:0;}

//     /* SLEEP HELP */
//     .help-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px;}
//     .help-card{background:linear-gradient(160deg,rgba(124,92,191,0.07),rgba(7,5,15,0.85));border:1px solid rgba(124,92,191,0.14);border-radius:16px;padding:28px 24px;transition:all 0.35s;}
//     .help-card:hover{border-color:rgba(124,92,191,0.35);box-shadow:0 10px 40px rgba(124,92,191,0.12);transform:translateY(-3px);}
//     .help-icon{font-size:2rem;margin-bottom:14px;}
//     .help-card h3{font-family:'Cinzel Decorative',serif;font-size:0.93rem;color:var(--glow);margin-bottom:10px;}
//     .help-tip{display:flex;align-items:flex-start;gap:14px;padding:16px 18px;background:rgba(124,92,191,0.06);border-left:2px solid var(--glow);border-radius:0 10px 10px 0;margin-top:12px;font-size:0.87rem;color:rgba(232,213,176,0.62);font-style:italic;line-height:1.65;}

//     /* BOOKS */
//     .shelf{display:flex;flex-wrap:wrap;gap:20px;margin-bottom:48px;justify-content:center;}
//     .shelf-item{position:relative;background:linear-gradient(160deg,rgba(201,122,160,0.08),rgba(7,5,15,0.85));border:1px solid rgba(201,122,160,0.12);border-radius:14px;padding:22px 20px;flex:1;min-width:190px;max-width:260px;cursor:pointer;transition:all 0.35s;overflow:hidden;}
//     .shelf-item:hover{border-color:rgba(201,122,160,0.35);box-shadow:0 10px 40px rgba(201,122,160,0.12);transform:translateY(-4px) rotate(-0.5deg);}
//     .shelf-emoji{font-size:2.2rem;margin-bottom:10px;}
//     .shelf-type{font-size:0.68rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--rose);margin-bottom:8px;opacity:0.8;}
//     .shelf-item h3{font-family:'Cinzel Decorative',serif;font-size:0.88rem;color:var(--moonsoft);line-height:1.35;margin-bottom:8px;}
//     .shelf-item p{font-size:0.82rem;color:rgba(232,213,176,0.45);line-height:1.6;font-style:italic;}

//     /* ACTIVITIES */
//     .activities-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;}
//     .activity-card{background:linear-gradient(150deg,rgba(255,232,163,0.05),rgba(7,5,15,0.9));border:1px solid rgba(255,232,163,0.1);border-radius:16px;padding:26px 22px;transition:all 0.35s;cursor:default;position:relative;overflow:hidden;}
//     .activity-card::after{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--star),transparent);opacity:0;transition:opacity 0.35s;}
//     .activity-card:hover{border-color:rgba(255,232,163,0.25);transform:translateY(-3px);box-shadow:0 14px 50px rgba(255,232,163,0.06);}
//     .activity-card:hover::after{opacity:1;}
//     .activity-num{font-family:'Cinzel Decorative',serif;font-size:2rem;color:rgba(255,232,163,0.1);position:absolute;top:16px;right:18px;line-height:1;}
//     .activity-icon{font-size:1.8rem;margin-bottom:12px;}
//     .activity-card h3{font-family:'Cinzel Decorative',serif;font-size:0.85rem;color:var(--star);margin-bottom:8px;line-height:1.3;}
//     .activity-card p{font-size:0.85rem;color:rgba(232,213,176,0.5);line-height:1.7;font-style:italic;}

//     /* CONTACT */
//     .contact-inner{max-width:580px;margin:0 auto;}
//     .contact-form{display:flex;flex-direction:column;gap:20px;}
//     .form-group{position:relative;}
//     .form-group label{display:block;font-size:0.8rem;letter-spacing:0.18em;text-transform:uppercase;color:rgba(232,213,176,0.5);margin-bottom:8px;}
//     .form-group input,.form-group textarea,.form-group select{width:100%;background:rgba(124,92,191,0.06);border:1px solid rgba(124,92,191,0.2);border-radius:12px;padding:14px 18px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:1rem;outline:none;transition:all 0.35s;resize:vertical;appearance:none;}
//     .form-group select option{background:#110c22;color:var(--moon);}
//     .form-group input:focus,.form-group textarea:focus,.form-group select:focus{border-color:var(--glow);background:rgba(124,92,191,0.1);box-shadow:0 0 20px rgba(124,92,191,0.15);}
//     .form-group input::placeholder,.form-group textarea::placeholder{color:rgba(232,213,176,0.25);font-style:italic;}
//     .form-row{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
//     @media(max-width:600px){.form-row{grid-template-columns:1fr;}}
//     .submit-btn{align-self:center;padding:14px 40px;background:linear-gradient(135deg,rgba(124,92,191,0.3),rgba(62,207,176,0.2));border:1px solid rgba(124,92,191,0.4);border-radius:40px;color:var(--moon);font-family:'Cinzel Decorative',serif;font-size:0.85rem;cursor:pointer;letter-spacing:0.1em;transition:all 0.35s;}
//     .submit-btn:hover{background:linear-gradient(135deg,rgba(124,92,191,0.5),rgba(62,207,176,0.35));box-shadow:0 0 30px rgba(124,92,191,0.3);transform:translateY(-2px);}
//     .submit-btn:disabled{opacity:0.5;cursor:not-allowed;transform:none;}
//     .contact-note{text-align:center;margin-top:28px;font-size:0.9rem;font-style:italic;color:rgba(232,213,176,0.35);line-height:1.7;}
//     .char-count{font-size:0.75rem;color:rgba(232,213,176,0.3);text-align:right;margin-top:4px;}
//     .form-error{font-size:0.78rem;color:#e07a7a;margin-top:4px;font-style:italic;}

//     /* ═══════════════════════════════════════
//        CHAT PANEL
//     ═══════════════════════════════════════ */
//     .chat-panel{
//       position:fixed;right:0;top:0;bottom:0;width:380px;
//       background:linear-gradient(180deg,#0d0a1f 0%,#0b0918 100%);
//       border-left:1px solid rgba(124,92,191,0.2);
//       z-index:900;display:flex;flex-direction:column;
//       transform:translateX(100%);
//       transition:transform 0.42s cubic-bezier(0.22,1,0.36,1);
//       box-shadow:-24px 0 64px rgba(0,0,0,0.7);
//     }
//     .chat-panel.open{transform:translateX(0);}
//     @media(max-width:768px){.chat-panel{width:100%;}}

//     /* Swipe indicator (mobile only) */
//     .cp-swipe-bar-wrap{display:none;justify-content:center;padding:10px 0 6px;flex-shrink:0;cursor:pointer;}
//     .cp-swipe-bar{width:36px;height:4px;border-radius:4px;background:rgba(124,92,191,0.28);}
//     @media(max-width:768px){.cp-swipe-bar-wrap{display:flex;}}

//     /* Header */
//     .cp-header{
//       display:flex;align-items:center;justify-content:space-between;
//       padding:14px 18px 12px;
//       border-bottom:1px solid rgba(124,92,191,0.15);
//       background:rgba(13,10,31,0.98);
//       flex-shrink:0;gap:10px;
//     }
//     .cp-header-left{display:flex;align-items:center;gap:9px;min-width:0;}
//     .cp-live-dot{width:8px;height:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 8px var(--teal);animation:dotPulse 2s ease-in-out infinite;flex-shrink:0;}
//     @keyframes dotPulse{0%,100%{opacity:1;}50%{opacity:0.3;}}
//     .cp-title{font-family:'Cinzel Decorative',serif;font-size:0.92rem;color:var(--glow);letter-spacing:0.03em;white-space:nowrap;}
//     .cp-header-right{display:flex;align-items:center;gap:7px;flex-shrink:0;}

//     /* Pill badges in header */
//     .cp-pill{
//       font-size:0.68rem;font-style:italic;
//       padding:3px 9px;border-radius:20px;white-space:nowrap;
//       overflow:hidden;text-overflow:ellipsis;max-width:110px;
//     }
//     .cp-pill.user{
//       color:rgba(124,92,191,0.9);
//       border:1px solid rgba(124,92,191,0.25);
//       background:rgba(124,92,191,0.09);
//     }
//     .cp-pill.online{
//       color:rgba(232,213,176,0.32);
//       border:1px solid rgba(232,213,176,0.08);
//       background:rgba(255,255,255,0.02);
//     }

//     .cp-close{
//       width:28px;height:28px;border-radius:50%;
//       background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);
//       color:rgba(232,213,176,0.4);font-size:0.9rem;
//       cursor:pointer;transition:all 0.2s;
//       display:flex;align-items:center;justify-content:center;flex-shrink:0;
//     }
//     .cp-close:hover{background:rgba(255,255,255,0.1);color:var(--moon);}

//     /* Setup screen */
//     .cp-setup{
//       flex:1;display:flex;flex-direction:column;
//       align-items:center;justify-content:center;
//       padding:28px 28px;text-align:center;gap:14px;
//     }
//     .cp-setup-moon{font-size:2.8rem;}
//     .cp-setup h3{font-family:'Cinzel Decorative',serif;font-size:0.95rem;color:var(--glow);}
//     .cp-setup p{font-size:0.84rem;color:rgba(232,213,176,0.38);font-style:italic;line-height:1.65;max-width:256px;}
//     .cp-name-input{
//       width:100%;background:rgba(124,92,191,0.07);
//       border:1px solid rgba(124,92,191,0.28);border-radius:12px;
//       padding:11px 16px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:0.98rem;
//       outline:none;transition:all 0.3s;text-align:center;
//     }
//     .cp-name-input:focus{border-color:rgba(124,92,191,0.6);box-shadow:0 0 14px rgba(124,92,191,0.13);}
//     .cp-name-input::placeholder{color:rgba(232,213,176,0.2);font-style:italic;}
//     .cp-name-btn{
//       padding:10px 28px;
//       background:linear-gradient(135deg,rgba(124,92,191,0.3),rgba(62,207,176,0.14));
//       border:1px solid rgba(124,92,191,0.44);border-radius:24px;
//       color:var(--moon);font-family:'Cinzel Decorative',serif;font-size:0.8rem;
//       cursor:pointer;letter-spacing:0.08em;transition:all 0.3s;
//     }
//     .cp-name-btn:hover{background:linear-gradient(135deg,rgba(124,92,191,0.48),rgba(62,207,176,0.28));box-shadow:0 0 18px rgba(124,92,191,0.24);}
//     .cp-name-btn:disabled{opacity:0.42;cursor:not-allowed;}
//     .cp-name-err{font-size:0.76rem;color:#e07a7a;font-style:italic;}
//     .cp-setup-note{font-size:0.68rem;color:rgba(232,213,176,0.14);margin-top:2px;}

//     /* Messages */
//     .cp-messages{
//       flex:1;overflow-y:auto;padding:14px 15px;
//       display:flex;flex-direction:column;gap:10px;
//     }
//     .cp-messages::-webkit-scrollbar{width:3px;}
//     .cp-messages::-webkit-scrollbar-thumb{background:rgba(124,92,191,0.3);border-radius:3px;}

//     .cp-sys{text-align:center;font-size:0.7rem;font-style:italic;color:rgba(232,213,176,0.2);padding:3px 0;}
//     .cp-msg{display:flex;flex-direction:column;gap:3px;max-width:84%;}
//     .cp-msg.own{align-self:flex-end;align-items:flex-end;}
//     .cp-msg.other{align-self:flex-start;align-items:flex-start;}
//     .cp-msg-name{font-size:0.66rem;letter-spacing:0.08em;color:rgba(232,213,176,0.3);text-transform:uppercase;}
//     .cp-msg.own .cp-msg-name{color:rgba(124,92,191,0.65);}
//     .cp-bubble{padding:9px 13px;border-radius:16px;font-size:0.89rem;line-height:1.55;word-break:break-word;}
//     .cp-msg.own .cp-bubble{
//       background:linear-gradient(135deg,rgba(124,92,191,0.24),rgba(124,92,191,0.12));
//       border:1px solid rgba(124,92,191,0.3);color:rgba(232,213,176,0.92);
//       border-radius:16px 16px 4px 16px;
//     }
//     .cp-msg.other .cp-bubble{
//       background:linear-gradient(135deg,rgba(62,207,176,0.1),rgba(62,207,176,0.05));
//       border:1px solid rgba(62,207,176,0.16);color:rgba(232,213,176,0.82);
//       border-radius:16px 16px 16px 4px;
//     }
//     .cp-msg-time{font-size:0.62rem;color:rgba(232,213,176,0.18);}

//     .cp-state{
//       flex:1;display:flex;flex-direction:column;
//       align-items:center;justify-content:center;
//       gap:12px;text-align:center;
//       color:rgba(232,213,176,0.22);font-style:italic;font-size:0.84rem;padding:24px;
//     }
//     .cp-dots{display:flex;gap:5px;}
//     .cp-dot{width:6px;height:6px;border-radius:50%;background:rgba(124,92,191,0.45);animation:dotB 1.2s ease-in-out infinite;}
//     .cp-dot:nth-child(2){animation-delay:0.2s;}
//     .cp-dot:nth-child(3){animation-delay:0.4s;}
//     @keyframes dotB{0%,80%,100%{transform:scale(0.7);opacity:0.35;}40%{transform:scale(1.1);opacity:1;}}

//     /* Input bar */
//     .cp-input-bar{
//       padding:13px 15px 12px;
//       border-top:1px solid rgba(124,92,191,0.12);
//       background:rgba(11,9,24,0.96);flex-shrink:0;
//     }
//     .cp-input-row{display:flex;gap:8px;align-items:flex-end;}
//     .cp-input{
//       flex:1;background:rgba(124,92,191,0.07);
//       border:1px solid rgba(124,92,191,0.22);border-radius:14px;
//       padding:10px 13px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:0.92rem;
//       outline:none;resize:none;transition:all 0.28s;
//       min-height:42px;max-height:90px;overflow-y:auto;line-height:1.45;
//     }
//     .cp-input:focus{border-color:rgba(124,92,191,0.5);background:rgba(124,92,191,0.1);box-shadow:0 0 12px rgba(124,92,191,0.1);}
//     .cp-input::placeholder{color:rgba(232,213,176,0.19);font-style:italic;}
//     .cp-send{
//       width:42px;height:42px;border-radius:12px;flex-shrink:0;
//       background:linear-gradient(135deg,rgba(124,92,191,0.32),rgba(124,92,191,0.16));
//       border:1px solid rgba(124,92,191,0.42);color:var(--glow);font-size:1.05rem;
//       cursor:pointer;transition:all 0.24s;display:flex;align-items:center;justify-content:center;
//     }
//     .cp-send:hover:not(:disabled){background:linear-gradient(135deg,rgba(124,92,191,0.52),rgba(124,92,191,0.28));box-shadow:0 0 14px rgba(124,92,191,0.28);}
//     .cp-send:disabled{opacity:0.32;cursor:not-allowed;}
//     .cp-hint{margin-top:5px;font-size:0.66rem;color:rgba(232,213,176,0.14);text-align:right;}

//     /* FAB */
//     .chat-fab{
//       position:fixed;bottom:32px;right:32px;z-index:800;
//       width:56px;height:56px;border-radius:50%;
//       background:linear-gradient(135deg,rgba(124,92,191,0.32),rgba(124,92,191,0.16));
//       border:1px solid rgba(124,92,191,0.45);color:var(--glow);font-size:1.5rem;
//       cursor:pointer;display:flex;align-items:center;justify-content:center;
//       box-shadow:0 8px 30px rgba(124,92,191,0.22);transition:all 0.3s;
//     }
//     .chat-fab:hover{transform:scale(1.1);box-shadow:0 12px 40px rgba(124,92,191,0.35);}
//     .fab-badge{
//       position:absolute;top:-4px;right:-4px;width:18px;height:18px;
//       border-radius:50%;background:var(--rose);font-size:0.62rem;color:white;
//       display:flex;align-items:center;justify-content:center;border:2px solid var(--void);
//     }

//     /* TOAST */
//     .toast-wrap{position:fixed;bottom:100px;right:32px;z-index:3000;display:flex;flex-direction:column;gap:10px;pointer-events:none;}
//     .toast{padding:12px 20px;border-radius:12px;font-size:0.88rem;font-style:italic;backdrop-filter:blur(8px);border:1px solid;animation:toastIn 0.35s ease,toastOut 0.35s ease 2.8s forwards;}
//     .toast.success{background:rgba(124,92,191,0.18);border-color:rgba(124,92,191,0.35);color:var(--glow);}
//     .toast.error{background:rgba(201,122,160,0.15);border-color:rgba(201,122,160,0.3);color:var(--rose);}
//     @keyframes toastIn{from{transform:translateX(20px);opacity:0;}to{transform:translateX(0);opacity:1;}}
//     @keyframes toastOut{from{opacity:1;}to{opacity:0;}}

//     /* FOOTER */
//     .footer{position:relative;z-index:1;background:linear-gradient(180deg,var(--void) 0%,#0a0718 100%);border-top:1px solid rgba(124,92,191,0.12);}
//     .footer-inner{max-width:900px;margin:0 auto;padding:44px 40px 28px;}
//     .footer-top{display:flex;align-items:flex-start;justify-content:space-between;gap:32px;margin-bottom:32px;flex-wrap:wrap;}
//     .footer-brand{display:flex;flex-direction:column;gap:6px;}
//     .footer-logo{font-family:'Cinzel Decorative',serif;font-size:1rem;color:rgba(255,232,163,0.5);letter-spacing:0.08em;}
//     .footer-tagline{font-size:0.79rem;font-style:italic;color:rgba(232,213,176,0.19);line-height:1.65;max-width:240px;margin-top:4px;}
//     .footer-nav{display:flex;gap:16px;flex-wrap:wrap;align-items:center;padding-top:4px;}
//     .footer-nav a{color:rgba(232,213,176,0.2);text-decoration:none;font-size:0.73rem;letter-spacing:0.14em;text-transform:uppercase;transition:color 0.3s;cursor:pointer;}
//     .footer-nav a:hover{color:rgba(232,213,176,0.52);}
//     .footer-divider{height:1px;background:linear-gradient(90deg,transparent,rgba(124,92,191,0.15),transparent);margin-bottom:18px;}
//     .footer-bottom{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;}
//     .footer-credits{font-size:0.73rem;color:rgba(232,213,176,0.2);line-height:1.6;}
//     .footer-credits a{color:rgba(124,92,191,0.48);text-decoration:none;transition:color 0.3s;}
//     .footer-credits a:hover{color:rgba(124,92,191,0.82);}
//     .footer-copy{font-size:0.68rem;color:rgba(232,213,176,0.12);letter-spacing:0.04em;}
//     @media(max-width:600px){
//       .footer-top{flex-direction:column;}
//       .footer-bottom{flex-direction:column;align-items:flex-start;}
//       .footer-inner{padding:32px 24px 22px;}
//     }
//   `}</style>
// );

// // ─────────────────────────────────────────────
// // DATA
// // ─────────────────────────────────────────────
// const STORIES = [
//   { icon:"🌙", tag:"Lazy Tale", title:"The Cloud Who Refused to Rain",
//     desc:"A soft cloud drifted above the sleepy forest, too cozy to release its silver drops until a drowsy fox whispered a lullaby...",
//     full:`A soft cloud named Cumulus Grey drifted above the Drowsy Valley, trailing a hem of silver mist across the tops of the oak trees. For three whole weeks he had been meaning to rain.

// Every morning the flowers below looked up at him with their hopeful, petal-rimmed faces. Every morning Cumulus Grey looked back at them, felt something like guilt, and floated two miles east to avoid the conversation.

// "He's coming," the rabbits told each other. "Any day now."

// But Cumulus Grey was comfortable. He had arranged himself into the exact shape of a large, contented pillow, and the late afternoon sun was doing something rather beautiful to his edges, turning them the color of warm honey.

// Then the fox appeared.

// She climbed to the top of the tallest hill at dusk — not to ask anything, not to demand. She simply sat down, looked up at the cloud, and began to sing. It was the oldest kind of song: slow, meandering, full of long pauses that meant more than the notes. A song about rivers remembering where they came from. About rain that knew, without being told, where it was needed.

// Cumulus Grey felt something loosen inside him.

// Not guilt, exactly. More like recognition.

// He drifted back over the valley. He let go — gently, the way you exhale after holding your breath too long. The rain fell soft as breath, warm as something remembered. The flowers opened. The creek found its voice again.

// The fox curled under a mushroom and slept.

// Cumulus Grey, finally empty, drifted into the arms of the moon and slept for a hundred years. When he woke, the valley had named a river after him.`
//   },
//   { icon:"🌙", tag:"Lazy Tale", title:"The Sloth Who Dreamed of Dreaming",
//     desc:"Esmeralda moved four centimeters per hour and spent eighteen hours asleep. She wanted one thing more: to dream inside her dreams...",
//     full:`Esmeralda the three-toed sloth had, in the estimation of most other creatures in the cloud forest, achieved the perfect life. She spent approximately eighteen hours per day asleep, four hours eating, and the remaining two hours moving from one branch to another at a pace that made the surrounding vegetation look hurried by comparison.

// And yet Esmeralda had a philosophical problem.

// She wanted to dream within her dreams.

// Not because she was unsatisfied — she was the most satisfied creature in the forest, possibly in the hemisphere. But she had a specific intellectual curiosity: she wanted to know what her dreams dreamed about.

// "That's an infinite regress," said the tree frog who lived on the branch below. The frog had strong opinions and a voice three times too large for its body. "You'd fall in and never come out."

// "Dangerous," said Esmeralda, "is relative. I move four centimeters per hour. My entire life exists inside what other creatures would call relative."

// The frog climbed two branches higher, which was its way of conceding a point.

// That evening, Esmeralda did what sloths do when confronted with interesting problems: she slept. She released the wanting entirely — the wanting was the door, and wanting the door open too urgently jams it.

// She dreamed of a forest exactly like this one, and in that forest was a sloth exactly like herself, upside down on a cecropia branch in the specific stillness that is her species' native state.

// And that sloth was dreaming.

// She looked through the dream as through a window: another forest, another sloth, smaller, greener, in the perfect posture of an ancient and continuing contentment.

// It was dreams all the way down.

// Esmeralda woke in the morning with the satisfaction of a confirmed hypothesis. She moved three centimeters to the left. She ate a leaf. It was an excellent day.`
//   },
//   { icon:"🪐", tag:"Night Tale", title:"The Astronomer Who Mapped the Inner Sky",
//     desc:"Dr. Malachite had spent forty years mapping the outer dark. On her sixty-eighth birthday, she turned the instruments around...",
//     full:`For forty years, Dr. Irene Malachite had mapped the outer dark: the movements of bodies too distant to know they were being tracked, the slow choreography of things that would still be dancing long after anyone was around to watch.

// She was good at it. Famous for it, in the small world where such fame means something.

// On the night of her sixty-eighth birthday, alone in the observatory with a glass of warm wine, she turned the instruments around.

// Not literally — you can't point a radio telescope at a human skull and expect cooperation. But she began with the same methodical patience she'd applied to stars: to study the interior astronomy. What happened in the mind when the lights went out. What formed there, what orbited what, what burned.

// She'd found an old paper in a colleague's estate — handwritten, undated, describing bioelectric emissions during dream-states that were structurally similar to certain stellar phenomena. The paper had been filed under "unverified." She found this interesting rather than discouraging.

// She spent two years building instruments sensitive enough to catch something at the very edge of measurement. Her graduate students worried. Her peers asked careful questions. She continued with the composure of someone who has decided that reputation is a thing you maintain until it becomes a cage.

// The first night the instruments responded, she looked at the data for a long time before she looked away.

// It was not starlight. But it was structured. It had depth, movement, the quality of something navigable. It looked, she wrote in her private journal, like the outer sky translated into a different key.

// She mapped it for five years and found that the inner and outer skies shared certain patterns. As though the same hand had designed both. As though the universe was a mind thinking about itself, and we were how it did that.

// She wrote this in her journal and went to bed and dreamed of light from every direction.`
//   },
//   { icon:"🌊", tag:"Night Tale", title:"The Tide That Comes Only for Sleepers",
//     desc:"The fishermen called it the midnight tide. It came three nights before each new moon. It took nothing you needed. It left nothing you didn't...",
//     full:`The fishermen of the old coast town had a saying, passed down through five generations without modification: the midnight tide takes nothing you need and leaves nothing you don't.

// In five generations, no one had found it to be wrong.

// The tide appeared only to those dreaming within reach of the water. It moved in one direction: toward the land. It never pulled back. What it brought, it intended to bring.

// To the fisherman who had been carrying a two-year anger at his brother — the tide brought the sensation of something loosening in salt water. Not gone. Reduced. The knot made slack. He woke not knowing why he felt different, only that he did.

// To the girl who had been holding her fear of the future in her chest like a stone — the tide brought the smell of the sea after a storm, the smell of power that has exhausted itself and left behind a clean that wouldn't have been possible before the storm.

// To the old woman in the white house at the head of the breakwater, who had been waking every night at three for twelve years to hold the absence of her husband — the tide brought him. Not as a ghost. Just as a warmth and a weight in the dark beside her, entirely himself, entirely present for the duration of her need.

// She woke with her hand extended. She held it there for a moment in the air where the warmth had been.

// Then she made coffee and watched the ordinary sea through the kitchen window, doing its ordinary morning things.

// The tide, she thought, for the thousandth time, takes nothing you need. She was, as every morning, grateful.`
//   },
//   { icon:"🎶", tag:"Dream Story", title:"The Lullaby at the End of the Universe",
//     desc:"In the oldest light in the universe, they found a pattern. It was, structurally, unmistakably, a lullaby...",
//     full:`The cosmologists had not expected to find it there.

// They had been studying the cosmic microwave background — the oldest light in existence, the faint thermal echo of the universe's beginning, cooled over fourteen billion years from an unimaginable heat to a whisper detectable only by instruments of extraordinary sensitivity.

// What they found was a pattern. Not noise, not artifact. A pattern. Rhythmic, structured, with the quality of something intentional.

// The lead researcher, Dr. Chen, spent six months not telling anyone. She was not protecting a discovery. She was trying to find a way to say it.

// What the pattern resembled, structurally, was a lullaby.

// Not in frequencies any ear could hear — the oscillations spanned billions of light-years. But in proportion. In the mathematical relationship of its rises and falls. In the specific ratio of tension and release that every culture in every documented human civilization had independently arrived at as the arrangement of sound most conducive to calming a distressed or frightened mind.

// She called her colleague Yusuf. He came and looked at the data for two hours.

// Then he sat on the floor of the lab.

// "It could be a coincidence," he said. "It could be," she said. "Or," he said, "the universe has always been trying to get us to sleep."

// She kept a printout in her desk drawer. The waveform, rendered visible. She looked at it on bad nights. It helped.`
//   },
//   { icon:"🔭", tag:"Whimsy", title:"The Telescope That Only Looked Inward",
//     desc:"It arrived by post, addressed in her own handwriting. The postmark was from a date that hadn't happened yet...",
//     full:`It arrived by post in a box addressed in her own handwriting, which was the first unusual thing. The postmark was from a date that had not yet occurred, which was the second.

// Inside was a telescope, small enough to hold in one hand, made of dark wood she did not recognize, with a lens at one end that was not glass but something with the optical qualities of very still water on a very still night.

// There was a note. In the same handwriting: you know what to do with this.

// She tried the obvious application first: pointed it at the night sky. The lens showed nothing — just a gentle absence, as if the telescope had a considered position on looking in that direction and had decided against it.

// She turned it around. She looked through the backward end.

// She was looking at something spatial: a landscape, seen from altitude, in the particular clarity of very early morning. There were regions she recognized — the well-lit plains of her daily functioning, the city of her social self, denser than she would have predicted.

// There were also territories she had never mapped. A mountain range made of compressed sound — the residue of music she had loved and put down and not returned to. A forest so dark it was almost liquid.

// And at the center: a light. Small. Steady. Entirely untroubled by the surrounding dark.

// She set the telescope on the windowsill. She went to bed. She dreamed of the interior landscape, and it was not frightening.

// It was entirely, thoroughly, specifically her own.`
//   }
// ];

// const HELP = [
//   { icon:"🌀", title:"The Overthinking Loop", tip:"Write your racing thoughts on paper, fold it, slide it under your pillow. Tell yourself: these thoughts can wait until morning." },
//   { icon:"😶‍🌫️", title:"Restless Body Syndrome", tip:"Progressive muscle relaxation: curl your toes tight for 5 seconds, release. Work slowly upward through each muscle group until you reach your face." },
//   { icon:"🕐", title:"Clock-Watching Anxiety", tip:"Turn your clock away. Time awareness during the night triples insomnia intensity. Trust your body's internal rhythm instead of counting hours." },
//   { icon:"💭", title:"Mind That Won't Quiet", tip:"Imagine thoughts as clouds drifting across a dark sky. You don't have to chase them. You don't have to hold them. Just watch them pass." },
//   { icon:"🌫️", title:"The 3am Wake-Up", tip:"Stay in bed, keep all lights off, avoid checking your phone. Try the 4-7-8 breathing method: inhale 4, hold 7, exhale 8. Repeat four times." },
//   { icon:"🫧", title:"Sunday Night Dread", tip:"Create a gentle Sunday evening ritual: dim the lights two hours early, make herbal tea, do something purely analog — no screens, no planning." },
//   { icon:"🌡️", title:"Temperature & Sleep", tip:"Your body needs to drop 1–2°F to fall asleep. Keep the room cool (65–68°F), use layers you can shed. A warm bath paradoxically helps by triggering the drop." },
//   { icon:"🎧", title:"Sound & Silence", tip:"Pink noise, brown noise, or gentle rainfall can mask disruptive sounds without overstimulating your mind. Find your frequency and let it carry you." },
// ];

// const BOOKS = [
//   { emoji:"📖", type:"Book", title:"The Night Circus", desc:"A black-and-white circus that only appears at night. Pure dark magic and the best kind of slow reading.", link:"https://www.goodreads.com/book/show/9361589" },
//   { emoji:"🧩", type:"Game", title:"Alto's Odyssey", desc:"Endless serene snowboarding. Meditative, beautiful, and perfectly paced for the hour before sleep.", link:"#" },
//   { emoji:"📚", type:"Book", title:"Piranesi", desc:"Labyrinthine halls, statues, tides. Strange, gorgeous, dreamy. Read it slowly.", link:"https://www.goodreads.com/book/show/50202953" },
//   { emoji:"🎮", type:"Game", title:"Journey", desc:"A wordless pilgrimage across vast dunes. Profoundly calming. Probably the quietest game ever made.", link:"#" },
//   { emoji:"🌙", type:"Book", title:"The Little Prince", desc:"Timeless, soft, quietly melancholy. A perfect bedtime companion for any age.", link:"https://www.goodreads.com/book/show/157993" },
//   { emoji:"🎵", type:"App", title:"Endel", desc:"AI-generated soundscapes tuned to your circadian rhythm. Genuinely effective.", link:"#" },
//   { emoji:"📓", type:"Book", title:"Stardust", desc:"Neil Gaiman's fairy tale for grown-ups. Read slowly, like honey. Perfect for late nights.", link:"https://www.goodreads.com/book/show/16793" },
//   { emoji:"🌿", type:"App", title:"Calm", desc:"Sleep stories, meditations, and soundscapes. The Matthew McConaughey sleep story genuinely works.", link:"#" },
// ];

// const ACTIVITIES = [
//   { icon:"📝", title:"Worry Dump Journal", desc:"Write every anxious thought onto paper. When the page is full, fold it and close it. You're done worrying until morning.", num:"01" },
//   { icon:"🕯️", title:"Candlelight Hour", desc:"One hour before bed: no screens, just candlelight. Read, draw, or simply sit. Let your eyes adjust to softness.", num:"02" },
//   { icon:"🎨", title:"Blind Contour Sketching", desc:"Draw your hand without looking at the paper. Wonderfully ridiculous and completely absorbs the analytical mind.", num:"03" },
//   { icon:"🍵", title:"Moon Milk Ritual", desc:"Warm oat milk, ashwagandha, cinnamon, cardamom, honey. Sip it slowly in the dark. It's ceremony, not just a drink.", num:"04" },
//   { icon:"🌿", title:"Body Scan Meditation", desc:"Lie flat, close your eyes, travel your attention slowly from feet to forehead. Take twenty full, unhurried minutes.", num:"05" },
//   { icon:"🔮", title:"Dream Intention Setting", desc:"Before sleep, write: 'Tonight I will dream about...' Leave it on your nightstand. See what arrives.", num:"06" },
//   { icon:"📖", title:"The Two-Page Rule", desc:"Read exactly two pages of a physical book. Not a chapter — two pages. Then close it. Leaves you wanting more.", num:"07" },
//   { icon:"🌬️", title:"4-7-8 Breathing", desc:"Inhale 4 counts, hold 7, exhale 8. Repeat four times. Your nervous system will begin to surrender.", num:"08" },
// ];

// // ─────────────────────────────────────────────
// // STORAGE
// // ─────────────────────────────────────────────
// async function sGet(key, shared = false) {
//   try { const r = await window.storage.get(key, shared); return r?.value ?? null; }
//   catch { return null; }
// }
// async function sSet(key, value, shared = false) {
//   try { await window.storage.set(key, value, shared); return true; }
//   catch { return false; }
// }

// // ─────────────────────────────────────────────
// // STARFIELD
// // ─────────────────────────────────────────────
// function StarfieldCanvas() {
//   const ref = useRef(null);
//   useEffect(() => {
//     const c = ref.current, ctx = c.getContext("2d"); let raf;
//     const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
//     resize(); window.addEventListener("resize", resize, { passive: true });
//     const stars = [...Array(110)].map(() => ({
//       x: Math.random() * c.width, y: Math.random() * c.height,
//       r: Math.random() * 1.0 + 0.3,
//       alpha: Math.random(), speed: Math.random() * 0.0018 + 0.0007,
//       phase: Math.random() * Math.PI * 2
//     }));
//     const draw = t => {
//       ctx.clearRect(0, 0, c.width, c.height);
//       for (const s of stars) {
//         s.alpha = 0.28 + 0.68 * Math.abs(Math.sin(t * s.speed + s.phase));
//         ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(255,232,163,${s.alpha * 0.72})`; ctx.fill();
//       }
//       raf = requestAnimationFrame(draw);
//     };
//     raf = requestAnimationFrame(draw);
//     return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
//   }, []);
//   return <canvas id="starfield" ref={ref}/>;
// }

// // ─────────────────────────────────────────────
// // SVG
// // ─────────────────────────────────────────────
// function DreamGirlSVG() {
//   return (
//     <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
//       <ellipse cx="110" cy="100" rx="52" ry="62" fill="#1a0f2e"/>
//       <ellipse cx="110" cy="170" rx="38" ry="52" fill="#2a1545"/>
//       <ellipse cx="110" cy="185" rx="48" ry="38" fill="#1e1035"/>
//       <rect x="100" y="128" width="20" height="18" rx="8" fill="#c8a07a"/>
//       <ellipse cx="110" cy="115" rx="34" ry="36" fill="#d4aa84"/>
//       <circle cx="92" cy="120" r="8" fill="rgba(201,122,160,0.25)"/>
//       <circle cx="128" cy="120" r="8" fill="rgba(201,122,160,0.25)"/>
//       <path d="M97 112 Q104 108 111 112" stroke="#3a1e5e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
//       <path d="M109 112 Q116 108 123 112" stroke="#3a1e5e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
//       <circle cx="110" cy="120" r="2" fill="rgba(100,60,40,0.3)"/>
//       <path d="M102 127 Q110 133 118 127" stroke="#a06040" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
//       <ellipse cx="88" cy="95" rx="22" ry="28" fill="#0d0720"/>
//       <ellipse cx="132" cy="95" rx="22" ry="28" fill="#0d0720"/>
//       <ellipse cx="110" cy="82" rx="30" ry="20" fill="#0d0720"/>
//       <text x="58" y="78" fontSize="12" fill="#ffe8a3" opacity="0.8">✦</text>
//       <text x="150" y="72" fontSize="10" fill="#ffe8a3" opacity="0.6">✦</text>
//       <circle cx="88" cy="72" r="5" fill="#7c5cbf" opacity="0.6"/>
//       <circle cx="88" cy="72" r="3" fill="#e8d5b0" opacity="0.9"/>
//       <path d="M134 68 Q142 58 138 50 Q148 54 144 66 Q140 72 134 68Z" fill="#ffe8a3" opacity="0.7"/>
//     </svg>
//   );
// }
// function GhostSVG({ size = 40, color = "rgba(255,255,255,0.75)" }) {
//   return (
//     <svg width={size} height={size * 1.2} viewBox="0 0 40 48" fill="none">
//       <path d="M8 24 Q8 8 20 8 Q32 8 32 24 L32 46 Q28 42 24 46 Q20 42 16 46 Q12 42 8 46Z" fill={color}/>
//       <circle cx="15" cy="22" r="3" fill="rgba(30,10,60,0.6)"/>
//       <circle cx="25" cy="22" r="3" fill="rgba(30,10,60,0.6)"/>
//       <path d="M15 30 Q20 34 25 30" stroke="rgba(30,10,60,0.5)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
//     </svg>
//   );
// }

// // ─────────────────────────────────────────────
// // STORY MODAL
// // ─────────────────────────────────────────────
// function StoryModal({ story, onClose }) {
//   useEffect(() => {
//     const h = e => { if (e.key === "Escape") onClose(); };
//     window.addEventListener("keydown", h);
//     document.body.style.overflow = "hidden";
//     return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
//   }, [onClose]);
//   return (
//     <div className="modal-overlay" onClick={onClose}>
//       <div className="modal-box" onClick={e => e.stopPropagation()}>
//         <button className="modal-close" onClick={onClose}>✕</button>
//         <div style={{ textAlign: "center" }}>
//           <div className="modal-icon">{story.icon}</div>
//           <div className="modal-tag">{story.tag}</div>
//           <h2 className="modal-title">{story.title}</h2>
//         </div>
//         <div className="modal-body">
//           {story.full.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// // CHAT PANEL
// // All messages stored as a single JSON array in shared storage
// // under key "noctua-chat-v3". Reads on mount + every 5 s.
// // ─────────────────────────────────────────────
// const CHAT_KEY = "noctua-chat-v3";

// function ChatPanel({ isOpen, onClose, setUnreadCount }) {
//   const [username, setUsername] = useState(null);
//   const [nameInput, setNameInput]   = useState("");
//   const [nameError, setNameError]   = useState("");
//   const [nameBusy, setNameBusy]     = useState(false);

//   const [messages, setMessages] = useState([]);
//   const [input, setInput]       = useState("");
//   const [sending, setSending]   = useState(false);
//   const [status, setStatus]     = useState("idle"); // idle | loading | ready | error

//   const endRef      = useRef(null);
//   const pollRef     = useRef(null);
//   const isOpenRef   = useRef(isOpen);
//   const prevLenRef  = useRef(0);
//   const touchStartX = useRef(null);

//   isOpenRef.current = isOpen;

//   // Load saved username once
//   useEffect(() => {
//     sGet("chat-username-v3").then(v => { if (v) setUsername(v); });
//   }, []);

//   // Fetch all messages from the single JSON blob
//   const fetchMessages = useCallback(async () => {
//     try {
//       const raw = await sGet(CHAT_KEY, true);
//       const msgs = raw ? JSON.parse(raw) : [];
//       if (!Array.isArray(msgs)) { setStatus("ready"); return; }
//       const newLen = msgs.length;
//       if (!isOpenRef.current && newLen > prevLenRef.current && prevLenRef.current > 0) {
//         setUnreadCount(c => c + (newLen - prevLenRef.current));
//       }
//       prevLenRef.current = newLen;
//       setMessages(msgs);
//       setStatus("ready");
//     } catch (err) {
//       console.error("Chat fetch error:", err);
//       setStatus("error");
//     }
//   }, [setUnreadCount]);

//   // Start polling when username is set
//   useEffect(() => {
//     if (!username) return;
//     setStatus("loading");
//     fetchMessages();
//     pollRef.current = setInterval(fetchMessages, 5000);
//     return () => clearInterval(pollRef.current);
//   }, [username, fetchMessages]);

//   // Scroll + clear badge when panel opens
//   useEffect(() => {
//     if (isOpen) {
//       setUnreadCount(0);
//       setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 130);
//     }
//   }, [isOpen, messages, setUnreadCount]);

//   // Append one message to the shared JSON blob
//   const appendMessage = async (msg) => {
//     try {
//       const raw  = await sGet(CHAT_KEY, true);
//       const arr  = raw ? JSON.parse(raw) : [];
//       const next = [...(Array.isArray(arr) ? arr : []), msg].slice(-300);
//       const ok   = await sSet(CHAT_KEY, JSON.stringify(next), true);
//       if (ok) {
//         setMessages(next);
//         prevLenRef.current = next.length;
//       }
//     } catch (err) {
//       console.error("Chat append error:", err);
//     }
//   };

//   // Claim username
//   const claimUsername = async () => {
//     const name = nameInput.trim();
//     if (name.length < 2)  { setNameError("Needs at least 2 characters."); return; }
//     if (name.length > 20) { setNameError("Max 20 characters."); return; }
//     if (!/^[a-zA-Z0-9_.:-]+$/.test(name)) { setNameError("Letters, numbers, _ . : - only."); return; }
//     setNameBusy(true);

//     const taken = await sGet(`noctua-user:${name.toLowerCase()}`, true);
//     if (taken) { setNameError("This name is taken. Try another."); setNameBusy(false); return; }

//     await sSet(`noctua-user:${name.toLowerCase()}`, "1", true);
//     await sSet("chat-username-v3", name);
//     await appendMessage({ id: `sys-${Date.now()}`, type: "system", text: `${name} has entered the Dream Room ✦`, ts: Date.now() });
//     setUsername(name);
//     setNameBusy(false);
//   };

//   // Send message
//   const sendMessage = async () => {
//     const text = input.trim();
//     if (!text || !username || sending) return;
//     setSending(true);
//     setInput("");
//     await appendMessage({
//       id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
//       type: "user", username, text, ts: Date.now()
//     });
//     setSending(false);
//     setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
//   };

//   // Touch swipe-right to close
//   const onTouchStart = e => { touchStartX.current = e.touches[0].clientX; };
//   const onTouchEnd   = e => {
//     if (touchStartX.current === null) return;
//     if (e.changedTouches[0].clientX - touchStartX.current > 70) onClose();
//     touchStartX.current = null;
//   };

//   const fmt = ts => new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

//   const onlineCount = Math.max(1, [...new Set(
//     messages.filter(m => m.type === "user" && Date.now() - m.ts < 600000).map(m => m.username)
//   )].length);

//   return (
//     <div className={`chat-panel${isOpen ? " open" : ""}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>

//       {/* Mobile drag handle */}
//       <div className="cp-swipe-bar-wrap" onClick={onClose}><div className="cp-swipe-bar"/></div>

//       {/* Header */}
//       <div className="cp-header">
//         <div className="cp-header-left">
//           <div className="cp-live-dot"/>
//           <span className="cp-title">Dream Room</span>
//         </div>
//         <div className="cp-header-right">
//           {username && <span className="cp-pill user" title={username}>{username}</span>}
//           <span className="cp-pill online">{onlineCount} {onlineCount === 1 ? "soul" : "souls"}</span>
//           <button className="cp-close" onClick={onClose} title="Close">✕</button>
//         </div>
//       </div>

//       {/* Setup or chat */}
//       {!username ? (
//         <div className="cp-setup">
//           <div className="cp-setup-moon">🌙</div>
//           <h3>Choose Your Dream Name</h3>
//           <p>Pick a unique name — it's yours alone, even when you return.</p>
//           <input
//             className="cp-name-input"
//             placeholder="e.g. MidnightOwl, StarDrifter…"
//             value={nameInput}
//             onChange={e => { setNameInput(e.target.value); setNameError(""); }}
//             onKeyDown={e => e.key === "Enter" && claimUsername()}
//             maxLength={20}
//           />
//           {nameError && <div className="cp-name-err">{nameError}</div>}
//           <button className="cp-name-btn" onClick={claimUsername} disabled={nameBusy}>
//             {nameBusy ? "Checking…" : "✦ Enter the Dream Room"}
//           </button>
//           <div className="cp-setup-note">One shared room · history persists · no private chats</div>
//         </div>
//       ) : (
//         <>
//           {/* Messages */}
//           <div className="cp-messages">
//             {status === "loading" ? (
//               <div className="cp-state"><div className="cp-dots"><div className="cp-dot"/><div className="cp-dot"/><div className="cp-dot"/></div></div>
//             ) : status === "error" ? (
//               <div className="cp-state"><span style={{ fontSize: "1.8rem" }}>🌑</span>Could not reach the Dream Room.</div>
//             ) : messages.length === 0 ? (
//               <div className="cp-state"><span style={{ fontSize: "1.8rem" }}>🌙</span>The Dream Room is quiet.<br/>Be the first to whisper.</div>
//             ) : messages.map(msg => {
//               if (msg.type === "system") return <div key={msg.id} className="cp-sys">{msg.text}</div>;
//               const own = msg.username === username;
//               return (
//                 <div key={msg.id} className={`cp-msg ${own ? "own" : "other"}`}>
//                   <div className="cp-msg-name">{msg.username}</div>
//                   <div className="cp-bubble">{msg.text}</div>
//                   <div className="cp-msg-time">{fmt(msg.ts)}</div>
//                 </div>
//               );
//             })}
//             <div ref={endRef}/>
//           </div>

//           {/* Input */}
//           <div className="cp-input-bar">
//             <div className="cp-input-row">
//               <textarea
//                 className="cp-input"
//                 placeholder="Whisper something into the dark…"
//                 value={input}
//                 onChange={e => setInput(e.target.value)}
//                 onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
//                 rows={1} maxLength={400}
//               />
//               <button className="cp-send" onClick={sendMessage} disabled={!input.trim() || sending}>
//                 {sending ? "…" : "↑"}
//               </button>
//             </div>
//             <div className="cp-hint">Enter to send · Shift+Enter for new line</div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// // TOASTS
// // ─────────────────────────────────────────────
// function Toasts({ toasts }) {
//   return (
//     <div className="toast-wrap">
//       {toasts.map(t => <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>)}
//     </div>
//   );
// }

// // ─────────────────────────────────────────────
// // APP
// // ─────────────────────────────────────────────
// export default function App() {
//   const [scrolled, setScrolled]   = useState(false);
//   const [cursor, setCursor]       = useState({ x: -100, y: -100 });
//   const [trail, setTrail]         = useState({ x: -100, y: -100 });
//   const [chatOpen, setChatOpen]   = useState(false);
//   const [unread, setUnread]       = useState(0);
//   const [toasts, setToasts]       = useState([]);
//   const [activeStory, setActiveStory] = useState(null);
//   const [mobMenu, setMobMenu]     = useState(false);
//   const [bookFilter, setBookFilter] = useState("All");
//   const [form, setForm]           = useState({ name: "", email: "", subject: "", message: "" });
//   const [formErrors, setFormErrors] = useState({});
//   const [formLoading, setFormLoading] = useState(false);
//   const [formDone, setFormDone]   = useState(false);

//   const addToast = useCallback((message, type = "success") => {
//     const id = Date.now();
//     setToasts(t => [...t, { id, message, type }]);
//     setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3200);
//   }, []);

//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", fn, { passive: true });
//     return () => window.removeEventListener("scroll", fn);
//   }, []);

//   useEffect(() => {
//     let ticking = false;
//     const fn = e => {
//       if (!ticking) {
//         requestAnimationFrame(() => {
//           setCursor({ x: e.clientX, y: e.clientY });
//           setTimeout(() => setTrail({ x: e.clientX, y: e.clientY }), 80);
//           ticking = false;
//         });
//         ticking = true;
//       }
//     };
//     window.addEventListener("mousemove", fn, { passive: true });
//     return () => window.removeEventListener("mousemove", fn);
//   }, []);

//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
//       { threshold: 0.1 }
//     );
//     document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
//     return () => obs.disconnect();
//   }, []);

//   const scrollTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobMenu(false); };

//   const validate = () => {
//     const e = {};
//     if (!form.name.trim()) e.name = "A name is required, even a dream one.";
//     if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = "A valid email is needed.";
//     if (!form.message.trim() || form.message.length < 10) e.message = "Tell us a little more — at least 10 characters.";
//     if (form.message.length > 500) e.message = "Max 500 characters.";
//     return e;
//   };

//   const submitForm = async () => {
//     const e = validate();
//     if (Object.keys(e).length) { setFormErrors(e); return; }
//     setFormLoading(true);
//     try {
//       const id = `contact:${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
//       await sSet(id, JSON.stringify({ ...form, id, sentAt: new Date().toISOString() }), true);
//       setFormDone(true);
//       addToast("Your dream has been received ✦", "success");
//     } catch { addToast("Something stirred in the dark. Try again.", "error"); }
//     setFormLoading(false);
//   };

//   const navItems   = ["Home", "Stories", "Sleep Help", "Books", "Activities", "Contact"];
//   const bookTypes  = ["All", "Book", "Game", "App"];
//   const filteredBooks = bookFilter === "All" ? BOOKS : BOOKS.filter(b => b.type === bookFilter);
//   const subjects   = ["Just saying hello", "Story idea", "Sleep question", "Book or game suggestion", "Something else entirely"];
//   const CHAR_MAX   = 500;

//   return (
//     <>
//       <GlobalStyles/>
//       <StarfieldCanvas/>
//       <div className="cursor"       style={{ left: cursor.x, top: cursor.y }}/>
//       <div className="cursor-trail" style={{ left: trail.x,  top: trail.y  }}/>
//       {activeStory && <StoryModal story={activeStory} onClose={() => setActiveStory(null)}/>}

//       {/* NAVBAR */}
//       <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
//         <button className="nav-logo" onClick={() => scrollTo("home")}>✦ Noctua</button>
//         <ul className={`nav-links${mobMenu ? " open" : ""}`}>
//           {navItems.map(l => (
//             <li key={l}><a onClick={() => scrollTo(l.toLowerCase().replace(/ /g, "-"))}>{l}</a></li>
//           ))}
//           <li>
//             <a className={`nav-chat-btn${chatOpen ? " active" : ""}`}
//                onClick={() => { setChatOpen(v => !v); setMobMenu(false); }}>
//               💬 Dream Room
//             </a>
//           </li>
//         </ul>
//         <button className="nav-mob-btn" onClick={() => setMobMenu(v => !v)}>☰</button>
//       </nav>

//       {/* HOME */}
//       <section id="home" className="home">
//         <div className="home-bg"/>
//         <div className="big-moon">
//           <div className="moon-crater" style={{ width:18, height:18, top:30,  left:40  }}/>
//           <div className="moon-crater" style={{ width:10, height:10, top:80,  left:110 }}/>
//           <div className="moon-crater" style={{ width:14, height:14, top:120, left:60  }}/>
//         </div>
//         <div className="cloud cloud-1"/><div className="cloud cloud-2"/>
//         <div className="ghost ghost-1"><GhostSVG size={38} color="rgba(200,180,255,0.6)"/></div>
//         <div className="ghost ghost-2"><GhostSVG size={28} color="rgba(180,220,255,0.5)"/></div>
//         <div className="ghost ghost-3"><GhostSVG size={22} color="rgba(255,200,220,0.45)"/></div>
//         {[...Array(12)].map((_, i) => (
//           <div key={i} className="fstar" style={{ left:`${8+i*7.5}%`, top:`${10+(i%5)*18}%`, animationDuration:`${2+(i%3)}s`, animationDelay:`${i*0.35}s`, fontSize:`${0.6+(i%4)*0.25}rem` }}>✦</div>
//         ))}
//         <div className="home-content">
//           <div className="home-eyebrow">~ a sanctuary for night souls ~</div>
//           <h1 className="home-title">Where Dreams<br/>Begin at Dusk</h1>
//           <p className="home-sub">Step into a dark, whimsical realm of bedtime stories, sleep wisdom, and moonlit rituals — crafted for those who belong to the night.</p>
//           <a className="home-cta" href="#" onClick={e => { e.preventDefault(); scrollTo("stories"); }}>
//             <span>✦</span> Enter the Dream
//           </a>
//         </div>
//         <div className="girl-scene"><div className="dream-girl"><DreamGirlSVG/></div></div>
//       </section>

//       <div className="sep"/>

//       {/* STORIES */}
//       <section id="stories" style={{ background:"linear-gradient(180deg,var(--void) 0%,#0d0820 50%,var(--void) 100%)" }}>
//         <div style={{ position:"absolute", inset:0, zIndex:0, background:"radial-gradient(ellipse 70% 50% at 80% 50%,rgba(124,92,191,0.07),transparent 70%)" }}/>
//         <div className="sw">
//           <div className="reveal section-header">
//             <div className="s-eye" style={{ color:"var(--glow)" }}>🌙 Whispered Tales</div>
//             <h2 className="s-title">Bedtime Stories</h2>
//             <p className="s-desc">Stories so slow and soft they make your eyelids heavy. Strange little worlds to get lost in before the dark takes you.</p>
//           </div>
//           <div className="stories-grid">
//             {STORIES.map((s, i) => (
//               <div className="story-card reveal" key={i} style={{ transitionDelay:`${i*0.07}s` }} onClick={() => setActiveStory(s)}>
//                 <span className="story-icon">{s.icon}</span>
//                 <div className="story-tag">{s.tag}</div>
//                 <h3>{s.title}</h3>
//                 <p>{s.desc}</p>
//                 <div style={{ marginTop:14, fontSize:"0.75rem", color:"rgba(124,92,191,0.55)", letterSpacing:"0.1em", textTransform:"uppercase" }}>Read story →</div>
//                 <div className="story-glow"/>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <div className="sep"/>

//       {/* SLEEP HELP */}
//       <section id="sleep-help" style={{ background:"linear-gradient(180deg,var(--void) 0%,#090616 50%,var(--void) 100%)" }}>
//         <div style={{ position:"absolute", inset:0, zIndex:0, background:"radial-gradient(ellipse 70% 50% at 20% 50%,rgba(124,92,191,0.08),transparent 70%)" }}/>
//         <div className="sw">
//           <div className="reveal section-header">
//             <div className="s-eye" style={{ color:"var(--glow)" }}>🌿 Night Remedies</div>
//             <h2 className="s-title">Sleep Help</h2>
//             <p className="s-desc">For the nights when sleep refuses to come. Gentle wisdom for restless minds, tired bodies, and souls that can't quite let the day go.</p>
//           </div>
//           <div className="help-grid">
//             {HELP.map((h, i) => (
//               <div className="help-card reveal" key={i} style={{ transitionDelay:`${i*0.07}s` }}>
//                 <div className="help-icon">{h.icon}</div>
//                 <h3>{h.title}</h3>
//                 <div className="help-tip">
//                   <span style={{ color:"var(--glow)", fontSize:"1rem", flexShrink:0, marginTop:2 }}>✦</span>
//                   <p>{h.tip}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <div className="sep"/>

//       {/* BOOKS */}
//       <section id="books" style={{ background:"linear-gradient(180deg,var(--void) 0%,#0a0718 50%,var(--void) 100%)" }}>
//         <div style={{ position:"absolute", inset:0, zIndex:0, background:"radial-gradient(ellipse 70% 50% at 60% 40%,rgba(201,122,160,0.07),transparent 70%)" }}/>
//         <div className="sw">
//           <div className="reveal section-header">
//             <div className="s-eye" style={{ color:"var(--rose)" }}>📚 The Night Shelf</div>
//             <h2 className="s-title">Books & Games</h2>
//             <p className="s-desc">Curated for slow evenings: books that feel like falling, games that feel like floating, apps that feel like forgetting.</p>
//           </div>
//           <div className="reveal" style={{ display:"flex", gap:10, marginBottom:32, flexWrap:"wrap", justifyContent:"center" }}>
//             {bookTypes.map(t => (
//               <button key={t} onClick={() => setBookFilter(t)} style={{
//                 padding:"6px 18px", borderRadius:20, cursor:"pointer", transition:"all 0.3s",
//                 background: bookFilter===t ? "rgba(201,122,160,0.2)" : "rgba(201,122,160,0.05)",
//                 border: bookFilter===t ? "1px solid rgba(201,122,160,0.45)" : "1px solid rgba(201,122,160,0.15)",
//                 color: bookFilter===t ? "var(--rose)" : "rgba(232,213,176,0.4)",
//                 fontFamily:"'Crimson Pro',serif", fontSize:"0.88rem", letterSpacing:"0.08em"
//               }}>{t}</button>
//             ))}
//           </div>
//           <div className="shelf reveal">
//             {filteredBooks.map((b, i) => (
//               <div className="shelf-item" key={i} onClick={() => b.link && b.link !== "#" && window.open(b.link, "_blank")}>
//                 <div className="shelf-emoji">{b.emoji}</div>
//                 <div className="shelf-type">{b.type}</div>
//                 <h3>{b.title}</h3>
//                 <p>{b.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <div className="sep"/>

//       {/* ACTIVITIES */}
//       <section id="activities" style={{ background:"linear-gradient(180deg,var(--void) 0%,#09061a 50%,var(--void) 100%)" }}>
//         <div style={{ position:"absolute", inset:0, zIndex:0, background:"radial-gradient(ellipse 70% 50% at 40% 60%,rgba(255,232,163,0.05),transparent 70%)" }}/>
//         <div className="sw">
//           <div className="reveal section-header">
//             <div className="s-eye" style={{ color:"var(--star)" }}>✦ Dusk Rituals</div>
//             <h2 className="s-title">Night Activities</h2>
//             <p className="s-desc">Gentle things to do as the world quiets. Rituals and slow pleasures that ease you toward sleep one soft breath at a time.</p>
//           </div>
//           <div className="activities-grid">
//             {ACTIVITIES.map((a, i) => (
//               <div className="activity-card reveal" key={i} style={{ transitionDelay:`${i*0.07}s` }}>
//                 <div className="activity-num">{a.num}</div>
//                 <div className="activity-icon">{a.icon}</div>
//                 <h3>{a.title}</h3>
//                 <p>{a.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <div className="sep"/>

//       {/* CONTACT */}
//       <section id="contact" style={{ background:"linear-gradient(180deg,var(--void) 0%,#0b0820 100%)" }}>
//         <div className="sw">
//           {formDone ? (
//             <div style={{ textAlign:"center", padding:"60px 0" }}>
//               <div style={{ fontSize:"3rem", marginBottom:20 }}>🌙</div>
//               <div style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:"1.2rem", color:"var(--star)", marginBottom:12 }}>Your dream has been received</div>
//               <p style={{ fontStyle:"italic", color:"rgba(232,213,176,0.45)", marginBottom:28 }}>Stored safely. We'll whisper back soon.</p>
//               <button onClick={() => { setFormDone(false); setForm({ name:"", email:"", subject:"", message:"" }); setFormErrors({}); }}
//                 style={{ background:"none", border:"1px solid rgba(232,213,176,0.2)", borderRadius:20, color:"rgba(232,213,176,0.4)", padding:"8px 20px", cursor:"pointer", fontFamily:"'Crimson Pro',serif", fontSize:"0.88rem" }}>
//                 Send another message
//               </button>
//             </div>
//           ) : (
//             <>
//               <div className="reveal section-header" style={{ marginBottom:52 }}>
//                 <div className="s-eye" style={{ color:"var(--glow)" }}>🕯️ Send a Dream</div>
//                 <h2 className="s-title">Contact</h2>
//                 <p className="s-desc">Leave a message in the dark. We read every whisper, every wish, every strange little thought that floats in at three in the morning.</p>
//               </div>
//               <div className="contact-inner reveal" style={{ transitionDelay:"0.2s" }}>
//                 <div className="contact-form">
//                   <div className="form-row">
//                     <div className="form-group">
//                       <label>Your Name</label>
//                       <input type="text" placeholder="What do they call you in dreams?" value={form.name} onChange={e => { setForm(f => ({ ...f, name:e.target.value })); setFormErrors(v => ({ ...v, name:"" })); }}/>
//                       {formErrors.name && <div className="form-error">{formErrors.name}</div>}
//                     </div>
//                     <div className="form-group">
//                       <label>Email Address</label>
//                       <input type="email" placeholder="Where shall we send the moonlight?" value={form.email} onChange={e => { setForm(f => ({ ...f, email:e.target.value })); setFormErrors(v => ({ ...v, email:"" })); }}/>
//                       {formErrors.email && <div className="form-error">{formErrors.email}</div>}
//                     </div>
//                   </div>
//                   <div className="form-group">
//                     <label>Subject</label>
//                     <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject:e.target.value }))}>
//                       <option value="">Choose a reason for wandering here...</option>
//                       {subjects.map(s => <option key={s} value={s}>{s}</option>)}
//                     </select>
//                   </div>
//                   <div className="form-group">
//                     <label>Your Message</label>
//                     <textarea rows={5} placeholder="A thought, a story, a sleepless wonder..." value={form.message} onChange={e => { setForm(f => ({ ...f, message:e.target.value })); setFormErrors(v => ({ ...v, message:"" })); }}/>
//                     <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
//                       {formErrors.message ? <div className="form-error">{formErrors.message}</div> : <span/>}
//                       <div className="char-count" style={{ color:form.message.length>CHAR_MAX?"#e07a7a":"rgba(232,213,176,0.3)" }}>{form.message.length}/{CHAR_MAX}</div>
//                     </div>
//                   </div>
//                   <button className="submit-btn" onClick={submitForm} disabled={formLoading}>
//                     {formLoading ? "Sending..." : "✦ Send into the Night"}
//                   </button>
//                 </div>
//                 <p className="contact-note">No newsletters. No noise. Just correspondence between night owls who know how rare a good conversation truly is.</p>
//               </div>
//             </>
//           )}
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="footer">
//         <div className="footer-inner">
//           <div className="footer-top">
//             <div className="footer-brand">
//               <div className="footer-logo">✦ Noctua ✦</div>
//               <div className="footer-tagline">A dark little corner of the internet, always lit by starlight.</div>
//             </div>
//             <nav className="footer-nav">
//               {navItems.map(l => (
//                 <a key={l} onClick={() => scrollTo(l.toLowerCase().replace(/ /g, "-"))}>{l}</a>
//               ))}
//             </nav>
//           </div>
//           <div className="footer-divider"/>
//           <div className="footer-bottom">
//             <div className="footer-credits">
//               Designed &amp; developed with ♡ by{" "}
//               <a href="mailto:balsaraniyati@gmail.com">Niyati Balsara</a>
//               {" · "}
//               <a href="mailto:balsaraniyati@gmail.com">balsaraniyati@gmail.com</a>
//             </div>
//             <div className="footer-copy">© 2026 Noctua by Niyati</div>
//           </div>
//         </div>
//       </footer>

//       {/* FAB */}
//       {!chatOpen && (
//         <button className="chat-fab" onClick={() => setChatOpen(true)}>
//           💬
//           {unread > 0 && <div className="fab-badge">{unread > 9 ? "9+" : unread}</div>}
//         </button>
//       )}

//       <ChatPanel isOpen={chatOpen} onClose={() => setChatOpen(false)} setUnreadCount={setUnread}/>
//       <Toasts toasts={toasts}/>
//     </>
//   );
// }
// ============================================================
// DREAMWORLD / NOCTUA — Full Updated Build
// Public room chat + stored messages + unique usernames
// Requires backend:
//   - Node/Express
//   - MySQL
//   - Socket.IO
// ============================================================

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { io } from "socket.io-client";

const API_BASE = "http://localhost:5000";
const socket = io(API_BASE, {
  autoConnect: true,
  transports: ["websocket", "polling"],
});

// ─────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=Shadows+Into+Light&display=swap');

    :root {
      --ink:#0a0812; --deep:#0f0a1e; --void:#07050f;
      --moon:#e8d5b0; --moonsoft:#f0e6c8;
      --glow:#7c5cbf; --glowsoft:rgba(124,92,191,0.18);
      --teal:#3ecfb0;
      --rose:#c97aa0;
      --star:#ffe8a3;
      --border:rgba(232,213,176,0.12);
      --chat-bg:#0b0918;
    }

    *{margin:0;padding:0;box-sizing:border-box;}
    html{scroll-behavior:smooth;}
    body{background:var(--void);color:var(--moon);font-family:'Crimson Pro',Georgia,serif;overflow-x:hidden;cursor:none;}
    ::-webkit-scrollbar{width:4px;}
    ::-webkit-scrollbar-track{background:var(--void);}
    ::-webkit-scrollbar-thumb{background:var(--glow);border-radius:2px;}

    .cursor{position:fixed;width:18px;height:18px;background:radial-gradient(circle,var(--star) 0%,var(--glow) 60%,transparent 100%);border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);mix-blend-mode:screen;}
    .cursor-trail{position:fixed;width:8px;height:8px;background:var(--glow);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);opacity:0.4;transition:all 0.22s ease;mix-blend-mode:screen;}

    #starfield{position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;}

    .navbar{position:fixed;top:0;left:0;right:0;z-index:1000;padding:18px 48px;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(180deg,rgba(7,5,15,0.97) 0%,transparent 100%);backdrop-filter:blur(2px);border-bottom:1px solid var(--border);transition:all 0.4s;}
    .navbar.scrolled{background:rgba(7,5,15,0.96);padding:12px 48px;border-bottom-color:rgba(124,92,191,0.2);}
    .nav-logo{font-family:'Cinzel Decorative',serif;font-size:1.15rem;color:var(--star);letter-spacing:0.04em;text-shadow:0 0 18px rgba(255,232,163,0.5);cursor:pointer;user-select:none;background:none;border:none;}
    .nav-links{display:flex;gap:24px;list-style:none;align-items:center;}
    .nav-links a{font-family:'Crimson Pro',serif;font-size:0.9rem;font-weight:300;letter-spacing:0.12em;color:rgba(232,213,176,0.65);text-decoration:none;text-transform:uppercase;transition:color 0.3s;position:relative;cursor:pointer;}
    .nav-links a::after{content:'';position:absolute;bottom:-3px;left:0;right:0;height:1px;background:var(--glow);transform:scaleX(0);transition:transform 0.3s;transform-origin:center;}
    .nav-links a:hover{color:var(--moon);}
    .nav-links a:hover::after{transform:scaleX(1);}
    .nav-chat-btn{font-family:'Crimson Pro',serif;font-size:0.82rem;letter-spacing:0.1em;color:var(--teal);text-transform:uppercase;cursor:pointer;padding:6px 16px;border:1px solid rgba(62,207,176,0.3);border-radius:20px;transition:all 0.3s;background:rgba(62,207,176,0.05);}
    .nav-chat-btn:hover,.nav-chat-btn.active{background:rgba(62,207,176,0.15);border-color:var(--teal);box-shadow:0 0 16px rgba(62,207,176,0.2);}
    .nav-mob-btn{display:none;background:none;border:1px solid var(--border);color:var(--moon);padding:6px 12px;border-radius:8px;cursor:pointer;font-size:1.1rem;}
    @media(max-width:900px){
      .navbar{padding:14px 20px;}
      .nav-links{display:none;}
      .nav-links.open{display:flex;flex-direction:column;position:fixed;top:58px;left:0;right:0;background:rgba(7,5,15,0.98);padding:20px 24px;gap:16px;border-bottom:1px solid var(--border);z-index:999;}
      .nav-mob-btn{display:block;}
    }

    section{position:relative;overflow:hidden;}
    .sw{position:relative;z-index:1;padding:100px 64px;}
    @media(max-width:768px){.sw{padding:80px 24px;}}
    .s-eye{font-family:'Shadows Into Light',cursive;font-size:0.95rem;letter-spacing:0.25em;text-transform:uppercase;margin-bottom:10px;}
    .s-title{font-family:'Cinzel Decorative',serif;font-size:clamp(1.8rem,4vw,3rem);line-height:1.2;margin-bottom:16px;color:var(--moonsoft);}
    .s-desc{font-size:1.1rem;font-weight:300;font-style:italic;color:rgba(232,213,176,0.6);max-width:580px;line-height:1.75;margin-bottom:56px;text-align:center;margin-left:auto;margin-right:auto;}
    .sep{height:1px;background:linear-gradient(90deg,transparent,rgba(124,92,191,0.3),rgba(62,207,176,0.2),transparent);}
    .reveal{opacity:0;transform:translateY(28px);transition:opacity 0.8s ease,transform 0.8s ease;}
    .reveal.visible{opacity:1;transform:translateY(0);}
    .section-header{text-align:center;}

    .home{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;z-index:1;padding:120px 40px 80px;text-align:center;}
    .home-bg{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(124,92,191,0.18) 0%,transparent 70%),radial-gradient(ellipse 60% 80% at 20% 100%,rgba(62,207,176,0.08) 0%,transparent 60%);z-index:0;}
    .big-moon{position:absolute;top:80px;right:8%;width:200px;height:200px;background:radial-gradient(circle at 38% 38%,#fffbe6 0%,#f0d88a 40%,#c8a94a 75%,transparent 100%);border-radius:50%;box-shadow:0 0 60px 20px rgba(255,230,100,0.18),0 0 120px 40px rgba(200,169,74,0.1);animation:moonFloat 7s ease-in-out infinite;z-index:1;}
    .moon-crater{position:absolute;border-radius:50%;background:rgba(0,0,0,0.08);}
    @keyframes moonFloat{0%,100%{transform:translateY(0) rotate(-4deg);}50%{transform:translateY(-16px) rotate(4deg);}}
    .ghost{position:absolute;animation:ghostFloat 4s ease-in-out infinite;filter:drop-shadow(0 0 10px rgba(255,255,255,0.4));z-index:2;}
    .ghost-1{top:22%;left:6%;animation-delay:0s;}
    .ghost-2{top:55%;right:7%;animation-delay:1.2s;}
    .ghost-3{top:35%;left:18%;animation-delay:2.4s;opacity:0.7;}
    @keyframes ghostFloat{0%,100%{transform:translateY(0) rotate(-5deg);opacity:0.8;}50%{transform:translateY(-22px) rotate(5deg);opacity:1;}}
    .cloud{position:absolute;background:rgba(255,255,255,0.04);border-radius:60px;filter:blur(12px);animation:cloudDrift linear infinite;z-index:1;}
    .cloud-1{width:200px;height:60px;top:18%;left:-200px;animation-duration:40s;}
    .cloud-2{width:140px;height:40px;top:40%;left:-140px;animation-duration:55s;animation-delay:10s;}
    @keyframes cloudDrift{from{left:-200px;}to{left:110%;}}
    .home-content{position:relative;z-index:3;}
    .home-eyebrow{font-family:'Shadows Into Light',cursive;font-size:1.1rem;color:var(--teal);letter-spacing:0.2em;margin-bottom:16px;opacity:0.9;}
    .home-title{font-family:'Cinzel Decorative',serif;font-size:clamp(2.8rem,7vw,5.5rem);line-height:1.1;background:linear-gradient(135deg,var(--moonsoft) 0%,var(--star) 40%,var(--rose) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:24px;}
    .home-sub{font-size:1.25rem;font-weight:300;font-style:italic;color:rgba(232,213,176,0.7);max-width:540px;margin:0 auto 44px;line-height:1.7;}
    .home-cta{display:inline-flex;align-items:center;gap:10px;padding:14px 36px;background:linear-gradient(135deg,rgba(124,92,191,0.25),rgba(62,207,176,0.15));border:1px solid rgba(124,92,191,0.45);border-radius:40px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:1.05rem;letter-spacing:0.1em;cursor:pointer;transition:all 0.35s;text-decoration:none;backdrop-filter:blur(4px);}
    .home-cta:hover{background:linear-gradient(135deg,rgba(124,92,191,0.45),rgba(62,207,176,0.3));border-color:var(--glow);box-shadow:0 0 30px rgba(124,92,191,0.3);transform:translateY(-2px);}
    .fstar{position:absolute;color:var(--star);animation:starTwinkle ease-in-out infinite;pointer-events:none;font-size:0.9rem;z-index:2;}
    @keyframes starTwinkle{0%,100%{opacity:0.3;transform:scale(0.8);}50%{opacity:1;transform:scale(1.2);}}
    .girl-scene{position:relative;height:220px;margin-top:40px;}
    .dream-girl{position:absolute;bottom:0;left:50%;transform:translateX(-50%);z-index:2;opacity:0.85;animation:girlBreathe 5s ease-in-out infinite;}
    @keyframes girlBreathe{0%,100%{transform:translateX(-50%) translateY(0);}50%{transform:translateX(-50%) translateY(-8px);}}

    .stories-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:28px;}
    .story-card{position:relative;background:linear-gradient(135deg,rgba(124,92,191,0.08),rgba(15,10,30,0.8));border:1px solid var(--border);border-radius:20px;padding:32px 28px;cursor:pointer;transition:all 0.4s;overflow:hidden;text-align:center;}
    .story-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(124,92,191,0.12),transparent);opacity:0;transition:opacity 0.4s;border-radius:inherit;}
    .story-card:hover{transform:translateY(-6px);border-color:rgba(124,92,191,0.4);box-shadow:0 20px 60px rgba(124,92,191,0.15);}
    .story-card:hover::before{opacity:1;}
    .story-icon{font-size:2.5rem;margin-bottom:16px;display:block;}
    .story-tag{display:inline-block;padding:3px 12px;background:rgba(124,92,191,0.2);border:1px solid rgba(124,92,191,0.3);border-radius:20px;font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--glow);margin-bottom:14px;}
    .story-card h3{font-family:'Cinzel Decorative',serif;font-size:1.05rem;color:var(--moon);margin-bottom:12px;line-height:1.3;}
    .story-card p{font-size:0.95rem;color:rgba(232,213,176,0.55);line-height:1.75;font-style:italic;}
    .story-glow{position:absolute;bottom:-20px;right:-20px;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle,rgba(124,92,191,0.25),transparent 70%);transition:all 0.4s;}
    .story-card:hover .story-glow{width:150px;height:150px;}

    .modal-overlay{position:fixed;inset:0;background:rgba(7,5,15,0.88);z-index:2000;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(10px);animation:fadeIn 0.3s ease;}
    @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
    .modal-box{background:linear-gradient(160deg,#110c22,#0d0820);border:1px solid rgba(124,92,191,0.3);border-radius:24px;padding:48px 44px;max-width:680px;width:100%;max-height:82vh;overflow-y:auto;position:relative;animation:slideUp 0.35s ease;}
    @keyframes slideUp{from{transform:translateY(30px);opacity:0;}to{transform:translateY(0);opacity:1;}}
    .modal-box::-webkit-scrollbar{width:3px;}
    .modal-box::-webkit-scrollbar-thumb{background:var(--glow);border-radius:3px;}
    .modal-close{position:absolute;top:16px;right:20px;background:none;border:none;color:rgba(232,213,176,0.4);font-size:1.4rem;cursor:pointer;transition:color 0.2s;}
    .modal-close:hover{color:var(--moon);}
    .modal-tag{display:inline-block;padding:3px 12px;background:rgba(124,92,191,0.2);border:1px solid rgba(124,92,191,0.3);border-radius:20px;font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--glow);margin-bottom:16px;}
    .modal-icon{font-size:3rem;margin-bottom:16px;}
    .modal-title{font-family:'Cinzel Decorative',serif;font-size:1.4rem;color:var(--moon);margin-bottom:24px;line-height:1.3;text-align:center;}
    .modal-body{font-size:1.05rem;color:rgba(232,213,176,0.78);line-height:1.95;font-style:italic;text-align:center;}
    .modal-body p{margin-bottom:1.4em;}
    .modal-body p:last-child{margin-bottom:0;}

    .help-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px;}
    .help-card{background:linear-gradient(160deg,rgba(124,92,191,0.07),rgba(7,5,15,0.85));border:1px solid rgba(124,92,191,0.14);border-radius:16px;padding:28px 24px;transition:all 0.35s;}
    .help-card:hover{border-color:rgba(124,92,191,0.35);box-shadow:0 10px 40px rgba(124,92,191,0.12);transform:translateY(-3px);}
    .help-icon{font-size:2rem;margin-bottom:14px;}
    .help-card h3{font-family:'Cinzel Decorative',serif;font-size:0.93rem;color:var(--glow);margin-bottom:10px;}
    .help-tip{display:flex;align-items:flex-start;gap:14px;padding:16px 18px;background:rgba(124,92,191,0.06);border-left:2px solid var(--glow);border-radius:0 10px 10px 0;margin-top:12px;font-size:0.87rem;color:rgba(232,213,176,0.62);font-style:italic;line-height:1.65;}

    .shelf{display:flex;flex-wrap:wrap;gap:20px;margin-bottom:48px;justify-content:center;}
    .shelf-item{position:relative;background:linear-gradient(160deg,rgba(201,122,160,0.08),rgba(7,5,15,0.85));border:1px solid rgba(201,122,160,0.12);border-radius:14px;padding:22px 20px;flex:1;min-width:190px;max-width:260px;cursor:pointer;transition:all 0.35s;overflow:hidden;}
    .shelf-item:hover{border-color:rgba(201,122,160,0.35);box-shadow:0 10px 40px rgba(201,122,160,0.12);transform:translateY(-4px) rotate(-0.5deg);}
    .shelf-emoji{font-size:2.2rem;margin-bottom:10px;}
    .shelf-type{font-size:0.68rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--rose);margin-bottom:8px;opacity:0.8;}
    .shelf-item h3{font-family:'Cinzel Decorative',serif;font-size:0.88rem;color:var(--moonsoft);line-height:1.35;margin-bottom:8px;}
    .shelf-item p{font-size:0.82rem;color:rgba(232,213,176,0.45);line-height:1.6;font-style:italic;}

    .activities-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;}
    .activity-card{background:linear-gradient(150deg,rgba(255,232,163,0.05),rgba(7,5,15,0.9));border:1px solid rgba(255,232,163,0.1);border-radius:16px;padding:26px 22px;transition:all 0.35s;cursor:default;position:relative;overflow:hidden;}
    .activity-card::after{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--star),transparent);opacity:0;transition:opacity 0.35s;}
    .activity-card:hover{border-color:rgba(255,232,163,0.25);transform:translateY(-3px);box-shadow:0 14px 50px rgba(255,232,163,0.06);}
    .activity-card:hover::after{opacity:1;}
    .activity-num{font-family:'Cinzel Decorative',serif;font-size:2rem;color:rgba(255,232,163,0.1);position:absolute;top:16px;right:18px;line-height:1;}
    .activity-icon{font-size:1.8rem;margin-bottom:12px;}
    .activity-card h3{font-family:'Cinzel Decorative',serif;font-size:0.85rem;color:var(--star);margin-bottom:8px;line-height:1.3;}
    .activity-card p{font-size:0.85rem;color:rgba(232,213,176,0.5);line-height:1.7;font-style:italic;}

    .contact-inner{max-width:580px;margin:0 auto;}
    .contact-form{display:flex;flex-direction:column;gap:20px;}
    .form-group{position:relative;}
    .form-group label{display:block;font-size:0.8rem;letter-spacing:0.18em;text-transform:uppercase;color:rgba(232,213,176,0.5);margin-bottom:8px;}
    .form-group input,.form-group textarea,.form-group select{width:100%;background:rgba(124,92,191,0.06);border:1px solid rgba(124,92,191,0.2);border-radius:12px;padding:14px 18px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:1rem;outline:none;transition:all 0.35s;resize:vertical;appearance:none;}
    .form-group select option{background:#110c22;color:var(--moon);}
    .form-group input:focus,.form-group textarea:focus,.form-group select:focus{border-color:var(--glow);background:rgba(124,92,191,0.1);box-shadow:0 0 20px rgba(124,92,191,0.15);}
    .form-group input::placeholder,.form-group textarea::placeholder{color:rgba(232,213,176,0.25);font-style:italic;}
    .form-row{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
    @media(max-width:600px){.form-row{grid-template-columns:1fr;}}
    .submit-btn{align-self:center;padding:14px 40px;background:linear-gradient(135deg,rgba(124,92,191,0.3),rgba(62,207,176,0.2));border:1px solid rgba(124,92,191,0.4);border-radius:40px;color:var(--moon);font-family:'Cinzel Decorative',serif;font-size:0.85rem;cursor:pointer;letter-spacing:0.1em;transition:all 0.35s;}
    .submit-btn:hover{background:linear-gradient(135deg,rgba(124,92,191,0.5),rgba(62,207,176,0.35));box-shadow:0 0 30px rgba(124,92,191,0.3);transform:translateY(-2px);}
    .submit-btn:disabled{opacity:0.5;cursor:not-allowed;transform:none;}
    .contact-note{text-align:center;margin-top:28px;font-size:0.9rem;font-style:italic;color:rgba(232,213,176,0.35);line-height:1.7;}
    .char-count{font-size:0.75rem;color:rgba(232,213,176,0.3);text-align:right;margin-top:4px;}
    .form-error{font-size:0.78rem;color:#e07a7a;margin-top:4px;font-style:italic;}

    .chat-panel{
      position:fixed;right:0;top:0;bottom:0;width:380px;
      background:linear-gradient(180deg,#0d0a1f 0%,#0b0918 100%);
      border-left:1px solid rgba(124,92,191,0.2);
      z-index:900;display:flex;flex-direction:column;
      transform:translateX(100%);
      transition:transform 0.42s cubic-bezier(0.22,1,0.36,1);
      box-shadow:-24px 0 64px rgba(0,0,0,0.7);
    }
    .chat-panel.open{transform:translateX(0);}
    @media(max-width:768px){.chat-panel{width:100%;}}

    .cp-swipe-bar-wrap{display:none;justify-content:center;padding:10px 0 6px;flex-shrink:0;cursor:pointer;}
    .cp-swipe-bar{width:36px;height:4px;border-radius:4px;background:rgba(124,92,191,0.28);}
    @media(max-width:768px){.cp-swipe-bar-wrap{display:flex;}}

    .cp-header{
      display:flex;align-items:center;justify-content:space-between;
      padding:14px 18px 12px;
      border-bottom:1px solid rgba(124,92,191,0.15);
      background:rgba(13,10,31,0.98);
      flex-shrink:0;gap:10px;
    }
    .cp-header-left{display:flex;align-items:center;gap:9px;min-width:0;}
    .cp-live-dot{width:8px;height:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 8px var(--teal);animation:dotPulse 2s ease-in-out infinite;flex-shrink:0;}
    @keyframes dotPulse{0%,100%{opacity:1;}50%{opacity:0.3;}}
    .cp-title{font-family:'Cinzel Decorative',serif;font-size:0.92rem;color:var(--glow);letter-spacing:0.03em;white-space:nowrap;}
    .cp-header-right{display:flex;align-items:center;gap:7px;flex-shrink:0;}

    .cp-pill{
      font-size:0.68rem;font-style:italic;
      padding:3px 9px;border-radius:20px;white-space:nowrap;
      overflow:hidden;text-overflow:ellipsis;max-width:110px;
    }
    .cp-pill.user{
      color:rgba(124,92,191,0.9);
      border:1px solid rgba(124,92,191,0.25);
      background:rgba(124,92,191,0.09);
    }
    .cp-pill.online{
      color:rgba(232,213,176,0.32);
      border:1px solid rgba(232,213,176,0.08);
      background:rgba(255,255,255,0.02);
    }

    .cp-close{
      width:28px;height:28px;border-radius:50%;
      background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);
      color:rgba(232,213,176,0.4);font-size:0.9rem;
      cursor:pointer;transition:all 0.2s;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
    }
    .cp-close:hover{background:rgba(255,255,255,0.1);color:var(--moon);}

    .cp-setup{
      flex:1;display:flex;flex-direction:column;
      align-items:center;justify-content:center;
      padding:28px 28px;text-align:center;gap:14px;
    }
    .cp-setup-moon{font-size:2.8rem;}
    .cp-setup h3{font-family:'Cinzel Decorative',serif;font-size:0.95rem;color:var(--glow);}
    .cp-setup p{font-size:0.84rem;color:rgba(232,213,176,0.38);font-style:italic;line-height:1.65;max-width:256px;}
    .cp-name-input{
      width:100%;background:rgba(124,92,191,0.07);
      border:1px solid rgba(124,92,191,0.28);border-radius:12px;
      padding:11px 16px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:0.98rem;
      outline:none;transition:all 0.3s;text-align:center;
    }
    .cp-name-input:focus{border-color:rgba(124,92,191,0.6);box-shadow:0 0 14px rgba(124,92,191,0.13);}
    .cp-name-input::placeholder{color:rgba(232,213,176,0.2);font-style:italic;}
    .cp-name-btn{
      padding:10px 28px;
      background:linear-gradient(135deg,rgba(124,92,191,0.3),rgba(62,207,176,0.14));
      border:1px solid rgba(124,92,191,0.44);border-radius:24px;
      color:var(--moon);font-family:'Cinzel Decorative',serif;font-size:0.8rem;
      cursor:pointer;letter-spacing:0.08em;transition:all 0.3s;
    }
    .cp-name-btn:hover{background:linear-gradient(135deg,rgba(124,92,191,0.48),rgba(62,207,176,0.28));box-shadow:0 0 18px rgba(124,92,191,0.24);}
    .cp-name-btn:disabled{opacity:0.42;cursor:not-allowed;}
    .cp-name-err{font-size:0.76rem;color:#e07a7a;font-style:italic;}
    .cp-setup-note{font-size:0.68rem;color:rgba(232,213,176,0.14);margin-top:2px;}

    .cp-messages{
      flex:1;overflow-y:auto;padding:14px 15px;
      display:flex;flex-direction:column;gap:10px;
    }
    .cp-messages::-webkit-scrollbar{width:3px;}
    .cp-messages::-webkit-scrollbar-thumb{background:rgba(124,92,191,0.3);border-radius:3px;}

    .cp-sys{text-align:center;font-size:0.7rem;font-style:italic;color:rgba(232,213,176,0.2);padding:3px 0;}
    .cp-msg{display:flex;flex-direction:column;gap:3px;max-width:84%;}
    .cp-msg.own{align-self:flex-end;align-items:flex-end;}
    .cp-msg.other{align-self:flex-start;align-items:flex-start;}
    .cp-msg-name{font-size:0.66rem;letter-spacing:0.08em;color:rgba(232,213,176,0.3);text-transform:uppercase;}
    .cp-msg.own .cp-msg-name{color:rgba(124,92,191,0.65);}
    .cp-bubble{padding:9px 13px;border-radius:16px;font-size:0.89rem;line-height:1.55;word-break:break-word;}
    .cp-msg.own .cp-bubble{
      background:linear-gradient(135deg,rgba(124,92,191,0.24),rgba(124,92,191,0.12));
      border:1px solid rgba(124,92,191,0.3);color:rgba(232,213,176,0.92);
      border-radius:16px 16px 4px 16px;
    }
    .cp-msg.other .cp-bubble{
      background:linear-gradient(135deg,rgba(62,207,176,0.1),rgba(62,207,176,0.05));
      border:1px solid rgba(62,207,176,0.16);color:rgba(232,213,176,0.82);
      border-radius:16px 16px 16px 4px;
    }
    .cp-msg-time{font-size:0.62rem;color:rgba(232,213,176,0.18);}

    .cp-state{
      flex:1;display:flex;flex-direction:column;
      align-items:center;justify-content:center;
      gap:12px;text-align:center;
      color:rgba(232,213,176,0.22);font-style:italic;font-size:0.84rem;padding:24px;
    }
    .cp-dots{display:flex;gap:5px;}
    .cp-dot{width:6px;height:6px;border-radius:50%;background:rgba(124,92,191,0.45);animation:dotB 1.2s ease-in-out infinite;}
    .cp-dot:nth-child(2){animation-delay:0.2s;}
    .cp-dot:nth-child(3){animation-delay:0.4s;}
    @keyframes dotB{0%,80%,100%{transform:scale(0.7);opacity:0.35;}40%{transform:scale(1.1);opacity:1;}}

    .cp-input-bar{
      padding:13px 15px 12px;
      border-top:1px solid rgba(124,92,191,0.12);
      background:rgba(11,9,24,0.96);flex-shrink:0;
    }
    .cp-input-row{display:flex;gap:8px;align-items:flex-end;}
    .cp-input{
      flex:1;background:rgba(124,92,191,0.07);
      border:1px solid rgba(124,92,191,0.22);border-radius:14px;
      padding:10px 13px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:0.92rem;
      outline:none;resize:none;transition:all 0.28s;
      min-height:42px;max-height:90px;overflow-y:auto;line-height:1.45;
    }
    .cp-input:focus{border-color:rgba(124,92,191,0.5);background:rgba(124,92,191,0.1);box-shadow:0 0 12px rgba(124,92,191,0.1);}
    .cp-input::placeholder{color:rgba(232,213,176,0.19);font-style:italic;}
    .cp-send{
      width:42px;height:42px;border-radius:12px;flex-shrink:0;
      background:linear-gradient(135deg,rgba(124,92,191,0.32),rgba(124,92,191,0.16));
      border:1px solid rgba(124,92,191,0.42);color:var(--glow);font-size:1.05rem;
      cursor:pointer;transition:all 0.24s;display:flex;align-items:center;justify-content:center;
    }
    .cp-send:hover:not(:disabled){background:linear-gradient(135deg,rgba(124,92,191,0.52),rgba(124,92,191,0.28));box-shadow:0 0 14px rgba(124,92,191,0.28);}
    .cp-send:disabled{opacity:0.32;cursor:not-allowed;}
    .cp-hint{margin-top:5px;font-size:0.66rem;color:rgba(232,213,176,0.14);text-align:right;}

    .chat-fab{
      position:fixed;bottom:32px;right:32px;z-index:800;
      width:56px;height:56px;border-radius:50%;
      background:linear-gradient(135deg,rgba(124,92,191,0.32),rgba(124,92,191,0.16));
      border:1px solid rgba(124,92,191,0.45);color:var(--glow);font-size:1.5rem;
      cursor:pointer;display:flex;align-items:center;justify-content:center;
      box-shadow:0 8px 30px rgba(124,92,191,0.22);transition:all 0.3s;
    }
    .chat-fab:hover{transform:scale(1.1);box-shadow:0 12px 40px rgba(124,92,191,0.35);}
    .fab-badge{
      position:absolute;top:-4px;right:-4px;width:18px;height:18px;
      border-radius:50%;background:var(--rose);font-size:0.62rem;color:white;
      display:flex;align-items:center;justify-content:center;border:2px solid var(--void);
    }

    .toast-wrap{position:fixed;bottom:100px;right:32px;z-index:3000;display:flex;flex-direction:column;gap:10px;pointer-events:none;}
    .toast{padding:12px 20px;border-radius:12px;font-size:0.88rem;font-style:italic;backdrop-filter:blur(8px);border:1px solid;animation:toastIn 0.35s ease,toastOut 0.35s ease 2.8s forwards;}
    .toast.success{background:rgba(124,92,191,0.18);border-color:rgba(124,92,191,0.35);color:var(--glow);}
    .toast.error{background:rgba(201,122,160,0.15);border-color:rgba(201,122,160,0.3);color:var(--rose);}
    @keyframes toastIn{from{transform:translateX(20px);opacity:0;}to{transform:translateX(0);opacity:1;}}
    @keyframes toastOut{from{opacity:1;}to{opacity:0;}}

    .footer{position:relative;z-index:1;background:linear-gradient(180deg,var(--void) 0%,#0a0718 100%);border-top:1px solid rgba(124,92,191,0.12);}
    .footer-inner{max-width:900px;margin:0 auto;padding:44px 40px 28px;}
    .footer-top{display:flex;align-items:flex-start;justify-content:space-between;gap:32px;margin-bottom:32px;flex-wrap:wrap;}
    .footer-brand{display:flex;flex-direction:column;gap:6px;}
    .footer-logo{font-family:'Cinzel Decorative',serif;font-size:1rem;color:rgba(255,232,163,0.5);letter-spacing:0.08em;}
    .footer-tagline{font-size:0.79rem;font-style:italic;color:rgba(232,213,176,0.19);line-height:1.65;max-width:240px;margin-top:4px;}
    .footer-nav{display:flex;gap:16px;flex-wrap:wrap;align-items:center;padding-top:4px;}
    .footer-nav a{color:rgba(232,213,176,0.2);text-decoration:none;font-size:0.73rem;letter-spacing:0.14em;text-transform:uppercase;transition:color 0.3s;cursor:pointer;}
    .footer-nav a:hover{color:rgba(232,213,176,0.52);}
    .footer-divider{height:1px;background:linear-gradient(90deg,transparent,rgba(124,92,191,0.15),transparent);margin-bottom:18px;}
    .footer-bottom{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;}
    .footer-credits{font-size:0.73rem;color:rgba(232,213,176,0.2);line-height:1.6;}
    .footer-credits a{color:rgba(124,92,191,0.48);text-decoration:none;transition:color 0.3s;}
    .footer-credits a:hover{color:rgba(124,92,191,0.82);}
    .footer-copy{font-size:0.68rem;color:rgba(232,213,176,0.12);letter-spacing:0.04em;}
    @media(max-width:600px){
      .footer-top{flex-direction:column;}
      .footer-bottom{flex-direction:column;align-items:flex-start;}
      .footer-inner{padding:32px 24px 22px;}
    }
  `}</style>
);

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const STORIES = [
  {
    icon:"🌙",
    tag:"Lazy Tale",
    title:"The Cloud Who Refused to Rain",
    desc:"A soft cloud drifted above the sleepy forest, too cozy to release its silver drops until a drowsy fox whispered a lullaby...",
    full:`A soft cloud named Cumulus Grey drifted above the Drowsy Valley, trailing a hem of silver mist across the tops of the oak trees. For three whole weeks he had been meaning to rain.

Every morning the flowers below looked up at him with their hopeful, petal-rimmed faces. Every morning Cumulus Grey looked back at them, felt something like guilt, and floated two miles east to avoid the conversation.

"He's coming," the rabbits told each other. "Any day now."

But Cumulus Grey was comfortable. He had arranged himself into the exact shape of a large, contented pillow, and the late afternoon sun was doing something rather beautiful to his edges, turning them the color of warm honey.

Then the fox appeared.

She climbed to the top of the tallest hill at dusk — not to ask anything, not to demand. She simply sat down, looked up at the cloud, and began to sing. It was the oldest kind of song: slow, meandering, full of long pauses that meant more than the notes. A song about rivers remembering where they came from. About rain that knew, without being told, where it was needed.

Cumulus Grey felt something loosen inside him.

Not guilt, exactly. More like recognition.

He drifted back over the valley. He let go — gently, the way you exhale after holding your breath too long. The rain fell soft as breath, warm as something remembered. The flowers opened. The creek found its voice again.

The fox curled under a mushroom and slept.

Cumulus Grey, finally empty, drifted into the arms of the moon and slept for a hundred years. When he woke, the valley had named a river after him.`
  },
  {
    icon:"🌙",
    tag:"Lazy Tale",
    title:"The Sloth Who Dreamed of Dreaming",
    desc:"Esmeralda moved four centimeters per hour and spent eighteen hours asleep. She wanted one thing more: to dream inside her dreams...",
    full:`Esmeralda the three-toed sloth had, in the estimation of most other creatures in the cloud forest, achieved the perfect life. She spent approximately eighteen hours per day asleep, four hours eating, and the remaining two hours moving from one branch to another at a pace that made the surrounding vegetation look hurried by comparison.

And yet Esmeralda had a philosophical problem.

She wanted to dream within her dreams.

Not because she was unsatisfied — she was the most satisfied creature in the forest, possibly in the hemisphere. But she had a specific intellectual curiosity: she wanted to know what her dreams dreamed about.

"That's an infinite regress," said the tree frog who lived on the branch below. The frog had strong opinions and a voice three times too large for its body. "You'd fall in and never come out."

"Dangerous," said Esmeralda, "is relative. I move four centimeters per hour. My entire life exists inside what other creatures would call relative."

The frog climbed two branches higher, which was its way of conceding a point.

That evening, Esmeralda did what sloths do when confronted with interesting problems: she slept. She released the wanting entirely — the wanting was the door, and wanting the door open too urgently jams it.

She dreamed of a forest exactly like this one, and in that forest was a sloth exactly like herself, upside down on a cecropia branch in the specific stillness that is her species' native state.

And that sloth was dreaming.

She looked through the dream as through a window: another forest, another sloth, smaller, greener, in the perfect posture of an ancient and continuing contentment.

It was dreams all the way down.

Esmeralda woke in the morning with the satisfaction of a confirmed hypothesis. She moved three centimeters to the left. She ate a leaf. It was an excellent day.`
  },
  {
    icon:"🪐",
    tag:"Night Tale",
    title:"The Astronomer Who Mapped the Inner Sky",
    desc:"Dr. Malachite had spent forty years mapping the outer dark. On her sixty-eighth birthday, she turned the instruments around...",
    full:`For forty years, Dr. Irene Malachite had mapped the outer dark: the movements of bodies too distant to know they were being tracked, the slow choreography of things that would still be dancing long after anyone was around to watch.

She was good at it. Famous for it, in the small world where such fame means something.

On the night of her sixty-eighth birthday, alone in the observatory with a glass of warm wine, she turned the instruments around.

Not literally — you can't point a radio telescope at a human skull and expect cooperation. But she began with the same methodical patience she'd applied to stars: to study the interior astronomy. What happened in the mind when the lights went out. What formed there, what orbited what, what burned.

She'd found an old paper in a colleague's estate — handwritten, undated, describing bioelectric emissions during dream-states that were structurally similar to certain stellar phenomena. The paper had been filed under "unverified." She found this interesting rather than discouraging.

She spent two years building instruments sensitive enough to catch something at the very edge of measurement. Her graduate students worried. Her peers asked careful questions. She continued with the composure of someone who has decided that reputation is a thing you maintain until it becomes a cage.

The first night the instruments responded, she looked at the data for a long time before she looked away.

It was not starlight. But it was structured. It had depth, movement, the quality of something navigable. It looked, she wrote in her private journal, like the outer sky translated into a different key.

She mapped it for five years and found that the inner and outer skies shared certain patterns. As though the same hand had designed both. As though the universe was a mind thinking about itself, and we were how it did that.

She wrote this in her journal and went to bed and dreamed of light from every direction.`
  },
  {
    icon:"🌊",
    tag:"Night Tale",
    title:"The Tide That Comes Only for Sleepers",
    desc:"The fishermen called it the midnight tide. It came three nights before each new moon. It took nothing you needed. It left nothing you didn't...",
    full:`The fishermen of the old coast town had a saying, passed down through five generations without modification: the midnight tide takes nothing you need and leaves nothing you don't.

In five generations, no one had found it to be wrong.

The tide appeared only to those dreaming within reach of the water. It moved in one direction: toward the land. It never pulled back. What it brought, it intended to bring.

To the fisherman who had been carrying a two-year anger at his brother — the tide brought the sensation of something loosening in salt water. Not gone. Reduced. The knot made slack. He woke not knowing why he felt different, only that he did.

To the girl who had been holding her fear of the future in her chest like a stone — the tide brought the smell of the sea after a storm, the smell of power that has exhausted itself and left behind a clean that wouldn't have been possible before the storm.

To the old woman in the white house at the head of the breakwater, who had been waking every night at three for twelve years to hold the absence of her husband — the tide brought him. Not as a ghost. Just as a warmth and a weight in the dark beside her, entirely himself, entirely present for the duration of her need.

She woke with her hand extended. She held it there for a moment in the air where the warmth had been.

Then she made coffee and watched the ordinary sea through the kitchen window, doing its ordinary morning things.

The tide, she thought, for the thousandth time, takes nothing you need. She was, as every morning, grateful.`
  },
  {
    icon:"🎶",
    tag:"Dream Story",
    title:"The Lullaby at the End of the Universe",
    desc:"In the oldest light in the universe, they found a pattern. It was, structurally, unmistakably, a lullaby...",
    full:`The cosmologists had not expected to find it there.

They had been studying the cosmic microwave background — the oldest light in existence, the faint thermal echo of the universe's beginning, cooled over fourteen billion years from an unimaginable heat to a whisper detectable only by instruments of extraordinary sensitivity.

What they found was a pattern. Not noise, not artifact. A pattern. Rhythmic, structured, with the quality of something intentional.

The lead researcher, Dr. Chen, spent six months not telling anyone. She was not protecting a discovery. She was trying to find a way to say it.

What the pattern resembled, structurally, was a lullaby.

Not in frequencies any ear could hear — the oscillations spanned billions of light-years. But in proportion. In the mathematical relationship of its rises and falls. In the specific ratio of tension and release that every culture in every documented human civilization had independently arrived at as the arrangement of sound most conducive to calming a distressed or frightened mind.

She called her colleague Yusuf. He came and looked at the data for two hours.

Then he sat on the floor of the lab.

"It could be a coincidence," he said. "It could be," she said. "Or," he said, "the universe has always been trying to get us to sleep."

She kept a printout in her desk drawer. The waveform, rendered visible. She looked at it on bad nights. It helped.`
  },
  {
    icon:"🔭",
    tag:"Whimsy",
    title:"The Telescope That Only Looked Inward",
    desc:"It arrived by post, addressed in her own handwriting. The postmark was from a date that hadn't happened yet...",
    full:`It arrived by post in a box addressed in her own handwriting, which was the first unusual thing. The postmark was from a date that had not yet occurred, which was the second.

Inside was a telescope, small enough to hold in one hand, made of dark wood she did not recognize, with a lens at one end that was not glass but something with the optical qualities of very still water on a very still night.

There was a note. In the same handwriting: you know what to do with this.

She tried the obvious application first: pointed it at the night sky. The lens showed nothing — just a gentle absence, as if the telescope had a considered position on looking in that direction and had decided against it.

She turned it around. She looked through the backward end.

She was looking at something spatial: a landscape, seen from altitude, in the particular clarity of very early morning. There were regions she recognized — the well-lit plains of her daily functioning, the city of her social self, denser than she would have predicted.

There were also territories she had never mapped. A mountain range made of compressed sound — the residue of music she had loved and put down and not returned to. A forest so dark it was almost liquid.

And at the center: a light. Small. Steady. Entirely untroubled by the surrounding dark.

She set the telescope on the windowsill. She went to bed. She dreamed of the interior landscape, and it was not frightening.

It was entirely, thoroughly, specifically her own.`
  }
];

const HELP = [
  { icon:"🌀", title:"The Overthinking Loop", tip:"Write your racing thoughts on paper, fold it, slide it under your pillow. Tell yourself: these thoughts can wait until morning." },
  { icon:"😶‍🌫️", title:"Restless Body Syndrome", tip:"Progressive muscle relaxation: curl your toes tight for 5 seconds, release. Work slowly upward through each muscle group until you reach your face." },
  { icon:"🕐", title:"Clock-Watching Anxiety", tip:"Turn your clock away. Time awareness during the night triples insomnia intensity. Trust your body's internal rhythm instead of counting hours." },
  { icon:"💭", title:"Mind That Won't Quiet", tip:"Imagine thoughts as clouds drifting across a dark sky. You don't have to chase them. You don't have to hold them. Just watch them pass." },
  { icon:"🌫️", title:"The 3am Wake-Up", tip:"Stay in bed, keep all lights off, avoid checking your phone. Try the 4-7-8 breathing method: inhale 4, hold 7, exhale 8. Repeat four times." },
  { icon:"🫧", title:"Sunday Night Dread", tip:"Create a gentle Sunday evening ritual: dim the lights two hours early, make herbal tea, do something purely analog — no screens, no planning." },
  { icon:"🌡️", title:"Temperature & Sleep", tip:"Your body needs to drop 1–2°F to fall asleep. Keep the room cool (65–68°F), use layers you can shed. A warm bath paradoxically helps by triggering the drop." },
  { icon:"🎧", title:"Sound & Silence", tip:"Pink noise, brown noise, or gentle rainfall can mask disruptive sounds without overstimulating your mind. Find your frequency and let it carry you." },
];

const BOOKS = [
  { emoji:"📖", type:"Book", title:"The Night Circus", desc:"A black-and-white circus that only appears at night. Pure dark magic and the best kind of slow reading.", link:"https://www.goodreads.com/book/show/9361589" },
  { emoji:"🧩", type:"Game", title:"Alto's Odyssey", desc:"Endless serene snowboarding. Meditative, beautiful, and perfectly paced for the hour before sleep.", link:"#" },
  { emoji:"📚", type:"Book", title:"Piranesi", desc:"Labyrinthine halls, statues, tides. Strange, gorgeous, dreamy. Read it slowly.", link:"https://www.goodreads.com/book/show/50202953" },
  { emoji:"🎮", type:"Game", title:"Journey", desc:"A wordless pilgrimage across vast dunes. Profoundly calming. Probably the quietest game ever made.", link:"#" },
  { emoji:"🌙", type:"Book", title:"The Little Prince", desc:"Timeless, soft, quietly melancholy. A perfect bedtime companion for any age.", link:"https://www.goodreads.com/book/show/157993" },
  { emoji:"🎵", type:"App", title:"Endel", desc:"AI-generated soundscapes tuned to your circadian rhythm. Genuinely effective.", link:"#" },
  { emoji:"📓", type:"Book", title:"Stardust", desc:"Neil Gaiman's fairy tale for grown-ups. Read slowly, like honey. Perfect for late nights.", link:"https://www.goodreads.com/book/show/16793" },
  { emoji:"🌿", type:"App", title:"Calm", desc:"Sleep stories, meditations, and soundscapes. The Matthew McConaughey sleep story genuinely works.", link:"#" },
];

const ACTIVITIES = [
  { icon:"📝", title:"Worry Dump Journal", desc:"Write every anxious thought onto paper. When the page is full, fold it and close it. You're done worrying until morning.", num:"01" },
  { icon:"🕯️", title:"Candlelight Hour", desc:"One hour before bed: no screens, just candlelight. Read, draw, or simply sit. Let your eyes adjust to softness.", num:"02" },
  { icon:"🎨", title:"Blind Contour Sketching", desc:"Draw your hand without looking at the paper. Wonderfully ridiculous and completely absorbs the analytical mind.", num:"03" },
  { icon:"🍵", title:"Moon Milk Ritual", desc:"Warm oat milk, ashwagandha, cinnamon, cardamom, honey. Sip it slowly in the dark. It's ceremony, not just a drink.", num:"04" },
  { icon:"🌿", title:"Body Scan Meditation", desc:"Lie flat, close your eyes, travel your attention slowly from feet to forehead. Take twenty full, unhurried minutes.", num:"05" },
  { icon:"🔮", title:"Dream Intention Setting", desc:"Before sleep, write: 'Tonight I will dream about...' Leave it on your nightstand. See what arrives.", num:"06" },
  { icon:"📖", title:"The Two-Page Rule", desc:"Read exactly two pages of a physical book. Not a chapter — two pages. Then close it. Leaves you wanting more.", num:"07" },
  { icon:"🌬️", title:"4-7-8 Breathing", desc:"Inhale 4 counts, hold 7, exhale 8. Repeat four times. Your nervous system will begin to surrender.", num:"08" },
];

// ─────────────────────────────────────────────
// API HELPERS
// ─────────────────────────────────────────────
async function apiGet(path) {
  const response = await fetch(`${API_BASE}${path}`);
  return response.json();
}

async function apiPost(path, body) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return response.json();
}

// ─────────────────────────────────────────────
// STARFIELD
// ─────────────────────────────────────────────
function StarfieldCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    let raf;

    const resize = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const stars = [...Array(110)].map(() => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: Math.random() * 1.0 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.0018 + 0.0007,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (t) => {
      ctx.clearRect(0, 0, c.width, c.height);

      for (const s of stars) {
        s.alpha = 0.28 + 0.68 * Math.abs(Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,232,163,${s.alpha * 0.72})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="starfield" ref={ref} />;
}

// ─────────────────────────────────────────────
// SVG
// ─────────────────────────────────────────────
function DreamGirlSVG() {
  return (
    <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
      <ellipse cx="110" cy="100" rx="52" ry="62" fill="#1a0f2e"/>
      <ellipse cx="110" cy="170" rx="38" ry="52" fill="#2a1545"/>
      <ellipse cx="110" cy="185" rx="48" ry="38" fill="#1e1035"/>
      <rect x="100" y="128" width="20" height="18" rx="8" fill="#c8a07a"/>
      <ellipse cx="110" cy="115" rx="34" ry="36" fill="#d4aa84"/>
      <circle cx="92" cy="120" r="8" fill="rgba(201,122,160,0.25)"/>
      <circle cx="128" cy="120" r="8" fill="rgba(201,122,160,0.25)"/>
      <path d="M97 112 Q104 108 111 112" stroke="#3a1e5e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M109 112 Q116 108 123 112" stroke="#3a1e5e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <circle cx="110" cy="120" r="2" fill="rgba(100,60,40,0.3)"/>
      <path d="M102 127 Q110 133 118 127" stroke="#a06040" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      <ellipse cx="88" cy="95" rx="22" ry="28" fill="#0d0720"/>
      <ellipse cx="132" cy="95" rx="22" ry="28" fill="#0d0720"/>
      <ellipse cx="110" cy="82" rx="30" ry="20" fill="#0d0720"/>
      <text x="58" y="78" fontSize="12" fill="#ffe8a3" opacity="0.8">✦</text>
      <text x="150" y="72" fontSize="10" fill="#ffe8a3" opacity="0.6">✦</text>
      <circle cx="88" cy="72" r="5" fill="#7c5cbf" opacity="0.6"/>
      <circle cx="88" cy="72" r="3" fill="#e8d5b0" opacity="0.9"/>
      <path d="M134 68 Q142 58 138 50 Q148 54 144 66 Q140 72 134 68Z" fill="#ffe8a3" opacity="0.7"/>
    </svg>
  );
}

function GhostSVG({ size = 40, color = "rgba(255,255,255,0.75)" }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 40 48" fill="none">
      <path d="M8 24 Q8 8 20 8 Q32 8 32 24 L32 46 Q28 42 24 46 Q20 42 16 46 Q12 42 8 46Z" fill={color}/>
      <circle cx="15" cy="22" r="3" fill="rgba(30,10,60,0.6)"/>
      <circle cx="25" cy="22" r="3" fill="rgba(30,10,60,0.6)"/>
      <path d="M15 30 Q20 34 25 30" stroke="rgba(30,10,60,0.5)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

// ─────────────────────────────────────────────
// STORY MODAL
// ─────────────────────────────────────────────
function StoryModal({ story, onClose }) {
  useEffect(() => {
    const h = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", h);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div style={{ textAlign: "center" }}>
          <div className="modal-icon">{story.icon}</div>
          <div className="modal-tag">{story.tag}</div>
          <h2 className="modal-title">{story.title}</h2>
        </div>
        <div className="modal-body">
          {story.full.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CHAT PANEL
// Public room
// usernames are registered in backend
// messages are stored in MySQL and streamed via socket.io
// ─────────────────────────────────────────────
function ChatPanel({ isOpen, onClose, setUnreadCount, addToast }) {
  const [username, setUsername] = useState(localStorage.getItem("chat-username") || "");
  const [nameInput, setNameInput] = useState("");
  const [nameError, setNameError] = useState("");
  const [nameBusy, setNameBusy] = useState(false);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("loading");

  const endRef = useRef(null);
  const isOpenRef = useRef(isOpen);
  const touchStartX = useRef(null);

  isOpenRef.current = isOpen;

  const scrollToBottom = useCallback((smooth = true) => {
    setTimeout(() => {
      endRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    }, 60);
  }, []);

  const fetchMessages = useCallback(async () => {
    try {
      setStatus("loading");
      const data = await apiGet("/messages");

      if (!data.success) {
        setStatus("error");
        return;
      }

      const formatted = (data.messages || []).map((msg) => ({
        id: `db-${msg.id}`,
        type: "user",
        username: msg.username,
        text: msg.message,
        ts: new Date(msg.created_at).getTime(),
      }));

      setMessages(formatted);
      setStatus("ready");
    } catch (error) {
      console.error("Fetch messages error:", error);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  useEffect(() => {
    if (!username) return;
    localStorage.setItem("chat-username", username);
    socket.emit("join_room", username);
  }, [username]);

  useEffect(() => {
    const handleNewMessage = (msg) => {
      const formatted = {
        id: `db-${msg.id}`,
        type: "user",
        username: msg.username,
        text: msg.message,
        ts: new Date(msg.created_at).getTime(),
      };

      setMessages((prev) => {
        const exists = prev.some((m) => m.id === formatted.id);
        if (exists) return prev;

        if (!isOpenRef.current) {
          setUnreadCount((count) => count + 1);
        }

        return [...prev, formatted];
      });

      scrollToBottom();
    };

    const handleSystemMessage = (msg) => {
      const formatted = {
        id: msg.id || `sys-${Date.now()}-${Math.random()}`,
        type: "system",
        text: msg.text,
        ts: new Date(msg.created_at || Date.now()).getTime(),
      };

      setMessages((prev) => [...prev, formatted]);

      if (!isOpenRef.current) {
        setUnreadCount((count) => count + 1);
      }

      scrollToBottom();
    };

    const handleError = (message) => {
      setNameError(message || "Something went wrong.");
      if (addToast) addToast(message || "Something went wrong.", "error");
    };

    socket.on("new_message", handleNewMessage);
    socket.on("system_message", handleSystemMessage);
    socket.on("chat_error", handleError);

    return () => {
      socket.off("new_message", handleNewMessage);
      socket.off("system_message", handleSystemMessage);
      socket.off("chat_error", handleError);
    };
  }, [addToast, scrollToBottom, setUnreadCount]);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      scrollToBottom(false);
    }
  }, [isOpen, messages, scrollToBottom, setUnreadCount]);

  const claimUsername = async () => {
    const cleanName = nameInput.trim();

    if (cleanName.length < 2) {
      setNameError("Needs at least 2 characters.");
      return;
    }

    if (cleanName.length > 20) {
      setNameError("Max 20 characters.");
      return;
    }

    if (!/^[a-zA-Z0-9_.:-]+$/.test(cleanName)) {
      setNameError("Letters, numbers, _ . : - only.");
      return;
    }

    try {
      setNameBusy(true);
      setNameError("");

      const data = await apiPost("/register", { username: cleanName });

      if (!data.success) {
        setNameError(data.message || "Could not register username.");
        setNameBusy(false);
        return;
      }

      setUsername(cleanName);
      setNameInput("");
      setNameBusy(false);
      if (addToast) addToast("Dream name reserved ✦", "success");
    } catch (error) {
      console.error("Register username error:", error);
      setNameError("Server error while registering username.");
      setNameBusy(false);
    }
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || !username || sending) return;

    try {
      setSending(true);

      socket.emit("send_message", {
        username,
        message: text,
      });

      setInput("");
      setSending(false);
    } catch (error) {
      console.error("Send message error:", error);
      setSending(false);
      if (addToast) addToast("Could not send message.", "error");
    }
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    if (e.changedTouches[0].clientX - touchStartX.current > 70) onClose();
    touchStartX.current = null;
  };

  const fmt = (ts) =>
    new Date(ts).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const onlineCount = useMemo(() => {
    const uniqueUsers = new Set(
      messages.filter((m) => m.type === "user").map((m) => m.username)
    );
    return Math.max(1, uniqueUsers.size);
  }, [messages]);

  return (
    <div
      className={`chat-panel${isOpen ? " open" : ""}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="cp-swipe-bar-wrap" onClick={onClose}>
        <div className="cp-swipe-bar" />
      </div>

      <div className="cp-header">
        <div className="cp-header-left">
          <div className="cp-live-dot" />
          <span className="cp-title">Dream Room</span>
        </div>

        <div className="cp-header-right">
          {username && (
            <span className="cp-pill user" title={username}>
              {username}
            </span>
          )}
          <span className="cp-pill online">
            {onlineCount} {onlineCount === 1 ? "soul" : "souls"}
          </span>
          <button className="cp-close" onClick={onClose} title="Close">
            ✕
          </button>
        </div>
      </div>

      {!username ? (
        <div className="cp-setup">
          <div className="cp-setup-moon">🌙</div>
          <h3>Choose Your Dream Name</h3>
          <p>Pick a globally unique name. Once taken, it cannot be used again.</p>

          <input
            className="cp-name-input"
            placeholder="e.g. MidnightOwl, StarDrifter…"
            value={nameInput}
            onChange={(e) => {
              setNameInput(e.target.value);
              setNameError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && claimUsername()}
            maxLength={20}
          />

          {nameError && <div className="cp-name-err">{nameError}</div>}

          <button className="cp-name-btn" onClick={claimUsername} disabled={nameBusy}>
            {nameBusy ? "Checking…" : "✦ Enter the Dream Room"}
          </button>

          <div className="cp-setup-note">
            One public room · messages stored in database · usernames stay reserved
          </div>
        </div>
      ) : (
        <>
          <div className="cp-messages">
            {status === "loading" ? (
              <div className="cp-state">
                <div className="cp-dots">
                  <div className="cp-dot" />
                  <div className="cp-dot" />
                  <div className="cp-dot" />
                </div>
              </div>
            ) : status === "error" ? (
              <div className="cp-state">
                <span style={{ fontSize: "1.8rem" }}>🌑</span>
                Could not load the Dream Room.
              </div>
            ) : messages.length === 0 ? (
              <div className="cp-state">
                <span style={{ fontSize: "1.8rem" }}>🌙</span>
                The Dream Room is quiet.
                <br />
                Be the first to whisper.
              </div>
            ) : (
              messages.map((msg) => {
                if (msg.type === "system") {
                  return (
                    <div key={msg.id} className="cp-sys">
                      {msg.text}
                    </div>
                  );
                }

                const own = msg.username === username;

                return (
                  <div key={msg.id} className={`cp-msg ${own ? "own" : "other"}`}>
                    <div className="cp-msg-name">{msg.username}</div>
                    <div className="cp-bubble">{msg.text}</div>
                    <div className="cp-msg-time">{fmt(msg.ts)}</div>
                  </div>
                );
              })
            )}
            <div ref={endRef} />
          </div>

          <div className="cp-input-bar">
            <div className="cp-input-row">
              <textarea
                className="cp-input"
                placeholder="Whisper something into the dark…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                rows={1}
                maxLength={400}
              />
              <button
                className="cp-send"
                onClick={sendMessage}
                disabled={!input.trim() || sending}
              >
                {sending ? "…" : "↑"}
              </button>
            </div>
            <div className="cp-hint">Enter to send · Shift+Enter for new line</div>
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// TOASTS
// ─────────────────────────────────────────────
function Toasts({ toasts }) {
  return (
    <div className="toast-wrap">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function Dreamworld() {
  const [scrolled, setScrolled] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });

  const [chatOpen, setChatOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  const [toasts, setToasts] = useState([]);
  const [activeStory, setActiveStory] = useState(null);
  const [mobMenu, setMobMenu] = useState(false);
  const [bookFilter, setBookFilter] = useState("All");

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [formLoading, setFormLoading] = useState(false);
  const [formDone, setFormDone] = useState(false);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 3200);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    let ticking = false;

    const fn = (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setCursor({ x: e.clientX, y: e.clientY });
          setTimeout(() => setTrail({ x: e.clientX, y: e.clientY }), 80);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobMenu(false);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "A name is required, even a dream one.";
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) {
      e.email = "A valid email is needed.";
    }
    if (!form.message.trim() || form.message.length < 10) {
      e.message = "Tell us a little more — at least 10 characters.";
    }
    if (form.message.length > 500) {
      e.message = "Max 500 characters.";
    }
    return e;
  };

  const submitForm = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setFormErrors(e);
      return;
    }

    setFormLoading(true);

    try {
      // You can later replace this with a real API endpoint.
      const payload = {
        ...form,
        id: `contact-${Date.now()}`,
        sentAt: new Date().toISOString(),
      };

      console.log("Contact payload:", payload);

      setFormDone(true);
      addToast("Your dream has been received ✦", "success");
    } catch {
      addToast("Something stirred in the dark. Try again.", "error");
    }

    setFormLoading(false);
  };

  const navItems = ["Home", "Stories", "Sleep Help", "Books", "Activities", "Contact"];
  const bookTypes = ["All", "Book", "Game", "App"];
  const filteredBooks = bookFilter === "All" ? BOOKS : BOOKS.filter((b) => b.type === bookFilter);

  const subjects = [
    "Just saying hello",
    "Story idea",
    "Sleep question",
    "Book or game suggestion",
    "Something else entirely",
  ];

  const CHAR_MAX = 500;

  return (
    <>
      <GlobalStyles />
      <StarfieldCanvas />

      <div className="cursor" style={{ left: cursor.x, top: cursor.y }} />
      <div className="cursor-trail" style={{ left: trail.x, top: trail.y }} />

      {activeStory && <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />}

      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <button className="nav-logo" onClick={() => scrollTo("home")}>
          ✦ Noctua
        </button>

        <ul className={`nav-links${mobMenu ? " open" : ""}`}>
          {navItems.map((l) => (
            <li key={l}>
              <a onClick={() => scrollTo(l.toLowerCase().replace(/ /g, "-"))}>{l}</a>
            </li>
          ))}
          <li>
            <a
              className={`nav-chat-btn${chatOpen ? " active" : ""}`}
              onClick={() => {
                setChatOpen((v) => !v);
                setMobMenu(false);
              }}
            >
              💬 Dream Room
            </a>
          </li>
        </ul>

        <button className="nav-mob-btn" onClick={() => setMobMenu((v) => !v)}>
          ☰
        </button>
      </nav>

      <section id="home" className="home">
        <div className="home-bg" />
        <div className="big-moon">
          <div className="moon-crater" style={{ width:18, height:18, top:30, left:40 }} />
          <div className="moon-crater" style={{ width:10, height:10, top:80, left:110 }} />
          <div className="moon-crater" style={{ width:14, height:14, top:120, left:60 }} />
        </div>

        <div className="cloud cloud-1" />
        <div className="cloud cloud-2" />
        <div className="ghost ghost-1"><GhostSVG size={38} color="rgba(200,180,255,0.6)" /></div>
        <div className="ghost ghost-2"><GhostSVG size={28} color="rgba(180,220,255,0.5)" /></div>
        <div className="ghost ghost-3"><GhostSVG size={22} color="rgba(255,200,220,0.45)" /></div>

        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="fstar"
            style={{
              left: `${8 + i * 7.5}%`,
              top: `${10 + (i % 5) * 18}%`,
              animationDuration: `${2 + (i % 3)}s`,
              animationDelay: `${i * 0.35}s`,
              fontSize: `${0.6 + (i % 4) * 0.25}rem`,
            }}
          >
            ✦
          </div>
        ))}

        <div className="home-content">
          <div className="home-eyebrow">~ a sanctuary for night souls ~</div>
          <h1 className="home-title">
            Where Dreams
            <br />
            Begin at Dusk
          </h1>
          <p className="home-sub">
            Step into a dark, whimsical realm of bedtime stories, sleep wisdom, and moonlit rituals — crafted for those who belong to the night.
          </p>
          <a
            className="home-cta"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("stories");
            }}
          >
            <span>✦</span> Enter the Dream
          </a>
        </div>

        <div className="girl-scene">
          <div className="dream-girl">
            <DreamGirlSVG />
          </div>
        </div>
      </section>

      <div className="sep" />

      <section id="stories" style={{ background:"linear-gradient(180deg,var(--void) 0%,#0d0820 50%,var(--void) 100%)" }}>
        <div style={{ position:"absolute", inset:0, zIndex:0, background:"radial-gradient(ellipse 70% 50% at 80% 50%,rgba(124,92,191,0.07),transparent 70%)" }} />
        <div className="sw">
          <div className="reveal section-header">
            <div className="s-eye" style={{ color:"var(--glow)" }}>🌙 Whispered Tales</div>
            <h2 className="s-title">Bedtime Stories</h2>
            <p className="s-desc">
              Stories so slow and soft they make your eyelids heavy. Strange little worlds to get lost in before the dark takes you.
            </p>
          </div>

          <div className="stories-grid">
            {STORIES.map((s, i) => (
              <div
                className="story-card reveal"
                key={i}
                style={{ transitionDelay: `${i * 0.07}s` }}
                onClick={() => setActiveStory(s)}
              >
                <span className="story-icon">{s.icon}</span>
                <div className="story-tag">{s.tag}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div style={{ marginTop:14, fontSize:"0.75rem", color:"rgba(124,92,191,0.55)", letterSpacing:"0.1em", textTransform:"uppercase" }}>
                  Read story →
                </div>
                <div className="story-glow" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      <section id="sleep-help" style={{ background:"linear-gradient(180deg,var(--void) 0%,#090616 50%,var(--void) 100%)" }}>
        <div style={{ position:"absolute", inset:0, zIndex:0, background:"radial-gradient(ellipse 70% 50% at 20% 50%,rgba(124,92,191,0.08),transparent 70%)" }} />
        <div className="sw">
          <div className="reveal section-header">
            <div className="s-eye" style={{ color:"var(--glow)" }}>🌿 Night Remedies</div>
            <h2 className="s-title">Sleep Help</h2>
            <p className="s-desc">
              For the nights when sleep refuses to come. Gentle wisdom for restless minds, tired bodies, and souls that can't quite let the day go.
            </p>
          </div>

          <div className="help-grid">
            {HELP.map((h, i) => (
              <div className="help-card reveal" key={i} style={{ transitionDelay: `${i * 0.07}s` }}>
                <div className="help-icon">{h.icon}</div>
                <h3>{h.title}</h3>
                <div className="help-tip">
                  <span style={{ color:"var(--glow)", fontSize:"1rem", flexShrink:0, marginTop:2 }}>✦</span>
                  <p>{h.tip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      <section id="books" style={{ background:"linear-gradient(180deg,var(--void) 0%,#0a0718 50%,var(--void) 100%)" }}>
        <div style={{ position:"absolute", inset:0, zIndex:0, background:"radial-gradient(ellipse 70% 50% at 60% 40%,rgba(201,122,160,0.07),transparent 70%)" }} />
        <div className="sw">
          <div className="reveal section-header">
            <div className="s-eye" style={{ color:"var(--rose)" }}>📚 The Night Shelf</div>
            <h2 className="s-title">Books & Games</h2>
            <p className="s-desc">
              Curated for slow evenings: books that feel like falling, games that feel like floating, apps that feel like forgetting.
            </p>
          </div>

          <div className="reveal" style={{ display:"flex", gap:10, marginBottom:32, flexWrap:"wrap", justifyContent:"center" }}>
            {bookTypes.map((t) => (
              <button
                key={t}
                onClick={() => setBookFilter(t)}
                style={{
                  padding:"6px 18px",
                  borderRadius:20,
                  cursor:"pointer",
                  transition:"all 0.3s",
                  background: bookFilter===t ? "rgba(201,122,160,0.2)" : "rgba(201,122,160,0.05)",
                  border: bookFilter===t ? "1px solid rgba(201,122,160,0.45)" : "1px solid rgba(201,122,160,0.15)",
                  color: bookFilter===t ? "var(--rose)" : "rgba(232,213,176,0.4)",
                  fontFamily:"'Crimson Pro',serif",
                  fontSize:"0.88rem",
                  letterSpacing:"0.08em"
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="shelf reveal">
            {filteredBooks.map((b, i) => (
              <div
                className="shelf-item"
                key={i}
                onClick={() => b.link && b.link !== "#" && window.open(b.link, "_blank")}
              >
                <div className="shelf-emoji">{b.emoji}</div>
                <div className="shelf-type">{b.type}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      <section id="activities" style={{ background:"linear-gradient(180deg,var(--void) 0%,#09061a 50%,var(--void) 100%)" }}>
        <div style={{ position:"absolute", inset:0, zIndex:0, background:"radial-gradient(ellipse 70% 50% at 40% 60%,rgba(255,232,163,0.05),transparent 70%)" }} />
        <div className="sw">
          <div className="reveal section-header">
            <div className="s-eye" style={{ color:"var(--star)" }}>✦ Dusk Rituals</div>
            <h2 className="s-title">Night Activities</h2>
            <p className="s-desc">
              Gentle things to do as the world quiets. Rituals and slow pleasures that ease you toward sleep one soft breath at a time.
            </p>
          </div>

          <div className="activities-grid">
            {ACTIVITIES.map((a, i) => (
              <div className="activity-card reveal" key={i} style={{ transitionDelay:`${i * 0.07}s` }}>
                <div className="activity-num">{a.num}</div>
                <div className="activity-icon">{a.icon}</div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep" />

      <section id="contact" style={{ background:"linear-gradient(180deg,var(--void) 0%,#0b0820 100%)" }}>
        <div className="sw">
          {formDone ? (
            <div style={{ textAlign:"center", padding:"60px 0" }}>
              <div style={{ fontSize:"3rem", marginBottom:20 }}>🌙</div>
              <div style={{ fontFamily:"'Cinzel Decorative',serif", fontSize:"1.2rem", color:"var(--star)", marginBottom:12 }}>
                Your dream has been received
              </div>
              <p style={{ fontStyle:"italic", color:"rgba(232,213,176,0.45)", marginBottom:28 }}>
                Stored safely. We'll whisper back soon.
              </p>
              <button
                onClick={() => {
                  setFormDone(false);
                  setForm({ name:"", email:"", subject:"", message:"" });
                  setFormErrors({});
                }}
                style={{
                  background:"none",
                  border:"1px solid rgba(232,213,176,0.2)",
                  borderRadius:20,
                  color:"rgba(232,213,176,0.4)",
                  padding:"8px 20px",
                  cursor:"pointer",
                  fontFamily:"'Crimson Pro',serif",
                  fontSize:"0.88rem"
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <div className="reveal section-header" style={{ marginBottom:52 }}>
                <div className="s-eye" style={{ color:"var(--glow)" }}>🕯️ Send a Dream</div>
                <h2 className="s-title">Contact</h2>
                <p className="s-desc">
                  Leave a message in the dark. We read every whisper, every wish, every strange little thought that floats in at three in the morning.
                </p>
              </div>

              <div className="contact-inner reveal" style={{ transitionDelay:"0.2s" }}>
                <div className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Your Name</label>
                      <input
                        type="text"
                        placeholder="What do they call you in dreams?"
                        value={form.name}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, name: e.target.value }));
                          setFormErrors((v) => ({ ...v, name: "" }));
                        }}
                      />
                      {formErrors.name && <div className="form-error">{formErrors.name}</div>}
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        placeholder="Where shall we send the moonlight?"
                        value={form.email}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, email: e.target.value }));
                          setFormErrors((v) => ({ ...v, email: "" }));
                        }}
                      />
                      {formErrors.email && <div className="form-error">{formErrors.email}</div>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Subject</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    >
                      <option value="">Choose a reason for wandering here...</option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Your Message</label>
                    <textarea
                      rows={5}
                      placeholder="A thought, a story, a sleepless wonder..."
                      value={form.message}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, message: e.target.value }));
                        setFormErrors((v) => ({ ...v, message: "" }));
                      }}
                    />

                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      {formErrors.message ? (
                        <div className="form-error">{formErrors.message}</div>
                      ) : (
                        <span />
                      )}
                      <div
                        className="char-count"
                        style={{ color: form.message.length > CHAR_MAX ? "#e07a7a" : "rgba(232,213,176,0.3)" }}
                      >
                        {form.message.length}/{CHAR_MAX}
                      </div>
                    </div>
                  </div>

                  <button className="submit-btn" onClick={submitForm} disabled={formLoading}>
                    {formLoading ? "Sending..." : "✦ Send into the Night"}
                  </button>
                </div>

                <p className="contact-note">
                  No newsletters. No noise. Just correspondence between night owls who know how rare a good conversation truly is.
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">✦ Noctua ✦</div>
              <div className="footer-tagline">A dark little corner of the internet, always lit by starlight.</div>
            </div>
            <nav className="footer-nav">
              {navItems.map((l) => (
                <a key={l} onClick={() => scrollTo(l.toLowerCase().replace(/ /g, "-"))}>{l}</a>
              ))}
            </nav>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <div className="footer-credits">
              Designed &amp; developed with ♡ by{" "}
              <a href="mailto:balsaraniyati@gmail.com">Niyati Balsara</a>
              {" · "}
              <a href="mailto:balsaraniyati@gmail.com">balsaraniyati@gmail.com</a>
            </div>
            <div className="footer-copy">© 2026 Noctua by Niyati</div>
          </div>
        </div>
      </footer>

      {!chatOpen && (
        <button className="chat-fab" onClick={() => setChatOpen(true)}>
          💬
          {unread > 0 && <div className="fab-badge">{unread > 9 ? "9+" : unread}</div>}
        </button>
      )}

      <ChatPanel
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        setUnreadCount={setUnread}
        addToast={addToast}
      />

      <Toasts toasts={toasts} />
    </>
  );
}