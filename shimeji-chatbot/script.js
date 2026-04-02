(() => {
  const MOBILE_BREAKPOINT = 768;
  const mascotStage = document.getElementById("mascotStage");
  const mascotBtn = document.getElementById("mascotBtn");
  const mascotImg = mascotBtn.querySelector(".mascot-img");
  const chatBox = document.getElementById("chatBox");
  const chatClose = document.getElementById("chatClose");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  const state = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    motionStart: 0,
    motionDuration: 2200,
    moving: false,
    jumpOffset: 0,
    jumpStart: 0,
    jumpDuration: 640,
    jumping: false,
    tiltX: 0,
    tiltY: 0,
    nearFollowX: 0,
    nearFollowY: 0,
    isMobile: window.innerWidth < MOBILE_BREAKPOINT,
  };

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutQuad(t) {
    return 1 - (1 - t) * (1 - t);
  }

  function initPosition() {
    const margin = 22;
    const w = mascotStage.offsetWidth;
    const h = mascotStage.offsetHeight;
    state.x = window.innerWidth - w - margin;
    state.y = window.innerHeight - h - margin;
    state.targetX = state.x;
    state.targetY = state.y;
    applyTransform();
  }

  function applyTransform() {
    const finalX = state.x + state.nearFollowX;
    const finalY = state.y + state.nearFollowY - state.jumpOffset;
    mascotStage.style.transform = `translate3d(${finalX}px, ${finalY}px, 0)`;
    mascotImg.style.transform = `rotateX(${state.tiltX}deg) rotateY(${state.tiltY}deg)`;
  }

  function getBounds() {
    const margin = 12;
    return {
      minX: margin,
      minY: margin,
      maxX: window.innerWidth - mascotStage.offsetWidth - margin,
      maxY: window.innerHeight - mascotStage.offsetHeight - margin,
    };
  }

  function scheduleMove() {
    if (state.isMobile) return;
    const delay = 3000 + Math.random() * 2000;
    window.setTimeout(() => {
      const b = getBounds();
      state.targetX = b.minX + Math.random() * Math.max(1, b.maxX - b.minX);
      state.targetY = b.minY + Math.random() * Math.max(1, b.maxY - b.minY);
      state.motionStart = performance.now();
      state.motionDuration = 2000 + Math.random() * 1000;
      state.moving = true;

      if (Math.random() < 0.26) {
        state.jumping = true;
        state.jumpStart = performance.now();
        state.jumpDuration = 580 + Math.random() * 160;
      }

      scheduleMove();
    }, delay);
  }

  function raf(now) {
    if (state.moving) {
      const t = clamp((now - state.motionStart) / state.motionDuration, 0, 1);
      const k = easeInOutCubic(t);
      state.x = state.x + (state.targetX - state.x) * k;
      state.y = state.y + (state.targetY - state.y) * k;
      if (t >= 1) {
        state.x = state.targetX;
        state.y = state.targetY;
        state.moving = false;
      }
    }

    if (state.jumping) {
      const t = clamp((now - state.jumpStart) / state.jumpDuration, 0, 1);
      const arc = Math.sin(Math.PI * t);
      state.jumpOffset = arc * 28;
      if (t >= 1) {
        state.jumpOffset = 0;
        state.jumping = false;
      }
    }

    state.nearFollowX += (0 - state.nearFollowX) * 0.12;
    state.nearFollowY += (0 - state.nearFollowY) * 0.12;

    applyTransform();
    requestAnimationFrame(raf);
  }

  window.addEventListener("mousemove", (e) => {
    if (state.isMobile) return;

    const rect = mascotStage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);

    if (dist <= 150) {
      state.nearFollowX = clamp(dx * 0.08, -12, 12);
      state.nearFollowY = clamp(dy * 0.08, -12, 12);
    }

    const nx = clamp(dx / (rect.width / 2), -1, 1);
    const ny = clamp(dy / (rect.height / 2), -1, 1);
    state.tiltY = nx * 5;
    state.tiltX = -ny * 4;
  });

  mascotBtn.addEventListener("mouseleave", () => {
    state.tiltX = 0;
    state.tiltY = 0;
  });

  function addMessage(text, who) {
    const node = document.createElement("div");
    node.className = `msg ${who}`;
    node.textContent = text;
    chatMessages.appendChild(node);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotReply(raw) {
    const q = raw.trim().toLowerCase();
    if (q.includes("who are you")) return "I'm Ayush, a developer.";
    if (q.includes("projects")) return "Check out my portfolio section!";
    return "That's interesting 👀";
  }

  function openChat() {
    chatBox.classList.add("open");
    chatBox.setAttribute("aria-hidden", "false");
    if (!chatMessages.children.length) {
      addMessage("Hey! I’m AyushBot. Ask me anything.", "bot");
    }
    chatInput.focus();
  }

  function closeChat() {
    chatBox.classList.remove("open");
    chatBox.setAttribute("aria-hidden", "true");
  }

  mascotBtn.addEventListener("click", () => {
    const isOpen = chatBox.classList.contains("open");
    if (isOpen) closeChat();
    else openChat();
  });

  chatClose.addEventListener("click", closeChat);

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    addMessage(text, "user");
    chatInput.value = "";

    window.setTimeout(() => {
      addMessage(getBotReply(text), "bot");
    }, 280);
  });

  window.addEventListener("resize", () => {
    state.isMobile = window.innerWidth < MOBILE_BREAKPOINT;
    const b = getBounds();
    state.x = clamp(state.x, b.minX, b.maxX);
    state.y = clamp(state.y, b.minY, b.maxY);
    state.targetX = clamp(state.targetX, b.minX, b.maxX);
    state.targetY = clamp(state.targetY, b.minY, b.maxY);
    applyTransform();
  });

  initPosition();
  scheduleMove();
  requestAnimationFrame(raf);
})();
