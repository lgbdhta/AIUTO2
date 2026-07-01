const AIUTO_VIDEOS = [
  { id: "O6CyCK20Hug", title: "SHOWREEL — AIUTO — AI Straight to the Brain — 2025" },
  { id: "wQA9Xt2P9Ik", title: "AIUTO — AI Straight to the Brain" },
  { id: "rICN1hi9vp8", title: "AIUTO — AI Straight to the Brain — Recent Cut" },
  { id: "_7YF_DMwc0s", title: "AIUTO // AI Straight to the Brain" },
  { id: "mNJp0aPDVSk", title: "AIUTO — April 25" },
  { id: "7x5AeZMVrOg", title: "AIUTO — May 25" },
  { id: "N9XS_WFb_Ec", title: "Luca Grivet Brancot" },
  { id: "6a8f-he10P8", title: "Travel Film Archive" }
];

const dom = {
  ytA: document.getElementById("ytA"),
  ytB: document.getElementById("ytB"),
  videoTitle: document.getElementById("videoTitle"),
  nextVideo: document.getElementById("nextVideo"),
  year: document.getElementById("year"),
  cursor: document.querySelector(".cursor-dot"),
  canvas: document.getElementById("neuralCanvas")
};

dom.year.textContent = new Date().getFullYear();

let activeFrame = dom.ytA;
let passiveFrame = dom.ytB;
let videoIndex = 0;
let rotationTimer;

function youtubeEmbed(videoId) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    loop: "1",
    playlist: videoId,
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
    iv_load_policy: "3",
    disablekb: "1",
    fs: "0"
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

function setVideo(index, immediate = false) {
  videoIndex = (index + AIUTO_VIDEOS.length) % AIUTO_VIDEOS.length;
  const video = AIUTO_VIDEOS[videoIndex];
  dom.videoTitle.textContent = video.title;
  passiveFrame.innerHTML = `<iframe title="${video.title}" src="${youtubeEmbed(video.id)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;

  if (immediate) {
    activeFrame.innerHTML = passiveFrame.innerHTML;
    passiveFrame.innerHTML = "";
    return;
  }

  requestAnimationFrame(() => {
    passiveFrame.classList.add("active");
    activeFrame.classList.remove("active");
    const oldActive = activeFrame;
    activeFrame = passiveFrame;
    passiveFrame = oldActive;
    window.setTimeout(() => { passiveFrame.innerHTML = ""; }, 1300);
  });
}

function nextVideo() {
  setVideo(videoIndex + 1);
  clearInterval(rotationTimer);
  rotationTimer = setInterval(() => setVideo(videoIndex + 1), 16000);
}

setVideo(0, true);
rotationTimer = setInterval(() => setVideo(videoIndex + 1), 16000);
dom.nextVideo.addEventListener("click", nextVideo);

// Interactive 3D neural canvas. Lightweight and dependency-free.
const ctx = dom.canvas.getContext("2d");
let width = 0;
let height = 0;
let dpr = 1;
let nodes = [];
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = dom.canvas.clientWidth;
  height = dom.canvas.clientHeight;
  dom.canvas.width = Math.floor(width * dpr);
  dom.canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  createNodes();
}

function createNodes() {
  const count = Math.min(150, Math.max(70, Math.floor(width / 9)));
  nodes = Array.from({ length: count }, (_, i) => ({
    angle: (Math.PI * 2 * i) / count,
    radius: 80 + Math.random() * Math.min(width, height) * 0.42,
    z: Math.random() * 420 - 210,
    speed: 0.0007 + Math.random() * 0.0014,
    size: 1 + Math.random() * 2.4
  }));
}

function drawNeural(time) {
  pointer.x += (pointer.tx - pointer.x) * 0.05;
  pointer.y += (pointer.ty - pointer.y) * 0.05;
  ctx.clearRect(0, 0, width, height);

  const cx = width * 0.58 + pointer.x * 26;
  const cy = height * 0.46 + pointer.y * 20;
  const projected = nodes.map((node) => {
    const a = node.angle + time * node.speed;
    const z = node.z + Math.sin(time * 0.001 + node.angle) * 160;
    const perspective = 520 / (520 + z);
    return {
      x: cx + Math.cos(a) * node.radius * perspective,
      y: cy + Math.sin(a * 1.38) * node.radius * 0.42 * perspective,
      z,
      size: node.size * perspective,
      alpha: Math.max(0.08, Math.min(0.72, perspective * 0.3))
    };
  });

  for (let i = 0; i < projected.length; i += 1) {
    for (let j = i + 1; j < projected.length; j += 1) {
      const a = projected[i];
      const b = projected[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 118) {
        ctx.strokeStyle = `rgba(63, 208, 173, ${0.13 * (1 - distance / 118)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  projected.forEach((p, i) => {
    const glow = i % 7 === 0 ? "63, 208, 173" : (i % 3 === 0 ? "188, 67, 148" : "212, 109, 45");
    ctx.fillStyle = `rgba(${glow}, ${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(drawNeural);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
requestAnimationFrame(drawNeural);

window.addEventListener("pointermove", (event) => {
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;
  pointer.tx = (x - 0.5) * 2;
  pointer.ty = (y - 0.5) * 2;
  document.documentElement.style.setProperty("--mx", `${x * 100}%`);
  document.documentElement.style.setProperty("--my", `${y * 100}%`);
  if (dom.cursor) {
    dom.cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
  }
});

// 3D tilt cards.
document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateX(${y * -8}deg) rotateY(${x * 10}deg) translateY(-4px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
});

// Magnetic buttons.
document.querySelectorAll(".magnetic").forEach((button) => {
  button.addEventListener("pointermove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.14}px, ${y * 0.18}px)`;
    if (dom.cursor) {
      dom.cursor.style.width = "40px";
      dom.cursor.style.height = "40px";
    }
  });
  button.addEventListener("pointerleave", () => {
    button.style.transform = "translate(0, 0)";
    if (dom.cursor) {
      dom.cursor.style.width = "18px";
      dom.cursor.style.height = "18px";
    }
  });
});

// Scroll reveals.
const revealTargets = document.querySelectorAll(".work-card, .section-header, .studio-copy, .orbital-wrap, .service-row, .contact > *");
revealTargets.forEach((el) => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.14 });
revealTargets.forEach((el) => revealObserver.observe(el));

// Services active state.
document.querySelectorAll(".service-row").forEach((row) => {
  row.addEventListener("click", () => {
    document.querySelectorAll(".service-row").forEach((item) => item.classList.remove("active"));
    row.classList.add("active");
  });
});
