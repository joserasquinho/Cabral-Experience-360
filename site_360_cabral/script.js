window.Site360 = (() => {
  const qs = (s, el=document) => el.querySelector(s);

  function initNav(){
    const btn = qs('.nav__toggle');
    const menu = qs('#menu');
    if(!btn || !menu) return;

    btn.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });

    // Fecha menu ao clicar num link (mobile)
    menu.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if(!a) return;
      menu.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  function initYear(){
    const el = qs('#year');
    if(el) el.textContent = String(new Date().getFullYear());
  }

  function handleSubmit(e){
    e.preventDefault();
    const msg = qs('#form-msg');
    if(msg){
      msg.textContent = "Obrigado! Pedido registado (demo). Substitua esta ação por integração real (email/CRM/pagamento).";
    }
    e.target.reset();
    return false;
  }

  function init(){
    initNav();
    initYear();
  }

  return { init, handleSubmit };
})();

window.addEventListener('DOMContentLoaded', () => window.Site360.init());
