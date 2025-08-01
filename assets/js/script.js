document.addEventListener('DOMContentLoaded', function() {
  // Auto-scroll logic
  const container = document.querySelector('.contain');
  let scrollAmount = 1;
  let direction = 1;
  let isPaused = false;

  function autoScroll() {
    if (container && !isPaused) {
      container.scrollLeft += scrollAmount * direction;
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 1) {
        direction = -1;
      } else if (container.scrollLeft <= 0) {
        direction = 1;
      }
    }
    requestAnimationFrame(autoScroll);
  }

  if (container) {
    container.addEventListener('click', function(e) {
      isPaused = true;
      e.stopPropagation();
    });

    document.addEventListener('click', function(e) {
      if (!container.contains(e.target)) {
        isPaused = false;
      }
    });

    autoScroll();
  }

  // Sidebar navigation logic
  const navTogglers = document.querySelectorAll('[data-nav-toggler]');
  const sidebar = document.querySelector('[data-navbar]');
  const overlay = document.querySelector('[data-overlay]');

  navTogglers.forEach(toggler => {
    toggler.addEventListener('click', function() {
      sidebar.classList.toggle('active');
      overlay.classList.toggle('active');
    });
  });

  if (overlay) {
    overlay.addEventListener('click', function() {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
    });
  }
});