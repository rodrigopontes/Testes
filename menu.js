/* =========================================================
   menu.js
   Funções do menu principal (desktop e mobile)
   ========================================================= */

/* ======================== SELETORES ======================== */
const menuToggle = document.querySelector('.menu-toggle');
const menuList = document.querySelector('.menu-list');

/* ======================== EVENTO DE CLIQUE ======================== */
menuToggle.addEventListener('click', () => {
  // Alterna o estado "ativo" do botão hambúrguer
  menuToggle.classList.toggle('active');

  // Mostra ou oculta o menu no mobile
  menuList.classList.toggle('show');

  // Atualiza atributo ARIA para acessibilidade
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', !expanded);
});

/* ======================== FECHAR MENU AO CLICAR EM LINK ======================== */
menuList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    // Fecha o menu automaticamente ao clicar em um link (modo mobile)
    if (menuList.classList.contains('show')) {
      menuList.classList.remove('show');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

/* ======================== FECHAR MENU AO REDIMENSIONAR ======================== */
window.addEventListener('resize', () => {
  // Se o menu estiver aberto e a tela for maior que 768px, fecha o menu
  if (window.innerWidth > 768 && menuList.classList.contains('show')) {
    menuList.classList.remove('show');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

/* ======================== OBSERVAÇÃO ========================
   Este script depende das classes CSS:
   - .menu-toggle       → botão hambúrguer
   - .menu-list         → container do menu
   - .active e .show    → estados visuais controlados pelo JS
   ========================================================= */