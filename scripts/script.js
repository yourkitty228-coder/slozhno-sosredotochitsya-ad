(function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme && ['light', 'dark', 'auto'].includes(savedTheme)) {
    setTheme(savedTheme);
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const currentTheme = [...document.documentElement.classList]
    .find((cn) => cn.startsWith('theme-'))
    ?.replace('theme-', '');

  const themeButtons = [
    ...document.querySelectorAll('.header__theme-menu-button'),
  ];

  setActiveButton(themeButtons, currentTheme);

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const typeClass = [...button.classList].find((cn) =>
        cn.includes('_type_')
      );
      const chosenTheme = typeClass ? typeClass.split('_type_')[1] : 'auto';

      setTheme(chosenTheme);
      setActiveButton(themeButtons, chosenTheme);
    });
  });
});

function setTheme(theme) {
  const validTheme = ['light', 'dark', 'auto'].includes(theme) ? theme : 'auto';
  document.documentElement.className = '';
  document.documentElement.classList.add(`theme-${validTheme}`);
  localStorage.setItem('theme', validTheme);
}

function setActiveButton(buttonsArray, theme) {
  buttonsArray.forEach((button) => {
    button.classList.remove('header__theme-menu-button_active');
    button.removeAttribute('disabled');
  });

  const target = buttonsArray.find((button) =>
    button.classList.contains(`header__theme-menu-button_type_${theme}`)
  );

  const activeButton =
    target || document.querySelector('.header__theme-menu-button_type_auto');

  if (activeButton) {
    activeButton.classList.add('header__theme-menu-button_active');
    activeButton.setAttribute('disabled', 'true');
  }
}