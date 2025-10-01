document.addEventListener('DOMContentLoaded', () => {
  const profilePic = document.getElementById('profilePic');
  const typingEl = document.getElementById('typing');
  const sloganEl = document.getElementById('slogan');
  const nameEl = document.getElementById('engineerName');
  const descEl = document.getElementById('description');
  const contactButtons = document.getElementById('contactButtons');

  // 1) أنيميشن الصورة
  if (profilePic) {
    setTimeout(() => profilePic.classList.add('show'), 300);
  }

  // 2) كتابة كلمة OptiCode
  const text = 'OptiCode';
  let i = 0;
  function typing() {
    if (!typingEl) {
      showSlogan();
      return;
    }
    if (i < text.length) {
      typingEl.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 150);
    } else {
      showSlogan();
    }
  }
  setTimeout(typing, 1200);

  // 3) السطر التسويقي + باقي العناصر
  function showSlogan() {
    if (sloganEl) {
      sloganEl.textContent = ' تقدم لك برمجيات قوية، عملية، وبتكلفة مناسبة 🚀';
      sloganEl.classList.remove('hidden');
      sloganEl.classList.add('fade-in', 'show');
    }

    setTimeout(() => {
      [nameEl, descEl, contactButtons].forEach(el => {
        if (!el) return;
        el.classList.remove('hidden');
        el.classList.add('fade-in', 'show');
      });
    }, 800);
  }
});
