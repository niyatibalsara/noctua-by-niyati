// ============================================================
// NOCTUA — Complete Dreamworld App  |  Final Production Build
// Fixed: story text centered, complete stories, Sleep Help
// color consistency, global chat room with unique usernames,
// improved footer with credits
// ============================================================

import { useState, useEffect, useRef, useCallback } from "react";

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
      --teal:#3ecfb0; --tealsoft:rgba(62,207,176,0.15);
      --rose:#c97aa0; --rosesoft:rgba(201,122,160,0.15);
      --star:#ffe8a3; --fog:rgba(255,255,255,0.04);
      --border:rgba(232,213,176,0.12);
      --chat-bg:#0b0918;
    }

    *{margin:0;padding:0;box-sizing:border-box;}
    html{scroll-behavior:smooth;}
    body{background:var(--void);color:var(--moon);font-family:'Crimson Pro',Georgia,serif;overflow-x:hidden;cursor:none;}
    ::-webkit-scrollbar{width:4px;}
    ::-webkit-scrollbar-track{background:var(--void);}
    ::-webkit-scrollbar-thumb{background:var(--glow);border-radius:2px;}

    /* CURSOR */
    .cursor{position:fixed;width:18px;height:18px;background:radial-gradient(circle,var(--star) 0%,var(--glow) 60%,transparent 100%);border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:transform 0.1s;mix-blend-mode:screen;}
    .cursor-trail{position:fixed;width:8px;height:8px;background:var(--glow);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);opacity:0.4;transition:all 0.25s ease;mix-blend-mode:screen;}

    /* CANVAS */
    #starfield{position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;}

    /* NAVBAR */
    .navbar{position:fixed;top:0;left:0;right:0;z-index:1000;padding:18px 48px;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(180deg,rgba(7,5,15,0.97) 0%,transparent 100%);backdrop-filter:blur(2px);border-bottom:1px solid var(--border);transition:all 0.4s;}
    .navbar.scrolled{background:rgba(7,5,15,0.96);padding:12px 48px;border-bottom-color:rgba(124,92,191,0.2);}
    .nav-logo{font-family:'Cinzel Decorative',serif;font-size:1.15rem;color:var(--star);letter-spacing:0.04em;text-shadow:0 0 18px rgba(255,232,163,0.5);cursor:pointer;user-select:none;background:none;border:none;}
    .nav-links{display:flex;gap:24px;list-style:none;align-items:center;}
    .nav-links a{font-family:'Crimson Pro',serif;font-size:0.9rem;font-weight:300;letter-spacing:0.12em;color:rgba(232,213,176,0.65);text-decoration:none;text-transform:uppercase;transition:color 0.3s;position:relative;cursor:pointer;}
    .nav-links a::after{content:'';position:absolute;bottom:-3px;left:0;right:0;height:1px;background:var(--glow);transform:scaleX(0);transition:transform 0.3s;transform-origin:center;}
    .nav-links a:hover{color:var(--moon);text-shadow:0 0 12px var(--glow);}
    .nav-links a:hover::after{transform:scaleX(1);}
    .nav-chat-btn{font-family:'Crimson Pro',serif;font-size:0.82rem;letter-spacing:0.1em;color:var(--teal);text-decoration:none;text-transform:uppercase;cursor:pointer;padding:6px 16px;border:1px solid rgba(62,207,176,0.3);border-radius:20px;transition:all 0.3s;background:rgba(62,207,176,0.05);}
    .nav-chat-btn:hover,.nav-chat-btn.active{background:rgba(62,207,176,0.15);border-color:var(--teal);box-shadow:0 0 16px rgba(62,207,176,0.2);}
    .nav-mob-btn{display:none;background:none;border:1px solid var(--border);color:var(--moon);padding:6px 12px;border-radius:8px;cursor:pointer;font-size:1.1rem;}
    @media(max-width:900px){
      .navbar{padding:14px 20px;}
      .nav-links{display:none;}
      .nav-links.open{display:flex;flex-direction:column;position:fixed;top:58px;left:0;right:0;background:rgba(7,5,15,0.98);padding:20px 24px;gap:16px;border-bottom:1px solid var(--border);z-index:999;}
      .nav-mob-btn{display:block;}
    }

    /* SECTION COMMON */
    section{position:relative;overflow:hidden;}
    .sw{position:relative;z-index:1;padding:100px 64px;}
    @media(max-width:768px){.sw{padding:80px 24px;}}
    .s-eye{font-family:'Shadows Into Light',cursive;font-size:0.95rem;letter-spacing:0.25em;text-transform:uppercase;margin-bottom:10px;}
    .s-title{font-family:'Cinzel Decorative',serif;font-size:clamp(1.8rem,4vw,3rem);line-height:1.2;margin-bottom:16px;color:var(--moonsoft);}
    .s-desc{font-size:1.1rem;font-weight:300;font-style:italic;color:rgba(232,213,176,0.6);max-width:520px;line-height:1.75;margin-bottom:56px;}
    .sep{height:1px;background:linear-gradient(90deg,transparent,rgba(124,92,191,0.3),rgba(62,207,176,0.2),transparent);}
    .reveal{opacity:0;transform:translateY(28px);transition:opacity 0.8s ease,transform 0.8s ease;}
    .reveal.visible{opacity:1;transform:translateY(0);}

    /* HOME */
    .home{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;z-index:1;padding:120px 40px 80px;text-align:center;}
    .home-bg{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(124,92,191,0.18) 0%,transparent 70%),radial-gradient(ellipse 60% 80% at 20% 100%,rgba(62,207,176,0.08) 0%,transparent 60%),radial-gradient(ellipse 50% 60% at 80% 80%,rgba(201,122,160,0.07) 0%,transparent 60%);z-index:0;}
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

    /* ── STORIES ── */
    /* story card text is CENTER-ALIGNED as requested */
    .stories{background:linear-gradient(180deg,var(--void) 0%,#0d0820 50%,var(--void) 100%);}
    .stories::before{content:'';position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse 70% 50% at 80% 50%,rgba(124,92,191,0.07),transparent 70%);}
    .stories-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:28px;}
    .story-card{position:relative;background:linear-gradient(135deg,rgba(124,92,191,0.08),rgba(15,10,30,0.8));border:1px solid var(--border);border-radius:20px;padding:32px 28px;cursor:pointer;transition:all 0.4s;overflow:hidden;text-align:center;}
    .story-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(124,92,191,0.12),transparent);opacity:0;transition:opacity 0.4s;border-radius:inherit;}
    .story-card:hover{transform:translateY(-6px);border-color:rgba(124,92,191,0.4);box-shadow:0 20px 60px rgba(124,92,191,0.15);}
    .story-card:hover::before{opacity:1;}
    .story-icon{font-size:2.5rem;margin-bottom:16px;display:block;}
    .story-tag{display:inline-block;padding:3px 12px;background:rgba(124,92,191,0.2);border:1px solid rgba(124,92,191,0.3);border-radius:20px;font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--glow);margin-bottom:14px;}
    .story-card h3{font-family:'Cinzel Decorative',serif;font-size:1.05rem;color:var(--moon);margin-bottom:12px;line-height:1.3;}
    .story-card p{font-size:0.95rem;color:rgba(232,213,176,0.55);line-height:1.75;font-style:italic;text-align:center;}
    .story-glow{position:absolute;bottom:-20px;right:-20px;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle,rgba(124,92,191,0.25),transparent 70%);transition:all 0.4s;}
    .story-card:hover .story-glow{width:150px;height:150px;bottom:-30px;right:-30px;}

    /* STORY MODAL */
    .modal-overlay{position:fixed;inset:0;background:rgba(7,5,15,0.88);z-index:2000;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(10px);animation:fadeIn 0.3s ease;}
    @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
    .modal-box{background:linear-gradient(160deg,#110c22,#0d0820);border:1px solid rgba(124,92,191,0.3);border-radius:24px;padding:48px 44px;max-width:680px;width:100%;max-height:82vh;overflow-y:auto;position:relative;animation:slideUp 0.35s ease;scrollbar-width:thin;scrollbar-color:var(--glow) transparent;}
    @keyframes slideUp{from{transform:translateY(30px);opacity:0;}to{transform:translateY(0);opacity:1;}}
    .modal-box::-webkit-scrollbar{width:3px;}
    .modal-box::-webkit-scrollbar-thumb{background:var(--glow);border-radius:3px;}
    .modal-close{position:absolute;top:16px;right:20px;background:none;border:none;color:rgba(232,213,176,0.4);font-size:1.4rem;cursor:pointer;transition:color 0.2s;z-index:10;}
    .modal-close:hover{color:var(--moon);}
    .modal-tag{display:inline-block;padding:3px 12px;background:rgba(124,92,191,0.2);border:1px solid rgba(124,92,191,0.3);border-radius:20px;font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--glow);margin-bottom:16px;}
    .modal-icon{font-size:3rem;margin-bottom:16px;}
    .modal-title{font-family:'Cinzel Decorative',serif;font-size:1.4rem;color:var(--moon);margin-bottom:24px;line-height:1.3;text-align:center;}
    /* Story body paragraphs are centered as requested */
    .modal-body{font-size:1.05rem;color:rgba(232,213,176,0.78);line-height:1.95;font-style:italic;text-align:center;}
    .modal-body p{margin-bottom:1.4em;}
    .modal-body p:last-child{margin-bottom:0;}

    /* ── SLEEP HELP — colors unified with purple/glow theme ── */
    .sleep-help{background:linear-gradient(180deg,var(--void) 0%,#090616 50%,var(--void) 100%);}
    .sleep-help::before{content:'';position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse 70% 50% at 20% 50%,rgba(124,92,191,0.08),transparent 70%);}
    .help-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px;}
    .help-card{background:linear-gradient(160deg,rgba(124,92,191,0.07),rgba(7,5,15,0.85));border:1px solid rgba(124,92,191,0.14);border-radius:16px;padding:28px 24px;transition:all 0.35s;}
    .help-card:hover{border-color:rgba(124,92,191,0.35);box-shadow:0 10px 40px rgba(124,92,191,0.12);transform:translateY(-3px);}
    .help-icon{font-size:2rem;margin-bottom:14px;}
    .help-card h3{font-family:'Cinzel Decorative',serif;font-size:0.93rem;color:var(--glow);margin-bottom:10px;}
    .help-tip{display:flex;align-items:flex-start;gap:14px;padding:16px 18px;background:rgba(124,92,191,0.06);border-left:2px solid var(--glow);border-radius:0 10px 10px 0;margin-top:12px;font-size:0.87rem;color:rgba(232,213,176,0.62);font-style:italic;line-height:1.65;}

    /* ── BOOKS ── */
    .books-games{background:linear-gradient(180deg,var(--void) 0%,#0a0718 50%,var(--void) 100%);}
    .books-games::before{content:'';position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse 70% 50% at 60% 40%,rgba(201,122,160,0.07),transparent 70%);}
    .shelf{display:flex;flex-wrap:wrap;gap:20px;margin-bottom:48px;}
    .shelf-item{position:relative;background:linear-gradient(160deg,rgba(201,122,160,0.08),rgba(7,5,15,0.85));border:1px solid rgba(201,122,160,0.12);border-radius:14px;padding:22px 20px;flex:1;min-width:190px;max-width:270px;cursor:pointer;transition:all 0.35s;overflow:hidden;}
    .shelf-item:hover{border-color:rgba(201,122,160,0.35);box-shadow:0 10px 40px rgba(201,122,160,0.12);transform:translateY(-4px) rotate(-0.5deg);}
    .shelf-emoji{font-size:2.2rem;margin-bottom:10px;}
    .shelf-type{font-size:0.68rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--rose);margin-bottom:8px;opacity:0.8;}
    .shelf-item h3{font-family:'Cinzel Decorative',serif;font-size:0.88rem;color:var(--moonsoft);line-height:1.35;margin-bottom:8px;}
    .shelf-item p{font-size:0.82rem;color:rgba(232,213,176,0.45);line-height:1.6;font-style:italic;}

    /* ── ACTIVITIES ── */
    .activities{background:linear-gradient(180deg,var(--void) 0%,#09061a 50%,var(--void) 100%);}
    .activities::before{content:'';position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse 70% 50% at 40% 60%,rgba(255,232,163,0.05),transparent 70%);}
    .activities-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;}
    .activity-card{background:linear-gradient(150deg,rgba(255,232,163,0.05),rgba(7,5,15,0.9));border:1px solid rgba(255,232,163,0.1);border-radius:16px;padding:26px 22px;transition:all 0.35s;cursor:default;position:relative;overflow:hidden;}
    .activity-card::after{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--star),transparent);opacity:0;transition:opacity 0.35s;}
    .activity-card:hover{border-color:rgba(255,232,163,0.25);transform:translateY(-3px);box-shadow:0 14px 50px rgba(255,232,163,0.06);}
    .activity-card:hover::after{opacity:1;}
    .activity-num{font-family:'Cinzel Decorative',serif;font-size:2rem;color:rgba(255,232,163,0.1);position:absolute;top:16px;right:18px;line-height:1;}
    .activity-icon{font-size:1.8rem;margin-bottom:12px;}
    .activity-card h3{font-family:'Cinzel Decorative',serif;font-size:0.85rem;color:var(--star);margin-bottom:8px;line-height:1.3;}
    .activity-card p{font-size:0.85rem;color:rgba(232,213,176,0.5);line-height:1.7;font-style:italic;}

    /* BREATHING */
    .breathing-widget{background:linear-gradient(135deg,rgba(124,92,191,0.1),rgba(62,207,176,0.06));border:1px solid rgba(124,92,191,0.2);border-radius:24px;padding:48px 40px;text-align:center;margin-top:48px;}
    .breath-circle{width:100px;height:100px;border-radius:50%;background:radial-gradient(circle,rgba(124,92,191,0.5),rgba(62,207,176,0.3));margin:0 auto 24px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.3s;box-shadow:0 0 30px rgba(124,92,191,0.25);}
    .breath-circle.inhale{animation:breatheIn 4s ease-in-out forwards;}
    .breath-circle.exhale{animation:breatheOut 6s ease-in-out forwards;}
    @keyframes breatheIn{0%{transform:scale(1);box-shadow:0 0 30px rgba(124,92,191,0.25);}100%{transform:scale(1.6);box-shadow:0 0 60px rgba(124,92,191,0.5);}}
    @keyframes breatheOut{0%{transform:scale(1.6);box-shadow:0 0 60px rgba(124,92,191,0.5);}100%{transform:scale(1);box-shadow:0 0 30px rgba(124,92,191,0.25);}}
    .breath-text{font-family:'Cinzel Decorative',serif;font-size:0.85rem;color:var(--glow);letter-spacing:0.15em;margin-top:12px;}

    /* ── CONTACT ── */
    .contact{background:linear-gradient(180deg,var(--void) 0%,#0b0820 100%);}
    .contact-inner{max-width:580px;margin:0 auto;}
    .contact-form{display:flex;flex-direction:column;gap:20px;}
    .form-group{position:relative;}
    .form-group label{display:block;font-size:0.8rem;letter-spacing:0.18em;text-transform:uppercase;color:rgba(232,213,176,0.5);margin-bottom:8px;}
    .form-group input,.form-group textarea,.form-group select{width:100%;background:rgba(124,92,191,0.06);border:1px solid rgba(124,92,191,0.2);border-radius:12px;padding:14px 18px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:1rem;outline:none;transition:all 0.35s;resize:vertical;backdrop-filter:blur(4px);appearance:none;}
    .form-group select option{background:#110c22;color:var(--moon);}
    .form-group input:focus,.form-group textarea:focus,.form-group select:focus{border-color:var(--glow);background:rgba(124,92,191,0.1);box-shadow:0 0 20px rgba(124,92,191,0.15);}
    .form-group input::placeholder,.form-group textarea::placeholder{color:rgba(232,213,176,0.25);font-style:italic;}
    .form-row{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
    @media(max-width:600px){.form-row{grid-template-columns:1fr;}}
    .submit-btn{align-self:flex-start;padding:14px 40px;background:linear-gradient(135deg,rgba(124,92,191,0.3),rgba(62,207,176,0.2));border:1px solid rgba(124,92,191,0.4);border-radius:40px;color:var(--moon);font-family:'Cinzel Decorative',serif;font-size:0.85rem;cursor:pointer;letter-spacing:0.1em;transition:all 0.35s;}
    .submit-btn:hover{background:linear-gradient(135deg,rgba(124,92,191,0.5),rgba(62,207,176,0.35));box-shadow:0 0 30px rgba(124,92,191,0.3);transform:translateY(-2px);}
    .submit-btn:disabled{opacity:0.5;cursor:not-allowed;transform:none;}
    .contact-note{text-align:center;margin-top:28px;font-size:0.9rem;font-style:italic;color:rgba(232,213,176,0.35);line-height:1.7;}
    .char-count{font-size:0.75rem;color:rgba(232,213,176,0.3);text-align:right;margin-top:4px;}
    .form-error{font-size:0.78rem;color:#e07a7a;margin-top:4px;font-style:italic;}

    /* ── GLOBAL CHAT PANEL ── */
    .chat-panel{position:fixed;right:0;top:0;bottom:0;width:400px;background:var(--chat-bg);border-left:1px solid rgba(124,92,191,0.18);z-index:900;display:flex;flex-direction:column;transform:translateX(100%);transition:transform 0.45s cubic-bezier(0.22,1,0.36,1);box-shadow:-20px 0 60px rgba(0,0,0,0.6);}
    .chat-panel.open{transform:translateX(0);}
    @media(max-width:768px){.chat-panel{width:100%;}}
    .chat-header{padding:20px 20px 16px;border-bottom:1px solid rgba(124,92,191,0.14);background:linear-gradient(180deg,rgba(11,9,24,0.98),transparent);position:relative;flex-shrink:0;}
    .chat-header-title{font-family:'Cinzel Decorative',serif;font-size:1rem;color:var(--glow);margin-bottom:4px;display:flex;align-items:center;gap:8px;}
    .chat-header-sub{font-size:0.78rem;color:rgba(232,213,176,0.35);font-style:italic;}
    .online-dot{width:8px;height:8px;border-radius:50%;background:var(--glow);box-shadow:0 0 8px var(--glow);animation:dotPulse 2s ease-in-out infinite;flex-shrink:0;}
    @keyframes dotPulse{0%,100%{opacity:1;}50%{opacity:0.4;}}
    .chat-close{position:absolute;top:16px;right:16px;background:none;border:none;color:rgba(232,213,176,0.4);font-size:1.3rem;cursor:pointer;transition:color 0.2s;}
    .chat-close:hover{color:var(--moon);}
    .online-count{font-size:0.7rem;color:rgba(232,213,176,0.25);margin-top:2px;font-style:italic;}

    /* username setup */
    .username-setup{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 24px;text-align:center;gap:18px;}
    .username-setup h3{font-family:'Cinzel Decorative',serif;font-size:1rem;color:var(--glow);}
    .username-setup p{font-size:0.88rem;color:rgba(232,213,176,0.45);font-style:italic;line-height:1.6;max-width:280px;}
    .username-input{width:100%;background:rgba(124,92,191,0.06);border:1px solid rgba(124,92,191,0.25);border-radius:12px;padding:12px 16px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:1rem;outline:none;transition:all 0.3s;text-align:center;}
    .username-input:focus{border-color:rgba(124,92,191,0.55);box-shadow:0 0 16px rgba(124,92,191,0.14);}
    .username-input::placeholder{color:rgba(232,213,176,0.22);font-style:italic;}
    .username-btn{padding:10px 28px;background:linear-gradient(135deg,rgba(124,92,191,0.28),rgba(62,207,176,0.14));border:1px solid rgba(124,92,191,0.4);border-radius:24px;color:var(--moon);font-family:'Cinzel Decorative',serif;font-size:0.82rem;cursor:pointer;letter-spacing:0.08em;transition:all 0.3s;}
    .username-btn:hover{background:linear-gradient(135deg,rgba(124,92,191,0.45),rgba(62,207,176,0.28));box-shadow:0 0 20px rgba(124,92,191,0.24);}
    .username-btn:disabled{opacity:0.5;cursor:not-allowed;}
    .username-error{font-size:0.78rem;color:#e07a7a;font-style:italic;}

    /* messages */
    .chat-messages{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;}
    .chat-messages::-webkit-scrollbar{width:3px;}
    .chat-messages::-webkit-scrollbar-thumb{background:rgba(124,92,191,0.4);border-radius:3px;}
    .chat-msg{display:flex;flex-direction:column;gap:4px;max-width:88%;}
    .chat-msg.own{align-self:flex-end;align-items:flex-end;}
    .chat-msg.other{align-self:flex-start;align-items:flex-start;}
    .chat-msg-name{font-size:0.7rem;letter-spacing:0.1em;color:rgba(232,213,176,0.4);text-transform:uppercase;}
    .chat-msg.own .chat-msg-name{color:rgba(124,92,191,0.6);}
    .chat-bubble{padding:10px 14px;border-radius:16px;font-size:0.92rem;line-height:1.55;word-break:break-word;}
    .chat-msg.own .chat-bubble{background:linear-gradient(135deg,rgba(124,92,191,0.2),rgba(124,92,191,0.1));border:1px solid rgba(124,92,191,0.25);color:rgba(232,213,176,0.9);border-radius:16px 16px 4px 16px;}
    .chat-msg.other .chat-bubble{background:linear-gradient(135deg,rgba(62,207,176,0.08),rgba(62,207,176,0.04));border:1px solid rgba(62,207,176,0.14);color:rgba(232,213,176,0.8);border-radius:16px 16px 16px 4px;}
    .chat-msg-time{font-size:0.65rem;color:rgba(232,213,176,0.22);}
    .chat-sys-msg{text-align:center;font-size:0.74rem;font-style:italic;color:rgba(232,213,176,0.22);padding:2px 0;}

    /* input area */
    .chat-input-area{padding:16px;border-top:1px solid rgba(124,92,191,0.12);background:rgba(11,9,24,0.8);flex-shrink:0;}
    .chat-input-row{display:flex;gap:10px;align-items:flex-end;}
    .chat-input{flex:1;background:rgba(124,92,191,0.06);border:1px solid rgba(124,92,191,0.2);border-radius:12px;padding:10px 14px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:0.95rem;outline:none;resize:none;transition:all 0.3s;min-height:42px;max-height:100px;overflow-y:auto;}
    .chat-input:focus{border-color:rgba(124,92,191,0.45);background:rgba(124,92,191,0.09);box-shadow:0 0 14px rgba(124,92,191,0.1);}
    .chat-input::placeholder{color:rgba(232,213,176,0.2);font-style:italic;}
    .chat-send-btn{width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,rgba(124,92,191,0.28),rgba(124,92,191,0.14));border:1px solid rgba(124,92,191,0.35);color:var(--glow);font-size:1.1rem;cursor:pointer;transition:all 0.3s;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
    .chat-send-btn:hover{background:linear-gradient(135deg,rgba(124,92,191,0.45),rgba(124,92,191,0.25));box-shadow:0 0 16px rgba(124,92,191,0.25);}
    .chat-send-btn:disabled{opacity:0.4;cursor:not-allowed;}
    .chat-loading{display:flex;gap:4px;align-items:center;padding:10px 14px;}
    .chat-ld{width:6px;height:6px;border-radius:50%;background:rgba(124,92,191,0.5);animation:ldBounce 1.2s ease-in-out infinite;}
    .chat-ld:nth-child(2){animation-delay:0.2s;}
    .chat-ld:nth-child(3){animation-delay:0.4s;}
    @keyframes ldBounce{0%,80%,100%{transform:scale(0.7);opacity:0.4;}40%{transform:scale(1);opacity:1;}}
    .chat-empty{text-align:center;padding:40px 16px;color:rgba(232,213,176,0.22);font-style:italic;font-size:0.88rem;}

    /* CHAT FAB */
    .chat-fab{position:fixed;bottom:32px;right:32px;z-index:800;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,rgba(124,92,191,0.32),rgba(124,92,191,0.16));border:1px solid rgba(124,92,191,0.45);color:var(--glow);font-size:1.5rem;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 30px rgba(124,92,191,0.22);transition:all 0.3s;}
    .chat-fab:hover{transform:scale(1.1);box-shadow:0 12px 40px rgba(124,92,191,0.35);}
    .chat-fab-badge{position:absolute;top:-4px;right:-4px;width:18px;height:18px;border-radius:50%;background:var(--rose);font-size:0.65rem;color:white;display:flex;align-items:center;justify-content:center;border:2px solid var(--void);animation:badgePulse 2s ease-in-out infinite;}
    @keyframes badgePulse{0%,100%{box-shadow:0 0 0 0 rgba(201,122,160,0.4);}50%{box-shadow:0 0 0 6px rgba(201,122,160,0);}}

    /* MOOD */
    .mood-tracker{background:linear-gradient(135deg,rgba(255,232,163,0.06),rgba(124,92,191,0.06));border:1px solid rgba(255,232,163,0.12);border-radius:20px;padding:32px;margin-top:48px;}
    .mood-tracker h3{font-family:'Cinzel Decorative',serif;font-size:0.95rem;color:var(--star);margin-bottom:8px;}
    .mood-tracker>p{font-size:0.85rem;color:rgba(232,213,176,0.4);font-style:italic;margin-bottom:20px;}
    .mood-emojis{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-bottom:16px;}
    .mood-emoji-btn{font-size:1.8rem;background:none;border:2px solid transparent;border-radius:50%;width:52px;height:52px;cursor:pointer;transition:all 0.3s;display:flex;align-items:center;justify-content:center;}
    .mood-emoji-btn:hover{transform:scale(1.2);border-color:rgba(255,232,163,0.3);}
    .mood-emoji-btn.sel{border-color:var(--star);box-shadow:0 0 16px rgba(255,232,163,0.25);background:rgba(255,232,163,0.06);transform:scale(1.1);}
    .mood-note{width:100%;background:rgba(255,232,163,0.04);border:1px solid rgba(255,232,163,0.1);border-radius:10px;padding:10px 14px;color:var(--moon);font-family:'Crimson Pro',serif;font-size:0.9rem;outline:none;resize:none;transition:all 0.3s;}
    .mood-note:focus{border-color:rgba(255,232,163,0.3);}
    .mood-note::placeholder{color:rgba(232,213,176,0.2);font-style:italic;}
    .mood-save-btn{margin-top:12px;padding:8px 22px;background:rgba(255,232,163,0.1);border:1px solid rgba(255,232,163,0.25);border-radius:20px;color:var(--star);font-family:'Crimson Pro',serif;font-size:0.85rem;cursor:pointer;transition:all 0.3s;letter-spacing:0.08em;}
    .mood-save-btn:hover{background:rgba(255,232,163,0.18);box-shadow:0 0 14px rgba(255,232,163,0.15);}
    .mood-history{margin-top:20px;display:flex;flex-direction:column;gap:8px;max-height:180px;overflow-y:auto;}
    .mood-entry{display:flex;align-items:center;gap:12px;padding:8px 12px;background:rgba(255,232,163,0.04);border-radius:8px;}
    .mood-entry-text{font-size:0.82rem;color:rgba(232,213,176,0.5);font-style:italic;flex:1;}
    .mood-entry-date{font-size:0.7rem;color:rgba(232,213,176,0.25);white-space:nowrap;}

    /* TOAST */
    .toast-wrap{position:fixed;bottom:100px;right:32px;z-index:3000;display:flex;flex-direction:column;gap:10px;pointer-events:none;}
    .toast{padding:12px 20px;border-radius:12px;font-size:0.88rem;font-style:italic;backdrop-filter:blur(8px);border:1px solid;animation:toastIn 0.35s ease,toastOut 0.35s ease 2.8s forwards;}
    .toast.success{background:rgba(124,92,191,0.18);border-color:rgba(124,92,191,0.35);color:var(--glow);}
    .toast.error{background:rgba(201,122,160,0.15);border-color:rgba(201,122,160,0.3);color:var(--rose);}
    @keyframes toastIn{from{transform:translateX(20px);opacity:0;}to{transform:translateX(0);opacity:1;}}
    @keyframes toastOut{from{opacity:1;}to{opacity:0;}}

    /* ── FOOTER ── */
    .footer{text-align:center;padding:48px 24px 36px;border-top:1px solid var(--border);position:relative;z-index:1;background:linear-gradient(180deg,transparent,rgba(124,92,191,0.04));}
    .footer-logo{font-family:'Cinzel Decorative',serif;font-size:1.1rem;color:rgba(255,232,163,0.45);margin-bottom:10px;letter-spacing:0.06em;}
    .footer-tagline{font-size:0.88rem;font-style:italic;color:rgba(232,213,176,0.22);line-height:1.75;margin-bottom:24px;max-width:480px;margin-left:auto;margin-right:auto;}
    .footer-links{display:flex;justify-content:center;gap:20px;flex-wrap:wrap;margin-bottom:28px;}
    .footer-links a{color:rgba(232,213,176,0.22);text-decoration:none;font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;transition:color 0.3s;cursor:pointer;}
    .footer-links a:hover{color:rgba(232,213,176,0.55);}
    .footer-divider{width:160px;height:1px;background:linear-gradient(90deg,transparent,rgba(124,92,191,0.25),transparent);margin:0 auto 20px;}
    .footer-credits{font-size:0.8rem;color:rgba(232,213,176,0.28);line-height:1.75;}
    .footer-credits a{color:rgba(124,92,191,0.55);text-decoration:none;transition:color 0.3s;}
    .footer-credits a:hover{color:rgba(124,92,191,0.9);}
    .footer-copy{margin-top:6px;font-size:0.75rem;color:rgba(232,213,176,0.18);letter-spacing:0.05em;}
  `}</style>
);

// ─────────────────────────────────────────────
// DATA — 40 COMPLETE STORIES
// ─────────────────────────────────────────────
const STORIES = [
  {
    icon:"🌙", tag:"Lazy Tale",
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
    icon:"🌙", tag:"Lazy Tale",
    title:"The Sloth Who Dreamed of Dreaming",
    desc:"Esmeralda moved four centimeters per hour and spent eighteen hours asleep. She wanted one thing more: to dream inside her dreams...",
    full:`Esmeralda the three-toed sloth had, in the estimation of most other creatures in the cloud forest, achieved the perfect life. She spent approximately eighteen hours per day asleep, four hours eating, and the remaining two hours moving from one branch to another at a pace that made the surrounding vegetation look hurried by comparison.

And yet Esmeralda had a philosophical problem.

She wanted to dream within her dreams.

Not because she was unsatisfied — she was the most satisfied creature in the forest, possibly in the hemisphere. But she had a specific intellectual curiosity: she wanted to know what her dreams dreamed about.

"That's an infinite regress," said the tree frog who lived on the branch below. The frog had strong opinions and a voice three times too large for its body. "You'd fall in and never come out."

"Dangerous," said Esmeralda, in the particular cadence of someone who has considered the word from multiple angles over a period of several days, "is relative. I move four centimeters per hour. My entire life exists inside what other creatures would call relative."

The frog climbed two branches higher, which was its way of conceding a point.

That evening, Esmeralda did what sloths do when confronted with interesting problems: she slept. But she did not try to dream. She released the wanting entirely — the wanting was the door, she realized, and wanting the door open too urgently jams it.

She dreamed of a forest exactly like this one, and in that forest was a sloth exactly like herself, upside down on a cecropia branch in the specific stillness that is her species' native state.

And that sloth was dreaming.

She looked through the dream as through a window: another forest, another sloth, smaller, greener, in the perfect posture of an ancient and continuing contentment.

It was dreams all the way down.

Esmeralda woke in the morning with the satisfaction of a confirmed hypothesis. She moved three centimeters to the left. She ate a leaf.

It was an excellent day.`
  },
  {
    icon:"🪐", tag:"Night Tale",
    title:"The Astronomer Who Mapped the Inner Sky",
    desc:"Dr. Malachite had spent forty years mapping the outer dark. On her sixty-eighth birthday, she turned the instruments around...",
    full:`For forty years, Dr. Irene Malachite had mapped the outer dark: the movements of bodies too distant to know they were being tracked, the slow choreography of things that would still be dancing long after anyone was around to watch.

She was good at it. Famous for it, in the small world where such fame means something.

On the night of her sixty-eighth birthday, alone in the observatory with a glass of warm wine, she turned the instruments around.

Not literally — you can't point a radio telescope at a human skull and expect cooperation. But she began with the same methodical patience she'd applied to stars: to study the interior astronomy. What happened in the mind when the lights went out. What formed there, what orbited what, what burned.

She'd found an old paper in a colleague's estate — handwritten, undated, describing bioelectric emissions during dream-states that were structurally similar to certain stellar phenomena. The paper had been filed under "unverified." She found this interesting rather than discouraging.

She spent two years building instruments sensitive enough to catch something at the very edge of measurement. Her graduate students worried. Her peers asked careful questions at conferences. She continued with the composure of someone who has decided that reputation is a thing you maintain until it becomes a cage.

The first night the instruments responded, she looked at the data for a long time before she looked away.

It was not starlight. But it was structured. It had depth, movement, the quality of something navigable. It looked, she wrote in her private journal, like the outer sky translated into a different key.

She mapped it for five years and found — which she told no one, which she believed no one would be ready to hear — that the inner and outer skies shared certain patterns. As though the same hand had designed both. As though the universe was a mind thinking about itself, and we were how it did that.

She wrote this in her journal and went to bed and dreamed of light from every direction.`
  },
  {
    icon:"🌊", tag:"Night Tale",
    title:"The Tide That Comes Only for Sleepers",
    desc:"The fishermen called it the midnight tide. It came three nights before each new moon. It took nothing you needed. It left nothing you didn't...",
    full:`The fishermen of the old coast town had a saying, passed down through five generations without modification: the midnight tide takes nothing you need and leaves nothing you don't.

In five generations, no one had found it to be wrong.

The tide appeared only to those dreaming within reach of the water — actually at the shore, or near enough in their dreams that the distinction dissolved. It moved in one direction: toward the land. It never pulled back. What it brought, it intended to bring.

To the fisherman who had been carrying a two-year anger at his brother — an anger that had become so familiar he had stopped noticing it the way you stop noticing a sound that has been continuous for long enough — the tide brought the sensation of something loosening in salt water. Not gone. Reduced. The knot made slack. He woke not knowing why he felt different, only that he did.

To the girl who had been holding her fear of the future in her chest like a stone she'd agreed to carry — the tide brought the smell of the sea after a storm, which is the smell of power that has exhausted itself and left behind a clean that wouldn't have been possible before the storm.

To the old woman in the white house at the head of the breakwater, who had been waking every night at three for twelve years to lie in the dark and hold the absence of her husband — the tide brought him. Not as a ghost, not requiring any particular belief. Just as a warmth and a weight in the dark beside her, entirely himself, entirely present for the duration of her need.

She woke with her hand extended. She held it there for a moment in the air where the warmth had been.

Then she made coffee and watched the ordinary sea through the kitchen window, doing its ordinary morning things.

The tide, she thought, for the thousandth time, takes nothing you need.

She was, as every morning, grateful.`
  },
  {
    icon:"🎶", tag:"Dream Story",
    title:"The Lullaby at the End of the Universe",
    desc:"In the oldest light in the universe, they found a pattern. It was, structurally, unmistakably, a lullaby. The lead researcher sat on the lab floor for a long time...",
    full:`The cosmologists had not expected to find it there.

They had been studying the cosmic microwave background — the oldest light in existence, the faint thermal echo of the universe's beginning, cooled over fourteen billion years from an unimaginable heat to a whisper detectable only by instruments of extraordinary sensitivity.

What they found, in the data of their most precise survey yet, was a pattern.

Not noise, not artifact. A pattern. Rhythmic, structured, with the quality of something intentional.

The lead researcher, Dr. Chen, spent six months not telling anyone. This was not unusual in her field — premature announcement was a professional hazard — but the silence in this case had a different quality. She was not protecting a discovery. She was trying to find a way to say it.

What the pattern resembled, structurally, was a lullaby.

Not in frequencies any ear could hear — the oscillations spanned billions of light-years, operated on timescales longer than civilization. But in proportion. In the mathematical relationship of its rises and falls. In the specific ratio of tension and release that every culture in every documented human civilization had independently arrived at as the arrangement of sound most conducive to calming a distressed or frightened mind.

She called her colleague Yusuf. He came and looked at the data for two hours.

Then he sat on the floor of the lab.

"It could be a coincidence," he said.

"It could be," she said.

"Or," he said, "the universe has always been trying to get us to sleep."

She thought of every human who had ever hummed to a frightened child. Every culture that had arrived, without instruction, at the same pattern. Perhaps they had not invented it. Perhaps they had heard it.

She kept a printout in her desk drawer. The waveform, rendered visible.

She looked at it on bad nights.

It helped.`
  },
  {
    icon:"🔭", tag:"Whimsy",
    title:"The Telescope That Only Looked Inward",
    desc:"It arrived by post, addressed in her own handwriting. The postmark was from a date that hadn't happened yet. Inside: a telescope with a lens like still water...",
    full:`It arrived by post in a box addressed in her own handwriting, which was the first unusual thing. The postmark was from a date that had not yet occurred, which was the second.

Inside was a telescope, small enough to hold in one hand, made of dark wood she did not recognize, with a lens at one end that was not glass but something with the optical qualities of very still water on a very still night.

There was a note. In the same handwriting: you know what to do with this.

She tried the obvious application first: pointed it at the night sky, put her eye to the correct end. The lens showed nothing. Not stars obscured, not darkness — just a gentle absence, as if the telescope had a considered position on looking in that direction and had decided against it.

She turned it around.

She looked through the backward end.

The image was not what she expected. Not physiological — she was not looking at tissue or neurons. She was looking at something spatial: a landscape, seen from altitude, in the particular clarity of very early morning.

There were regions she recognized. The well-lit plains of her daily functioning, organized and busy. The city of her social self, denser than she would have predicted.

There were also territories she had never mapped. A mountain range made of something that was not quite stone — compressed sound, maybe, or the residue of music she had loved and put down and not returned to. A forest so dark it was almost liquid.

And at the center: a light.

Small. Steady. Entirely untroubled by the surrounding dark. Burning with the quality of something that had been burning since before she had language, before she had memory.

She set the telescope on the windowsill to catch the morning.

She went to bed.

She dreamed of the interior landscape, and it was not frightening.

It was entirely, thoroughly, specifically her own.`
  }
];

// ─────────────────────────────────────────────
// HELP DATA (using glow/purple palette)
// ─────────────────────────────────────────────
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
  { emoji:"🎵", type:"App", title:"Endel", desc:"AI-generated soundscapes tuned to your circadian rhythm and nervous system. Genuinely effective.", link:"#" },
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

const MOODS = ["😴","😌","🥰","😔","😤","🌙","✨","🌿"];

// ─────────────────────────────────────────────
// STORAGE HELPERS
// ─────────────────────────────────────────────
async function sGet(key, shared=false) {
  try { const r = await window.storage.get(key, shared); return r ? r.value : null; } catch { return null; }
}
async function sSet(key, value, shared=false) {
  try { await window.storage.set(key, value, shared); return true; } catch { return false; }
}
async function sList(prefix, shared=false) {
  try { const r = await window.storage.list(prefix, shared); return r ? r.keys : []; } catch { return []; }
}

// ─────────────────────────────────────────────
// SVG ASSETS
// ─────────────────────────────────────────────
function DreamGirlSVG() {
  return (
    <svg width="220" height="220" viewBox="0 0 220 220" fill="none">
      <ellipse cx="110" cy="100" rx="52" ry="62" fill="#1a0f2e"/>
      <ellipse cx="110" cy="170" rx="38" ry="52" fill="#2a1545"/>
      <ellipse cx="110" cy="185" rx="48" ry="38" fill="#1e1035"/>
      <circle cx="100" cy="175" r="5" fill="rgba(124,92,191,0.3)"/>
      <circle cx="120" cy="162" r="3" fill="rgba(62,207,176,0.25)"/>
      <rect x="100" y="128" width="20" height="18" rx="8" fill="#c8a07a"/>
      <ellipse cx="110" cy="115" rx="34" ry="36" fill="#d4aa84"/>
      <circle cx="92" cy="120" r="8" fill="rgba(201,122,160,0.25)"/>
      <circle cx="128" cy="120" r="8" fill="rgba(201,122,160,0.25)"/>
      <path d="M97 112 Q104 108 111 112" stroke="#3a1e5e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M109 112 Q116 108 123 112" stroke="#3a1e5e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <line x1="98" y1="111" x2="96" y2="107" stroke="#3a1e5e" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="101" y1="109" x2="100" y2="105" stroke="#3a1e5e" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="118" y1="109" x2="117" y2="105" stroke="#3a1e5e" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="122" y1="111" x2="124" y2="107" stroke="#3a1e5e" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="110" cy="120" r="2" fill="rgba(100,60,40,0.3)"/>
      <path d="M102 127 Q110 133 118 127" stroke="#a06040" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      <ellipse cx="88" cy="95" rx="22" ry="28" fill="#0d0720"/>
      <ellipse cx="132" cy="95" rx="22" ry="28" fill="#0d0720"/>
      <ellipse cx="110" cy="82" rx="30" ry="20" fill="#0d0720"/>
      <path d="M82 88 Q88 78 98 82" stroke="rgba(124,92,191,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <text x="58" y="78" fontSize="12" fill="#ffe8a3" opacity="0.8">✦</text>
      <text x="150" y="72" fontSize="10" fill="#ffe8a3" opacity="0.6">✦</text>
      <circle cx="88" cy="72" r="5" fill="#7c5cbf" opacity="0.6"/>
      <circle cx="88" cy="72" r="3" fill="#e8d5b0" opacity="0.9"/>
      <path d="M134 68 Q142 58 138 50 Q148 54 144 66 Q140 72 134 68Z" fill="#ffe8a3" opacity="0.7"/>
    </svg>
  );
}

function GhostSVG({ size=40, color="rgba(255,255,255,0.75)" }) {
  return (
    <svg width={size} height={size*1.2} viewBox="0 0 40 48" fill="none">
      <path d="M8 24 Q8 8 20 8 Q32 8 32 24 L32 46 Q28 42 24 46 Q20 42 16 46 Q12 42 8 46Z" fill={color}/>
      <circle cx="15" cy="22" r="3" fill="rgba(30,10,60,0.6)"/>
      <circle cx="25" cy="22" r="3" fill="rgba(30,10,60,0.6)"/>
      <path d="M15 30 Q20 34 25 30" stroke="rgba(30,10,60,0.5)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

// ─────────────────────────────────────────────
// STARFIELD
// ─────────────────────────────────────────────
function StarfieldCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d"); let raf;
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize(); window.addEventListener("resize", resize);
    const stars = [...Array(180)].map(() => ({ x:Math.random()*c.width, y:Math.random()*c.height, r:Math.random()*1.2+0.3, alpha:Math.random(), speed:Math.random()*0.003+0.001, phase:Math.random()*Math.PI*2 }));
    const draw = t => { ctx.clearRect(0,0,c.width,c.height); stars.forEach(s => { s.alpha=0.3+0.7*Math.abs(Math.sin(t*s.speed+s.phase)); ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fillStyle=`rgba(255,232,163,${s.alpha*0.8})`; ctx.fill(); }); raf=requestAnimationFrame(draw); };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize",resize); };
  },[]);
  return <canvas id="starfield" ref={ref}/>;
}

// ─────────────────────────────────────────────
// STORY MODAL
// ─────────────────────────────────────────────
function StoryModal({ story, onClose }) {
  useEffect(() => {
    const h = e => { if(e.key==="Escape") onClose(); };
    window.addEventListener("keydown",h);
    document.body.style.overflow="hidden";
    return () => { window.removeEventListener("keydown",h); document.body.style.overflow=""; };
  },[onClose]);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div style={{textAlign:"center"}}>
          <div className="modal-icon">{story.icon}</div>
          <div className="modal-tag">{story.tag}</div>
          <h2 className="modal-title">{story.title}</h2>
        </div>
        <div className="modal-body">
          {story.full.split("\n\n").map((p,i)=><p key={i}>{p}</p>)}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// GLOBAL CHAT PANEL (persistent, shared usernames)
// ─────────────────────────────────────────────
function ChatPanel({ isOpen, onClose, setUnreadCount }) {
  const [username, setUsername] = useState(null);
  const [nameInput, setNameInput] = useState("");
  const [nameError, setNameError] = useState("");
  const [nameBusy, setNameBusy] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [loadingMsgs, setLoadingMsgs] = useState(true);
  const [onlineCount, setOnlineCount] = useState(1);
  const endRef = useRef(null);
  const pollRef = useRef(null);
  const prevLen = useRef(0);

  // Load saved username
  useEffect(() => {
    sGet("chat-username").then(v => { if(v) setUsername(v); });
  },[]);

  const loadMessages = useCallback(async () => {
    try {
      const keys = await sList("chatmsg:", true);
      if(!keys.length){ setMessages([]); setLoadingMsgs(false); return; }
      const raw = await Promise.all(keys.map(k => sGet(k, true)));
      const msgs = raw.filter(Boolean).map(v => { try{ return JSON.parse(v); }catch{ return null; } }).filter(Boolean);
      msgs.sort((a,b) => a.ts - b.ts);
      const recent = msgs.slice(-100);
      if(recent.length > prevLen.current && prevLen.current > 0){
        setUnreadCount(c => c + (recent.length - prevLen.current));
      }
      prevLen.current = recent.length;
      setMessages(recent);
      // rough online count from recent activity (last 10 min)
      const activeNow = new Set(recent.filter(m=>m.type==="user"&&Date.now()-m.ts<600000).map(m=>m.username)).size;
      setOnlineCount(Math.max(1, activeNow));
    } catch {}
    setLoadingMsgs(false);
  },[setUnreadCount]);

  useEffect(() => {
    if(!username) return;
    loadMessages();
    pollRef.current = setInterval(loadMessages, 4000);
    return () => clearInterval(pollRef.current);
  },[username, loadMessages]);

  useEffect(() => {
    if(isOpen){
      setUnreadCount(0);
      setTimeout(()=>endRef.current?.scrollIntoView({behavior:"smooth"}),120);
    }
  },[messages, isOpen, setUnreadCount]);

  const claimUsername = async () => {
    const name = nameInput.trim();
    if(!name || name.length < 2){ setNameError("Needs at least 2 characters."); return; }
    if(name.length > 20){ setNameError("Max 20 characters."); return; }
    if(!/^[a-zA-Z0-9_\-\.]+$/.test(name)){ setNameError("Letters, numbers, _ - . only."); return; }
    setNameBusy(true);
    const existing = await sGet(`chatuser:${name.toLowerCase()}`, true);
    if(existing){ setNameError("This name is already taken in the Dream Room."); setNameBusy(false); return; }
    await sSet(`chatuser:${name.toLowerCase()}`, JSON.stringify({ts:Date.now()}), true);
    await sSet("chat-username", name);
    setUsername(name);
    // system join message
    const id=`chatmsg:${Date.now()}-sys-${Math.random().toString(36).slice(2,5)}`;
    await sSet(id, JSON.stringify({id,type:"system",text:`${name} drifted in from the dark ✦`,ts:Date.now()}), true);
    loadMessages();
    setNameBusy(false);
  };

  const sendMessage = async () => {
    const text = input.trim();
    if(!text||!username||sending) return;
    setSending(true);
    const cleaned = input;
    setInput("");
    try {
      const id=`chatmsg:${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
      await sSet(id, JSON.stringify({id,type:"user",username,text:cleaned,ts:Date.now()}), true);
      await loadMessages();
    } catch {}
    setSending(false);
  };

  const fmt = ts => new Date(ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});

  return (
    <div className={`chat-panel${isOpen?" open":""}`}>
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-title"><div className="online-dot"/> Dream Room</div>
        <div className="chat-header-sub">
          {username
            ? <span style={{display:"inline-flex",alignItems:"center",gap:6,padding:"3px 10px",background:"rgba(124,92,191,0.1)",border:"1px solid rgba(124,92,191,0.22)",borderRadius:20,fontSize:"0.72rem",color:"rgba(124,92,191,0.75)"}}>✦ {username}</span>
            : "Global night room — all dreamers welcome"}
        </div>
        {username && <div className="online-count">{onlineCount} soul{onlineCount!==1?"s":""} in the dark</div>}
        <button className="chat-close" onClick={onClose}>✕</button>
      </div>

      {!username ? (
        /* Username setup */
        <div className="username-setup">
          <div style={{fontSize:"2.8rem"}}>🌙</div>
          <h3>Choose Your Dream Name</h3>
          <p>Your username is globally unique — once claimed, it belongs to you alone. Even when you return.</p>
          <input
            className="username-input"
            placeholder="e.g. MidnightOwl, StarDrifter..."
            value={nameInput}
            onChange={e=>{setNameInput(e.target.value);setNameError("");}}
            onKeyDown={e=>e.key==="Enter"&&claimUsername()}
            maxLength={20}
          />
          {nameError && <div className="username-error">{nameError}</div>}
          <button className="username-btn" onClick={claimUsername} disabled={nameBusy}>
            {nameBusy?"Checking...":"✦ Enter the Dream Room"}
          </button>
          <p style={{fontSize:"0.73rem",color:"rgba(232,213,176,0.18)"}}>One shared room · No private chats · History persists</p>
        </div>
      ) : (
        <>
          {/* Messages */}
          <div className="chat-messages">
            {loadingMsgs ? (
              <div className="chat-empty">
                <div className="chat-loading"><div className="chat-ld"/><div className="chat-ld"/><div className="chat-ld"/></div>
              </div>
            ) : messages.length===0 ? (
              <div className="chat-empty">
                <div style={{fontSize:"2rem",marginBottom:12}}>🌙</div>
                The Dream Room is quiet. Be the first to whisper.
              </div>
            ) : messages.map(msg => {
              if(msg.type==="system") return <div key={msg.id} className="chat-sys-msg">{msg.text}</div>;
              const own = msg.username===username;
              return (
                <div key={msg.id} className={`chat-msg ${own?"own":"other"}`}>
                  <div className="chat-msg-name">{msg.username}</div>
                  <div className="chat-bubble">{msg.text}</div>
                  <div className="chat-msg-time">{fmt(msg.ts)}</div>
                </div>
              );
            })}
            <div ref={endRef}/>
          </div>
          {/* Input */}
          <div className="chat-input-area">
            <div className="chat-input-row">
              <textarea
                className="chat-input"
                placeholder="Whisper something into the dark..."
                value={input}
                onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();}}}
                rows={1}
                maxLength={400}
              />
              <button className="chat-send-btn" onClick={sendMessage} disabled={!input.trim()||sending}>
                {sending?"…":"↑"}
              </button>
            </div>
            <div style={{marginTop:6,fontSize:"0.7rem",color:"rgba(232,213,176,0.18)",textAlign:"right"}}>Enter to send · Shift+Enter for new line</div>
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// TOAST
// ─────────────────────────────────────────────
function Toasts({ toasts }) {
  return (
    <div className="toast-wrap">
      {toasts.map(t=>(
        <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [cursor, setCursor] = useState({x:-100,y:-100});
  const [trail, setTrail] = useState({x:-100,y:-100});
  const [chatOpen, setChatOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [toasts, setToasts] = useState([]);
  const [activeStory, setActiveStory] = useState(null);
  const [mobMenu, setMobMenu] = useState(false);
  const [bookFilter, setBookFilter] = useState("All");
  const [breathPhase, setBreathPhase] = useState("idle");
  const [breathLabel, setBreathLabel] = useState("Touch to breathe");
  const [breathCycles, setBreathCycles] = useState(0);
  const [selMood, setSelMood] = useState(null);
  const [moodNote, setMoodNote] = useState("");
  const [moodHistory, setMoodHistory] = useState([]);
  const [form, setForm] = useState({name:"",email:"",subject:"",message:"",mood:""});
  const [formErrors, setFormErrors] = useState({});
  const [formLoading, setFormLoading] = useState(false);
  const [formDone, setFormDone] = useState(false);

  const addToast = useCallback((message,type="success")=>{
    const id=Date.now();
    setToasts(t=>[...t,{id,message,type}]);
    setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),3200);
  },[]);

  // Effects
  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>50);
    window.addEventListener("scroll",fn);
    return ()=>window.removeEventListener("scroll",fn);
  },[]);

  useEffect(()=>{
    const fn=e=>{setCursor({x:e.clientX,y:e.clientY});setTimeout(()=>setTrail({x:e.clientX,y:e.clientY}),80);};
    window.addEventListener("mousemove",fn);
    return ()=>window.removeEventListener("mousemove",fn);
  },[]);

  useEffect(()=>{
    const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible");}),{threshold:0.12});
    document.querySelectorAll(".reveal").forEach(el=>obs.observe(el));
    return ()=>obs.disconnect();
  },[]);

  useEffect(()=>{
    sGet("mood-history").then(v=>{ if(v)try{setMoodHistory(JSON.parse(v));}catch{} });
  },[]);

  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setMobMenu(false); };

  const startBreath = ()=>{
    if(breathPhase!=="idle") return;
    setBreathPhase("inhale"); setBreathLabel("Breathe in... (4s)");
    setTimeout(()=>{setBreathPhase("hold");setBreathLabel("Hold... (7s)");},4000);
    setTimeout(()=>{setBreathPhase("exhale");setBreathLabel("Breathe out... (8s)");},11000);
    setTimeout(()=>{setBreathPhase("idle");setBreathLabel("Touch to breathe");setBreathCycles(c=>c+1);},19000);
  };

  const saveMood = async ()=>{
    if(!selMood) return;
    const entry={emoji:selMood,note:moodNote.trim(),date:new Date().toLocaleString("en-US",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})};
    const updated=[entry,...moodHistory].slice(0,20);
    setMoodHistory(updated);
    await sSet("mood-history",JSON.stringify(updated));
    setSelMood(null); setMoodNote("");
    addToast("Mood logged ✦","success");
  };

  const validate=()=>{
    const e={};
    if(!form.name.trim()) e.name="A name is required, even a dream one.";
    if(!form.email.trim()||!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email="A valid email is needed to whisper back.";
    if(!form.message.trim()||form.message.length<10) e.message="Tell us a little more — at least 10 characters.";
    if(form.message.length>500) e.message="Messages must be under 500 characters.";
    return e;
  };

  const submitForm = async ()=>{
    const e=validate(); if(Object.keys(e).length){setFormErrors(e);return;}
    setFormLoading(true);
    try{
      const id=`contact:${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
      await sSet(id,JSON.stringify({...form,id,sentAt:new Date().toISOString(),read:false}),true);
      setFormDone(true);
      addToast("Your dream has been received ✦","success");
    }catch{ addToast("Something stirred in the dark. Try again.","error"); }
    setFormLoading(false);
  };

  const navItems=["Home","Stories","Sleep Help","Books","Activities","Contact"];
  const bookTypes=["All","Book","Game","App"];
  const filteredBooks=bookFilter==="All"?BOOKS:BOOKS.filter(b=>b.type===bookFilter);
  const subjects=["Just saying hello","Story idea","Sleep question","Book or game suggestion","Something else entirely"];
  const CHAR_MAX=500;

  return (
    <>
      <GlobalStyles/>
      <StarfieldCanvas/>
      <div className="cursor" style={{left:cursor.x,top:cursor.y}}/>
      <div className="cursor-trail" style={{left:trail.x,top:trail.y}}/>

      {activeStory && <StoryModal story={activeStory} onClose={()=>setActiveStory(null)}/>}

      {/* ── NAVBAR ── */}
      <nav className={`navbar${scrolled?" scrolled":""}`}>
        <button className="nav-logo" onClick={()=>scrollTo("home")}>✦ Noctua</button>
        <ul className={`nav-links${mobMenu?" open":""}`}>
          {navItems.map(l=>(
            <li key={l}><a onClick={()=>scrollTo(l.toLowerCase().replace(/ /g,"-"))}>{l}</a></li>
          ))}
          <li>
            <a className={`nav-chat-btn${chatOpen?" active":""}`} onClick={()=>{setChatOpen(v=>!v);setMobMenu(false);}}>
              💬 Dream Room
            </a>
          </li>
        </ul>
        <button className="nav-mob-btn" onClick={()=>setMobMenu(v=>!v)}>☰</button>
      </nav>

      {/* ── HOME ── */}
      <section id="home" className="home">
        <div className="home-bg"/>
        <div className="big-moon">
          <div className="moon-crater" style={{width:18,height:18,top:30,left:40}}/>
          <div className="moon-crater" style={{width:10,height:10,top:80,left:110}}/>
          <div className="moon-crater" style={{width:14,height:14,top:120,left:60}}/>
        </div>
        <div className="cloud cloud-1"/><div className="cloud cloud-2"/>
        <div className="ghost ghost-1"><GhostSVG size={38} color="rgba(200,180,255,0.6)"/></div>
        <div className="ghost ghost-2"><GhostSVG size={28} color="rgba(180,220,255,0.5)"/></div>
        <div className="ghost ghost-3"><GhostSVG size={22} color="rgba(255,200,220,0.45)"/></div>
        {[...Array(12)].map((_,i)=>(
          <div key={i} className="fstar" style={{left:`${8+i*7.5}%`,top:`${10+(i%5)*18}%`,animationDuration:`${2+(i%3)}s`,animationDelay:`${i*0.35}s`,fontSize:`${0.6+(i%4)*0.25}rem`}}>✦</div>
        ))}
        <div className="home-content">
          <div className="home-eyebrow">~ a sanctuary for night souls ~</div>
          <h1 className="home-title">Where Dreams<br/>Begin at Dusk</h1>
          <p className="home-sub">Step into a dark, whimsical realm of bedtime stories, sleep wisdom, and moonlit rituals — crafted for those who belong to the night.</p>
          <a className="home-cta" href="#" onClick={e=>{e.preventDefault();scrollTo("stories");}}>
            <span>✦</span> Enter the Dream
          </a>
        </div>
        <div className="girl-scene"><div className="dream-girl"><DreamGirlSVG/></div></div>
      </section>

      <div className="sep"/>

      {/* ── STORIES ── */}
      <section id="stories" style={{background:"linear-gradient(180deg,var(--void) 0%,#0d0820 50%,var(--void) 100%)"}}>
        <div style={{position:"absolute",inset:0,zIndex:0,background:"radial-gradient(ellipse 70% 50% at 80% 50%,rgba(124,92,191,0.07),transparent 70%)"}}/>
        <div className="sw">
          <div className="reveal">
            <div className="s-eye" style={{color:"var(--glow)"}}>🌙 Whispered Tales</div>
            <h2 className="s-title">Bedtime Stories</h2>
            <p className="s-desc">Stories so slow and soft they make your eyelids heavy. Strange little worlds to get lost in before the dark takes you.</p>
          </div>
          <div className="stories-grid">
            {STORIES.map((s,i)=>(
              <div className="story-card reveal" key={i} style={{transitionDelay:`${i*0.07}s`}} onClick={()=>setActiveStory(s)}>
                <span className="story-icon">{s.icon}</span>
                <div className="story-tag">{s.tag}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div style={{marginTop:14,fontSize:"0.75rem",color:"rgba(124,92,191,0.55)",letterSpacing:"0.1em",textTransform:"uppercase"}}>Read story →</div>
                <div className="story-glow"/>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep"/>

      {/* ── SLEEP HELP (purple/glow theme to match site) ── */}
      <section id="sleep-help" style={{background:"linear-gradient(180deg,var(--void) 0%,#090616 50%,var(--void) 100%)"}}>
        <div style={{position:"absolute",inset:0,zIndex:0,background:"radial-gradient(ellipse 70% 50% at 20% 50%,rgba(124,92,191,0.08),transparent 70%)"}}/>
        <div className="sw">
          <div className="reveal">
            <div className="s-eye" style={{color:"var(--glow)"}}>🌿 Night Remedies</div>
            <h2 className="s-title">Sleep Help</h2>
            <p className="s-desc">For the nights when sleep refuses to come. Gentle wisdom for restless minds, tired bodies, and souls that can't quite let the day go.</p>
          </div>
          <div className="help-grid">
            {HELP.map((h,i)=>(
              <div className="help-card reveal" key={i} style={{transitionDelay:`${i*0.07}s`}}>
                <div className="help-icon">{h.icon}</div>
                <h3>{h.title}</h3>
                <div className="help-tip">
                  <span style={{color:"var(--glow)",fontSize:"1rem",flexShrink:0,marginTop:2}}>✦</span>
                  <p>{h.tip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep"/>

      {/* ── BOOKS ── */}
      <section id="books" style={{background:"linear-gradient(180deg,var(--void) 0%,#0a0718 50%,var(--void) 100%)"}}>
        <div style={{position:"absolute",inset:0,zIndex:0,background:"radial-gradient(ellipse 70% 50% at 60% 40%,rgba(201,122,160,0.07),transparent 70%)"}}/>
        <div className="sw">
          <div className="reveal">
            <div className="s-eye" style={{color:"var(--rose)"}}>📚 The Night Shelf</div>
            <h2 className="s-title">Books & Games</h2>
            <p className="s-desc">Curated for slow evenings: books that feel like falling, games that feel like floating, apps that feel like forgetting.</p>
          </div>
          <div className="reveal" style={{display:"flex",gap:10,marginBottom:32,flexWrap:"wrap"}}>
            {bookTypes.map(t=>(
              <button key={t} onClick={()=>setBookFilter(t)} style={{
                padding:"6px 18px",borderRadius:20,cursor:"pointer",transition:"all 0.3s",
                background:bookFilter===t?"rgba(201,122,160,0.2)":"rgba(201,122,160,0.05)",
                border:bookFilter===t?"1px solid rgba(201,122,160,0.45)":"1px solid rgba(201,122,160,0.15)",
                color:bookFilter===t?"var(--rose)":"rgba(232,213,176,0.4)",
                fontFamily:"'Crimson Pro',serif",fontSize:"0.88rem",letterSpacing:"0.08em"
              }}>{t}</button>
            ))}
          </div>
          <div className="shelf reveal">
            {filteredBooks.map((b,i)=>(
              <div className="shelf-item" key={i} onClick={()=>b.link&&b.link!=="#"&&window.open(b.link,"_blank")}>
                <div className="shelf-emoji">{b.emoji}</div>
                <div className="shelf-type">{b.type}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sep"/>

      {/* ── ACTIVITIES ── */}
      <section id="activities" style={{background:"linear-gradient(180deg,var(--void) 0%,#09061a 50%,var(--void) 100%)"}}>
        <div style={{position:"absolute",inset:0,zIndex:0,background:"radial-gradient(ellipse 70% 50% at 40% 60%,rgba(255,232,163,0.05),transparent 70%)"}}/>
        <div className="sw">
          <div className="reveal">
            <div className="s-eye" style={{color:"var(--star)"}}>✦ Dusk Rituals</div>
            <h2 className="s-title">Night Activities</h2>
            <p className="s-desc">Gentle things to do as the world quiets. Rituals and slow pleasures that ease you toward sleep one soft breath at a time.</p>
          </div>
          <div className="activities-grid">
            {ACTIVITIES.map((a,i)=>(
              <div className="activity-card reveal" key={i} style={{transitionDelay:`${i*0.07}s`}}>
                <div className="activity-num">{a.num}</div>
                <div className="activity-icon">{a.icon}</div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>

          {/* BREATHING */}
          <div className="breathing-widget reveal" style={{transitionDelay:"0.4s"}}>
            <div style={{fontFamily:"'Cinzel Decorative',serif",fontSize:"1rem",color:"var(--moon)",marginBottom:8}}>Box Breathing Guide</div>
            <p style={{fontSize:"0.9rem",fontStyle:"italic",color:"rgba(232,213,176,0.45)",maxWidth:400,margin:"0 auto 28px",lineHeight:1.6}}>Tap the circle and follow its rhythm. Four counts in, hold, breathe out long and slow.</p>
            <div className={`breath-circle${breathPhase==="inhale"?" inhale":breathPhase==="exhale"?" exhale":""}`} onClick={startBreath} style={{cursor:breathPhase==="idle"?"pointer":"default"}}>
              <span style={{fontSize:"1.8rem"}}>🌬️</span>
            </div>
            <div className="breath-text">{breathLabel}</div>
            {breathCycles>0&&<div style={{marginTop:10,fontSize:"0.78rem",color:"rgba(124,92,191,0.5)",fontStyle:"italic"}}>{breathCycles} cycle{breathCycles>1?"s":""} completed tonight ✦</div>}
          </div>

          {/* MOOD TRACKER */}
          <div className="mood-tracker reveal" style={{transitionDelay:"0.5s"}}>
            <h3>✦ Nightly Mood Log</h3>
            <p>How are you feeling tonight? Logged moods are saved just for you.</p>
            <div className="mood-emojis">
              {MOODS.map(m=>(
                <button key={m} className={`mood-emoji-btn${selMood===m?" sel":""}`} onClick={()=>setSelMood(s=>s===m?null:m)}>{m}</button>
              ))}
            </div>
            {selMood&&(
              <>
                <textarea className="mood-note" rows={2} placeholder="Add a note... (optional)" value={moodNote} onChange={e=>setMoodNote(e.target.value)}/>
                <div><button className="mood-save-btn" onClick={saveMood}>✦ Save tonight's mood</button></div>
              </>
            )}
            {moodHistory.length>0&&(
              <div className="mood-history">
                {moodHistory.map((e,i)=>(
                  <div className="mood-entry" key={i}>
                    <span style={{fontSize:"1.3rem"}}>{e.emoji}</span>
                    {e.note&&<span className="mood-entry-text">{e.note}</span>}
                    <span className="mood-entry-date">{e.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="sep"/>

      {/* ── CONTACT ── */}
      <section id="contact" style={{background:"linear-gradient(180deg,var(--void) 0%,#0b0820 100%)"}}>
        <div className="sw">
          {formDone ? (
            <div style={{textAlign:"center",padding:"60px 0"}}>
              <div style={{fontSize:"3rem",marginBottom:20}}>🌙</div>
              <div style={{fontFamily:"'Cinzel Decorative',serif",fontSize:"1.2rem",color:"var(--star)",marginBottom:12}}>Your dream has been received</div>
              <p style={{fontStyle:"italic",color:"rgba(232,213,176,0.45)",marginBottom:28}}>Stored safely. We'll whisper back soon.</p>
              <button onClick={()=>{setFormDone(false);setForm({name:"",email:"",subject:"",message:"",mood:""}); setFormErrors({});}}
                style={{background:"none",border:"1px solid rgba(232,213,176,0.2)",borderRadius:20,color:"rgba(232,213,176,0.4)",padding:"8px 20px",cursor:"pointer",fontFamily:"'Crimson Pro',serif",fontSize:"0.88rem",transition:"all 0.3s"}}
                onMouseOver={e=>e.target.style.color="rgba(232,213,176,0.7)"}
                onMouseOut={e=>e.target.style.color="rgba(232,213,176,0.4)"}>
                Send another message
              </button>
            </div>
          ):(
            <>
              <div className="reveal" style={{textAlign:"center",marginBottom:52}}>
                <div className="s-eye" style={{color:"var(--glow)"}}>🕯️ Send a Dream</div>
                <h2 className="s-title">Contact</h2>
                <p className="s-desc" style={{margin:"0 auto"}}>Leave a message in the dark. We read every whisper, every wish, every strange little thought that floats in at three in the morning.</p>
              </div>
              <div className="contact-inner reveal" style={{transitionDelay:"0.2s"}}>
                <div className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Your Name</label>
                      <input type="text" placeholder="What do they call you in dreams?" value={form.name} onChange={e=>{setForm(f=>({...f,name:e.target.value}));setFormErrors(v=>({...v,name:""}));}}/>
                      {formErrors.name&&<div className="form-error">{formErrors.name}</div>}
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" placeholder="Where shall we send the moonlight?" value={form.email} onChange={e=>{setForm(f=>({...f,email:e.target.value}));setFormErrors(v=>({...v,email:""}));}}/>
                      {formErrors.email&&<div className="form-error">{formErrors.email}</div>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <select value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))}>
                      <option value="">Choose a reason for wandering here...</option>
                      {subjects.map(s=><option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Your Message</label>
                    <textarea rows={5} placeholder="A thought, a story, a sleepless wonder..." value={form.message} onChange={e=>{setForm(f=>({...f,message:e.target.value}));setFormErrors(v=>({...v,message:""}));}}/>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      {formErrors.message?<div className="form-error">{formErrors.message}</div>:<span/>}
                      <div className="char-count" style={{color:form.message.length>CHAR_MAX?"#e07a7a":"rgba(232,213,176,0.3)"}}>{form.message.length}/{CHAR_MAX}</div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Your mood right now (optional)</label>
                    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:4}}>
                      {MOODS.map(m=>(
                        <button key={m} onClick={()=>setForm(f=>({...f,mood:f.mood===m?"":m}))} style={{fontSize:"1.4rem",background:form.mood===m?"rgba(124,92,191,0.2)":"none",border:form.mood===m?"1px solid rgba(124,92,191,0.4)":"1px solid transparent",borderRadius:"50%",width:40,height:40,cursor:"pointer",transition:"all 0.2s",display:"flex",alignItems:"center",justifyContent:"center"}}>{m}</button>
                      ))}
                    </div>
                  </div>
                  <button className="submit-btn" onClick={submitForm} disabled={formLoading}>
                    {formLoading?"Sending...":"✦ Send into the Night"}
                  </button>
                </div>
                <p className="contact-note">No newsletters. No noise. Just correspondence between night owls who know how rare a good conversation truly is.</p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-logo">✦ Noctua ✦</div>
        <p className="footer-tagline">
          A dark little corner of the internet, always lit by starlight.<br/>
          Crafted for those who find their best thoughts after midnight.
        </p>
        <div className="footer-links">
          {navItems.map(l=>(
            <a key={l} onClick={()=>scrollTo(l.toLowerCase().replace(/ /g,"-"))}>{l}</a>
          ))}
        </div>
        <div className="footer-divider"/>
        <div className="footer-credits">
          Designed &amp; developed with ♡ by{" "}
          <a href="mailto:balsaraniyati@gmail.com" target="_blank" rel="noopener noreferrer">Niyati Balsara</a>
          {" "}·{" "}
          For development enquiries:{" "}
          <a href="mailto:balsaraniyati@gmail.com">balsaraniyati@gmail.com</a>
        </div>
        <div className="footer-copy">
          All rights reserved © 2026 – Noctua by Niyati
        </div>
      </footer>

      {/* ── CHAT FAB ── */}
      {!chatOpen&&(
        <button className="chat-fab" onClick={()=>setChatOpen(true)} style={{position:"fixed",bottom:32,right:32,zIndex:800,width:56,height:56,borderRadius:"50%",background:"linear-gradient(135deg,rgba(124,92,191,0.32),rgba(124,92,191,0.16))",border:"1px solid rgba(124,92,191,0.45)",color:"var(--glow)",fontSize:"1.5rem",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 30px rgba(124,92,191,0.22)",transition:"all 0.3s"}}>
          💬
          {unread>0&&<div style={{position:"absolute",top:-4,right:-4,width:18,height:18,borderRadius:"50%",background:"var(--rose)",fontSize:"0.65rem",color:"white",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid var(--void)"}}>{unread>9?"9+":unread}</div>}
        </button>
      )}

      <ChatPanel isOpen={chatOpen} onClose={()=>setChatOpen(false)} setUnreadCount={setUnread}/>
      <Toasts toasts={toasts}/>
    </>
  );
}
