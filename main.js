document.addEventListener('DOMContentLoaded', () => {
  const termos = ["FRONT-END", "WEB"];
  const alvo = document.getElementById('palavra');
  if (!alvo) return;

  let i = 1;
  alvo.classList.add('show');

  function trocar() {

    alvo.classList.remove('show');

    setTimeout(() => {

      alvo.textContent = termos[i];
      alvo.classList.add('show');
      i = (i + 1) % termos.length;
    }, 300);
  }


  setInterval(trocar, 2000);
});

document.getElementById("telacheia-btn").addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');

  if (!header) return;

  const apply = () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  };

  apply();
  window.addEventListener('scroll', apply, { passive: true });
});


const btnHamburger = document.querySelector('.hamburger');
const menu = document.getElementById('menu');

if (btnHamburger && menu) {
  const toggleMenu = () => {
    const aberto = btnHamburger.getAttribute('aria-expanded') === 'true';
    btnHamburger.setAttribute('aria-expanded', String(!aberto));
    menu.classList.toggle('active', !aberto);
    document.body.classList.toggle('no-scroll', !aberto);
  };

  btnHamburger.addEventListener('click', toggleMenu);


  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btnHamburger.setAttribute('aria-expanded', 'false');
      menu.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 901) {
      btnHamburger.setAttribute('aria-expanded', 'false');
      menu.classList.remove('active');
      document.body.classList.remove('no-scroll');
    }
  });
}



document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const modal = document.getElementById("successModal");
  const okModal = document.getElementById("okModal");
  const closeModal = document.getElementById("closeModal");

  if (!form) return; 

  form.addEventListener("submit", (event) => {
    event.preventDefault(); 

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) return;


    console.log("Mensagem enviada (simulada):", { name, email, message });


    form.reset();

    
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

 
    const closeModalFn = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    };

    okModal.addEventListener("click", closeModalFn);
    closeModal.addEventListener("click", closeModalFn);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModalFn();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModalFn();
    });
  });
});



(function () {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const apply = (theme) => {
    root.setAttribute('data-theme', theme);
    const isLight = theme === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
  };


  const saved = localStorage.getItem('theme');
  apply(saved === 'light' ? 'light' : 'dark');

  btn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') || 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    apply(next);
    localStorage.setItem('theme', next);
  });
})();


