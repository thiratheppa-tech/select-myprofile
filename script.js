// ===== State =====
let isDark = false;
 
// ===== Element References =====
const toggleButton = document.querySelector('#theme-toggle');
const footer = document.querySelector('#card-footer');
 
// ===== Event: สลับธีม =====
// สังเกต: ผูก event ใน JS ไม่ใช่ onclick ใน HTML (Separation of Concerns)
toggleButton.addEventListener('click', () => {
  isDark = !isDark;
  document.body.classList.toggle('dark', isDark);
 
  // ใช้ template literal ตามมาตรฐานของวิชา
  toggleButton.textContent = isDark ? `☀️ โหมดกลางวัน` : `🌙 โหมดกลางคืน`;
  
});
  const btnTime = document.getElementById("show-time");

btnTime.addEventListener("click", function () {
    const now = new Date();

    const time = now.toLocaleTimeString("th-TH");

    btnTime.textContent = "🕒 " + time;
});

// ===== เปลี่ยนชื่อจาก Text Box =====
const nameInput = document.getElementById("nameInput");
const name = document.getElementById("name");

nameInput.addEventListener("input", function () {
  if (this.value.trim() === "") {
    name.textContent = "ธีรเทพ พันธ์ประดับ";
  } else {
    name.textContent = this.value;
  }
});
// ===== Footer: ปีอัตโนมัติด้วย template literal =====
const currentYear = new Date().getFullYear();
footer.textContent = `© ${currentYear} — Deploy ด้วย GitHub Pages 🚀`;