// ============================================================
// ========== MPF ELETRÔNICOS - SCRIPT FINAL ==================
// ============================================================
// ========== CONEXÃO SUPABASE ==========
const SUPABASE_URL = 'https://anadnarqtcfqzmlqhqfv.supabase.co';
const SUPABASE_KEY = 'sb_publishable_RIAp5FbFH7EmSXVZBMQgSQ_znR4lULT';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('Supabase carregado:', !!window.supabase);
console.log('Cliente criado:', !!supabaseClient);

const WHATSAPP_LOJA = '5521999294181';
const formatBRL = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// ========== PRODUTOS ==========
const produtos = [
  {
    id: 1,
    nome: "Cabo Carregador Turbo Wallo B-11",
    marca: "WALLO",
    categoria: "conectividade",
    preco: 9.90,
    descricao: "Carregamento rápido de 66W, transferência de dados de até 480 Mbps e chip inteligente certificado. Escolha a versão: USB Tipo C, Lightning ou V8.",
    fotos: ["img/cabo-wallo.png"]
  },
  {
    id: 2,
    nome: "Fonte USB H'Maston F001 3.1A",
    marca: "H'MASTON",
    categoria: "conectividade",
    preco: 12.90,
    descricao: "Carregador de parede com saída USB-A e corrente de até 3.1A. Bivolt, plugue de 2 pinos. Vendida só a fonte (cabo não incluso).",
    fotos: ["img/fonte-hmaston.png"]
  },
  {
    id: 3,
    nome: "Fone de Ouvido PMCELL FO-11",
    marca: "PMCELL",
    categoria: "áudio",
    preco: 7.90,
    descricao: "Fone intra-auricular com microfone e controle no cabo. Plugue P2 de 3.5mm, cabo de 1.2m. Ideal para reposição.",
    fotos: ["img/fone-pmcell.png"]
  },
  {
    id: 4,
    nome: "Carregador Veicular PMCELL CV-22",
    marca: "PMCELL",
    categoria: "conectividade",
    preco: 9.90,
    descricao: "Duas saídas USB (2.4A) para carregar no celular no carro, caminhão ou van. Compatível com acendedor de cigarro de 12-24V.",
    fotos: ["img/carregador-veicular.png"]
  },
  {
    id: 5,
    nome: "Película de Vidro 3D - iPhone (Kit 10 unid.)",
    marca: "Películas",
    categoria: "proteção",
    preco: 6.90,
    descricao: "Kit com 10 películas de vidro 3D para iPhone.\n\nTabela de Atacado:\nLeve 10 un.: R$ 6,90 cada\nLeve 50 un.: R$ 5,90 cada\nLeve 100 un.: R$ 5,40 cada\n\n💡 Dica: Monte seu mix com as 4 marcas!",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 6,
    nome: "Película de Vidro 3D - Samsung (Kit 10 unid.)",
    marca: "Películas",
    categoria: "proteção",
    preco: 6.90,
    descricao: "Kit com 10 películas de vidro 3D para Samsung.\n\nTabela de Atacado:\nLeve 10 un.: R$ 6,90 cada\nLeve 50 un.: R$ 5,90 cada\nLeve 100 un.: R$ 5,40 cada\n\n💡 Dica: Monte seu mix com as 4 marcas!",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 7,
    nome: "Película de Vidro 3D - Motorola (Kit 10 unid.)",
    marca: "Películas",
    categoria: "proteção",
    preco: 6.90,
    descricao: "Kit com 10 películas de vidro 3D para Motorola.\n\nTabela de Atacado:\nLeve 10 un.: R$ 6,90 cada\nLeve 50 un.: R$ 5,90 cada\nLeve 100 un.: R$ 5,40 cada\n\n💡 Dica: Monte seu mix com as 4 marcas!",
    fotos: ["img/pelicula-vidro.png"]
  },
  {
    id: 8,
    nome: "Película de Vidro 3D - Xiaomi (Kit 10 unid.)",
    marca: "Películas",
    categoria: "proteção",
    preco: 6.90,
    descricao: "Kit com 10 películas de vidro 3D para Xiaomi.\n\nTabela de Atacado:\nLeve 10 un.: R$ 6,90 cada\nLeve 50 un.: R$ 5,90 cada\nLeve 100 un.: R$ 5,40 cada\n\n💡 Dica: Monte seu mix com as 4 marcas!",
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
function renderizarProdutos(lista) {
  if (!grid) return;
  grid.innerHTML = lista.map(p => `
    <div class="produto-card" onclick="abrirModal(${p.id})">
      <img src="${p.fotos[0]}" alt="${p.nome}">
      <div class="produto-info">
        <span class="marca">${p.marca}</span>
        <h4>${p.nome}</h4>
        <p class="preco">${formatBRL(p.preco)}</p>
        <button class="btn-comprar" onclick="event.stopPropagation(); adicionarAoCarrinho(${p.id})">🛒 Comprar</button>
      </div>
    </div>
  `).join('');
}window.filtrarCategoria = function (marca) {
  const filtrados = produtos.filter(p => p.marca === marca);
  document.getElementById('tituloProdutos').innerText = `Produtos ${marca.toUpperCase()}`;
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

  document.getElementById('modalMarca').innerText = p.marca;
  document.getElementById('modalNome').innerText = p.nome;
  document.getElementById('modalPreco').innerText = formatBRL(p.preco);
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

window.adicionarAoCarrinho = function (id) {
  const prod = produtos.find(p => p.id === id);
  if (!prod) return;
  const item = carrinho.find(i => i.id === id);
  if (item) item.quantidade++;
  else carrinho.push({ id, nome: prod.nome, preco: prod.preco, foto: prod.fotos[0], marca: prod.marca, quantidade: 1 });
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
window.abrirCarrinho = function () { renderizarCarrinho(); document.getElementById('modalCarrinho').style.display = 'flex'; };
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

  const subtotal = carrinho.reduce((s, i) => s + i.preco * i.quantidade, 0);
  document.getElementById('subtotal').innerText = formatBRL(subtotal);
  document.getElementById('total').innerText = formatBRL(subtotal);
};

// ========== WHATSAPP ==========
window.finalizarPedidoWhatsApp = function () {
  if (carrinho.length === 0) {
    mostrarToast('⚠️ Seu carrinho está vazio!', 'erro');
    return;
  }

  const subtotal = carrinho.reduce((s, i) => s + i.preco * i.quantidade, 0);
  const user = getUsuarioLogado();
  
  let msg = `*🛒 NOVO PEDIDO - MPF ELETRÔNICOS*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

  if (user) {
    msg += `*👤 CLIENTE:*\nNome: ${user.nome}\nTelefone: ${user.telefone}\n\n━━━━━━━━━━━━━━━━━━━━━\n\n`;
  }

  msg += `*📦 PRODUTOS:*\n\n`;

  carrinho.forEach((item, i) => {
    msg += `*${i + 1}. ${item.nome}*\nMarca: ${item.marca.toUpperCase()}\nQtd: ${item.quantidade} x ${formatBRL(item.preco)}\nSubtotal: *${formatBRL(item.preco * item.quantidade)}*\n\n`;
  });

  msg += `━━━━━━━━━━━━━━━━━━━━━\n*💰 SUBTOTAL:* ${formatBRL(subtotal)}\n*🚚 FRETE:* A combinar\n*✅ TOTAL:* *${formatBRL(subtotal)}*\n━━━━━━━━━━━━━━━━━━━━━\n\nOlá! Gostaria de finalizar este pedido. 😊\nAguardo instruções para pagamento e entrega.`;

  if (user) {
    const pedidos = JSON.parse(localStorage.getItem('mpf_pedidos')) || [];
    pedidos.push({ data: new Date().toISOString(), total: formatBRL(subtotal), itens: carrinho.map(i => ({ nome: i.nome, quantidade: i.quantidade })) });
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

async function restaurarSessaoSupabase() {
  try {
    const { data: sessaoData, error } = await supabaseClient.auth.getSession();
    if (error) throw error;

    const sessao = sessaoData.session;
    if (!sessao) {
      limparSessao();
      document.body.classList.remove('modo-lojista');
      atualizarBotaoLogin();
      return;
    }

    const { data: perfil, error: erroPerfil } = await supabaseClient
      .from('perfis')
      .select('id, nome, telefone, tipo_conta, cnpj, status_aprovacao')
      .eq('id', sessao.user.id)
      .single();

    if (erroPerfil) throw erroPerfil;

    const usuario = {
      id: perfil.id,
      nome: perfil.nome,
      email: sessao.user.email,
      telefone: perfil.telefone || '',
      tipo: perfil.tipo_conta,
      cnpj: perfil.cnpj,
      status_aprovacao: perfil.status_aprovacao
    };

    salvarSessao(usuario);
    atualizarBotaoLogin();
    atualizarModoLojista();
    console.log('✅ Sessão Supabase restaurada!');
  } catch (error) {
    console.error('Erro ao restaurar sessão:', error);
    limparSessao();
    document.body.classList.remove('modo-lojista');
    atualizarBotaoLogin();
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

window.fecharModalLogin = function () { document.getElementById('modalLogin').style.display = 'none'; };
document.getElementById('modalLogin')?.addEventListener('click', (e) => { if (e.target.id === 'modalLogin') fecharModalLogin(); });

window.mudarAba = function (aba) {
  const telas = ['formLogin', 'formCadastro', 'formRecuperar', 'formEditarPerfil', 'areaLogado'];
  telas.forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
  const tabLogin = document.getElementById('tabLogin');
  const tabCadastro = document.getElementById('tabCadastro');
  if (tabLogin) tabLogin.classList.remove('active');
  if (tabCadastro) tabCadastro.classList.remove('active');

  if (aba === 'login') { document.getElementById('formLogin').style.display = 'block'; if (tabLogin) tabLogin.classList.add('active'); }
  else if (aba === 'cadastro') { document.getElementById('formCadastro').style.display = 'block'; if (tabCadastro) tabCadastro.classList.add('active'); }
  else if (aba === 'recuperar') { document.getElementById('formRecuperar').style.display = 'block'; }
  else if (aba === 'editar') { document.getElementById('formEditarPerfil').style.display = 'block'; }
};

window.fazerCadastro = async function (e) {
  e.preventDefault();
  const nome = document.getElementById('cadNome').value.trim();
  const email = document.getElementById('cadEmail').value.trim().toLowerCase();
  const telefone = document.getElementById('cadTelefone').value.trim();
  const senha = document.getElementById('cadSenha').value;
  const senha2 = document.getElementById('cadSenha2').value;
  const tipoConta = document.getElementById('tipoConta').value;
  const cnpj = document.getElementById('cadCnpj')?.value.trim() || '';

  if (senha !== senha2) { alert('⚠️ As senhas não coincidem!'); return; }

  try {
    // 1. Cria o usuário no Auth do Supabase
    const { data: authData, error: authError } = await supabaseClient.auth.signUp({
      email: email,
      password: senha
    });

    if (authError) throw authError;

    // 2. Salva o perfil na tabela 'perfis'
    const { error: perfilError } = await supabaseClient
      .from('perfis')
      .insert([
        {
          id: authData.user.id,
          nome: nome,
          telefone: telefone,
          tipo_conta: tipoConta,
          cnpj: tipoConta === 'lojista' ? cnpj : null,
          status_aprovacao: tipoConta === 'lojista' ? 'pendente' : 'aprovado'
        }
      ]);

    if (perfilError) throw perfilError;

    alert(`🎉 Bem-vindo(a), ${nome}! Sua conta foi criada.`);
    mudarAba('login'); // Manda para o login após criar

  } catch (error) {
    console.error('Erro no cadastro:', error);
    alert('❌ Não foi possível criar a conta: ' + error.message);
  }
};
window.fazerLogin = async function (e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const senha = document.getElementById('loginSenha').value;

  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password: senha });
    if (error) throw error;

    const { data: perfil, error: erroPerfil } = await supabaseClient
      .from('perfis')
      .select('id, nome, telefone, tipo_conta, cnpj, status_aprovacao')
      .eq('id', data.user.id)
      .single();

    if (erroPerfil) throw erroPerfil;

    const usuario = {
      id: perfil.id,
      nome: perfil.nome,
      email: data.user.email,
      telefone: perfil.telefone || '',
      tipo: perfil.tipo_conta,
      cnpj: perfil.cnpj,
      status_aprovacao: perfil.status_aprovacao
    };

    salvarSessao(usuario);

    if (usuario.tipo === 'lojista' && usuario.status_aprovacao !== 'aprovado') {
      document.body.classList.remove('modo-lojista');
      alert('⏳ Seu cadastro de lojista está aguardando aprovação. Você poderá acessar os preços especiais após a aprovação.');
      mostrarAreaLogado(usuario);
      atualizarBotaoLogin();
      return;
    }

    mostrarAreaLogado(usuario);
    atualizarBotaoLogin();
    atualizarModoLojista();
    renderizarProdutos(produtos);
    alert(`🎉 Bem-vindo(a) de volta, ${usuario.nome}!`);

  } catch (error) {
    console.error('Erro no login Supabase:', error);
    alert('❌ Não foi possível entrar: ' + error.message);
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
    mostrarToast('👋 Você saiu da conta.');
  } catch (error) {
    console.error('Erro ao sair:', error);
    alert('Não foi possível sair da conta: ' + error.message);
  }
};

window.mostrarAreaLogado = function (user) {
  const formularios = ['formLogin', 'formCadastro', 'formRecuperar', 'formEditarPerfil'];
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
    alert('❌ Não foi possível atualizar seu perfil: ' + error.message);
  }
};

window.recuperarSenha = async function(e) {
  e.preventDefault();
  const email = document.getElementById('recEmail').value.trim().toLowerCase();
  if (!email) { alert('Informe seu e-mail.'); return; }

  try {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: 'https://mpf-eletronicosweb.github.io/mpf-eletronicos/'
    });
    if (error) throw error;
    alert('📧 Se o e-mail estiver cadastrado, você receberá as instruções para redefinir sua senha. Confira também o spam.');
    mudarAba('login');
  } catch (error) {
    console.error('Erro na recuperação de senha:', error);
    alert('❌ Não foi possível solicitar a recuperação: ' + error.message);
  }
};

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
  
  // 👇 ADICIONE ESTA LINHA AQUI 👇
  renderizarProdutos(produtos); 
  
  await restaurarSessaoSupabase();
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

// ========== CONTROLE DO PIX DINÂMICO ==========
const SUPABASE_FUNCTION_URL = 'https://anadnarqtcfqzmlqhqfv.supabase.co/functions/v1/gerar-pix';

window.abrirPix = async function() {
  if (carrinho.length === 0) {
    if (typeof mostrarToast === 'function') mostrarToast('⚠️ Adicione itens no carrinho antes de pagar!', 'erro');
    else alert('Adicione itens no carrinho antes de pagar!');
    return;
  }
  
  const subtotalTexto = document.getElementById('subtotal').innerText;
  const valorTotal = parseFloat(subtotalTexto.replace('R$', '').replace('.', '').replace(',', '.').trim());

  try {
    const btnPix = document.querySelector('button[onclick="abrirPix()"]');
    const textoOriginal = btnPix.innerHTML;
    btnPix.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gerando PIX...';
    btnPix.disabled = true;

    const response = await fetch(SUPABASE_FUNCTION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ valorTotal: valorTotal, descricao: 'Compra MPF Eletrônicos' }),
    });

    const data = await response.json();

    if (data.sucesso) {
      document.getElementById('chavePix').value = data.qrCode;
      
      const imgQr = document.querySelector('.pix-qrcode-box img');
      if (imgQr) {
        imgQr.src = `data:image/png;base64,${data.qrCodeBase64}`;
      }

      fecharCarrinho(); 
      document.getElementById('modalPix').style.display = 'flex';
    } else {
      alert("Erro ao gerar PIX: " + (data.error || "Tente novamente."));
    }
  } catch (error) {
    console.error("Erro:", error);
    alert("Erro de conexão. Tente novamente.");
  } finally {
    const btnPix = document.querySelector('button[onclick="abrirPix()"]');
    btnPix.innerHTML = '<i class="fas fa-qrcode"></i> Pagar com PIX';
    btnPix.disabled = false;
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

window.confirmarPagamentoPix = function() {
  const user = getUsuarioLogado();
  let msg = `*💳 PEDIDO PAGO VIA PIX - MPF ELETRÔNICOS*\n\n`;
  
  if (user) {
    msg += `*👤 CLIENTE:*\nNome: ${user.nome}\nTelefone: ${user.telefone}\n\n`;
  }
  
  msg += `Olá! Acabei de realizar o pagamento do pedido via PIX. 😊\nSegue o comprovante em anexo.\n\nAguardo as instruções de entrega!`;
  
  window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(msg)}`, '_blank');
  fecharModalPix();
};