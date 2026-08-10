/* ============================================================
   PORTFOLIO BERTEMA JEPANG — script.js
   1. Animasi kelopak sakura (canvas)
   2. Efek mengetik (typing effect)
   3. Reveal on scroll + progress bar skill
   4. Navbar berubah saat scroll + menu mobile
   5. Validasi form kontak
   ============================================================ */

/* ---------- 1. ANIMASI SAKURA (Kelopak Berguguran) ---------- */
const canvas = document.getElementById("sakura-canvas");
const ctx = canvas.getContext("2d");

let width, height, petals = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function createPetals(count) {
  petals = [];
  for (let i = 0; i < count; i++) {
    petals.push({
      x: Math.random() * width,
      y: Math.random() * height * -1, // mulai dari atas layar
      r: 6 + Math.random() * 8,       // ukuran kelopak
      speedY: 0.8 + Math.random() * 1.6,
      speedX: -0.6 + Math.random() * 1.4,
      sway: Math.random() * Math.PI * 2,   // fasa goyangan
      swaySpeed: 0.01 + Math.random() * 0.03,
      swayAmp: 20 + Math.random() * 35,
      rotate: Math.random() * Math.PI * 2,
      rotateSpeed: 0.005 + Math.random() * 0.02,
      color: ["#ffd5dc", "#ffc9d4", "#ffb3c1", "#ffaab8", "#ffe8ee"][
        Math.floor(Math.random() * 5)
      ],
    });
  }
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotate);
  ctx.fillStyle = p.color;
  ctx.globalAlpha = 0.85;
  // bentuk kelopak: elips miring
  ctx.beginPath();
  ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();
  // garis tengah kelopak
  ctx.strokeStyle = "rgba(230,57,70,0.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -p.r * 0.5);
  ctx.lineTo(0, p.r * 0.5);
  ctx.stroke();
  ctx.restore();
}

function animateSakura() {
  ctx.clearRect(0, 0, width, height);

  petals.forEach((p) => {
    p.sway += p.swaySpeed;
    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.sway) * 0.5;
    p.rotate += p.rotateSpeed;

    // keluar dari layar -> muncul kembali dari atas
    if (p.y - p.r > height) {
      p.y = -p.r;
      p.x = Math.random() * width;
    }
    if (p.x - p.r > width) {
      p.x = -p.r;
    }
    if (p.x + p.r < 0) {
      p.x = width + p.r;
    }

    drawPetal(p);
  });

  requestAnimationFrame(animateSakura);
}

// jumlah kelopak menyesuaikan ukuran layar
function setupSakura() {
  resizeCanvas();
  const count = Math.min(90, Math.floor(width / 18));
  createPetals(count);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createPetals(Math.min(90, Math.floor(width / 18)));
});

setupSakura();
animateSakura();

/* ---------- 2. EFEK MENGETIK (Typing Effect) ---------- */
const typedEl = document.getElementById("typed");
const phrases = [
  "こんにちは!",
  "Saya Pande Bagus",
  "いらっしゃいませ",
  "ウェブサーバ",
  "楽しんでください!",
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const current = phrases[phraseIndex];

  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(type, 2000); // jeda setelah selesai
      return;
    }
    setTimeout(type, 90);
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 400);
      return;
    }
    setTimeout(type, 45);
  }
}

if (typedEl) {
  type();
}

/* ---------- 3. REVEAL ON SCROLL + BAR SKILL ---------- */
const revealEls = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => observer.observe(el));

/* ---------- 4. NAVBAR SCROLL + MENU MOBILE ---------- */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }
});

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  // tutup menu saat link diklik
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("open");
    });
  });
}

/* ---------- 5. FORM KONTAK ---------- */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const [name, email, message] = contactForm.querySelectorAll("input, textarea");
    const clean = (el) => el.value.trim();

    if (!clean(name) || !clean(email) || !clean(message)) {
      alert("⚠️ Mohon isi semua kolom ya!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(email))) {
      alert("⚠️ Format email tidak valid!");
      return;
    }

    alert("🎌 Terima kasih! Pesanmu sudah siap dikirim. ありがとう!");
    contactForm.reset();
  });
}

/* ---------- 6. TAB BAB MINNA NO NIHONGO ---------- */
const tabBtns = document.querySelectorAll(".chapter-tab");
const chapters = document.querySelectorAll(".chapter");

if (tabBtns.length && chapters.length) {
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      chapters.forEach((ch) => {
        ch.classList.toggle("active", ch.dataset.chapter === btn.dataset.chapter);
      });

      // tampilkan elemen reveal di bab yang aktif
      const activeChapter = document.querySelector(".chapter.active");
      if (activeChapter) {
        activeChapter.querySelectorAll(".reveal").forEach((el) => {
          el.classList.add("visible");
        });
      }
    });
  });
}

/* ---------- 7. KUIS BAHASA JEPANG ---------- */
function setupQuiz(chapter) {
  const items = chapter.querySelectorAll(".quiz-item");
  const scoreEl = chapter.querySelector("[data-score]");
  let score = 0;

  items.forEach((item) => {
    const answer = item.dataset.answer;
    const options = item.querySelectorAll(".quiz-options button");
    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";
    item.appendChild(feedback);

    options.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (item.classList.contains("answered")) return;

        item.classList.add("answered");

        const isCorrect = btn.textContent.trim() === answer;

        options.forEach((b) => b.setAttribute("disabled", "disabled"));
        options.forEach((b) => b.classList.remove("correct", "wrong"));

        const correctBtn = [...options].find(
          (b) => b.textContent.trim() === answer
        );
        if (correctBtn) correctBtn.classList.add("correct");
        if (!isCorrect) btn.classList.add("wrong");

        feedback.textContent = isCorrect ? "○ 正解！ Benar!" : "× 違うよ。 Kurang tepat.";
        feedback.classList.toggle("good", isCorrect);
        feedback.classList.toggle("bad", !isCorrect);

        if (isCorrect) score++;
        scoreEl.textContent = `第${chapter.dataset.chapter}課： Skor ${score} / ${items.length}`;
      });
    });
  });

  scoreEl.textContent = `第${chapter.dataset.chapter}課： 0 / ${items.length}`;
}

chapters.forEach((chapter) => setupQuiz(chapter));
