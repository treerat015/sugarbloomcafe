document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const orderButtons = document.querySelectorAll(".select-order-btn");
  const orderFeedback = document.getElementById("orderFeedback");
  const promotionSection = document.getElementById("promotion");
  const yearEl = document.getElementById("currentYear");

  // อัปเดตปีปัจจุบันใน Footer
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // เปิด-ปิดเมนูบนหน้าจอมือถือ
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ไฮไลต์ลิงก์เมนูตาม Section ที่กำลังเลื่อนดู
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (matchingLink && scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((item) => item.classList.remove("active"));
        matchingLink.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  // แสดงข้อความยืนยันเมื่อกดปุ่มสั่งซื้อหรือรับโปรโมชั่น
  orderButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const itemName = button.getAttribute("data-item") || "รายการจาก Sugar Bloom Café";
      if (orderFeedback) {
        orderFeedback.textContent = `เลือก "${itemName}" เรียบร้อยแล้ว — สามารถสั่งซื้อกับ Sugar Bloom Café ได้เลยครับ`;
      }
      if (promotionSection) {
        promotionSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
});