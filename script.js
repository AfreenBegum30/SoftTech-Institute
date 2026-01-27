const boxes = document.querySelectorAll('.course-box, .testimonial');

window.addEventListener('scroll', () => {
  boxes.forEach(box => {
    const top = box.getBoundingClientRect().top;
    const screen = window.innerHeight;

    if (top < screen - 100) {
      box.style.opacity = 1;
      box.style.transform = 'translateY(0)';
    }
  });
});