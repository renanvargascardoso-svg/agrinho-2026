const quizData = [
  {
    pergunta: "Qual é a principal vantagem da rotação de culturas?",
    opcoes: ["Aumentar o uso de agrotóxicos", "Melhorar a saúde do solo", "Diminuir a produção", "Acabar com a biodiversidade"],
    resposta: 1
  },
  {
    pergunta: "O que significa agricultura sustentável?",
    opcoes: ["Produzir sem se preocupar com o meio ambiente", "Produzir hoje sem comprometer o futuro", "Usar o máximo de máquinas possível", "Só plantar soja"],
    resposta: 1
  },
  {
    pergunta: "Qual prática ajuda a economizar água na agricultura?",
    opcoes: ["Irrigação por inundação", "Irrigação por gotejamento", "Regar com mangueira o dia todo", "Não irrigar"],
    resposta: 1
  }
];

let perguntaAtual = 0;

function carregarPergunta() {
  const perguntaEl = document.getElementById('pergunta');
  const opcoesEl = document.getElementById('opcoes');
  const btnProxima = document.getElementById('proxima');
  const resultado = document.getElementById('resultado');

  perguntaEl.textContent = quizData[perguntaAtual].pergunta;
  opcoesEl.innerHTML = '';
  resultado.textContent = '';
  btnProxima.style.display = 'none';

  quizData[perguntaAtual].opcoes.forEach((opcao, index) => {
    const button = document.createElement('button');
    button.textContent = opcao;
    
    button.onclick = () => verificarResposta(index, button);
    opcoesEl.appendChild(button);
  });
}

function verificarResposta(indexSelecionado, botaoSelecionado) {
  const opcoes = document.querySelectorAll('#opcoes button');
  const correta = quizData[perguntaAtual].resposta;

  opcoes.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correta) {
      btn.style.background = '#4caf50';
      btn.style.color = 'white';
    }
    if (i === indexSelecionado && i !== correta) {
      btn.style.background = '#f44336';
      btn.style.color = 'white';
    }
  });

  document.getElementById('proxima').style.display = 'block';
}

// Evento da próxima pergunta
document.getElementById('proxima').addEventListener('click', () => {
  perguntaAtual++;
  if (perguntaAtual < quizData.length) {
    carregarPergunta();
  } else {
    document.getElementById('quiz-container').innerHTML = `
      <h3 style="text-align:center; color:#2e8b57;">🎉 Parabéns!</h3>
      <p style="text-align:center; font-size:1.3rem;">Você completou o quiz sobre Agricultura Sustentável!</p>
      <button class="btn" onclick="location.reload()" style="display:block; margin:20px auto;">Reiniciar Quiz</button>
    `;
  }
});

// Iniciar o quiz quando a página carregar
window.onload = carregarPergunta;