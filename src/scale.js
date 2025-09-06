function scaleCV() {
  const container = document.querySelector('.preview-container');
  const wrapper = document.querySelector('.cv-wrapper');

  if (!container || !wrapper) return;

  const containerWidth = container.clientWidth - 20;
  const cvWidth = 210 * 3.7795275591; // Convert 210mm to pixels (approximate)

  const scale = Math.min(containerWidth / cvWidth, 1);
  wrapper.style.transform = `scale(${scale})`;
}

export { scaleCV };
