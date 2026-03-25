let carrinho = [];

// Adiciona item ao carrinho com imagem
function adicionarAoCarrinho(nome, preco, imagem) {
  const itemExistente = carrinho.find(item => item.nome === nome);
  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    carrinho.push({ nome, preco, imagem, quantidade: 1 });
  }
  atualizarCarrinho();
  abrirCarrinho();
  mostrarMensagem(`${nome} adicionado ao carrinho ✅`);
}

// Atualiza lista e contador
function atualizarCarrinho() {
  const lista = document.getElementById('itensCarrinho');
  lista.innerHTML = '';
  let total = 0;

  carrinho.forEach((item, index) => {
    total += item.preco * item.quantidade;

    const li = document.createElement('li');
    li.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:6px;">
        <img src="${item.imagem}" alt="${item.nome}" style="width:45px; height:45px; border-radius:6px; object-fit:cover;">
        <div style="flex:1;">
          <strong>${item.nome}</strong><br>
          <span style="color:#007ca3;">R$ ${(item.preco * item.quantidade).toFixed(2)}</span>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <button onclick="alterarQuantidade(${index}, -1)" style="border:none; background:#eee; padding:4px 8px; border-radius:5px; cursor:pointer;">−</button>
          <span>${item.quantidade}</span>
          <button onclick="alterarQuantidade(${index}, 1)" style="border:none; background:#eee; padding:4px 8px; border-radius:5px; cursor:pointer;">+</button>
          <button onclick="removerItem(${index})" style="border:none; background:none; color:red; font-weight:bold; cursor:pointer;">×</button>
        </div>
      </div>
    `;
    lista.appendChild(li);
  });

  document.getElementById('totalCarrinho').textContent = `Total: R$ ${total.toFixed(2)}`;
  const contador = document.getElementById('contadorCarrinho');
  contador.textContent = carrinho.length > 0 ? carrinho.reduce((s, i) => s + i.quantidade, 0) : '';
}

// Alterar quantidade
function alterarQuantidade(index, delta) {
  carrinho[index].quantidade += delta;
  if (carrinho[index].quantidade <= 0) {
    carrinho.splice(index, 1);
  }
  atualizarCarrinho();
}

// Remover item individual
function removerItem(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

// Abrir e fechar carrinho
function abrirCarrinho() {
  document.getElementById('painelCarrinho').classList.add('aberto');
}
function fecharCarrinho() {
  document.getElementById('painelCarrinho').classList.remove('aberto');
}

// Limpar tudo
function limparCarrinho() {
  if (carrinho.length === 0) return;
  if (confirm('Tem certeza que deseja limpar o carrinho?')) {
    carrinho = [];
    atualizarCarrinho();
  }
}

// Finalizar compra
function finalizarCompra() {
  const metodo = document.querySelector('input[name="pagamento"]:checked');
  if (!metodo) {
    alert('Selecione um método de pagamento!');
    return;
  }

  let mensagem = '';
  switch (metodo.value) {
    case 'cartao':
      mensagem = 'Pagamento com cartão realizado com sucesso! 💳';
      break;
    case 'pix':
      mensagem = 'Pagamento via PIX realizado com sucesso! ⚡';
      break;
  }

  alert(`${mensagem}\n${document.getElementById('totalCarrinho').textContent}`);
  carrinho = [];
  atualizarCarrinho();
  fecharCarrinho();
}

// Mensagem popup
function mostrarMensagem(texto) {
  const msg = document.createElement('div');
  msg.classList.add('mensagem-popup');
  msg.textContent = texto;
  document.body.appendChild(msg);

  setTimeout(() => msg.classList.add('show'), 50);
  setTimeout(() => {
    msg.classList.remove('show');
    setTimeout(() => msg.remove(), 300);
  }, 2000);
}
// --- ANIMAÇÃO DE ITEM VOANDO PARA O CARRINHO --- //
function animarProdutoParaCarrinho(imagemSrc, botao) {
  const carrinhoIcon = document.querySelector('#iconeCarrinho');
  if (!carrinhoIcon) return;

  const img = document.createElement('img');
  img.src = imagemSrc;
  img.style.position = 'fixed';
  img.style.width = '60px';
  img.style.height = '60px';
  img.style.borderRadius = '10px';
  img.style.objectFit = 'cover';
  img.style.zIndex = '9999';
  img.style.pointerEvents = 'none';

  const botaoRect = botao.getBoundingClientRect();
  const carrinhoRect = carrinhoIcon.getBoundingClientRect();

  img.style.left = botaoRect.left + 'px';
  img.style.top = botaoRect.top + 'px';
  document.body.appendChild(img);

  const keyframes = [
    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    {
      transform: `translate(${carrinhoRect.left - botaoRect.left}px, ${
        carrinhoRect.top - botaoRect.top
      }px) scale(0.2)`,
      opacity: 0.3,
    },
  ];

  img.animate(keyframes, {
    duration: 800,
    easing: 'ease-in-out',
  });

  setTimeout(() => img.remove(), 800);
}

// --- Integrar animação no botão --- //
function adicionarAoCarrinho(nome, preco, imagem) {
  const botao = event.currentTarget;
  animarProdutoParaCarrinho(imagem, botao);

  const itemExistente = carrinho.find(item => item.nome === nome);
  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    carrinho.push({ nome, preco, imagem, quantidade: 1 });
  }
  atualizarCarrinho();
  abrirCarrinho();
  mostrarMensagem(`${nome} adicionado ao carrinho ✅`);
}
let produtoSelecionado = null;
let tamanhoSelecionado = null;

// Abre o modal com os dados do produto
function abrirModal(nome, preco, imagem) {
  produtoSelecionado = { nome, preco, imagem };
  tamanhoSelecionado = null;

  document.getElementById('modalImagem').src = imagem;
  document.getElementById('modalNome').textContent = nome;
  document.getElementById('modalPreco').textContent = `R$ ${preco.toFixed(2)}`;

  document.querySelectorAll('.opcoes-tamanho button').forEach(btn => btn.classList.remove('selecionado'));
  document.getElementById('modalProduto').classList.add('ativo');

  const btnAdd = document.getElementById('btnAdicionarCarrinho');
  btnAdd.onclick = () => {
    if (!tamanhoSelecionado) {
      alert('Selecione um tamanho!');
      return;
    }
    adicionarAoCarrinho(`${nome} - Tam: ${tamanhoSelecionado}`, preco, imagem);
    fecharModal();
  };
}

// Selecionar tamanho
function selecionarTamanho(tam) {
  tamanhoSelecionado = tam;
  document.querySelectorAll('.opcoes-tamanho button').forEach(btn => {
    btn.classList.remove('selecionado');
    if (btn.textContent === tam) btn.classList.add('selecionado');
  });
}

// Fechar modal
function fecharModal() {
  document.getElementById('modalProduto').classList.remove('ativo');
}