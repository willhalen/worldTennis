const PRODUCTS = [
  {name:'Oxto Empire Masculino',brand:'OXTO',slug:'oxto-empire-masculino',groups:['promocoes','masculinos']},
  {name:'Oxto Constelação II Masculino',brand:'OXTO',slug:'oxto-constelacao-ii-masculino',groups:['promocoes','masculinos']},
  {name:'Oxto Planet Shoes Orion 2 Feminino',brand:'OXTO',slug:'oxto-planet-shoes-orion-2-feminino',groups:['promocoes','femininos']},
  {name:'Oxto Planet Shoes Orion 2 Unissex',brand:'OXTO',slug:'oxto-planet-shoes-orion-2-unissex',groups:['promocoes','unissex']},
  {name:'Oxto Planet Shoes Orion Feminino',brand:'OXTO',slug:'oxto-planet-shoes-orion-feminino',groups:['promocoes','femininos']},
  {name:'Oxto Planet Shoes Orion Unissex',brand:'OXTO',slug:'oxto-planet-shoes-orion-unissex',groups:['promocoes','unissex']},
  {name:'Olympikus Vibração Masculino',brand:'OLYMPIKUS',slug:'olympikus-vibracao-masculino',groups:['promocoes','masculinos']},
  {name:'Olympikus Vibração Feminino',brand:'OLYMPIKUS',slug:'olympikus-vibracao-feminino',groups:['promocoes','femininos']},
  {name:'Limpa Tênis',brand:'ACESSÓRIOS',slug:'limpa-tenis',groups:['acessorios']},
  {name:'Meia Masc Soquete Kit Com 6 Pares Tamanho 39 A 43',brand:'ACESSÓRIOS',slug:'meia-masc-soquete-kit-com-6-pares-tamanho-39-a-43',groups:['acessorios']},
  {name:'Meia Fem Invisível Kit Com 6 Pares Tamanho 33 A 38',brand:'ACESSÓRIOS',slug:'meia-fem-invisivel-kit-com-6-pares-tamanho-33-a-38',groups:['acessorios']},
  {name:'Mizuno Jet 8 Masculino',brand:'MIZUNO',slug:'mizuno-jet-8-masculino',groups:['masculinos']},
  {name:'Adidas Boost Run Masculino',brand:'ADIDAS',slug:'adidas-boost-run-masculino',groups:['masculinos']},
  {name:'Adidas Hellbender Unissex',brand:'ADIDAS',slug:'adidas-hellbender-unissex',groups:['masculinos','unissex']},
  {name:'Asics Gel-Shogun St Masculino',brand:'ASICS',slug:'asics-gel-shogun-st-masculino',groups:['masculinos']},
  {name:'Olympikus Dynamic Masculino',brand:'OLYMPIKUS',slug:'olympikus-dynamic-masculino',groups:['masculinos']},
  {name:'Olympikus Corre S',brand:'OLYMPIKUS',slug:'olympikus-corre-s',groups:['masculinos']},
  {name:'Olympikus Corre Turbo',brand:'OLYMPIKUS',slug:'olympikus-corre-turbo',groups:['masculinos']},
  {name:'Olympikus Corre 5',brand:'OLYMPIKUS',slug:'olympikus-corre-5',groups:['masculinos']},
  {name:'New Balance 530 Unissex',brand:'NEW BALANCE',slug:'new-balance-530-unissex',groups:['femininos','unissex']},
  {name:'Mizuno Virtue 2 Feminino',brand:'MIZUNO',slug:'mizuno-virtue-2-feminino',groups:['femininos']},
  {name:'Mizuno Jet 8 Feminino',brand:'MIZUNO',slug:'mizuno-jet-8-feminino',groups:['femininos']},
  {name:'Adidas Adizero Pacer Feminino',brand:'ADIDAS',slug:'adidas-adizero-pacer-feminino',groups:['femininos']},
  {name:'Adidas Adizero Drive Rc Masculino',brand:'ADIDAS',slug:'adidas-adizero-drive-rc-masculino',groups:['femininos']},
  {name:'Asics Gel-Hypersonic 6 Feminino',brand:'ASICS',slug:'asics-gel-hypersonic-6-feminino',groups:['femininos']},
  {name:'Asics Gel-Shogun St Feminino',brand:'ASICS',slug:'asics-gel-shogun-st-feminino',groups:['femininos']},
  {name:'Olympikus Vertice Feminino',brand:'OLYMPIKUS',slug:'olympikus-vertice-feminino',groups:['femininos']},
  {name:'Olympikus Acqua Feminino',brand:'OLYMPIKUS',slug:'olympikus-acqua-feminino',groups:['femininos']}
];

const BRANDS = ['UNDER ARMOUR','PUMA','OXTO','OLYMPIKUS','NEW BALANCE','MIZUNO','FILA','ASICS','ADIDAS'];

function productUrl(slug){ return `pages/produto.html?slug=${encodeURIComponent(slug)}`; }
function categoryUrl(cat){ return `pages/categoria.html?cat=${encodeURIComponent(cat)}`; }
function productCard(p){
  return `<article class="product-card"><a href="${productUrl(p.slug)}"><div class="product-image-wrap"><img src="assets/images/produto-indisponivel.svg" class="product-image" alt="Imagem indisponível de ${p.name}"></div><div class="product-brand">${p.brand}</div><h3 class="product-name">${p.name}</h3><div class="price-row"><span class="product-price">R$ 0,00</span><span class="product-note">no Pix</span></div></a></article>`;
}
function uniqueProducts(group){ return PRODUCTS.filter(p=>p.groups.includes(group)); }
function renderCarousel(container, items){
  const track=container.querySelector('.carousel-track');
  track.innerHTML=items.map(productCard).join('');
  let index=0;
  const visible=()=>innerWidth<=767?2:innerWidth<=1024?2:4;
  const move=(dir)=>{
    const max=Math.max(0,items.length-visible()); index=Math.max(0,Math.min(max,index+dir));
    const card=track.querySelector('.product-card'); if(!card)return;
    const gap=parseFloat(getComputedStyle(track).gap)||10;
    track.style.transform=`translateX(-${index*(card.getBoundingClientRect().width+gap)}px)`;
  };
  container.querySelector('.carousel-prev')?.addEventListener('click',()=>move(-1));
  container.querySelector('.carousel-next')?.addEventListener('click',()=>move(1));
  addEventListener('resize',()=>{index=0; track.style.transform='translateX(0)';});
}
function initCarousels(){
  document.querySelectorAll('[data-carousel]').forEach(c=>{
    const group=c.dataset.carousel;
    renderCarousel(c,uniqueProducts(group));
  });
}
function initMenu(){
  const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.site-nav');
  if(!toggle||!nav)return;
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  document.querySelectorAll('.has-submenu > a').forEach(a=>a.addEventListener('click',e=>{
    if(innerWidth<=767){e.preventDefault();a.parentElement.classList.toggle('open');}
  }));
}
function initSearch(){
  const input=document.querySelector('.site-search input');
  if(!input)return;
  input.addEventListener('input',()=>{
    const q=input.value.trim().toLowerCase();
    document.querySelectorAll('.searchable-card').forEach(card=>{card.hidden=q && !card.textContent.toLowerCase().includes(q);});
  });
}
function initProductPage(){
  const root=document.querySelector('[data-product-page]'); if(!root)return;
  const slug=new URLSearchParams(location.search).get('slug');
  const p=PRODUCTS.find(x=>x.slug===slug) || PRODUCTS[0];
  root.querySelector('[data-product-name]').textContent=p.name;
  root.querySelector('[data-product-brand]').textContent=p.brand;
  root.querySelector('[data-product-image]').alt=`Imagem indisponível de ${p.name}`;
  root.querySelector('[data-product-category]').textContent=p.groups.includes('acessorios')?'Acessórios':'Calçados';
}
function initCategoryPage(){
  const root=document.querySelector('[data-category-page]'); if(!root)return;
  const cat=new URLSearchParams(location.search).get('cat')||'promocoes';
  const labels={promocoes:'Promoções',acessorios:'Acessórios',meias:'Meias','limpa-tenis':'Limpa Tênis',masculino:'Masculinos',feminino:'Femininos',unissex:'Unissex'};
  root.querySelector('[data-category-title]').textContent=labels[cat]||cat;
  const brandMap={'ox-to':'OXTO','olympikus':'OLYMPIKUS','mizuno':'MIZUNO','adidas':'ADIDAS','asics':'ASICS','new-balance':'NEW BALANCE','under-armour':'UNDER ARMOUR','puma':'PUMA','fila':'FILA'}; let items=cat==='meias'?PRODUCTS.filter(p=>p.name.toLowerCase().includes('meia')):cat==='limpa-tenis'?PRODUCTS.filter(p=>p.slug==='limpa-tenis'):brandMap[cat]?PRODUCTS.filter(p=>p.brand===brandMap[cat]):PRODUCTS.filter(p=>p.groups.includes(cat));
  const grid=root.querySelector('.catalog-grid'); grid.innerHTML=items.map(p=>`<div class="searchable-card">${productCard(p)}</div>`).join('');
}
addEventListener('DOMContentLoaded',()=>{initMenu();initCarousels();initSearch();initProductPage();initCategoryPage();});
