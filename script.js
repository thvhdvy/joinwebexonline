document.addEventListener('DOMContentLoaded', () => {
  const STEP_IMAGES = {
    1: '/img/step1fixed.png',
    2: '/img/step2fixed.png',
    3: '/img/step3fixed.png',
    4: '/img/step4fixed.png',
    5: '/img/step5fixed.png'
  };

  function createPlaceholderSvg(stepNumber) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#1e293b"/>
        <rect x="24" y="24" width="592" height="312" rx="14" fill="none" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="2" stroke-dasharray="8 8"/>
        <text x="320" y="165" text-anchor="middle" fill="#38bdf8" font-family="Segoe UI, sans-serif" font-size="28" font-weight="700">
          ẢNH MINH HỌA BƯỚC ${stepNumber}
        </text>
        <text x="320" y="205" text-anchor="middle" fill="#94a3b8" font-family="Segoe UI, sans-serif" font-size="18">
          Gán đường dẫn trong STEP_IMAGES[${stepNumber}]
        </text>
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');

  slides.forEach((slide) => {
    const step = slide.dataset.step;
    const img = slide.querySelector('img');
    const customUrl = (STEP_IMAGES[step] || '').trim();
    const fallbackUrl = createPlaceholderSvg(step);

    img.onerror = () => {
      if (img.src !== fallbackUrl) {
        img.src = fallbackUrl;
      }
    };

    img.src = customUrl || fallbackUrl;
  });

  const intervalTime = 4500; // Dừng 5 giây mỗi bước
  let currentIndex = 0;

  function showSlide(nextIndex) {
    if (nextIndex === currentIndex) return;

    const prevSlide = slides[currentIndex];
    const nextSlide = slides[nextIndex];

    // Xóa trạng thái leaving cũ trên toàn bộ slide
    slides.forEach((s) => s.classList.remove('leaving'));

    // Slide hiện tại mờ dần và trượt nhẹ sang trái
    prevSlide.classList.remove('active');
    prevSlide.classList.add('leaving');
    dots[currentIndex].classList.remove('active');

    // Slide tiếp theo hiện dần và trượt vào giữa
    nextSlide.classList.remove('leaving');
    nextSlide.classList.add('active');
    dots[nextIndex].classList.add('active');

    currentIndex = nextIndex;
  }

  setInterval(() => {
    const nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex);
  }, intervalTime);
});