let cards = [];

function adicionarCard() {
  let pergunta = document.getElementById('pergunta').value;
  let resposta = document.getElementById('resposta').value;

  if (pergunta == '' || resposta == '') {
    alert('Preencha a pergunta e a resposta!');
    return;
  }

  cards.push({ pergunta: pergunta, resposta: resposta });
  atualizarLista();

  document.getElementById('pergunta').value = '';
  document.getElementById('resposta').value = '';
}

function atualizarLista() {
  let lista = document.getElementById('lista_cards');
  let total = cards.length;

  document.getElementById('total-cards').textContent = total;
  document.getElementById('qnts').textContent = total;

  lista.innerHTML = '';

  if (total === 0) {
    lista.innerHTML = '<p style="color: #7a9cc4; font-size: 0.8rem; text-align: center; padding: 20px;">Nenhum card ainda.</p>';
    return;
  }

  cards.forEach(function(card, index) {
    lista.innerHTML += `
      <div class="card-item">
        <span>${card.pergunta}</span>
        <button onclick="removerCard(${index})">✕</button>
      </div>
    `;
  });
}

function removerCard(index) {
  cards.splice(index, 1);
  atualizarLista();
}

function embaralhar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

let indiceAtual = 0;
let cardsEmbaralhados = [];

function iniciarQuiz() {
  if (cards.length == 0) {
    alert('Adicione pelo menos 1 card para iniciar o Quiz!');
    return;
  }

  cardsEmbaralhados = embaralhar([...cards]);
  indiceAtual = 0;

  document.getElementById('tela-principal').style.display = 'none';
  document.getElementById('Tela_quiz').style.display = 'flex';

  mostrarCard();
}

function mostrarCard() {
  let card = cardsEmbaralhados[indiceAtual];
  document.getElementById('card_pergunta').textContent = card.pergunta;
  document.getElementById('card_resposta').textContent = card.resposta;
  document.getElementById('flip-card').classList.remove('virado');
}

function revelarResposta() {
  document.getElementById('flip-card').classList.add('virado');
}

function proximoCard() {
  indiceAtual++;
  if (indiceAtual < cardsEmbaralhados.length) {
    mostrarCard();
  } else {
    
    finalizarQuiz();
  }
}

function finalizarQuiz() {
    document.getElementById('Tela_quiz').style.display = 'none';
    document.getElementById('tela-principal').style.display = 'block';
}

document.getElementById('botao_add').addEventListener('click', adicionarCard);
document.getElementById('botao_iniciar').addEventListener('click', iniciarQuiz);
document.getElementById('btn_revelar').addEventListener('click', revelarResposta);
document.getElementById('botao_proximo').addEventListener('click', proximoCard);