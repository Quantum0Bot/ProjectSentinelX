document.addEventListener("mousemove", (e) => {
  const element = document.elementFromPoint(e.clientX, e.clientY);

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('hovered');
  });

  if (element && element.tagName === 'A' && element.closest('.nav-links')) {
    element.classList.add('hovered');
  }
});
