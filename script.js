const btn = document.getElementById('themeToggle');
    const root = document.documentElement;

    btn.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.removeAttribute('data-theme');
        btn.textContent = 'الوضع الفاتح';
      } else {
        root.setAttribute('data-theme', 'light');
        btn.textContent = 'الوضع الداكن';
      }
    });