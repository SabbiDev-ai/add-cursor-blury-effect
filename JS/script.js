// js er jene iccha ba alada file nile aro juss hoy//
// ======================================================
// 🎯 Mouse Follower Animation (কার্সার স্ক্রিনে ঘোরে)
// ======================================================
(function () {
  const follower = document.getElementById("mouse-follower");
  let mouseX = 0, mouseY = 0; // মাউসের বর্তমান অবস্থান
  let currentX = 0, currentY = 0; // ফলোয়ারের অবস্থান
  const speed = 0.1; // 👉 যত ছোট মান দিবেন, তত ধীরে কার্সার follow করবে

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    currentX += (mouseX - currentX) * speed;
    currentY += (mouseY - currentY) * speed;

    follower.style.left = currentX + "px";
    follower.style.top = currentY + "px";

    requestAnimationFrame(animate);
  }

  animate();
})();

// ======================================================
// ✨ Mouse Hover Text Glow Effect (h1/h2 এর নিচে glow দেখাবে)
// ======================================================
(function () {
  const follower = document.getElementById("mouse-follower");
  const hoverTargets = document.querySelectorAll("h1, h2");

  // 🎨 Customizable Options (ইচ্ছেমতো পরিবর্তন করুন)
  const options = {
    growSize: 40,          // Hover করলে follower বড় হবে (px)
    normalSize: 18,        // Default সাইজ
    glowColor: "#00ffff",  // Cursor এর glow রঙ
    textGlowColor: "#00ffff" // টেক্সটের glow রঙ
  };

  hoverTargets.forEach(el => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // 🔹 follower বড় হবে এবং glow রঙ নেবে
      follower.style.width = `${options.growSize}px`;
      follower.style.height = `${options.growSize}px`;
      follower.style.background = `radial-gradient(circle, ${options.glowColor} 0%, transparent 70%)`;

      // 🔹 টেক্সটের নিচে লোকাল glow effect
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      el.style.color = "transparent";
      el.style.background = `radial-gradient(circle at ${x}px ${y}px, ${options.textGlowColor} 0%, transparent 40%)`;
      el.style.webkitBackgroundClip = "text";
    });

    // 🔹 Hover শেষ হলে রিসেট হবে
    el.addEventListener("mouseleave", () => {
      follower.style.width = `${options.normalSize}px`;
      follower.style.height = `${options.normalSize}px`;
      follower.style.background = `radial-gradient(circle, rgba(255,0,87,0.8) 0%, rgba(255,0,87,0.0) 70%)`;
      el.style.background = "none";
      el.style.color = "#ffffff";
    });
  });
})();
