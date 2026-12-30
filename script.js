// ============================================================
// ========== MPF ELETRÔNICOS - SCRIPT FINAL ==================
// ============================================================
// ========== CONEXÃO SUPABASE ==========
const SUPABASE_URL = 'https://anadnarqtcfqzmlqhqfv.supabase.co';
const SUPABASE_KEY = 'sb_publishable_RIAp5FbFH7EmSXVZBMQgSQ_znR4lULT';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function obterUrlAtualAuth() {
  const caminho = window.location.pathname.replace(/index\.html$/i, '');
  return window.location.origin + caminho;
}

console.log('Supabase carregado:', !!window.supabase);
console.log('Cliente criado:', !!supabaseClient);

const WHATSAPP_LOJA = '5521999294181';
const formatBRL = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const CIDADE_ENTREGA_LOCAL = 'Itaguaí';
const UF_ENTREGA_LOCAL = 'RJ';
const ENTREGA_STORAGE_KEY = 'mpf_entrega_v1';

// ========== MERCADO PAGO - CHECKOUT TRANSPARENTE ==========
// Public Key do Mercado Pago do mesmo ambiente do Access Token no Supabase.
const MP_PUBLIC_KEY = 'APP_USR-5a51d223-47ba-4145-ab7f-35c161fc6310';
const MP_MAX_INSTALLMENTS = 12; // máximo exibido pelo Brick; até 3x sem juros é configurado na conta MP
const CRIAR_PAGAMENTO_URL = `${SUPABASE_URL}/functions/v1/criar-pagamento`;

// ========== PRODUTOS ==========
const produtos = [
  // ===== PMCELL - UNITÁRIOS (ATACADO / VAREJO - taxa base do cartão embutida) =====
  {
    id: 1,
    nome: "Cabo Carregador Turbo Wallo B-11 (1 unidade)",
    marca: "WALLO",
    categoria: "conectividade",
    precoVarejo: 22.81,
    precoAtacado: 17.60,
    descricao: "Cabo Carregador Turbo Wallo B-11 (1 unidade).\n\nPreço unitário: R$ 17,60 (atacado) / R$ 22,81 (varejo).",
    fotos: ["img/cabo-wallo.png"]
  },
  {
    id: 2,
    nome: "Fonte USB H'Maston F001 3.1A (1 unidade)",
    marca: "H'MASTON",
    categoria: "conectividade",
    precoVarejo: 28.01,
    precoAtacado: 22.81,
    descricao: "Fonte USB H'Maston F001 3.1A (1 unidade).\n\nPreço unitário: R$ 22,81 (atacado) / R$ 28,01 (varejo).",
    fotos: ["img/fonte-hmaston.png"]
  },
  {
    id: 3,
    nome: "Fone de Ouvido PMCELL FO-11 (1 unidade)",
    marca: "PMCELL",
    categoria: "áudio",
    precoVarejo: 20.72,
    precoAtacado: 15.52,
    descricao: "Fone de Ouvido PMCELL FO-11 (1 unidade).\n\nPreço unitário: R$ 15,52 (atacado) / R$ 20,72 (varejo).",
    fotos: ["img/fone-pmcell.png"]
  },
  {
    id: 4,
    nome: "Carregador Veicular PMCELL CV-22 (1 unidade)",
    marca: "PMCELL",
    categoria: "conectividade",
    precoVarejo: 22.81,
    precoAtacado: 17.60,
    descricao: "Carregador Veicular PMCELL CV-22 (1 unidade).\n\nPreço unitário: R$ 17,60 (atacado) / R$ 22,81 (varejo).",
    fotos: ["img/carregador-veicular.png"]
  },
  {
    id: 25,
    nome: "Fone Bluetooth Com Tela Digital M10 (1 unidade)",
    marca: "M10",
    categoria: "áudio",
    precoVarejo: 39.90,
    precoAtacado: 24.90,
    descricao: "Fone Bluetooth Com Tela Digital M10 (1 unidade).\n\nFone Bluetooth TWS M10 com display digital de carga. Conexão Bluetooth V5.3 (conforme embalagem), estojo de carregamento com indicador de bateria e design intra-auricular.\n\nPreço unitário: R$ 24,90 (atacado) / R$ 39,90 (varejo).",
    fotos: ["fone-bluetooth-m10.png"]
  },

  // ===== PMCELL - KITS 8 (preço fixo, sem distinção) =====
  {
    id: 21,
    nome: "Cabo Carregador Turbo Wallo B-11 (Kit 8 unid.)",
    marca: "WALLO",
    categoria: "conectividade",
    precoVarejo: 99.15,
    precoAtacado: 99.15,
    descricao: "Kit com 8 cabos Wallo B-11 (Tipo C, iPhone e V8).\n\nTabela de Atacado:\nNo kit 8 a unidade sai a R$ 12,39 cada.",
    fotos: ["img/cabo-wallo.png"]
  },
  {
    id: 22,
    nome: "Fonte USB H'Maston F001 3.1A (Kit 8 unid.)",
    marca: "H'MASTON",
    categoria: "conectividade",
    precoVarejo: 124.14,
    precoAtacado: 124.14,
    descricao: "Kit com 8 fontes H'Maston F001 (3.1A, bivolt).\n\nTabela de Atacado:\nNo kit 8 a unidade sai a R$ 15,52 cada.",
    fotos: ["img/fonte-hmaston.png"]
  },
  {
    id: 23,
    nome: "Fone de Ouvido PMCELL FO-11 (Kit 8 unid.)",
    marca: "PMCELL",
    categoria: "áudio",
    precoVarejo: 82.48,
    precoAtacado: 82.48,
    descricao: "Kit com 8 fones PMCELL FO-11 (P2, com microfone).\n\nTabela de Atacado:\nNo kit 8 a unidade sai a R$ 10,31 cada.",
    fotos: ["img/fone-pmcell.png"]
  },
  {
    id: 24,
    nome: "Carregador Veicular PMCELL CV-22 (Kit 8 unid.)",
    marca: "PMCELL",
    categoria: "conectividade",
    precoVarejo: 99.15,
    precoAtacado: 99.15,
    descricao: "Kit com 8 carregadores PMCELL CV-22 (2 USB, 2.4A).\n\nTabela de Atacado:\nNo kit 8 a unidade sai a R$ 12,39 cada.",
    fotos: ["img/carregador-veicular.png"]
  },

  // ===== M10 - KIT 3 =====
  {
    id: 26,
    nome: "Fone Bluetooth Com Tela Digital M10 (Kit 3 unid.)",
    marca: "M10",
    categoria: "áudio",
    precoVarejo: 119.70,
    precoAtacado: 74.70,
    descricao: "Kit com 3 fones Bluetooth M10 com tela digital de carga.\n\nConexão Bluetooth V5.3 (conforme embalagem), estojo de carregamento com indicador de bateria e design intra-auricular.\n\nTabela de Atacado:\nNo kit 3 a unidade sai a R$ 24,90 cada.\n\nPreço do kit: R$ 74,70 (atacado) / R$ 119,70 (varejo).",
    fotos: ["fone-bluetooth-m10.png"]
  },

  // ===== PELÍCULAS - IPHONE =====
  {
    id: 5,
    nome: "Película de Vidro 3D - iPhone (1 unidade)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 14.48,
    precoAtacado: 9.27,
    descricao: "Película de vidro 3D para iPhone (1 unidade).\n\nPreço unitário: R$ 9,27 (atacado) / R$ 14,48 (varejo).",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 6,
    nome: "Película de Vidro 3D - iPhone (Kit 10 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 82.27,
    precoAtacado: 82.27,
    descricao: "Kit com 10 películas de vidro 3D para iPhone.\n\nNo kit 10 a unidade sai a R$ 8,23 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 7,
    nome: "Película de Vidro 3D - iPhone (Kit 50 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 359.30,
    precoAtacado: 359.30,
    descricao: "Kit com 50 películas de vidro 3D para iPhone.\n\nNo kit 50 a unidade sai a R$ 7,19 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 8,
    nome: "Película de Vidro 3D - iPhone (Kit 100 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 614.46,
    precoAtacado: 614.46,
    descricao: "Kit com 100 películas de vidro 3D para iPhone.\n\nNo kit 100 a unidade sai a R$ 6,14 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },

  // ===== PELÍCULAS - SAMSUNG =====
  {
    id: 9,
    nome: "Película de Vidro 3D - Samsung (1 unidade)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 14.48,
    precoAtacado: 9.27,
    descricao: "Película de vidro 3D para Samsung (1 unidade).\n\nPreço unitário: R$ 9,27 (atacado) / R$ 14,48 (varejo).",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 10,
    nome: "Película de Vidro 3D - Samsung (Kit 10 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 82.27,
    precoAtacado: 82.27,
    descricao: "Kit com 10 películas de vidro 3D para Samsung.\n\nNo kit 10 a unidade sai a R$ 8,23 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 11,
    nome: "Película de Vidro 3D - Samsung (Kit 50 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 359.30,
    precoAtacado: 359.30,
    descricao: "Kit com 50 películas de vidro 3D para Samsung.\n\nNo kit 50 a unidade sai a R$ 7,19 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 12,
    nome: "Película de Vidro 3D - Samsung (Kit 100 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 614.46,
    precoAtacado: 614.46,
    descricao: "Kit com 100 películas de vidro 3D para Samsung.\n\nNo kit 100 a unidade sai a R$ 6,14 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },

  // ===== PELÍCULAS - MOTOROLA =====
  {
    id: 13,
    nome: "Película de Vidro 3D - Motorola (1 unidade)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 14.48,
    precoAtacado: 9.27,
    descricao: "Película de vidro 3D para Motorola (1 unidade).\n\nPreço unitário: R$ 9,27 (atacado) / R$ 14,48 (varejo).",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 14,
    nome: "Película de Vidro 3D - Motorola (Kit 10 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 82.27,
    precoAtacado: 82.27,
    descricao: "Kit com 10 películas de vidro 3D para Motorola.\n\nNo kit 10 a unidade sai a R$ 8,23 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 15,
    nome: "Película de Vidro 3D - Motorola (Kit 50 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 359.30,
    precoAtacado: 359.30,
    descricao: "Kit com 50 películas de vidro 3D para Motorola.\n\nNo kit 50 a unidade sai a R$ 7,19 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 16,
    nome: "Película de Vidro 3D - Motorola (Kit 100 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 614.46,
    precoAtacado: 614.46,
    descricao: "Kit com 100 películas de vidro 3D para Motorola.\n\nNo kit 100 a unidade sai a R$ 6,14 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },

  // ===== PELÍCULAS - XIAOMI =====
  {
    id: 17,
    nome: "Película de Vidro 3D - Xiaomi (1 unidade)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 14.48,
    precoAtacado: 9.27,
    descricao: "Película de vidro 3D para Xiaomi (1 unidade).\n\nPreço unitário: R$ 9,27 (atacado) / R$ 14,48 (varejo).",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 18,
    nome: "Película de Vidro 3D - Xiaomi (Kit 10 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 82.27,
    precoAtacado: 82.27,
    descricao: "Kit com 10 películas de vidro 3D para Xiaomi.\n\nNo kit 10 a unidade sai a R$ 8,23 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 19,
    nome: "Película de Vidro 3D - Xiaomi (Kit 50 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 359.30,
    precoAtacado: 359.30,
    descricao: "Kit com 50 películas de vidro 3D para Xiaomi.\n\nNo kit 50 a unidade sai a R$ 7,19 cada.",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 20,
    nome: "Película de Vidro 3D - Xiaomi (Kit 100 unid.)",
    marca: "Películas",
    categoria: "proteção",
    precoVarejo: 614.46,
    precoAtacado: 614.46,
    descricao: "Kit com 100 películas de vidro 3D para Xiaomi.\n\nNo kit 100 a unidade sai a R$ 6,14 cada.",
    fotos: ["img/pelicula-vidro.png"]
  }
];
// ========== TOAST ==========
function mostrarToast(msg, tipo = 'sucesso') {
  const toast = document.getElementById('toast');
  if (!toast) return alert(msg);
  toast.innerText = msg;
  toast.className = 'toast show' + (tipo === 'erro' ? ' error' : '');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== SLIDER ==========
let slideAtual = 0;
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');

if (slides.length > 0 && dotsContainer) {
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.onclick = () => irParaSlide(i);
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.slider-dots span');

  window.irParaSlide = function (index) {
    slides[slideAtual].classList.remove('active');
    dots[slideAtual].classList.remove('active');
    slideAtual = (index + slides.length) % slides.length;
    slides[slideAtual].classList.add('active');
    dots[slideAtual].classList.add('active');
  };

  document.getElementById('nextSlide')?.addEventListener('click', () => irParaSlide(slideAtual + 1));
  document.getElementById('prevSlide')?.addEventListener('click', () => irParaSlide(slideAtual - 1));
  setInterval(() => irParaSlide(slideAtual + 1), 5000);
}

// ========== PRODUTOS E MODAL ==========
const grid = document.getElementById('produtosGrid');

function ordenarProdutosDaVitrine(lista) {
  // Mesma sequência anterior ao M10, com o M10 no final, abaixo das películas.
  const ordem = [1, 2, 3, 4, 21, 22, 23, 24, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 26];
  const posicao = (produto) => {
    const indice = ordem.indexOf(Number(produto.id));
    return indice === -1 ? Number.MAX_SAFE_INTEGER : indice;
  };
  return [...lista].sort((a, b) => posicao(a) - posicao(b));
}

function renderizarProdutos(lista) {
  if (!grid) return;
  const user = getUsuarioLogado();
  const isLojista = user && user.tipo === 'lojista' && user.status_aprovacao === 'aprovado';

  const ordenados = ordenarProdutosDaVitrine(lista);
  grid.innerHTML = ordenados.map(p => {
    const preco = isLojista ? p.precoAtacado : p.precoVarejo;
    return `
      <div class="produto-card" onclick="abrirModal(${p.id})">
        <img src="${p.fotos[0]}" alt="${p.nome}">
        <div class="produto-info">
          <span class="marca">${p.marca}</span>
          <h4>${p.nome}</h4>
          <p class="preco">${formatBRL(preco)}</p>
          <p class="preco-pix">No PIX: ${formatBRL(preco * (1 - DESCONTO_PIX))}</p>
          <button class="btn-comprar" onclick="event.stopPropagation(); adicionarAoCarrinho(${p.id})">🛒 Comprar</button>
        </div>
      </div>
    `;
  }).join('');
}

window.filtrarCategoria = function (marca) {
  const alvo = String(marca || '').toLowerCase();
  const filtrados = produtos.filter(p => String(p.marca || '').toLowerCase() === alvo);
  const titulo = document.getElementById('tituloProdutos');
  if (titulo) titulo.innerText = `Produtos ${String(marca || '').toUpperCase()}`;
  renderizarProdutos(filtrados);
  document.querySelector('.produtos')?.scrollIntoView({ behavior: 'smooth' });

  // Mostra o botão de limpar filtro
  const btn = document.getElementById('btnLimparFiltro');
  if (btn) btn.style.display = 'inline-block';
};

let produtoSelecionado = null;

window.abrirModal = function (id) {
  const p = produtos.find(x => x.id === id);
  if (!p) return;
  produtoSelecionado = p;

  const user = getUsuarioLogado();
  const isLojista = user && user.tipo === 'lojista' && user.status_aprovacao === 'aprovado';
  const preco = isLojista ? p.precoAtacado : p.precoVarejo;

  document.getElementById('modalMarca').innerText = p.marca;
  document.getElementById('modalNome').innerText = p.nome;
  document.getElementById('modalPreco').innerText = formatBRL(preco);
  const modalPrecoPix = document.getElementById('modalPrecoPix');
  if (modalPrecoPix) modalPrecoPix.innerText = `No PIX: ${formatBRL(preco * (1 - DESCONTO_PIX))}`;
  document.getElementById('modalDesc').innerText = p.descricao;
  document.getElementById('fotoPrincipal').src = p.fotos[0];

  const miniaturas = document.getElementById('miniaturas');
  miniaturas.innerHTML = p.fotos.map((foto, i) =>
    `<img src="${foto}" onclick="trocarFoto(this, '${foto}')" class="${i === 0 ? 'active' : ''}">`
  ).join('');

  const btn = document.getElementById('btnAddCarrinho');
  if (btn) btn.onclick = () => adicionarAoCarrinho(p.id);

  document.getElementById('modalProduto').style.display = 'flex';
};

window.trocarFoto = function (el, src) {
  document.getElementById('fotoPrincipal').src = src;
  document.querySelectorAll('#miniaturas img').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
};

window.fecharModal = function () { document.getElementById('modalProduto').style.display = 'none'; };
document.getElementById('modalProduto')?.addEventListener('click', (e) => { if (e.target.id === 'modalProduto') fecharModal(); });

// ========== PESQUISA ==========
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

if (searchBtn && searchInput) {
  searchBtn.onclick = () => {
    const termo = searchInput.value.toLowerCase().trim();
    if (!termo) return renderizarProdutos(produtos);
    const resultado = produtos.filter(p => p.nome.toLowerCase().includes(termo) || p.marca.toLowerCase().includes(termo));
    document.getElementById('tituloProdutos').innerText = resultado.length ? `Resultados para "${termo}"` : 'Nenhum produto encontrado';
    renderizarProdutos(resultado);
  };
  searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchBtn.click(); });
}

// ========== CARRINHO ==========
let carrinho = JSON.parse(localStorage.getItem('mpf_carrinho')) || [];
function salvarCarrinho() { localStorage.setItem('mpf_carrinho', JSON.stringify(carrinho)); atualizarContador(); }
function atualizarContador() {
  const qtd = carrinho.reduce((s, i) => s + i.quantidade, 0);
  const el = document.getElementById('cartCount');
  if (el) el.innerText = qtd;
}

function precoAtualProduto(prod) {
  const user = getUsuarioLogado();
  const isLojista = user && user.tipo === 'lojista' && user.status_aprovacao === 'aprovado';
  return isLojista ? prod.precoAtacado : prod.precoVarejo;
}

function sincronizarPrecosCarrinho() {
  let alterou = false;
  carrinho = carrinho.map(item => {
    const prod = produtos.find(p => p.id === item.id);
    if (!prod) return item;
    const preco = precoAtualProduto(prod);
    if (item.preco !== preco) {
      alterou = true;
      return { ...item, preco, nome: prod.nome, marca: prod.marca, foto: prod.fotos[0] };
    }
    return item;
  });
  if (alterou) salvarCarrinho();
  return alterou;
}

// ========== ENTREGA / VIACEP ==========
const UFS_SUDESTE = ['ES', 'MG', 'RJ', 'SP'];
const FRETE_SUDESTE = 50;
const FRETE_OUTRAS_REGIOES = 80;
const DESCONTO_PIX = 0.03;
const PESO_LIMITE_FRETE_AUTOMATICO = 2.0; // kg estimados
// Pesos estimados (produto + embalagem), da planilha de medições.
// Acima do limite, o frete fica sob consulta e o pagamento automático é bloqueado.
const PESOS_PRODUTOS = {
  1: 0.031, 2: 0.026, 3: 0.019, 4: 0.030,
  5: 0.048, 6: 0.429, 7: 2.096, 8: 4.191,
  9: 0.048, 10: 0.429, 11: 2.096, 12: 4.191,
  13: 0.048, 14: 0.429, 15: 2.096, 16: 4.191,
  17: 0.048, 18: 0.429, 19: 2.096, 20: 4.191,
  21: 0.328, 22: 0.288, 23: 0.232, 24: 0.320,
  25: 0.078, 26: 0.314
};
let entregaAtual = carregarEntregaSalva();

function normalizarCidadeEntrega(valor) {
  return String(valor || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
}

function limparCep(valor) {
  return String(valor || '').replace(/\D/g, '').slice(0, 8);
}

function mascararCep(valor) {
  const digitos = limparCep(valor);
  return digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos;
}

function carregarEntregaSalva() {
  try {
    const salvo = JSON.parse(localStorage.getItem(ENTREGA_STORAGE_KEY) || 'null');
    if (salvo && typeof salvo === 'object') {
      return {
        cep: String(salvo.cep || ''),
        logradouro: String(salvo.logradouro || ''),
        numero: String(salvo.numero || ''),
        complemento: String(salvo.complemento || ''),
        bairro: String(salvo.bairro || ''),
        localidade: String(salvo.localidade || ''),
        uf: String(salvo.uf || ''),
        local: !!salvo.local
      };
    }
  } catch (erro) {
    console.warn('Não foi possível ler o endereço salvo:', erro);
  }
  return null;
}

function salvarEntregaAtual() {
  if (!entregaAtual) {
    localStorage.removeItem(ENTREGA_STORAGE_KEY);
    return;
  }
  localStorage.setItem(ENTREGA_STORAGE_KEY, JSON.stringify(entregaAtual));
}

function entregaTemEndereco(entrega) {
  return !!(entrega && entrega.cep && entrega.localidade && entrega.uf);
}

function ehEntregaLocal(entrega) {
  return !!(
    entrega &&
    normalizarCidadeEntrega(entrega.localidade) === normalizarCidadeEntrega(CIDADE_ENTREGA_LOCAL) &&
    String(entrega.uf || '').toUpperCase() === UF_ENTREGA_LOCAL
  );
}

function formatarEnderecoEntrega(entrega) {
  if (!entregaTemEndereco(entrega)) return '';
  const ruaENumero = [entrega.logradouro, entrega.numero].filter(Boolean).join(', ');
  return [
    ruaENumero,
    entrega.complemento,
    entrega.bairro,
    `${entrega.localidade}/${entrega.uf}`,
    `CEP ${entrega.cep}`
  ].filter(Boolean).join(' - ');
}

function ufEhSudeste(uf) {
  return UFS_SUDESTE.includes(String(uf || '').toUpperCase());
}

function pesoCarrinho() {
  return carrinho.reduce((total, item) => {
    const peso = PESOS_PRODUTOS[Number(item.id)] || 0;
    return total + peso * Number(item.quantidade || 0);
  }, 0);
}

function pedidoPesado() {
  return pesoCarrinho() > PESO_LIMITE_FRETE_AUTOMATICO;
}

function freteSobConsultaAtual() {
  return !!(entregaTemEndereco(entregaAtual) && !ehEntregaLocal(entregaAtual) && pedidoPesado());
}

function calcularFreteEntrega(entrega) {
  if (!entregaTemEndereco(entrega)) return 0;
  if (ehEntregaLocal(entrega)) return 0;
  return ufEhSudeste(entrega.uf) ? FRETE_SUDESTE : FRETE_OUTRAS_REGIOES;
}

function calcularResumoPedido() {
  const subtotalCents = carrinho.reduce(
    (s, i) => s + Math.round(Number(i.preco || 0) * 100) * Number(i.quantidade || 0),
    0,
  );
  const subtotal = subtotalCents / 100;
  const freteSobConsulta = freteSobConsultaAtual();
  const frete = freteSobConsulta ? 0 : calcularFreteEntrega(entregaAtual);
  const freteCents = Math.round(frete * 100);
  const totalCents = subtotalCents + freteCents;
  const descontoPixCents = Math.round(subtotalCents * DESCONTO_PIX);
  const totalPixCents = totalCents - descontoPixCents;
  const total = totalCents / 100;
  const descontoPix = descontoPixCents / 100;
  const totalPix = totalPixCents / 100;
  return { subtotal, frete, total, descontoPix, totalPix, freteSobConsulta };
}

function textoFreteEntrega() {
  if (!entregaTemEndereco(entregaAtual)) return 'Calcule pelo CEP';
  if (ehEntregaLocal(entregaAtual)) return 'Grátis (Itaguaí)';
  if (freteSobConsultaAtual()) return `Sob consulta (acima de ${PESO_LIMITE_FRETE_AUTOMATICO} kg)`;
  if (ufEhSudeste(entregaAtual.uf)) return `${formatBRL(FRETE_SUDESTE)} (Sudeste)`;
  return `${formatBRL(FRETE_OUTRAS_REGIOES)} (outras regiões)`;
}

function atualizarValoresCarrinho() {
  const resumo = calcularResumoPedido();
  const subtotalEl = document.getElementById('subtotal');
  const freteEl = document.getElementById('frete');
  const totalEl = document.getElementById('total');
  const totalPixEl = document.getElementById('totalPix');
  if (subtotalEl) subtotalEl.innerText = formatBRL(resumo.subtotal);
  if (freteEl) freteEl.innerText = textoFreteEntrega();
  if (totalEl) totalEl.innerText = resumo.freteSobConsulta ? 'A confirmar' : formatBRL(resumo.total);
  if (totalPixEl) totalPixEl.innerText = resumo.freteSobConsulta ? 'A confirmar' : formatBRL(resumo.totalPix);
  const aviso = document.getElementById('fretePesadoAviso');
  if (aviso) aviso.style.display = resumo.freteSobConsulta ? 'block' : 'none';
  const btnPix = document.getElementById('btnPagarPix');
  const btnCartao = document.getElementById('btnPagarCartao');
  if (btnPix) btnPix.disabled = resumo.freteSobConsulta;
  if (btnCartao) btnCartao.disabled = resumo.freteSobConsulta;
}

function preencherCamposEntrega() {
  const cep = document.getElementById('cepInput');
  const numero = document.getElementById('enderecoNumero');
  const complemento = document.getElementById('enderecoComplemento');
  if (cep) cep.value = entregaAtual?.cep || '';
  if (numero) numero.value = entregaAtual?.numero || '';
  if (complemento) complemento.value = entregaAtual?.complemento || '';
}

function mostrarStatusEntrega(mensagem, classe) {
  const status = document.getElementById('entregaStatus');
  if (!status) return;
  status.className = 'entrega-status' + (classe ? ' ' + classe : '');
  status.innerText = mensagem || '';
}

function renderizarEntrega() {
  const enderecoBox = document.getElementById('entregaEndereco');
  const enderecoTexto = document.getElementById('entregaEnderecoTexto');

  if (!entregaTemEndereco(entregaAtual)) {
    if (enderecoBox) enderecoBox.style.display = 'none';
    mostrarStatusEntrega('Informe o CEP para calcular a entrega. Entrega local grátis em Itaguaí.');
    atualizarValoresCarrinho();
    return;
  }

  const local = ehEntregaLocal(entregaAtual);
  if (enderecoBox) enderecoBox.style.display = 'block';
  if (enderecoTexto) enderecoTexto.innerText = formatarEnderecoEntrega(entregaAtual);
  atualizarValoresCarrinho();
  if (local) {
    mostrarStatusEntrega('Entrega local em Itaguaí: grátis.', 'ok');
  } else if (freteSobConsultaAtual()) {
    mostrarStatusEntrega(`Pedido acima de ${PESO_LIMITE_FRETE_AUTOMATICO} kg (estimado): frete sob consulta. Use o botão Finalizar no WhatsApp.`, 'fora');
  } else if (ufEhSudeste(entregaAtual.uf)) {
    mostrarStatusEntrega(`Frete para o Sudeste: ${formatBRL(FRETE_SUDESTE)}.`, 'fora');
  } else {
    mostrarStatusEntrega(`Frete para outras regiões: ${formatBRL(FRETE_OUTRAS_REGIOES)}.`, 'fora');
  }
}

function limparEnderecoEncontrado() {
  entregaAtual = null;
  salvarEntregaAtual();
  const enderecoBox = document.getElementById('entregaEndereco');
  if (enderecoBox) enderecoBox.style.display = 'none';
  atualizarValoresCarrinho();
}

function atualizarEntregaDosCampos() {
  if (!entregaAtual) return;
  const numero = document.getElementById('enderecoNumero');
  const complemento = document.getElementById('enderecoComplemento');
  if (numero) entregaAtual.numero = numero.value;
  if (complemento) entregaAtual.complemento = complemento.value;
  salvarEntregaAtual();
}

function validarEnderecoParaPedido() {
  atualizarEntregaDosCampos();
  const cepCampo = limparCep(document.getElementById('cepInput')?.value || '');
  if (
    !cepCampo ||
    !entregaTemEndereco(entregaAtual) ||
    !entregaAtual.logradouro ||
    cepCampo !== limparCep(entregaAtual.cep)
  ) {
    alert('Informe o CEP, clique em Calcular e confira o endereço antes de finalizar.');
    document.getElementById('cepInput')?.focus();
    return false;
  }
  if (!String(entregaAtual.numero || '').trim()) {
    alert('Informe o número do endereço de entrega.');
    document.getElementById('enderecoNumero')?.focus();
    return false;
  }
  return true;
}

function validarEntregaParaPagamentoOnline() {
  return validarEnderecoParaPedido();
}

function obterEntregaParaPedido() {
  if (!entregaTemEndereco(entregaAtual)) return null;
  return {
    cep: limparCep(entregaAtual.cep),
    logradouro: String(entregaAtual.logradouro || '').trim(),
    numero: String(entregaAtual.numero || '').trim(),
    complemento: String(entregaAtual.complemento || '').trim(),
    bairro: String(entregaAtual.bairro || '').trim(),
    localidade: String(entregaAtual.localidade || '').trim(),
    uf: String(entregaAtual.uf || '').trim().toUpperCase()
  };
}

window.buscarCep = async function () {
  const input = document.getElementById('cepInput');
  const botao = document.getElementById('btnBuscarCep');
  if (!input) return;

  const cep = limparCep(input.value);
  if (cep.length !== 8) {
    mostrarStatusEntrega('Informe um CEP válido com 8 dígitos.', 'erro');
    input.focus();
    return;
  }

  const textoBotao = botao ? botao.textContent : 'Calcular';
  if (botao) {
    botao.disabled = true;
    botao.textContent = 'Buscando...';
  }
  mostrarStatusEntrega('Buscando endereço no ViaCEP...');

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!resposta.ok) throw new Error('Falha ao consultar o ViaCEP');
    const dados = await resposta.json();

    if (dados.erro || !dados.localidade || !dados.uf) {
      limparEnderecoEncontrado();
      mostrarStatusEntrega('CEP não encontrado. Confira o número e tente novamente.', 'erro');
      input.focus();
      return;
    }

    const cepAnterior = limparCep(entregaAtual?.cep || '');
    const manterNumero = cepAnterior === cep;
    const local = normalizarCidadeEntrega(dados.localidade) === normalizarCidadeEntrega(CIDADE_ENTREGA_LOCAL) &&
      String(dados.uf).toUpperCase() === UF_ENTREGA_LOCAL;

    entregaAtual = {
      cep: mascararCep(cep),
      logradouro: String(dados.logradouro || ''),
      numero: manterNumero ? String(entregaAtual?.numero || '') : '',
      complemento: manterNumero ? String(entregaAtual?.complemento || '') : '',
      bairro: String(dados.bairro || ''),
      localidade: String(dados.localidade || ''),
      uf: String(dados.uf || '').toUpperCase(),
      local
    };
    salvarEntregaAtual();
    preencherCamposEntrega();
    renderizarEntrega();

    if (local) {
      const numeroInput = document.getElementById('enderecoNumero');
      if (numeroInput && !numeroInput.value) numeroInput.focus();
    }
  } catch (erro) {
    console.error('Erro ao consultar o ViaCEP:', erro);
    limparEnderecoEncontrado();
    mostrarStatusEntrega('Não foi possível consultar o CEP. Verifique sua conexão e tente novamente.', 'erro');
  } finally {
    if (botao) {
      botao.disabled = false;
      botao.textContent = textoBotao || 'Calcular';
    }
  }
};

document.getElementById('cepInput')?.addEventListener('input', (e) => {
  e.target.value = mascararCep(e.target.value);
});

document.getElementById('cepInput')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    window.buscarCep();
  }
});

document.getElementById('enderecoNumero')?.addEventListener('input', (e) => {
  if (!entregaAtual) return;
  entregaAtual.numero = e.target.value;
  salvarEntregaAtual();
});

document.getElementById('enderecoComplemento')?.addEventListener('input', (e) => {
  if (!entregaAtual) return;
  entregaAtual.complemento = e.target.value;
  salvarEntregaAtual();
});

window.adicionarAoCarrinho = function (id) {
  const prod = produtos.find(p => p.id === id);
  if (!prod) return;

  const user = getUsuarioLogado();
  const isLojista = user && user.tipo === 'lojista' && user.status_aprovacao === 'aprovado';
  const preco = isLojista ? prod.precoAtacado : prod.precoVarejo;

  const item = carrinho.find(i => i.id === id);
  if (item) {
    item.quantidade++;
  } else {
    carrinho.push({ 
      id, 
      nome: prod.nome, 
      preco: preco, 
      foto: prod.fotos[0], 
      marca: prod.marca, 
      quantidade: 1 
    });
  }
  salvarCarrinho();
  mostrarToast(`✅ "${prod.nome}" adicionado!`);
};
window.removerDoCarrinho = function (id) { carrinho = carrinho.filter(i => i.id !== id); salvarCarrinho(); renderizarCarrinho(); };
window.alterarQtd = function (id, delta) {
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.quantidade += delta;
  if (item.quantidade <= 0) return removerDoCarrinho(id);
  salvarCarrinho(); renderizarCarrinho();
};
window.limparCarrinho = function () {
  if (!confirm('Tem certeza que deseja limpar todo o carrinho?')) return;
  carrinho = []; salvarCarrinho(); renderizarCarrinho(); mostrarToast('🗑️ Carrinho esvaziado');
};
window.abrirCarrinho = function () { sincronizarPrecosCarrinho(); preencherCamposEntrega(); renderizarCarrinho(); document.getElementById('modalCarrinho').style.display = 'flex'; };
window.fecharCarrinho = function () { document.getElementById('modalCarrinho').style.display = 'none'; };
document.getElementById('modalCarrinho')?.addEventListener('click', (e) => { if (e.target.id === 'modalCarrinho') fecharCarrinho(); });
document.getElementById('cartBtn')?.addEventListener('click', abrirCarrinho);

window.renderizarCarrinho = function () {
  const container = document.getElementById('carrinhoItens');
  const resumo = document.getElementById('carrinhoResumo');
  const vazio = document.getElementById('carrinhoVazio');
  if (!container || !resumo || !vazio) return;

  if (carrinho.length === 0) {
    container.innerHTML = ''; resumo.style.display = 'none'; vazio.style.display = 'block'; return;
  }
  vazio.style.display = 'none'; resumo.style.display = 'block';

  container.innerHTML = carrinho.map(item => `
    <div class="carrinho-item"> 
      <img src="${item.foto}" alt="${item.nome}">
      <div class="carrinho-item-info">
        <span class="item-marca">${item.marca}</span>
        <h4>${item.nome}</h4>
        <p class="item-preco">${formatBRL(item.preco)}</p>
        <div class="qtd-controle">
          <button onclick="alterarQtd(${item.id}, -1)">−</button>
          <span>${item.quantidade}</span>
          <button onclick="alterarQtd(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="btn-remover" onclick="removerDoCarrinho(${item.id})" title="Remover"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');

  renderizarEntrega();
};

// ========== WHATSAPP ==========
window.finalizarPedidoWhatsApp = function () {
  if (carrinho.length === 0) {
    mostrarToast('⚠️ Seu carrinho está vazio!', 'erro');
    return;
  }

  sincronizarPrecosCarrinho();
  if (!validarEnderecoParaPedido()) return;
  renderizarCarrinho();
  const resumo = calcularResumoPedido();
  const subtotal = resumo.subtotal;
  const total = resumo.total;
  const totalPix = resumo.totalPix;
  const user = getUsuarioLogado();
  const enderecoTexto = formatarEnderecoEntrega(entregaAtual);
  const freteTexto = textoFreteEntrega();
  
  let msg = `*🛒 NOVO PEDIDO - MPF ELETRÔNICOS*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

  if (user) {
    msg += `*👤 CLIENTE:*\nNome: ${user.nome}\nTelefone: ${user.telefone}\n\n━━━━━━━━━━━━━━━━━━━━━\n\n`;
  }

  msg += `*🚚 ENTREGA:*\n${enderecoTexto}\n\n━━━━━━━━━━━━━━━━━━━━━\n\n`;

  msg += `*📦 PRODUTOS:*\n\n`;

  carrinho.forEach((item, i) => {
    msg += `*${i + 1}. ${item.nome}*\nMarca: ${item.marca.toUpperCase()}\nQtd: ${item.quantidade} x ${formatBRL(item.preco)}\nSubtotal: *${formatBRL(item.preco * item.quantidade)}*\n\n`;
  });

  msg += `━━━━━━━━━━━━━━━━━━━━━\n*💰 SUBTOTAL:* ${formatBRL(subtotal)}\n`;
  if (resumo.freteSobConsulta) {
    msg += `*🚚 FRETE:* Sob consulta (pedido acima de ${PESO_LIMITE_FRETE_AUTOMATICO} kg)\n`;
    msg += `*⚡ SUBTOTAL NO PIX (3% OFF nos produtos):* *${formatBRL(totalPix)}*\n`;
    msg += `*💳 TOTAL:* A confirmar após o frete\n`;
  } else {
    msg += `*🚚 FRETE:* ${freteTexto}\n*💳 TOTAL NO CARTÃO:* *${formatBRL(total)}*\n*⚡ TOTAL NO PIX (3% OFF nos produtos):* *${formatBRL(totalPix)}*\n`;
  }
  msg += `━━━━━━━━━━━━━━━━━━━━━\n\nOlá! Gostaria de finalizar este pedido. 😊\nAguardo instruções para pagamento e entrega.`;

  if (user) {
    const pedidos = JSON.parse(localStorage.getItem('mpf_pedidos')) || [];
    pedidos.push({
      data: new Date().toISOString(),
      total: resumo.freteSobConsulta ? 'A confirmar' : formatBRL(total),
      totalPix: resumo.freteSobConsulta ? 'A confirmar' : formatBRL(totalPix),
      frete: freteTexto,
      endereco: enderecoTexto,
      itens: carrinho.map(i => ({ nome: i.nome, quantidade: i.quantidade }))
    });
    localStorage.setItem('mpf_pedidos', JSON.stringify(pedidos));
  }

  window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(msg)}`, '_blank');
  mostrarToast('📲 Redirecionando para o WhatsApp...');
};

// ========== SESSÃO SUPABASE ==========
const CHAVE_SESSAO_MPF = 'mpf_sessao_supabase';

window.getUsuarioLogado = function () {
  return JSON.parse(localStorage.getItem(CHAVE_SESSAO_MPF)) || null;
};

function salvarSessao(user) {
  localStorage.setItem(CHAVE_SESSAO_MPF, JSON.stringify(user));
}

function limparSessao() {
  localStorage.removeItem(CHAVE_SESSAO_MPF);
}

window.atualizarModoLojista = function () {
  const user = getUsuarioLogado();
  const isLojista = !!(user && user.tipo === 'lojista' && user.status_aprovacao === 'aprovado');
  document.body.classList.toggle('modo-lojista', isLojista);
};

function atualizarPrecosDaTela() {
  renderizarProdutos(produtos);
  if (typeof sincronizarPrecosCarrinho === 'function') sincronizarPrecosCarrinho();
  if (typeof renderizarCarrinho === 'function') renderizarCarrinho();
}

async function restaurarSessaoSupabase() {
  try {
    const { data: sessaoData, error } = await supabaseClient.auth.getSession();
    if (error) throw error;

    const sessao = sessaoData.session;
    if (!sessao) {
      limparSessao();
      document.body.classList.remove('modo-lojista');
      atualizarBotaoLogin();
      atualizarPrecosDaTela();
      return;
    }

    const perfil = await obterOuCriarPerfil(sessao.user);
    const usuario = montarUsuario(perfil, sessao.user.email);

    salvarSessao(usuario);
    atualizarBotaoLogin();
    atualizarModoLojista();
    atualizarPrecosDaTela();
    console.log('✅ Sessão Supabase restaurada!');
  } catch (error) {
    console.error('Erro ao restaurar sessão:', error);
    limparSessao();
    document.body.classList.remove('modo-lojista');
    atualizarBotaoLogin();
    atualizarPrecosDaTela();
  }
}

document.getElementById('loginBtn')?.addEventListener('click', (e) => {
  e.preventDefault();
  const modal = document.getElementById('modalLogin');
  if (!modal) return;
  modal.style.display = 'flex';
  const logado = getUsuarioLogado();
  if (logado) mostrarAreaLogado(logado);
  else mudarAba('login');
});
document.getElementById('loginEmail')?.addEventListener('input', () => atualizarBotaoReenvio());

window.fecharModalLogin = function () { document.getElementById('modalLogin').style.display = 'none'; };
document.getElementById('modalLogin')?.addEventListener('click', (e) => { if (e.target.id === 'modalLogin') fecharModalLogin(); });

window.mudarAba = function (aba) {
  const telas = ['formLogin', 'formCadastro', 'formRecuperar', 'formNovaSenha', 'formEditarPerfil', 'areaLogado'];
  telas.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
  const tabLogin = document.getElementById('tabLogin');
  const tabCadastro = document.getElementById('tabCadastro');
  if (tabLogin) tabLogin.classList.remove('active');
  if (tabCadastro) tabCadastro.classList.remove('active');

  if (aba === 'login') { document.getElementById('formLogin').style.display = 'block'; if (tabLogin) tabLogin.classList.add('active'); atualizarBotaoReenvio(); }
  else if (aba === 'cadastro') { document.getElementById('formCadastro').style.display = 'block'; if (tabCadastro) tabCadastro.classList.add('active'); }
  else if (aba === 'recuperar') { document.getElementById('formRecuperar').style.display = 'block'; }
  else if (aba === 'novaSenha') { document.getElementById('formNovaSenha').style.display = 'block'; }
  else if (aba === 'editar') { document.getElementById('formEditarPerfil').style.display = 'block'; }
};

// ========== HELPERS DE AUTENTICAÇÃO ==========
function traduzirErroAuth(error) {
  const msg = String(error?.message || '').toLowerCase();
  const code = String(error?.code || '').toLowerCase();

  if (code === 'email_not_confirmed' || msg.includes('email not confirmed')) {
    return 'Seu e-mail ainda não foi confirmado. Confirme pelo link enviado para a sua caixa de entrada (verifique também o spam).';
  }
  if (code === 'invalid_credentials' || msg.includes('invalid login credentials')) {
    return 'E-mail ou senha incorretos.';
  }
  if (code === 'user_already_exists' || msg.includes('already registered') || msg.includes('user already exists')) {
    return 'Este e-mail já está cadastrado.';
  }
  if (code === 'over_email_send_rate_limit' || msg.includes('rate limit') || msg.includes('too many requests')) {
    return 'Muitas tentativas. Aguarde alguns minutos e tente novamente.';
  }
  if (code === 'weak_password' || msg.includes('password should be') || msg.includes('password is too short')) {
    return 'A senha deve ter pelo menos 8 caracteres.';
  }
  if (code === 'signup_disabled') {
    return 'O cadastro de novas contas está desativado no momento.';
  }
  if (code === 'email_address_invalid' || msg.includes('invalid email')) {
    return 'E-mail inválido.';
  }
  return error?.message || 'Erro desconhecido.';
}

function ehErroEmailNaoConfirmado(error) {
  const msg = String(error?.message || '').toLowerCase();
  const code = String(error?.code || '').toLowerCase();
  return code === 'email_not_confirmed' || msg.includes('email not confirmed');
}

function validarCnpj(cnpj) {
  const numeros = String(cnpj || '').replace(/\D/g, '');
  if (numeros.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(numeros)) return false;

  const calcularDigito = (base) => {
    let peso = base.length - 7;
    let soma = 0;
    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * peso--;
      if (peso < 2) peso = 9;
    }
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };

  const base = numeros.slice(0, 12);
  const d1 = calcularDigito(base);
  const d2 = calcularDigito(base + d1);
  return numeros[12] === String(d1) && numeros[13] === String(d2);
}

// Intervalo mínimo entre reenvios de e-mail de confirmação (em segundos)
const COOLDOWN_REENVIO_SEGUNDOS = 60;

function chaveCooldownReenvio(email) {
  return 'mpf_cooldown_reenvio_' + encodeURIComponent(String(email || '').toLowerCase());
}

function segundosRestantesReenvio(email) {
  if (!email) return 0;
  try {
    const ate = Number(localStorage.getItem(chaveCooldownReenvio(email)) || 0);
    const restante = Math.ceil((ate - Date.now()) / 1000);
    return restante > 0 ? restante : 0;
  } catch (e) {
    return 0;
  }
}

function iniciarCooldownReenvio(email, segundos) {
  if (!email) return;
  try {
    localStorage.setItem(chaveCooldownReenvio(email), String(Date.now() + segundos * 1000));
  } catch (e) { /* localStorage indisponível */ }
  atualizarBotaoReenvio();
}

function extrairSegundosDeEspera(error) {
  const msg = String(error?.message || '');
  const m = msg.match(/(\d+)\s*seconds?/i);
  return m ? Number(m[1]) : 0;
}

function atualizarBotaoReenvio() {
  const btn = document.getElementById('btnReenviarConfirmacao');
  if (!btn) return;
  clearInterval(window._timerReenvioConfirmacao);
  window._timerReenvioConfirmacao = null;
  const email = (document.getElementById('loginEmail')?.value || '').trim().toLowerCase();
  const restante = email ? segundosRestantesReenvio(email) : 0;
  const normalizar = () => {
    btn.innerText = 'Reenviar confirmação';
    btn.classList.remove('cooldown');
    btn.removeAttribute('aria-disabled');
  };
  if (restante <= 0) {
    normalizar();
    return;
  }

  const exibir = () => {
    const emailAtual = (document.getElementById('loginEmail')?.value || '').trim().toLowerCase();
    if (emailAtual !== email) {
      atualizarBotaoReenvio();
      return;
    }
    const r = segundosRestantesReenvio(email);
    if (r <= 0) {
      clearInterval(window._timerReenvioConfirmacao);
      window._timerReenvioConfirmacao = null;
      normalizar();
      return;
    }
    btn.innerText = `Reenviar em ${r}s`;
    btn.classList.add('cooldown');
    btn.setAttribute('aria-disabled', 'true');
  };
  exibir();
  window._timerReenvioConfirmacao = setInterval(exibir, 1000);
}

window.reenviarConfirmacao = async function () {
  const email = document.getElementById('loginEmail')?.value.trim().toLowerCase();
  if (!email) {
    alert('⚠️ Digite seu e-mail no campo de login e tente novamente.');
    return;
  }
  const restante = segundosRestantesReenvio(email);
  if (restante > 0) {
    alert(`⏳ Aguarde ${restante} segundo(s) para reenviar o e-mail de confirmação.`);
    return;
  }
  await reenviarEmailConfirmacao(email);
};

async function reenviarEmailConfirmacao(email) {
  const restante = segundosRestantesReenvio(email);
  if (restante > 0) {
    alert(`⏳ Aguarde ${restante} segundo(s) para reenviar o e-mail de confirmação.`);
    atualizarBotaoReenvio();
    return false;
  }

  // Aplica o intervalo antes da requisição para evitar cliques repetidos
  iniciarCooldownReenvio(email, COOLDOWN_REENVIO_SEGUNDOS);

  try {
    const { error } = await supabaseClient.auth.resend({ type: 'signup', email: email });
    if (error) throw error;
    alert('📧 Se houver um cadastro pendente para este e-mail, reenviamos o link de confirmação. Verifique a caixa de entrada e o spam.');
    return true;
  } catch (error) {
    const segundosServidor = extrairSegundosDeEspera(error);
    if (segundosServidor > 0) iniciarCooldownReenvio(email, segundosServidor);
    console.error('Erro ao reenviar confirmação:', error);
    alert('❌ Não foi possível reenviar o e-mail de confirmação: ' + traduzirErroAuth(error));
    return false;
  }
}

async function obterOuCriarPerfil(authUser) {
  const campos = 'id, nome, telefone, tipo_conta, cnpj, status_aprovacao';
  const { data: existente, error: erroBusca } = await supabaseClient
    .from('perfis')
    .select(campos)
    .eq('id', authUser.id)
    .maybeSingle();

  if (erroBusca) throw erroBusca;
  if (existente) {
    try { localStorage.removeItem('mpf_cadastro_pendente'); } catch (e) { /* ignore */ }
    return existente;
  }

  let pendente = null;
  try { pendente = JSON.parse(localStorage.getItem('mpf_cadastro_pendente') || 'null'); } catch (e) { pendente = null; }
  const mesmoEmail = pendente && String(pendente.email || '').toLowerCase() === String(authUser.email || '').toLowerCase();
  const dadosPendentes = mesmoEmail ? pendente : null;
  const meta = authUser.user_metadata || {};
  const tipoConta = meta.tipo_conta || dadosPendentes?.tipo_conta || 'consumidor';
  const novoPerfil = {
    id: authUser.id,
    nome: meta.nome || dadosPendentes?.nome || (authUser.email || '').split('@')[0],
    telefone: meta.telefone || dadosPendentes?.telefone || '',
    tipo_conta: tipoConta,
    cnpj: tipoConta === 'lojista' ? (meta.cnpj || dadosPendentes?.cnpj || null) : null,
    status_aprovacao: tipoConta === 'lojista' ? (meta.status_aprovacao || dadosPendentes?.status_aprovacao || 'pendente') : 'aprovado'
  };

  const { error: erroCriar } = await supabaseClient.from('perfis').insert([novoPerfil]);
  if (erroCriar) throw erroCriar;
  try { localStorage.removeItem('mpf_cadastro_pendente'); } catch (e) { /* ignore */ }
  return novoPerfil;
}

function mostrarAvisoConfirmacao(texto) {
  const aviso = document.getElementById('avisoConfirmacao');
  if (!aviso) return;
  aviso.innerText = texto || '';
  aviso.style.display = texto ? 'block' : 'none';
}

function montarUsuario(perfil, email) {
  return {
    id: perfil.id,
    nome: perfil.nome,
    email: email,
    telefone: perfil.telefone || '',
    tipo: perfil.tipo_conta,
    cnpj: perfil.cnpj,
    status_aprovacao: perfil.status_aprovacao
  };
}

window.fazerCadastro = async function (e) {
  e.preventDefault();
  const nome = document.getElementById('cadNome').value.trim();
  const email = document.getElementById('cadEmail').value.trim().toLowerCase();
  const telefone = document.getElementById('cadTelefone').value.trim();
  const senha = document.getElementById('cadSenha').value;
  const senha2 = document.getElementById('cadSenha2').value;
  const tipoConta = document.getElementById('tipoConta').value;
  const cnpj = document.getElementById('cadCnpj')?.value.trim() || '';

  if (!nome || !email || !telefone) { alert('⚠️ Preencha todos os campos obrigatórios.'); return; }
  if (senha.length < 8) { alert('⚠️ A senha deve ter pelo menos 8 caracteres.'); return; }
  if (senha !== senha2) { alert('⚠️ As senhas não coincidem!'); return; }
  if (tipoConta === 'lojista' && !validarCnpj(cnpj)) {
    alert('⚠️ Informe um CNPJ válido (14 dígitos).');
    return;
  }

  try {
    const { data: authData, error: authError } = await supabaseClient.auth.signUp({
      email: email,
      password: senha,
      options: {
        emailRedirectTo: obterUrlAtualAuth(),
        data: {
          nome: nome,
          telefone: telefone,
          tipo_conta: tipoConta,
          cnpj: tipoConta === 'lojista' ? cnpj.replace(/\D/g, '') : null,
          status_aprovacao: tipoConta === 'lojista' ? 'pendente' : 'aprovado'
        }
      }
    });

    if (authError) throw authError;
    if (!authData?.user) throw new Error('Não foi possível criar a conta. Tente novamente.');

    if (Array.isArray(authData.user.identities) && authData.user.identities.length === 0) {
      const loginEmail = document.getElementById('loginEmail');
      if (loginEmail) loginEmail.value = email;
      mostrarAvisoConfirmacao(`Já existe um cadastro para ${email}. Se o e-mail ainda não foi confirmado, use "Reenviar confirmação".`);
      alert('⚠️ Este e-mail já possui cadastro. Tente entrar ou use "Reenviar confirmação" se ainda não confirmou o e-mail.');
      mudarAba('login');
      return;
    }

    if (authData.session) {
      const perfil = await obterOuCriarPerfil(authData.user);
      const usuario = montarUsuario(perfil, authData.user.email);
      salvarSessao(usuario);
      mostrarAreaLogado(usuario);
      atualizarBotaoLogin();
      atualizarModoLojista();
      renderizarProdutos(produtos);
      if (usuario.tipo === 'lojista' && usuario.status_aprovacao !== 'aprovado') {
        alert('⏳ Conta criada! Seu cadastro de lojista está aguardando aprovação.');
      } else {
        alert(`🎉 Conta criada com sucesso, ${nome}!`);
      }
      return;
    }

    try {
      localStorage.setItem('mpf_cadastro_pendente', JSON.stringify({
        email: email,
        nome: nome,
        telefone: telefone,
        tipo_conta: tipoConta,
        cnpj: tipoConta === 'lojista' ? cnpj.replace(/\D/g, '') : null,
        status_aprovacao: tipoConta === 'lojista' ? 'pendente' : 'aprovado'
      }));
    } catch (e) { /* localStorage indisponível */ }

    mostrarAvisoConfirmacao(`Enviamos um link de confirmação para ${email}. Confirme o e-mail e depois faça login.`);
    const loginEmail = document.getElementById('loginEmail');
    if (loginEmail) loginEmail.value = email;
    alert(`📧 Conta criada! Enviamos um link de confirmação para ${email}.\n\nAbra o e-mail e clique no link para ativar sua conta. Verifique também o spam. Depois é só entrar.`);
    mudarAba('login');
  } catch (error) {
    console.error('Erro no cadastro:', error);
    alert('❌ Não foi possível criar a conta: ' + traduzirErroAuth(error));
  }
};

window.fazerLogin = async function (e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const senha = document.getElementById('loginSenha').value;

  if (!email || !senha) { alert('⚠️ Preencha e-mail e senha.'); return; }

  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password: senha });
    if (error) throw error;

    const perfil = await obterOuCriarPerfil(data.user);
    const usuario = montarUsuario(perfil, data.user.email);

    salvarSessao(usuario);
    mostrarAvisoConfirmacao('');

    if (usuario.tipo === 'lojista' && usuario.status_aprovacao !== 'aprovado') {
      document.body.classList.remove('modo-lojista');
      alert('⏳ Seu cadastro de lojista está aguardando aprovação. Você poderá acessar os preços especiais após a aprovação.');
      mostrarAreaLogado(usuario);
      atualizarBotaoLogin();
      atualizarModoLojista();
      return;
    }

    mostrarAreaLogado(usuario);
    atualizarBotaoLogin();
    atualizarModoLojista();
    atualizarPrecosDaTela();
    alert(`🎉 Bem-vindo(a) de volta, ${usuario.nome}!`);
  } catch (error) {
    console.error('Erro no login Supabase:', error);

    if (ehErroEmailNaoConfirmado(error)) {
      const restante = segundosRestantesReenvio(email);
      if (restante > 0) {
        mostrarAvisoConfirmacao(`O e-mail ${email} ainda não foi confirmado. Aguarde ${restante} segundo(s) para reenviar o link.`);
        atualizarBotaoReenvio();
        return;
      }
      mostrarAvisoConfirmacao(`O e-mail ${email} ainda não foi confirmado. Abra o link enviado para sua caixa de entrada e tente entrar novamente.`);
      const reenviar = confirm('⚠️ Seu e-mail ainda não foi confirmado.\n\nVerifique a caixa de entrada (e o spam) pelo link de confirmação.\n\nDeseja reenviar o e-mail de confirmação agora?');
      if (reenviar) await reenviarEmailConfirmacao(email);
      return;
    }

    alert('❌ Não foi possível entrar: ' + traduzirErroAuth(error));
  }
};

window.fazerLogout = async function () {
  if (!confirm('Deseja sair da conta?')) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    limparSessao();
    document.body.classList.remove('modo-lojista');
    fecharModalLogin();
    atualizarBotaoLogin();
    atualizarPrecosDaTela();
    mostrarToast('👋 Você saiu da conta.');
  } catch (error) {
    console.error('Erro ao sair:', error);
    alert('Não foi possível sair da conta: ' + traduzirErroAuth(error));
  }
};

window.mostrarAreaLogado = function (user) {
  const formularios = ['formLogin', 'formCadastro', 'formRecuperar', 'formNovaSenha', 'formEditarPerfil'];
  formularios.forEach(id => {
    const elemento = document.getElementById(id);
    if (elemento) elemento.style.display = 'none';
  });

  const area = document.getElementById('areaLogado');
  if (area) area.style.display = 'block';

  const preencher = (id, valor) => {
    const elemento = document.getElementById(id);
    if (elemento) elemento.innerText = valor || '';
  };

  preencher('userNome', user.nome);
  preencher('userEmail', user.email);
  preencher('userTelefone', user.telefone);

  const avatar = document.getElementById('userAvatar');
  if (avatar) {
    avatar.innerText = (user.nome || '?').charAt(0).toUpperCase();
  }

  const modal = document.getElementById('modalLogin');
  if (modal) modal.style.display = 'flex';
  atualizarModoLojista();
};

window.atualizarBotaoLogin = function () {
  const btn = document.getElementById('loginBtn');
  if (!btn) return;
  const user = getUsuarioLogado();
  if (user) btn.innerHTML = `<i class="fas fa-user-check"></i><span>${user.nome.split(' ')[0]}</span>`;
  else btn.innerHTML = `<i class="fas fa-user"></i><span>Login</span>`;
};

window.abrirEdicaoPerfil = function() {
  const user = getUsuarioLogado();
  if (!user) return;
  document.getElementById('areaLogado').style.display = 'none';
  document.getElementById('formEditarPerfil').style.display = 'block';
  document.getElementById('editNome').value = user.nome;
  document.getElementById('editTelefone').value = user.telefone;
};

window.cancelarEdicao = function() {
  document.getElementById('formEditarPerfil').style.display = 'none';
  document.getElementById('areaLogado').style.display = 'block';
};

window.salvarEdicaoPerfil = async function(e) {
  e.preventDefault();
  const userLogado = getUsuarioLogado();
  if (!userLogado) return;

  const novoNome = document.getElementById('editNome').value.trim();
  const novoTelefone = document.getElementById('editTelefone').value.trim();

  if (!novoNome) { alert('Informe seu nome.'); return; }

  try {
    const { data, error } = await supabaseClient
      .from('perfis')
      .update({ nome: novoNome, telefone: novoTelefone })
      .eq('id', userLogado.id)
      .select('id,nome,telefone,tipo_conta,cnpj,status_aprovacao')
      .single();

    if (error) throw error;

    const userAtualizado = {
      ...userLogado,
      nome: data.nome,
      telefone: data.telefone || '',
      tipo: data.tipo_conta,
      cnpj: data.cnpj,
      status_aprovacao: data.status_aprovacao
    };

    salvarSessao(userAtualizado);
    alert('✅ Perfil atualizado!');
    document.getElementById('formEditarPerfil').style.display = 'none';
    mostrarAreaLogado(userAtualizado);
    atualizarBotaoLogin();
    atualizarModoLojista();
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    alert('❌ Não foi possível atualizar seu perfil: ' + traduzirErroAuth(error));
  }
};

window.recuperarSenha = async function(e) {
  e.preventDefault();
  const email = document.getElementById('recEmail').value.trim().toLowerCase();
  if (!email) { alert('Informe seu e-mail.'); return; }

  try {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: obterUrlAtualAuth()
    });
    if (error) throw error;
    alert('📧 Se o e-mail estiver cadastrado, você receberá as instruções para redefinir sua senha. Confira também o spam.');
    mudarAba('login');
  } catch (error) {
    console.error('Erro na recuperação de senha:', error);
    alert('❌ Não foi possível solicitar a recuperação: ' + traduzirErroAuth(error));
  }
};

window.salvarNovaSenha = async function(e) {
  e.preventDefault();
  const senha = document.getElementById('novaSenha').value;
  const senha2 = document.getElementById('novaSenha2').value;

  if (senha.length < 8) { alert('⚠️ A senha deve ter pelo menos 8 caracteres.'); return; }
  if (senha !== senha2) { alert('⚠️ As senhas não coincidem!'); return; }

  try {
    const { error } = await supabaseClient.auth.updateUser({ password: senha });
    if (error) throw error;
    alert('✅ Senha alterada com sucesso!');
    fecharModalLogin();
  } catch (error) {
    console.error('Erro ao salvar nova senha:', error);
    alert('❌ Não foi possível alterar a senha: ' + traduzirErroAuth(error));
  }
};

supabaseClient.auth.onAuthStateChange((event) => {
  if (event === 'PASSWORD_RECOVERY') {
    const modal = document.getElementById('modalLogin');
    if (modal) modal.style.display = 'flex';
    mudarAba('novaSenha');
  }
});

window.verMeusPedidos = function () {
  const pedidos = JSON.parse(localStorage.getItem('mpf_pedidos')) || [];
  if (pedidos.length === 0) { alert('📦 Nenhum pedido ainda.'); return; }
  const lista = pedidos.map((p, i) => `Pedido ${i + 1} — ${new Date(p.data).toLocaleDateString('pt-BR')}\nTotal: ${p.total}\nItens: ${p.itens.map(it => `${it.quantidade}x ${it.nome}`).join(', ')}`).join('\n\n');
  alert(`📦 Seus pedidos:\n\n${lista}`);
};

window.enviarContato = function (e) {
  e.preventDefault(); alert('✅ Mensagem enviada!'); e.target.reset();
};

// ========== PWA ==========
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => console.log('✅ SW registrado!')).catch(err => console.warn('⚠️ SW falhou:', err));
  });
}

let deferredPrompt = null;
const banner = document.getElementById('pwaInstallBanner');
const btnInstall = document.getElementById('pwaInstallBtn');
const btnDismiss = document.getElementById('pwaDismissBtn');
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

window.addEventListener('beforeinstallprompt', (e) => {
  if (isStandalone || localStorage.getItem('pwa_dismissed') === 'true') return;
  e.preventDefault(); deferredPrompt = e;
  setTimeout(() => banner?.classList.add('show'), 3000);
});

btnInstall?.addEventListener('click', async () => {
  if (!deferredPrompt) { alert('📱 Use o menu do navegador para instalar.'); return; }
  deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; banner?.classList.remove('show');
});
btnDismiss?.addEventListener('click', () => { banner?.classList.remove('show'); localStorage.setItem('pwa_dismissed', 'true'); });
window.addEventListener('appinstalled', () => { banner?.classList.remove('show'); mostrarToast('🎉 App instalado!'); });

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', async () => {
  atualizarContador();
  atualizarBotaoLogin();
  atualizarBotaoReenvio();
  
  // 👇 ADICIONE ESTA LINHA AQUI 👇
  renderizarProdutos(produtos); 
  
  await restaurarSessaoSupabase();
  sincronizarPrecosCarrinho();
  console.log('✅ MPF Eletrônicos carregado com sucesso!');
});

// ========== LÓGICA DE LOJISTA ==========
window.mudarTipoConta = function(tipo) {
  const inputCnpj = document.getElementById('cadCnpj');
  const tabConsumidor = document.getElementById('tabConsumidor');
  const tabLojista = document.getElementById('tabLojista');
  const inputTipo = document.getElementById('tipoConta');

  if (!inputTipo || !inputCnpj) return;
  inputTipo.value = tipo;

  if (tipo === 'lojista') {
    inputCnpj.style.display = 'block';
    inputCnpj.required = true;
    tabLojista?.classList.add('active');
    tabConsumidor?.classList.remove('active');
  } else {
    inputCnpj.style.display = 'none';
    inputCnpj.required = false;
    inputCnpj.value = '';
    tabConsumidor?.classList.add('active');
    tabLojista?.classList.remove('active');
  }
};

// ========== PIX AUTOMÁTICO (MERCADO PAGO / ORDERS API) ==========
let pixPedidoAtual = null;

function definirStatusPix(tipo, texto) {
  const el = document.getElementById('pixStatus');
  if (!el) return;
  el.className = 'checkout-status' + (tipo ? ' status-' + tipo : '');
  el.innerText = texto || '';
  el.style.display = texto ? 'block' : 'none';
}

function limparPixModal() {
  const qrBox = document.getElementById('pixQrBox');
  if (qrBox) qrBox.style.display = 'none';
  const img = document.getElementById('pixQrImagem');
  if (img) {
    img.removeAttribute('src');
    img.style.display = 'block';
  }
  const fallback = document.getElementById('pixQrFallback');
  if (fallback) {
    fallback.innerHTML = '';
    fallback.style.display = 'none';
  }
  const chave = document.getElementById('chavePix');
  if (chave) chave.value = '';
  const ticket = document.getElementById('pixTicketLink');
  if (ticket) {
    ticket.href = '#';
    ticket.style.display = 'none';
  }
  definirStatusPix('', '');
  pixPedidoAtual = null;
}

function mostrarQrPix(qrCode, qrBase64) {
  const img = document.getElementById('pixQrImagem');
  const fallback = document.getElementById('pixQrFallback');
  if (!img || !fallback) return;

  if (qrBase64) {
    img.src = `data:image/png;base64,${qrBase64}`;
    img.style.display = 'block';
    fallback.innerHTML = '';
    fallback.style.display = 'none';
    return;
  }

  if (qrCode && window.QRCode) {
    img.removeAttribute('src');
    img.style.display = 'none';
    fallback.innerHTML = '';
    fallback.style.display = 'flex';
    new window.QRCode(fallback, {
      text: qrCode,
      width: 180,
      height: 180,
      colorDark: '#000000',
      colorLight: '#ffffff',
      correctLevel: window.QRCode.CorrectLevel ? window.QRCode.CorrectLevel.M : 1,
    });
    return;
  }

  img.removeAttribute('src');
  img.style.display = 'none';
  fallback.innerHTML = '';
  fallback.style.display = 'none';
}

window.abrirPix = async function() {
  if (carrinho.length === 0) {
    if (typeof mostrarToast === 'function') mostrarToast('⚠️ Adicione itens no carrinho antes de pagar!', 'erro');
    else alert('Adicione itens no carrinho antes de pagar!');
    return;
  }

  if (!validarEntregaParaPagamentoOnline()) return;
  sincronizarPrecosCarrinho();
  renderizarCarrinho();
  const resumo = calcularResumoPedido();
  if (resumo.freteSobConsulta) {
    mostrarToast(`⚠️ Pedido acima de ${PESO_LIMITE_FRETE_AUTOMATICO} kg: frete sob consulta. Finalize pelo WhatsApp.`, 'erro');
    return;
  }

  const valorTotal = Number(resumo.totalPix.toFixed(2));
  const pixValorEl = document.getElementById('pixValorFinal');
  if (pixValorEl) pixValorEl.innerText = formatBRL(valorTotal);
  limparPixModal();

  const pixEmail = document.getElementById('pixEmail');
  const usuario = getUsuarioLogado();
  if (pixEmail && !pixEmail.value.trim() && usuario?.email) pixEmail.value = usuario.email;

  fecharCarrinho();
  document.getElementById('modalPix').style.display = 'flex';
  if (pixEmail && !pixEmail.value.trim()) pixEmail.focus();
};

window.gerarPixAutomatico = async function() {
  if (carrinho.length === 0) {
    mostrarToast('⚠️ Adicione itens no carrinho antes de pagar!', 'erro');
    return;
  }

  const emailInput = document.getElementById('pixEmail');
  const email = (emailInput?.value || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Informe um e-mail válido para receber a confirmação do pedido.');
    emailInput?.focus();
    return;
  }
  if (!validarEntregaParaPagamentoOnline()) return;

  sincronizarPrecosCarrinho();
  renderizarCarrinho();
  const resumo = calcularResumoPedido();
  if (resumo.freteSobConsulta) {
    mostrarToast(`⚠️ Pedido acima de ${PESO_LIMITE_FRETE_AUTOMATICO} kg: frete sob consulta. Finalize pelo WhatsApp.`, 'erro');
    return;
  }
  const entrega = obterEntregaParaPedido();
  if (!entrega) {
    alert('Informe o endereço de entrega para gerar o PIX.');
    return;
  }

  limparPixModal();
  const btn = document.getElementById('btnGerarPix');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gerando PIX...';
  }
  definirStatusPix('processando', 'Gerando QR Code PIX...');

  try {
    let token = null;
    try {
      const { data } = await supabaseClient.auth.getSession();
      token = data?.session?.access_token || null;
    } catch (erroSessao) {
      token = null;
    }
    const headers = { 'Content-Type': 'application/json', apikey: SUPABASE_KEY };
    if (token) headers.Authorization = 'Bearer ' + token;

    const valorPix = Number(resumo.totalPix.toFixed(2));
    const resposta = await fetch(CRIAR_PAGAMENTO_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        itens: carrinho.map(item => ({ id: item.id, quantidade: item.quantidade })),
        metodo: 'pix',
        pagamento: {
          payer: { email },
          transaction_amount: valorPix,
        },
        entrega,
      }),
    });
    const dados = await resposta.json().catch(() => ({}));

    if (!resposta.ok || !dados.sucesso) {
      const mensagem = dados.mensagem || 'Não foi possível gerar o PIX. Tente novamente.';
      definirStatusPix('erro', mensagem);
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-qrcode"></i> Tentar novamente';
      }
      return;
    }

    const qrCode = String(dados.qr_code || '');
    const qrBase64 = String(dados.qr_code_base64 || '');
    const ticketUrl = String(dados.ticket_url || '');
    if (!qrCode && !qrBase64 && !ticketUrl) {
      definirStatusPix('erro', 'O Mercado Pago não retornou o QR Code. Tente novamente.');
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-qrcode"></i> Tentar novamente';
      }
      return;
    }

    const chave = document.getElementById('chavePix');
    if (chave) chave.value = qrCode;
    const qrBox = document.getElementById('pixQrBox');
    if (qrBox) qrBox.style.display = 'block';
    mostrarQrPix(qrCode, qrBase64);

    const ticket = document.getElementById('pixTicketLink');
    if (ticket && ticketUrl) {
      ticket.href = ticketUrl;
      ticket.style.display = 'inline-block';
    }

    pixPedidoAtual = {
      pedidoId: dados.pedido_id || null,
      orderId: dados.order_id || null,
      email,
      valor: valorPix,
    };
    definirStatusPix('pendente', 'PIX gerado! Pague com o QR Code ou copie o código. A confirmação será enviada automaticamente por e-mail.');
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-sync"></i> Gerar novo PIX';
    }
  } catch (erro) {
    console.error('Erro ao gerar PIX:', erro);
    definirStatusPix('erro', 'Erro de conexão ao gerar o PIX. Tente novamente.');
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-qrcode"></i> Tentar novamente';
    }
  }
};

window.fecharModalPix = function() {
  document.getElementById('modalPix').style.display = 'none';
  abrirCarrinho();
};

document.getElementById('modalPix')?.addEventListener('click', (e) => { 
  if (e.target.id === 'modalPix') fecharModalPix(); 
});

window.copiarChavePix = function() {
  const input = document.getElementById('chavePix');
  if (!input) return;
  
  input.select();
  input.setSelectionRange(0, 99999);
  
  try {
    document.execCommand('copy');
    if (typeof mostrarToast === 'function') mostrarToast('✅ Chave PIX copiada!');
    const btn = document.getElementById('btnCopiarPix');
    if (btn) {
      btn.innerHTML = '<i class="fas fa-check"></i> Copiado!';
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-copy"></i> Copiar';
      }, 3000);
    }
  } catch (err) {
    alert('Não foi possível copiar automaticamente. Por favor, selecione e copie manualmente.');
  }
};

// ========== CHECKOUT TRANSPARENTE - CARTÃO DE CRÉDITO ==========
let mpCheckoutInstance = null;
let paymentBrickController = null;

function definirStatusCheckoutCartao(tipo, texto) {
  const el = document.getElementById('checkoutCartaoStatus');
  if (!el) return;
  el.className = 'checkout-status' + (tipo ? ' status-' + tipo : '');
  el.innerText = texto || '';
  el.style.display = texto ? 'block' : 'none';
}

function desmontarBrickCartao() {
  if (!paymentBrickController) return;
  try {
    paymentBrickController.unmount();
  } catch (erro) {
    console.warn('Não foi possível desmontar o Payment Brick:', erro);
  }
  paymentBrickController = null;
}

async function renderizarBrickCartao(valor) {
  const containerId = 'paymentBrick_container';
  const container = document.getElementById(containerId);
  if (!container) throw new Error('Container do formulário de pagamento não encontrado.');
  if (!window.MercadoPago) throw new Error('SDK do Mercado Pago não carregou.');

  if (!mpCheckoutInstance) {
    mpCheckoutInstance = new window.MercadoPago(MP_PUBLIC_KEY, { locale: 'pt-BR' });
  }
  const bricksBuilder = mpCheckoutInstance.bricks();
  container.innerHTML = '';

  const usuario = getUsuarioLogado();
  const initialization = { amount: Number(Number(valor).toFixed(2)) };
  if (usuario?.email) initialization.payer = { email: usuario.email };

  paymentBrickController = await bricksBuilder.create('payment', containerId, {
    initialization,
    customization: {
      paymentMethods: {
        creditCard: 'all',
        maxInstallments: MP_MAX_INSTALLMENTS
      },
      visual: {
        style: { theme: 'dark' }
      }
    },
    callbacks: {
      onReady: () => {
        definirStatusCheckoutCartao('', '');
      },
      onSubmit: async ({ selectedPaymentMethod, formData }) => {
        let mensagemDefinida = false;
        try {
          definirStatusCheckoutCartao('processando', 'Processando pagamento...');
          const itens = carrinho.map(item => ({ id: item.id, quantidade: item.quantidade }));
          let token = null;
          try {
            const { data } = await supabaseClient.auth.getSession();
            token = data?.session?.access_token || null;
          } catch (erroSessao) {
            token = null;
          }
          const headers = { 'Content-Type': 'application/json', apikey: SUPABASE_KEY };
          if (token) headers.Authorization = 'Bearer ' + token;

          const resposta = await fetch(CRIAR_PAGAMENTO_URL, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              itens,
              pagamento: formData,
              metodo: selectedPaymentMethod,
              entrega: obterEntregaParaPedido()
            })
          });
          const dados = await resposta.json().catch(() => ({}));

          if (!resposta.ok || !dados.sucesso) {
            const mensagem = dados.mensagem || 'Não foi possível processar o pagamento.';
            definirStatusCheckoutCartao('erro', mensagem);
            mensagemDefinida = true;
            throw new Error(mensagem);
          }

          if (dados.status === 'aprovado') {
            definirStatusCheckoutCartao('sucesso', dados.mensagem || 'Pagamento aprovado!');
            carrinho = [];
            salvarCarrinho();
            renderizarCarrinho();
            atualizarContador();
            mostrarToast('✅ Pagamento aprovado!');
          } else if (dados.status === 'recusado') {
            definirStatusCheckoutCartao('recusado', dados.mensagem || 'Pagamento recusado.');
          } else {
            definirStatusCheckoutCartao('pendente', dados.mensagem || 'Pagamento em processamento...');
          }
          return dados;
        } catch (erro) {
          console.error('Erro no pagamento com cartão:', erro);
          if (!mensagemDefinida) {
            definirStatusCheckoutCartao('erro', 'Não foi possível processar o pagamento. Tente novamente.');
          }
          throw erro;
        }
      },
      onError: (erro) => {
        console.error('Erro no Payment Brick:', erro);
        definirStatusCheckoutCartao('erro', 'Erro no formulário de pagamento. Tente novamente.');
      }
    }
  });
}

window.abrirPagamentoCartao = async function() {
  if (carrinho.length === 0) {
    mostrarToast('⚠️ Adicione itens no carrinho antes de pagar!', 'erro');
    return;
  }
  if (!MP_PUBLIC_KEY || MP_PUBLIC_KEY === 'COLOQUE_AQUI') {
    alert('O pagamento com cartão ainda não está configurado. Informe a Public Key do Mercado Pago no script.js.');
    return;
  }
  if (!window.MercadoPago) {
    alert('Não foi possível carregar o checkout do Mercado Pago. Verifique sua conexão e tente novamente.');
    return;
  }

  if (!validarEntregaParaPagamentoOnline()) return;
  sincronizarPrecosCarrinho();
  renderizarCarrinho();
  const resumo = calcularResumoPedido();
  if (resumo.freteSobConsulta) {
    mostrarToast(`⚠️ Pedido acima de ${PESO_LIMITE_FRETE_AUTOMATICO} kg: frete sob consulta. Finalize pelo WhatsApp.`, 'erro');
    return;
  }
  const total = resumo.total;
  const modal = document.getElementById('modalPagamentoCartao');
  if (!modal) return;

  fecharCarrinho();
  modal.style.display = 'flex';
  const totalEl = document.getElementById('checkoutCartaoTotal');
  if (totalEl) totalEl.innerText = formatBRL(total);
  definirStatusCheckoutCartao('processando', 'Carregando formulário de pagamento...');
  desmontarBrickCartao();
  const container = document.getElementById('paymentBrick_container');
  if (container) container.innerHTML = '';

  try {
    await renderizarBrickCartao(total);
  } catch (erro) {
    console.error('Erro ao carregar o Payment Brick:', erro);
    definirStatusCheckoutCartao('erro', erro?.message || 'Não foi possível carregar o formulário de pagamento.');
  }
};

window.fecharPagamentoCartao = function() {
  desmontarBrickCartao();
  const modal = document.getElementById('modalPagamentoCartao');
  if (modal) modal.style.display = 'none';
};

document.getElementById('modalPagamentoCartao')?.addEventListener('click', (e) => {
  if (e.target.id === 'modalPagamentoCartao') fecharPagamentoCartao();
});
