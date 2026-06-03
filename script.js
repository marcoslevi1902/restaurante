// Header scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle?.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});
nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Reveal on scroll
document.querySelectorAll('.reveal').forEach((el) => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );
  observer.observe(el);
});

// Cardápio completo
const cardapio = {
  entradas: [
    { nome: 'Bruschetta al pomodoro', desc: 'Pão artesanal, tomate confit, manjericão e azeite trufado', preco: 32, tags: ['veg'] },
    { nome: 'Carpaccio di manzo', desc: 'Laminas de filé mignon, rúcula, parmesão e molho de mostarda antiga', preco: 48 },
    { nome: 'Burrata com tomates', desc: 'Burrata cremosa, tomates assados, pesto de manjericão', preco: 52, tags: ['chef'] },
    { nome: 'Polpette della nonna', desc: 'Almôndegas de vitela ao sugo, parmesão ralado na hora', preco: 38 },
    { nome: 'Antipasto misto', desc: 'Seleção de frios italianos, azeitonas, pães e conservas (2 pessoas)', preco: 68 },
  ],
  massas: [
    { nome: 'Spaghetti alla carbonara', desc: 'Guanciale crocante, gema, pecorino romano e pimenta preta', preco: 58, tags: ['chef'] },
    { nome: 'Tagliatelle al ragù', desc: 'Ragù bolognese cozido 6 horas, parmesão 24 meses', preco: 62 },
    { nome: 'Ravioli di ricotta e espinafre', desc: 'Manteiga de sálvia e nozes tostadas', preco: 56, tags: ['veg'] },
    { nome: 'Linguine alle vongole', desc: 'Amêijoas frescas, alho, vinho branco e salsa', preco: 72 },
    { nome: 'Lasagna della casa', desc: 'Camadas de massa fresca, bechamel e ragù da casa', preco: 54 },
    { nome: 'Penne all\'arrabbiata', desc: 'Molho de tomate picante, alho e manjericão', preco: 44, tags: ['veg'] },
  ],
  principais: [
    { nome: 'Ossobuco alla milanese', desc: 'Vitela braseada, risoto açafrão e gremolata', preco: 98, tags: ['chef'] },
    { nome: 'Saltimbocca alla romana', desc: 'Escalope de vitela, presunto de parma e sálvia', preco: 86 },
    { nome: 'Branzino al forno', desc: 'Robalo inteiro, legumes assados e limão siciliano', preco: 92 },
    { nome: 'Costela ao vinho tinto', desc: 'Braised short rib, purê de batata trufado', preco: 88 },
    { nome: 'Parmigiana di melanzane', desc: 'Berinjela empanada, molho e mussarela de búfala', preco: 52, tags: ['veg'] },
    { nome: 'Cordeiro com ervas', desc: 'Carré de cordeiro, crosta de ervas e jus reduzido', preco: 118, tags: ['chef'] },
  ],
  pizzas: [
    { nome: 'Margherita DOC', desc: 'Molho San Marzano, mussarela de búfala, manjericão', preco: 52 },
    { nome: 'Diavola', desc: 'Calabresa artesanal, pimenta e azeite picante', preco: 58 },
    { nome: 'Quattro formaggi', desc: 'Gorgonzola, parmesão, provolone e mussarela', preco: 56, tags: ['veg'] },
    { nome: 'Prosciutto e rúcula', desc: 'Presunto de parma, rúcula e lascas de parmesão', preco: 64 },
    { nome: 'Calzone della casa', desc: 'Recheio de ricota, espinafre e presunto — forno a lenha', preco: 48 },
  ],
  sobremesas: [
    { nome: 'Tiramisù clássico', desc: 'Mascarpone, café espresso e cacau amargo', preco: 32, tags: ['chef'] },
    { nome: 'Panna cotta ai frutti', desc: 'Frutas vermelhas da estação e calda de framboesa', preco: 28 },
    { nome: 'Cannoli siciliano', desc: 'Massa crocante, ricota doce e pistache', preco: 30 },
    { nome: 'Gelato artesanal', desc: '2 bolas — sabores do dia (consulte)', preco: 24 },
    { nome: 'Torta della nonna', desc: 'Torta de limão com merengue italiano', preco: 26 },
  ],
  bebidas: [
    { nome: 'Espumante italiano (taça)', desc: 'Prosecco DOC', preco: 28 },
    { nome: 'Vinho tinto da casa (taça)', desc: 'Seleção sommelier — Sangiovese', preco: 32 },
    { nome: 'Vinho branco da casa (taça)', desc: 'Pinot Grigio frio', preco: 30 },
    { nome: 'Negroni', desc: 'Gin, vermute rosso e Campari', preco: 38 },
    { nome: 'Aperol Spritz', desc: 'Aperol, prosecco e água com gás', preco: 34 },
    { nome: 'Água mineral', desc: 'Com ou sem gás — 500ml', preco: 8 },
    { nome: 'Refrigerante italiano', desc: 'San Pellegrino — sabores', preco: 12 },
    { nome: 'Café espresso', desc: 'Moagem italiana', preco: 10 },
  ],
};

const cardapioList = document.getElementById('cardapioList');
const cardapioTabs = document.querySelectorAll('.cardapio-tab');

function renderCardapio(category) {
  const items = cardapio[category] || [];
  cardapioList.innerHTML = items
    .map((item) => {
      const tags = (item.tags || [])
        .map((t) => {
          const labels = { veg: 'Vegetariano', chef: 'Chef' };
          const classes = { veg: 'menu-item__tag--veg', chef: 'menu-item__tag--chef' };
          return `<span class="menu-item__tag ${classes[t] || ''}">${labels[t] || t}</span>`;
        })
        .join('');
      return `
        <article class="menu-item">
          <div class="menu-item__header">
            <h4>${item.nome}</h4>
            ${tags}
          </div>
          <p>${item.desc}</p>
          <span class="menu-item__price">R$ ${item.preco}</span>
        </article>
      `;
    })
    .join('');
}

cardapioTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    cardapioTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderCardapio(tab.dataset.cat);
  });
});
renderCardapio('entradas');

// Reserva form
const reservaForm = document.getElementById('reservaForm');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
}

reservaForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('✓ Reserva enviada! Confirmaremos por WhatsApp em breve.');
  reservaForm.reset();
});

// Min date for reservation = today
const resData = document.getElementById('resData');
if (resData) {
  const today = new Date().toISOString().split('T')[0];
  resData.min = today;
}

// Phone mask
const resTel = document.getElementById('resTel');
resTel?.addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
  else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
  else if (v.length > 0) v = `(${v}`;
  e.target.value = v;
});
