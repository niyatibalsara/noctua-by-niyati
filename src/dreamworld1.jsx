import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=Shadows+Into+Light&display=swap');

  :root {
    --ink: #0a0812;
    --deep: #0f0a1e;
    --void: #07050f;
    --moon: #e8d5b0;
    --moonsoft: #f0e6c8;
    --glow: #7c5cbf;
    --glowsoft: rgba(124,92,191,0.18);
    --teal: #3ecfb0;
    --tealsoft: rgba(62,207,176,0.15);
    --rose: #c97aa0;
    --rosesoft: rgba(201,122,160,0.15);
    --star: #ffe8a3;
    --fog: rgba(255,255,255,0.04);
    --border: rgba(232,213,176,0.12);
  }

  * { margin:0; padding:0; box-sizing:border-box; }

  html { scroll-behavior: smooth; }

  body {
    background: var(--void);
    color: var(--moon);
    font-family: 'Crimson Pro', Georgia, serif;
    overflow-x: hidden;
    cursor: none;
  }

  /* Custom cursor */
  .cursor {
    position: fixed;
    width: 18px;
    height: 18px;
    background: radial-gradient(circle, var(--star) 0%, var(--glow) 60%, transparent 100%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s ease, width 0.2s, height 0.2s;
    mix-blend-mode: screen;
  }
  .cursor-trail {
    position: fixed;
    width: 8px;
    height: 8px;
    background: var(--glow);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    opacity: 0.4;
    transition: all 0.25s ease;
    mix-blend-mode: screen;
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--void); }
  ::-webkit-scrollbar-thumb { background: var(--glow); border-radius: 2px; }

  /* NAVBAR */
  .navbar {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 1000;
    padding: 18px 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: linear-gradient(180deg, rgba(7,5,15,0.97) 0%, transparent 100%);
    backdrop-filter: blur(2px);
    border-bottom: 1px solid var(--border);
    transition: all 0.4s ease;
  }
  .navbar.scrolled {
    background: rgba(7,5,15,0.96);
    padding: 12px 48px;
    border-bottom-color: rgba(124,92,191,0.2);
  }
  .nav-logo {
    font-family: 'Cinzel Decorative', serif;
    font-size: 1.15rem;
    color: var(--star);
    letter-spacing: 0.04em;
    text-shadow: 0 0 18px rgba(255,232,163,0.5);
    cursor: pointer;
  }
  .nav-links {
    display: flex;
    gap: 32px;
    list-style: none;
  }
  .nav-links a {
    font-family: 'Crimson Pro', serif;
    font-size: 0.95rem;
    font-weight: 300;
    letter-spacing: 0.12em;
    color: rgba(232,213,176,0.65);
    text-decoration: none;
    text-transform: uppercase;
    transition: color 0.3s, text-shadow 0.3s;
    position: relative;
  }
  .nav-links a::after {
    content: '';
    position: absolute;
    bottom: -3px; left: 0; right: 0;
    height: 1px;
    background: var(--glow);
    transform: scaleX(0);
    transition: transform 0.3s ease;
    transform-origin: center;
  }
  .nav-links a:hover { color: var(--moon); text-shadow: 0 0 12px var(--glow); }
  .nav-links a:hover::after { transform: scaleX(1); }

  /* SECTIONS */
  section {
    position: relative;
    overflow: hidden;
  }

  /* STARS CANVAS */
  #starfield {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    z-index: 0;
    pointer-events: none;
  }

  /* ====== HOME ====== */
  .home {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 1;
    padding: 120px 40px 80px;
    text-align: center;
  }

  .home-bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,92,191,0.18) 0%, transparent 70%),
      radial-gradient(ellipse 60% 80% at 20% 100%, rgba(62,207,176,0.08) 0%, transparent 60%),
      radial-gradient(ellipse 50% 60% at 80% 80%, rgba(201,122,160,0.07) 0%, transparent 60%);
    z-index: 0;
  }

  /* Big moon */
  .big-moon {
    position: absolute;
    top: 80px; right: 8%;
    width: 200px; height: 200px;
    background: radial-gradient(circle at 38% 38%, #fffbe6 0%, #f0d88a 40%, #c8a94a 75%, transparent 100%);
    border-radius: 50%;
    box-shadow: 0 0 60px 20px rgba(255,230,100,0.18), 0 0 120px 40px rgba(200,169,74,0.1);
    animation: moonFloat 7s ease-in-out infinite;
    z-index: 1;
  }
  .moon-crater {
    position: absolute;
    border-radius: 50%;
    background: rgba(0,0,0,0.08);
  }

  @keyframes moonFloat {
    0%,100% { transform: translateY(0) rotate(-4deg); }
    50% { transform: translateY(-16px) rotate(4deg); }
  }

  /* Ghost characters */
  .ghost {
    position: absolute;
    font-size: 2.4rem;
    animation: ghostFloat 4s ease-in-out infinite;
    filter: drop-shadow(0 0 10px rgba(255,255,255,0.4));
    z-index: 2;
  }
  .ghost-1 { top: 22%; left: 6%; animation-delay: 0s; }
  .ghost-2 { top: 55%; right: 7%; animation-delay: 1.2s; font-size:1.8rem; }
  .ghost-3 { top: 35%; left: 18%; animation-delay: 2.4s; font-size:1.4rem; opacity:0.7; }
  @keyframes ghostFloat {
    0%,100% { transform: translateY(0) rotate(-5deg); opacity:0.8; }
    50% { transform: translateY(-22px) rotate(5deg); opacity:1; }
  }

  /* Clouds */
  .cloud {
    position: absolute;
    background: rgba(255,255,255,0.04);
    border-radius: 60px;
    filter: blur(12px);
    animation: cloudDrift linear infinite;
    z-index: 1;
  }
  .cloud::before, .cloud::after {
    content: '';
    position: absolute;
    background: inherit;
    border-radius: 50%;
  }
  .cloud-1 { width:200px;height:60px;top:18%;left:-200px;animation-duration:40s; }
  .cloud-2 { width:140px;height:40px;top:40%;left:-140px;animation-duration:55s;animation-delay:10s; }
  @keyframes cloudDrift {
    from { left: -200px; }
    to { left: 110%; }
  }

  /* Dreamy girl SVG */
  .dream-girl {
    position: absolute;
    bottom: 0; left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    opacity: 0.85;
    animation: girlBreathe 5s ease-in-out infinite;
  }
  @keyframes girlBreathe {
    0%,100% { transform: translateX(-50%) translateY(0); }
    50% { transform: translateX(-50%) translateY(-8px); }
  }

  .home-content {
    position: relative;
    z-index: 3;
  }
  .home-eyebrow {
    font-family: 'Shadows Into Light', cursive;
    font-size: 1.1rem;
    color: var(--teal);
    letter-spacing: 0.2em;
    margin-bottom: 16px;
    opacity: 0.9;
  }
  .home-title {
    font-family: 'Cinzel Decorative', serif;
    font-size: clamp(2.8rem, 7vw, 5.5rem);
    line-height: 1.1;
    background: linear-gradient(135deg, var(--moonsoft) 0%, var(--star) 40%, var(--rose) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: none;
    margin-bottom: 24px;
    letter-spacing: -0.01em;
  }
  .home-sub {
    font-size: 1.25rem;
    font-weight: 300;
    font-style: italic;
    color: rgba(232,213,176,0.7);
    max-width: 540px;
    margin: 0 auto 44px;
    line-height: 1.7;
  }
  .home-cta {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 36px;
    background: linear-gradient(135deg, rgba(124,92,191,0.25), rgba(62,207,176,0.15));
    border: 1px solid rgba(124,92,191,0.45);
    border-radius: 40px;
    color: var(--moon);
    font-family: 'Crimson Pro', serif;
    font-size: 1.05rem;
    letter-spacing: 0.1em;
    cursor: pointer;
    transition: all 0.35s ease;
    text-decoration: none;
    backdrop-filter: blur(4px);
  }
  .home-cta:hover {
    background: linear-gradient(135deg, rgba(124,92,191,0.45), rgba(62,207,176,0.3));
    border-color: var(--glow);
    box-shadow: 0 0 30px rgba(124,92,191,0.3);
    transform: translateY(-2px);
  }

  /* Floating particles */
  .particle {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
    animation: particleDrift linear infinite;
    z-index: 1;
  }
  @keyframes particleDrift {
    0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
    15% { opacity: 1; }
    85% { opacity: 0.8; }
    100% { transform: translateY(-120px) translateX(30px) scale(0.3); opacity: 0; }
  }

  /* ====== SECTION COMMON ====== */
  .section-wrapper {
    position: relative;
    z-index: 1;
    padding: 100px 64px;
  }
  @media(max-width:768px) { .section-wrapper { padding: 80px 24px; } }

  .section-eyebrow {
    font-family: 'Shadows Into Light', cursive;
    font-size: 0.95rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    margin-bottom: 10px;
  }
  .section-title {
    font-family: 'Cinzel Decorative', serif;
    font-size: clamp(1.8rem, 4vw, 3rem);
    line-height: 1.2;
    margin-bottom: 16px;
    color: var(--moonsoft);
  }
  .section-desc {
    font-size: 1.1rem;
    font-weight: 300;
    font-style: italic;
    color: rgba(232,213,176,0.6);
    max-width: 520px;
    line-height: 1.75;
    margin-bottom: 60px;
  }

  .divider {
    width: 100%;
    height: 120px;
    position: relative;
    z-index: 1;
  }

  /* ====== STORIES ====== */
  .stories { background: linear-gradient(180deg, var(--void) 0%, #0d0820 50%, var(--void) 100%); }

  .stories-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 28px;
  }
  .story-card {
    position: relative;
    background: linear-gradient(135deg, rgba(124,92,191,0.08), rgba(15,10,30,0.8));
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 32px 28px;
    cursor: pointer;
    transition: all 0.4s ease;
    overflow: hidden;
  }
  .story-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(124,92,191,0.12), transparent);
    opacity: 0;
    transition: opacity 0.4s;
    border-radius: inherit;
  }
  .story-card:hover { transform: translateY(-6px); border-color: rgba(124,92,191,0.4); box-shadow: 0 20px 60px rgba(124,92,191,0.15), 0 0 0 1px rgba(124,92,191,0.1); }
  .story-card:hover::before { opacity: 1; }
  .story-icon { font-size: 2.5rem; margin-bottom: 16px; display: block; }
  .story-tag {
    display: inline-block;
    padding: 3px 12px;
    background: rgba(124,92,191,0.2);
    border: 1px solid rgba(124,92,191,0.3);
    border-radius: 20px;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--glow);
    margin-bottom: 14px;
  }
  .story-card h3 {
    font-family: 'Cinzel Decorative', serif;
    font-size: 1.1rem;
    color: var(--moon);
    margin-bottom: 12px;
    line-height: 1.3;
  }
  .story-card p {
    font-size: 0.95rem;
    color: rgba(232,213,176,0.55);
    line-height: 1.7;
    font-style: italic;
  }
  .story-glow {
    position: absolute;
    bottom: -20px; right: -20px;
    width: 100px; height: 100px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(124,92,191,0.25), transparent 70%);
    transition: all 0.4s;
  }
  .story-card:hover .story-glow { width: 150px; height: 150px; bottom: -30px; right: -30px; }

  /* ====== SLEEP HELP ====== */
  .sleep-help { background: linear-gradient(180deg, var(--void) 0%, #080615 50%, var(--void) 100%); }

  .help-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 24px;
  }
  .help-card {
    background: linear-gradient(160deg, rgba(62,207,176,0.06), rgba(7,5,15,0.85));
    border: 1px solid rgba(62,207,176,0.12);
    border-radius: 16px;
    padding: 28px 24px;
    transition: all 0.35s ease;
  }
  .help-card:hover {
    border-color: rgba(62,207,176,0.3);
    box-shadow: 0 10px 40px rgba(62,207,176,0.1);
    transform: translateY(-3px);
  }
  .help-icon { font-size: 2rem; margin-bottom: 14px; }
  .help-card h3 {
    font-family: 'Cinzel Decorative', serif;
    font-size: 0.95rem;
    color: var(--teal);
    margin-bottom: 10px;
  }
  .help-card p {
    font-size: 0.9rem;
    color: rgba(232,213,176,0.55);
    line-height: 1.75;
    font-style: italic;
  }
  .help-tip {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 18px 20px;
    background: rgba(62,207,176,0.04);
    border-left: 2px solid var(--teal);
    border-radius: 0 10px 10px 0;
    margin-top: 12px;
    font-size: 0.85rem;
    color: rgba(232,213,176,0.6);
    font-style: italic;
    line-height: 1.6;
  }

  /* ====== BOOKS & GAMES ====== */
  .books-games { background: linear-gradient(180deg, var(--void) 0%, #0a0718 50%, var(--void) 100%); }

  .shelf {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-bottom: 48px;
  }
  .shelf-item {
    position: relative;
    background: linear-gradient(160deg, rgba(201,122,160,0.08), rgba(7,5,15,0.85));
    border: 1px solid rgba(201,122,160,0.12);
    border-radius: 14px;
    padding: 22px 20px;
    flex: 1;
    min-width: 200px;
    max-width: 280px;
    cursor: pointer;
    transition: all 0.35s ease;
    overflow: hidden;
  }
  .shelf-item:hover {
    border-color: rgba(201,122,160,0.35);
    box-shadow: 0 10px 40px rgba(201,122,160,0.12);
    transform: translateY(-4px) rotate(-0.5deg);
  }
  .shelf-emoji { font-size: 2.2rem; margin-bottom: 10px; }
  .shelf-type {
    font-size: 0.68rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--rose);
    margin-bottom: 8px;
    opacity: 0.8;
  }
  .shelf-item h3 {
    font-family: 'Cinzel Decorative', serif;
    font-size: 0.88rem;
    color: var(--moonsoft);
    line-height: 1.35;
    margin-bottom: 8px;
  }
  .shelf-item p {
    font-size: 0.82rem;
    color: rgba(232,213,176,0.45);
    line-height: 1.6;
    font-style: italic;
  }

  /* ====== ACTIVITIES ====== */
  .activities { background: linear-gradient(180deg, var(--void) 0%, #09061a 50%, var(--void) 100%); }

  .activities-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
  }
  .activity-card {
    background: linear-gradient(150deg, rgba(255,232,163,0.05), rgba(7,5,15,0.9));
    border: 1px solid rgba(255,232,163,0.1);
    border-radius: 16px;
    padding: 26px 22px;
    transition: all 0.35s;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .activity-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--star), transparent);
    opacity: 0;
    transition: opacity 0.35s;
  }
  .activity-card:hover { border-color: rgba(255,232,163,0.25); transform: translateY(-3px); box-shadow: 0 14px 50px rgba(255,232,163,0.06); }
  .activity-card:hover::after { opacity: 1; }
  .activity-num {
    font-family: 'Cinzel Decorative', serif;
    font-size: 2rem;
    color: rgba(255,232,163,0.1);
    position: absolute;
    top: 16px; right: 18px;
    line-height: 1;
  }
  .activity-icon { font-size: 1.8rem; margin-bottom: 12px; }
  .activity-card h3 {
    font-family: 'Cinzel Decorative', serif;
    font-size: 0.85rem;
    color: var(--star);
    margin-bottom: 8px;
    line-height: 1.3;
  }
  .activity-card p {
    font-size: 0.85rem;
    color: rgba(232,213,176,0.5);
    line-height: 1.7;
    font-style: italic;
  }
  .breathing-widget {
    background: linear-gradient(135deg, rgba(124,92,191,0.1), rgba(62,207,176,0.06));
    border: 1px solid rgba(124,92,191,0.2);
    border-radius: 24px;
    padding: 48px 40px;
    text-align: center;
    margin-top: 48px;
  }
  .breath-circle {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(124,92,191,0.5), rgba(62,207,176,0.3));
    margin: 0 auto 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0 0 30px rgba(124,92,191,0.25);
  }
  .breath-circle.inhale {
    animation: breatheIn 4s ease-in-out forwards;
  }
  .breath-circle.exhale {
    animation: breatheOut 6s ease-in-out forwards;
  }
  @keyframes breatheIn {
    0% { transform: scale(1); box-shadow: 0 0 30px rgba(124,92,191,0.25); }
    100% { transform: scale(1.6); box-shadow: 0 0 60px rgba(124,92,191,0.5); }
  }
  @keyframes breatheOut {
    0% { transform: scale(1.6); box-shadow: 0 0 60px rgba(124,92,191,0.5); }
    100% { transform: scale(1); box-shadow: 0 0 30px rgba(124,92,191,0.25); }
  }
  .breath-text {
    font-family: 'Cinzel Decorative', serif;
    font-size: 0.85rem;
    color: var(--glow);
    letter-spacing: 0.15em;
    margin-top: 12px;
  }

  /* ====== CONTACT ====== */
  .contact { background: linear-gradient(180deg, var(--void) 0%, #0b0820 100%); }

  .contact-inner {
    max-width: 580px;
    margin: 0 auto;
  }
  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .form-group { position: relative; }
  .form-group label {
    display: block;
    font-size: 0.8rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(232,213,176,0.5);
    margin-bottom: 8px;
  }
  .form-group input,
  .form-group textarea {
    width: 100%;
    background: rgba(124,92,191,0.06);
    border: 1px solid rgba(124,92,191,0.2);
    border-radius: 12px;
    padding: 14px 18px;
    color: var(--moon);
    font-family: 'Crimson Pro', serif;
    font-size: 1rem;
    outline: none;
    transition: all 0.35s;
    resize: vertical;
    backdrop-filter: blur(4px);
  }
  .form-group input:focus,
  .form-group textarea:focus {
    border-color: var(--glow);
    background: rgba(124,92,191,0.1);
    box-shadow: 0 0 20px rgba(124,92,191,0.15), inset 0 0 20px rgba(124,92,191,0.04);
  }
  .form-group input::placeholder,
  .form-group textarea::placeholder {
    color: rgba(232,213,176,0.25);
    font-style: italic;
  }
  .submit-btn {
    align-self: flex-start;
    padding: 14px 40px;
    background: linear-gradient(135deg, rgba(124,92,191,0.3), rgba(62,207,176,0.2));
    border: 1px solid rgba(124,92,191,0.4);
    border-radius: 40px;
    color: var(--moon);
    font-family: 'Cinzel Decorative', serif;
    font-size: 0.85rem;
    cursor: pointer;
    letter-spacing: 0.1em;
    transition: all 0.35s;
  }
  .submit-btn:hover {
    background: linear-gradient(135deg, rgba(124,92,191,0.5), rgba(62,207,176,0.35));
    box-shadow: 0 0 30px rgba(124,92,191,0.3);
    transform: translateY(-2px);
  }
  .contact-note {
    text-align: center;
    margin-top: 28px;
    font-size: 0.9rem;
    font-style: italic;
    color: rgba(232,213,176,0.35);
    line-height: 1.7;
  }

  /* Footer */
  .footer {
    text-align: center;
    padding: 40px 24px;
    border-top: 1px solid var(--border);
    font-size: 0.82rem;
    color: rgba(232,213,176,0.25);
    font-style: italic;
    position: relative;
    z-index: 1;
  }

  /* Scroll reveal */
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Section bg gradients */
  .stories::before,
  .sleep-help::before,
  .books-games::before,
  .activities::before,
  .contact::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  .stories::before { background: radial-gradient(ellipse 70% 50% at 80% 50%, rgba(124,92,191,0.07), transparent 70%); }
  .sleep-help::before { background: radial-gradient(ellipse 70% 50% at 20% 50%, rgba(62,207,176,0.07), transparent 70%); }
  .books-games::before { background: radial-gradient(ellipse 70% 50% at 60% 40%, rgba(201,122,160,0.07), transparent 70%); }
  .activities::before { background: radial-gradient(ellipse 70% 50% at 40% 60%, rgba(255,232,163,0.05), transparent 70%); }

  /* ====== DREAMY GIRL SVG ====== */
  .girl-scene {
    position: relative;
    height: 220px;
    margin-top: 40px;
  }

  @keyframes starTwinkle {
    0%,100% { opacity:0.3; transform: scale(0.8); }
    50% { opacity:1; transform: scale(1.2); }
  }

  .floating-star {
    position: absolute;
    color: var(--star);
    animation: starTwinkle ease-in-out infinite;
    pointer-events: none;
    font-size: 0.9rem;
    z-index: 2;
  }

  .section-sep {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(124,92,191,0.3), rgba(62,207,176,0.2), transparent);
    margin: 0;
  }
`;

const STORIES = [
  { icon: "🌙", tag: "Lazy Tale", title: "The Cloud Who Refused to Rain", desc: "A soft cloud drifted above the sleepy forest, too cozy to release its silver drops until a drowsy fox whispered a lullaby..." },
  { icon: "✨", tag: "Dream Story", title: "The Girl Who Collected Yawns", desc: "In a lantern-lit village at the edge of sleep, she kept tiny glass jars of the world's softest yawns, each one a door to a different dream..." },
  { icon: "🦉", tag: "Night Tale", title: "The Owl's Invisible Library", desc: "Every night at midnight, the old owl opened a library no one could see — but everyone who dreamed hard enough could read from..." },
  { icon: "🌿", tag: "Bedtime", title: "Moss and the Slow River", desc: "A pebble named Moss sat beside a river so slow it barely moved. They talked about nothing important, which was exactly everything..." },
  { icon: "🕯️", tag: "Cozy Dark", title: "The Candle at the World's End", desc: "She was the last candle still burning when all the lamps fell asleep — not lonely, just wonderfully, peacefully alone with the dark..." },
  { icon: "🍄", tag: "Whimsy", title: "Mushroom Circle Midnight", desc: "Once every lunar cycle, the mushrooms met in a perfect ring and argued about whether stars tasted like cold or like silence..." },
];

const HELP = [
  { icon: "🌀", title: "The Overthinking Loop", tip: "Write your racing thoughts on paper, fold it, slide it under your pillow. Tell yourself: these thoughts can wait until morning." },
  { icon: "😶‍🌫️", title: "Restless Body Syndrome", tip: "Progressive muscle relaxation: curl your toes tight for 5 seconds, release. Work slowly upward through each muscle group." },
  { icon: "🕐", title: "Clock-Watching Anxiety", tip: "Turn your clock away. Time awareness during the night amplifies insomnia. Trust your body's internal rhythm instead." },
  { icon: "💭", title: "Mind That Won't Quiet", tip: "Imagine your thoughts as clouds drifting across a dark sky. You don't have to chase them. Just watch them pass." },
  { icon: "🌫️", title: "The 3am Wake-Up", tip: "Stay in bed, keep the lights off, and avoid checking your phone. Try the 4-7-8 breathing method: inhale 4, hold 7, exhale 8." },
  { icon: "🫧", title: "Sunday Night Dread", tip: "Create a gentle Sunday evening ritual: dim the lights two hours early, make herbal tea, and do something purely analog." },
  { icon: "🌡️", title: "Temperature & Sleep", tip: "Your body needs to drop 1-2°F to fall asleep. Keep the room cool (65-68°F), use layers you can shed if needed." },
  { icon: "🎧", title: "Sound & Silence", tip: "Pink noise, brown noise, or gentle rainfall sounds can mask disruptive sounds without overstimulating your mind." },
];

const BOOKS = [
  { emoji: "📖", type: "Book", title: "The Night Circus", desc: "A black-and-white circus that only appears at night. Pure dark magic." },
  { emoji: "🧩", type: "Game", title: "Alto's Odyssey", desc: "Endless serene snowboarding. Meditative, beautiful, perfect before sleep." },
  { emoji: "📚", type: "Book", title: "Piranesi", desc: "Labyrinthine halls, statues, tides. Strange, gorgeous, dreamy." },
  { emoji: "🎮", type: "Game", title: "Journey", desc: "Wordless pilgrimage across vast dunes. Profoundly calming." },
  { emoji: "🌙", type: "Book", title: "The Little Prince", desc: "Timeless, soft, melancholy. A perfect bedtime companion." },
  { emoji: "🎵", type: "App", title: "Endel", desc: "AI-generated soundscapes tuned to your circadian rhythm." },
  { emoji: "📓", type: "Book", title: "Stardust", desc: "Neil Gaiman's fairy tale for grown-ups. Read slowly, like honey." },
  { emoji: "🌿", type: "App", title: "Calm", desc: "Sleep stories narrated by Matthew McConaughey. Genuinely works." },
];

const ACTIVITIES = [
  { icon: "📝", title: "Worry Dump Journal", desc: "Write every anxious thought onto paper. When the page is full, close it. You're done worrying until morning.", num: "01" },
  { icon: "🕯️", title: "Candlelight Hour", desc: "One hour before bed: no screens, just candlelight. Read, draw, or simply sit. Let your eyes adjust to softness.", num: "02" },
  { icon: "🎨", title: "Blind Contour Sketching", desc: "Draw your hand without looking at the paper. It's wonderfully ridiculous and completely absorbs your mind.", num: "03" },
  { icon: "🍵", title: "Moon Milk Ritual", desc: "Warm oat milk, ashwagandha, cinnamon, cardamom, honey. Sip it slowly in the dark. It's ceremony, not just a drink.", num: "04" },
  { icon: "🌿", title: "Body Scan Meditation", desc: "Lie flat, close your eyes, and slowly travel your attention from feet to forehead. Take twenty full minutes.", num: "05" },
  { icon: "🔮", title: "Dream Intention Setting", desc: "Before sleep, write one sentence: 'Tonight I will dream about...' Leave it on your nightstand. See what happens.", num: "06" },
  { icon: "📖", title: "The Two-Page Rule", desc: "Read exactly two pages of a physical book. Not a chapter — two pages. Then close it. Leaves you wanting more.", num: "07" },
  { icon: "🌬️", title: "4-7-8 Breathing", desc: "Inhale 4 counts, hold 7, exhale 8. Repeat four times. Your nervous system will begin to surrender.", num: "08" },
];

function StarfieldCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let raf;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 180; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.003 + 0.001,
        phase: Math.random() * Math.PI * 2,
      });
    }
    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.alpha = 0.3 + 0.7 * Math.abs(Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,232,163,${s.alpha * 0.8})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas id="starfield" ref={canvasRef} />;
}

function DreamGirlSVG() {
  return (
    <svg width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Hair back */}
      <ellipse cx="110" cy="100" rx="52" ry="62" fill="#1a0f2e" />
      {/* Body / dress */}
      <ellipse cx="110" cy="170" rx="38" ry="52" fill="#2a1545" />
      {/* Dress details */}
      <ellipse cx="110" cy="185" rx="48" ry="38" fill="#1e1035" />
      {/* Moon pattern on dress */}
      <circle cx="100" cy="175" r="5" fill="rgba(124,92,191,0.3)" />
      <circle cx="120" cy="162" r="3" fill="rgba(62,207,176,0.25)" />
      <circle cx="105" cy="190" r="4" fill="rgba(201,122,160,0.2)" />
      {/* Neck */}
      <rect x="100" y="128" width="20" height="18" rx="8" fill="#c8a07a" />
      {/* Face */}
      <ellipse cx="110" cy="115" rx="34" ry="36" fill="#d4aa84" />
      {/* Cheeks */}
      <circle cx="92" cy="120" r="8" fill="rgba(201,122,160,0.25)" />
      <circle cx="128" cy="120" r="8" fill="rgba(201,122,160,0.25)" />
      {/* Eyes - closed sleepy */}
      <path d="M97 112 Q104 108 111 112" stroke="#3a1e5e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M109 112 Q116 108 123 112" stroke="#3a1e5e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Eyelashes */}
      <line x1="98" y1="111" x2="96" y2="107" stroke="#3a1e5e" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="101" y1="109" x2="100" y2="105" stroke="#3a1e5e" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="118" y1="109" x2="117" y2="105" stroke="#3a1e5e" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="122" y1="111" x2="124" y2="107" stroke="#3a1e5e" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tiny nose */}
      <circle cx="110" cy="120" r="2" fill="rgba(100,60,40,0.3)" />
      {/* Soft smile */}
      <path d="M102 127 Q110 133 118 127" stroke="#a06040" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Hair front */}
      <ellipse cx="88" cy="95" rx="22" ry="28" fill="#0d0720" />
      <ellipse cx="132" cy="95" rx="22" ry="28" fill="#0d0720" />
      <ellipse cx="110" cy="82" rx="30" ry="20" fill="#0d0720" />
      {/* Hair highlight */}
      <path d="M82 88 Q88 78 98 82" stroke="rgba(124,92,191,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Stars around head */}
      <text x="58" y="78" fontSize="12" fill="#ffe8a3" opacity="0.8">✦</text>
      <text x="150" y="72" fontSize="10" fill="#ffe8a3" opacity="0.6">✦</text>
      <text x="64" y="115" fontSize="8" fill="#7c5cbf" opacity="0.7">✦</text>
      {/* Hair decoration */}
      <circle cx="88" cy="72" r="5" fill="#7c5cbf" opacity="0.6" />
      <circle cx="88" cy="72" r="3" fill="#e8d5b0" opacity="0.9" />
      {/* Floating book */}
      <rect x="148" y="130" width="26" height="32" rx="3" fill="#2a1545" transform="rotate(12 161 146)" />
      <rect x="150" y="132" width="22" height="28" rx="2" fill="#3a2060" transform="rotate(12 161 146)" />
      <line x1="152" y1="140" x2="170" y2="135" stroke="rgba(232,213,176,0.3)" strokeWidth="1" strokeLinecap="round" />
      <line x1="152" y1="145" x2="170" y2="140" stroke="rgba(232,213,176,0.2)" strokeWidth="1" strokeLinecap="round" />
      <line x1="152" y1="150" x2="168" y2="146" stroke="rgba(232,213,176,0.2)" strokeWidth="1" strokeLinecap="round" />
      {/* Crescent moon hair clip */}
      <path d="M134 68 Q142 58 138 50 Q148 54 144 66 Q140 72 134 68Z" fill="#ffe8a3" opacity="0.7" />
    </svg>
  );
}

function GhostSVG({ size = 40, color = "rgba(255,255,255,0.75)" }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 40 48" fill="none">
      <path d="M8 24 Q8 8 20 8 Q32 8 32 24 L32 46 Q28 42 24 46 Q20 42 16 46 Q12 42 8 46Z" fill={color} />
      <circle cx="15" cy="22" r="3" fill="rgba(30,10,60,0.6)" />
      <circle cx="25" cy="22" r="3" fill="rgba(30,10,60,0.6)" />
      <path d="M15 30 Q20 34 25 30" stroke="rgba(30,10,60,0.5)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function DreamworldApp() {
  const [scrolled, setScrolled] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [breathPhase, setBreathPhase] = useState("idle");
  const [breathLabel, setBreathLabel] = useState("Touch to breathe");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      setTimeout(() => setTrailPos({ x: e.clientX, y: e.clientY }), 80);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const startBreath = () => {
    if (breathPhase !== "idle") return;
    setBreathPhase("inhale");
    setBreathLabel("Breathe in...");
    setTimeout(() => { setBreathPhase("hold"); setBreathLabel("Hold..."); }, 4000);
    setTimeout(() => { setBreathPhase("exhale"); setBreathLabel("Breathe out..."); }, 11000);
    setTimeout(() => { setBreathPhase("idle"); setBreathLabel("Touch to breathe"); }, 17000);
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{style}</style>
      <StarfieldCanvas />
      <div className="cursor" style={{ left: cursorPos.x, top: cursorPos.y }} />
      <div className="cursor-trail" style={{ left: trailPos.x, top: trailPos.y }} />

      {/* NAVBAR */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => scrollTo("home")}>✦ Noctua</div>
        <ul className="nav-links">
          {["Home","Stories","Sleep Help","Books","Activities","Contact"].map(l => (
            <li key={l}><a href="#" onClick={e => { e.preventDefault(); scrollTo(l.toLowerCase().replace(/ /g,"-")); }}>{l}</a></li>
          ))}
        </ul>
      </nav>

      {/* HOME */}
      <section id="home" className="home">
        <div className="home-bg" />
        <div className="big-moon">
          <div className="moon-crater" style={{width:18,height:18,top:30,left:40}} />
          <div className="moon-crater" style={{width:10,height:10,top:80,left:110}} />
          <div className="moon-crater" style={{width:14,height:14,top:120,left:60}} />
        </div>
        <div className="cloud cloud-1" />
        <div className="cloud cloud-2" />
        <div className="ghost ghost-1"><GhostSVG size={38} color="rgba(200,180,255,0.6)" /></div>
        <div className="ghost ghost-2"><GhostSVG size={28} color="rgba(180,220,255,0.5)" /></div>
        <div className="ghost ghost-3"><GhostSVG size={22} color="rgba(255,200,220,0.45)" /></div>
        {[...Array(12)].map((_, i) => (
          <div key={i} className="floating-star" style={{
            left: `${8 + i * 7.5}%`,
            top: `${10 + (i % 5) * 18}%`,
            animationDuration: `${2 + (i % 3)}s`,
            animationDelay: `${i * 0.35}s`,
            fontSize: `${0.6 + (i % 4) * 0.25}rem`,
          }}>✦</div>
        ))}
        <div className="home-content">
          <div className="home-eyebrow">~ a sanctuary for night souls ~</div>
          <h1 className="home-title">Where Dreams<br />Begin at Dusk</h1>
          <p className="home-sub">Step into a dark, whimsical realm of bedtime stories, sleep wisdom, and moonlit rituals — crafted for those who belong to the night.</p>
          <a className="home-cta" href="#" onClick={e => { e.preventDefault(); scrollTo("stories"); }}>
            <span>✦</span> Enter the Dream
          </a>
        </div>
        <div className="girl-scene">
          <div className="dream-girl"><DreamGirlSVG /></div>
        </div>
      </section>

      <div className="section-sep" />

      {/* STORIES */}
      <section id="stories" className="stories">
        <div className="section-wrapper">
          <div className="reveal">
            <div className="section-eyebrow" style={{color:"var(--glow)"}}>🌙 Whispered Tales</div>
            <h2 className="section-title">Bedtime Stories</h2>
            <p className="section-desc">Stories so slow and soft they make your eyelids heavy. Strange little worlds to get lost in before the dark takes you.</p>
          </div>
          <div className="stories-grid">
            {STORIES.map((s, i) => (
              <div className="story-card reveal" key={i} style={{transitionDelay:`${i * 0.08}s`}}>
                <span className="story-icon">{s.icon}</span>
                <div className="story-tag">{s.tag}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="story-glow" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* SLEEP HELP */}
      <section id="sleep-help" className="sleep-help">
        <div className="section-wrapper">
          <div className="reveal">
            <div className="section-eyebrow" style={{color:"var(--teal)"}}>🌿 Night Remedies</div>
            <h2 className="section-title">Sleep Help</h2>
            <p className="section-desc">For the nights when sleep refuses to come. Gentle wisdom for restless minds, tired bodies, and souls that can't quite let the day go.</p>
          </div>
          <div className="help-grid">
            {HELP.map((h, i) => (
              <div className="help-card reveal" key={i} style={{transitionDelay:`${i * 0.07}s`}}>
                <div className="help-icon">{h.icon}</div>
                <h3>{h.title}</h3>
                <div className="help-tip">
                  <span style={{color:"var(--teal)",fontSize:"1rem",flexShrink:0,marginTop:2}}>✦</span>
                  <p>{h.tip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* BOOKS & GAMES */}
      <section id="books" className="books-games">
        <div className="section-wrapper">
          <div className="reveal">
            <div className="section-eyebrow" style={{color:"var(--rose)"}}>📚 The Night Shelf</div>
            <h2 className="section-title">Books & Games</h2>
            <p className="section-desc">Curated for slow evenings: books that feel like falling, games that feel like floating, apps that feel like forgetting.</p>
          </div>
          <div className="shelf reveal" style={{transitionDelay:"0.15s"}}>
            {BOOKS.map((b, i) => (
              <div className="shelf-item" key={i}>
                <div className="shelf-emoji">{b.emoji}</div>
                <div className="shelf-type">{b.type}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* ACTIVITIES */}
      <section id="activities" className="activities">
        <div className="section-wrapper">
          <div className="reveal">
            <div className="section-eyebrow" style={{color:"var(--star)"}}>✦ Dusk Rituals</div>
            <h2 className="section-title">Night Activities</h2>
            <p className="section-desc">Gentle things to do as the world quiets. Rituals, prompts, and slow pleasures that ease you toward sleep one soft breath at a time.</p>
          </div>
          <div className="activities-grid">
            {ACTIVITIES.map((a, i) => (
              <div className="activity-card reveal" key={i} style={{transitionDelay:`${i * 0.07}s`}}>
                <div className="activity-num">{a.num}</div>
                <div className="activity-icon">{a.icon}</div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
          <div className="breathing-widget reveal" style={{transitionDelay:"0.4s"}}>
            <div style={{fontFamily:"'Cinzel Decorative',serif",fontSize:"1rem",color:"var(--moon)",marginBottom:8}}>
              Box Breathing Guide
            </div>
            <p style={{fontSize:"0.9rem",fontStyle:"italic",color:"rgba(232,213,176,0.5)",marginBottom:28,maxWidth:400,margin:"0 auto 28px"}}>
              Tap the circle and follow its rhythm. Four counts in, hold, breathe out long and slow.
            </p>
            <div
              className={`breath-circle${breathPhase === "inhale" ? " inhale" : breathPhase === "exhale" ? " exhale" : ""}`}
              onClick={startBreath}
              style={{cursor: breathPhase === "idle" ? "pointer" : "default"}}
            >
              <span style={{fontSize:"1.8rem"}}>🌬️</span>
            </div>
            <div className="breath-text">{breathLabel}</div>
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="section-wrapper">
          <div className="reveal" style={{textAlign:"center",marginBottom:52}}>
            <div className="section-eyebrow" style={{color:"var(--glow)"}}>🕯️ Send a Dream</div>
            <h2 className="section-title">Contact</h2>
            <p className="section-desc" style={{margin:"0 auto"}}>
              Leave a message in the dark. We read every whisper, every wish, every strange little thought that floats in at three in the morning.
            </p>
          </div>
          <div className="contact-inner reveal" style={{transitionDelay:"0.2s"}}>
            {submitted ? (
              <div style={{textAlign:"center",padding:"60px 0"}}>
                <div style={{fontSize:"3rem",marginBottom:20}}>🌙</div>
                <div style={{fontFamily:"'Cinzel Decorative',serif",fontSize:"1.2rem",color:"var(--star)",marginBottom:12}}>
                  Your dream has been received
                </div>
                <p style={{fontStyle:"italic",color:"rgba(232,213,176,0.5)"}}>We'll whisper back soon.</p>
              </div>
            ) : (
              <div className="contact-form">
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" placeholder="What do they call you in dreams?" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="Where shall we send the moonlight?" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Your Message</label>
                  <textarea rows={5} placeholder="A thought, a story, a sleepless wonder..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
                </div>
                <button className="submit-btn" onClick={() => { if(formData.name && formData.email) setSubmitted(true); }}>
                  ✦ Send into the Night
                </button>
              </div>
            )}
            <p className="contact-note">No newsletters. No noise. Just correspondence between night owls who know how rare a good conversation truly is.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div style={{marginBottom:8}}>✦ &nbsp; Noctua &nbsp; ✦</div>
        <div>Crafted for those who find their best thoughts after midnight &mdash; a dark little corner of the internet, always lit by starlight.</div>
      </footer>
    </>
  );
}
