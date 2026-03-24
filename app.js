// ====== ESTADO ======
const Estado = {
  telaAtual: 'inicio',
  questoesSelecionadas: [],
  indiceAtual: 0,
  acertos: 0,
  erros: 0,
  respostas: [],
  timerInterval: null,
  segundos: 0,
  respondeuAtual: false,
  config: {
    quantidade: 30,
    modulo: 'todos',
    dificuldade: 'todas'
  }
};

// ====== HISTÓRICO ======
function salvarHistorico(pct, acertos, total, segundos) {
  const hist = JSON.parse(localStorage.getItem('cnh_historico') || '[]');
  hist.unshift({
    pct,
    acertos,
    total,
    segundos,
    data: new Date().toLocaleDateString('pt-BR'),
    modulo: Estado.config.modulo,
    dificuldade: Estado.config.dificuldade
  });
  if (hist.length > 10) hist.pop();
  localStorage.setItem('cnh_historico', JSON.stringify(hist));
}

function carregarHistorico() {
  const hist = JSON.parse(localStorage.getItem('cnh_historico') || '[]');
  const section = document.getElementById('historico-section');
  const lista = document.getElementById('historico-lista');
  const statHist = document.getElementById('stat-historico');

  if (hist.length === 0) {
    section.style.display = 'none';
    statHist.textContent = '--';
    return;
  }

  section.style.display = 'block';
  const melhor = Math.max(...hist.map(h => h.pct));
  statHist.textContent = melhor + '%';

  lista.innerHTML = hist.map(h => `
    <div class="hist-item">
      <div>
        <div style="font-weight:600">${h.acertos}/${h.total} questões</div>
        <div class="hist-info">${h.data} · ${h.modulo === 'todos' ? 'Todos' : h.modulo.substring(0,20)}</div>
      </div>
      <span class="hist-pct ${h.pct >= 70 ? 'verde' : h.pct >= 50 ? 'amarelo' : 'vermelho'}">${h.pct}%</span>
    </div>
  `).join('');
}

// ====== UTILITÁRIOS ======
function embaralhar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatarTempo(seg) {
  const m = Math.floor(seg / 60).toString().padStart(2, '0');
  const s = (seg % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function mostrarTela(id) {
  document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
  document.getElementById(id).classList.add('ativa');
  window.scrollTo(0, 0);
}

// ====== INÍCIO ======
function inicializar() {
  // Slider
  const slider = document.getElementById('qtd-questoes');
  const sliderVal = document.getElementById('qtd-val');
  slider.addEventListener('input', () => {
    sliderVal.textContent = slider.value;
    Estado.config.quantidade = parseInt(slider.value);
  });

  // Select módulo
  document.getElementById('select-modulo').addEventListener('change', e => {
    Estado.config.modulo = e.target.value;
  });

  // Select dificuldade
  document.getElementById('select-dific').addEventListener('change', e => {
    Estado.config.dificuldade = e.target.value;
  });

  // Botão iniciar
  document.getElementById('btn-iniciar').addEventListener('click', iniciarSimulado);

  // Botão voltar quiz
  document.getElementById('btn-voltar-quiz').addEventListener('click', () => {
    mostrarModalSaida();
  });

  // Próxima questão
  document.getElementById('btn-proxima').addEventListener('click', proximaQuestao);

  // Resultado
  document.getElementById('btn-refazer').addEventListener('click', () => {
    mostrarTela('tela-inicio');
    carregarHistorico();
  });
  document.getElementById('btn-inicio').addEventListener('click', () => {
    mostrarTela('tela-inicio');
    carregarHistorico();
  });
  document.getElementById('btn-toggle-gabarito').addEventListener('click', toggleGabarito);

  // Limpar histórico
  document.getElementById('btn-limpar-hist').addEventListener('click', () => {
    localStorage.removeItem('cnh_historico');
    carregarHistorico();
  });

  // Modal saída
  document.getElementById('modal-saida-continuar').addEventListener('click', fecharModal);
  document.getElementById('modal-saida-sair').addEventListener('click', () => {
    fecharModal();
    pararTimer();
    mostrarTela('tela-inicio');
    carregarHistorico();
  });
  document.getElementById('overlay-saida').addEventListener('click', e => {
    if (e.target === e.currentTarget) fecharModal();
  });

  // Carregar histórico
  carregarHistorico();

  // Total de questões
  document.getElementById('stat-total').textContent = QUESTOES.length;
}

// ====== MODAL ======
function mostrarModalSaida() {
  document.getElementById('overlay-saida').classList.add('ativo');
}

function fecharModal() {
  document.getElementById('overlay-saida').classList.remove('ativo');
}

// ====== INICIAR SIMULADO ======
function iniciarSimulado() {
  let pool = [...QUESTOES];

  // Filtrar por módulo
  if (Estado.config.modulo !== 'todos') {
    pool = pool.filter(q => q.modulo === Estado.config.modulo);
  }

  // Filtrar por dificuldade
  if (Estado.config.dificuldade !== 'todas') {
    pool = pool.filter(q => q.dificuldade === Estado.config.dificuldade);
  }

  if (pool.length === 0) {
    alert('Nenhuma questão encontrada com os filtros selecionados. Tente outras combinações.');
    return;
  }

  // Selecionar questões aleatórias
  const qtd = Math.min(Estado.config.quantidade, pool.length);
  Estado.questoesSelecionadas = embaralhar(pool).slice(0, qtd);

  // Embaralhar alternativas de cada questão
  Estado.questoesSelecionadas = Estado.questoesSelecionadas.map(q => {
    const alts = embaralhar([q.correta, ...q.incorretas]);
    return { ...q, alternativas: alts };
  });

  // Reset estado
  Estado.indiceAtual = 0;
  Estado.acertos = 0;
  Estado.erros = 0;
  Estado.respostas = [];
  Estado.segundos = 0;

  // Atualizar total
  document.getElementById('q-total').textContent = qtd;

  // Iniciar timer
  pararTimer();
  Estado.timerInterval = setInterval(() => {
    Estado.segundos++;
    document.getElementById('timer-display').textContent = formatarTempo(Estado.segundos);
  }, 1000);

  mostrarTela('tela-quiz');
  renderQuestao();
}

// ====== RENDERIZAR QUESTÃO ======
function renderQuestao() {
  const q = Estado.questoesSelecionadas[Estado.indiceAtual];
  Estado.respondeuAtual = false;

  // Progresso
  const pct = ((Estado.indiceAtual) / Estado.questoesSelecionadas.length) * 100;
  document.getElementById('progresso-bar').style.width = pct + '%';
  document.getElementById('q-atual').textContent = Estado.indiceAtual + 1;

  // Badges
  const modBadge = document.getElementById('modulo-badge');
  modBadge.textContent = q.modulo;

  const dificBadge = document.getElementById('dific-badge');
  dificBadge.textContent = q.dificuldade;
  dificBadge.className = 'dific-badge';
  if (q.dificuldade === 'Fácil') dificBadge.classList.add('facil');
  else if (q.dificuldade === 'Intermediário') dificBadge.classList.add('intermediario');
  else dificBadge.classList.add('dificil');

  // Pergunta
  document.getElementById('pergunta-texto').textContent = q.pergunta;

  // Alternativas
  const letras = ['A', 'B', 'C', 'D'];
  const altsEl = document.getElementById('alternativas');
  altsEl.innerHTML = '';

  q.alternativas.forEach((alt, i) => {
    const btn = document.createElement('button');
    btn.className = 'alt-btn';
    btn.innerHTML = `
      <span class="alt-letra">${letras[i]}</span>
      <span class="alt-texto">${alt}</span>
    `;
    btn.addEventListener('click', () => responder(alt, q));
    altsEl.appendChild(btn);
  });

  // Esconder feedback
  const feedbackCard = document.getElementById('feedback-card');
  feedbackCard.style.display = 'none';

  // Scroll para o topo do body do quiz
  document.getElementById('tela-quiz').scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}

// ====== RESPONDER ======
function responder(respostaEscolhida, questao) {
  if (Estado.respondeuAtual) return;
  Estado.respondeuAtual = true;

  const acertou = respostaEscolhida === questao.correta;
  if (acertou) Estado.acertos++;
  else Estado.erros++;

  Estado.respostas.push({
    questao,
    respostaEscolhida,
    acertou
  });

  // Colorir alternativas
  const altsEl = document.getElementById('alternativas');
  const botoes = altsEl.querySelectorAll('.alt-btn');
  const textos = Array.from(botoes).map(b => b.querySelector('.alt-texto').textContent);

  botoes.forEach((btn, i) => {
    btn.disabled = true;
    const texto = textos[i];
    if (texto === questao.correta) {
      btn.classList.add('correta');
    } else if (texto === respostaEscolhida && !acertou) {
      btn.classList.add('errada');
    } else {
      btn.classList.add('apagada');
    }
  });

  // Mostrar feedback
  const feedbackCard = document.getElementById('feedback-card');
  const feedbackIcon = document.getElementById('feedback-icon');
  const feedbackTexto = document.getElementById('feedback-texto');
  const comentarioTexto = document.getElementById('comentario-texto');
  const btnProxTexto = document.getElementById('btn-proxima-texto');

  feedbackIcon.textContent = acertou ? '✅' : '❌';
  feedbackTexto.textContent = acertou ? 'Resposta Correta!' : 'Resposta Incorreta!';
  feedbackTexto.className = 'feedback-texto ' + (acertou ? 'correto' : 'incorreto');
  comentarioTexto.textContent = questao.comentario;

  const isUltima = Estado.indiceAtual === Estado.questoesSelecionadas.length - 1;
  btnProxTexto.textContent = isUltima ? 'Ver Resultado' : 'Próxima';

  feedbackCard.style.display = 'block';

  // Scroll para mostrar feedback
  setTimeout(() => {
    feedbackCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}

// ====== PRÓXIMA ======
function proximaQuestao() {
  if (Estado.indiceAtual < Estado.questoesSelecionadas.length - 1) {
    Estado.indiceAtual++;
    renderQuestao();
  } else {
    finalizarSimulado();
  }
}

// ====== FINALIZAR ======
function finalizarSimulado() {
  pararTimer();

  const total = Estado.questoesSelecionadas.length;
  const pct = Math.round((Estado.acertos / total) * 100);
  const tempo = Estado.segundos;

  salvarHistorico(pct, Estado.acertos, total, tempo);

  // Resultado header
  let emoji, titulo, subtitulo;
  if (pct >= 90) {
    emoji = '🏆'; titulo = 'Excelente!'; subtitulo = 'Você está preparado para a prova!';
  } else if (pct >= 70) {
    emoji = '😊'; titulo = 'Muito Bom!'; subtitulo = 'Continue praticando para garantir a aprovação.';
  } else if (pct >= 50) {
    emoji = '📚'; titulo = 'Precisa Estudar Mais'; subtitulo = 'Revise os temas em que errou.';
  } else {
    emoji = '💪'; titulo = 'Continue Praticando!'; subtitulo = 'Estude mais e tente novamente.';
  }

  document.getElementById('resultado-emoji').textContent = emoji;
  document.getElementById('resultado-titulo').textContent = titulo;
  document.getElementById('resultado-subtitulo').textContent = subtitulo;

  // Score circle
  const circle = document.getElementById('score-circle');
  circle.className = 'score-circle';
  if (pct >= 90) circle.classList.add('excelente');
  else if (pct >= 70) circle.classList.add('bom');
  else if (pct >= 50) circle.classList.add('regular');
  else circle.classList.add('ruim');

  document.getElementById('score-num').textContent = pct;
  document.getElementById('score-pct').textContent = '%';
  document.getElementById('res-acertos').textContent = Estado.acertos;
  document.getElementById('res-erros').textContent = Estado.erros;
  document.getElementById('res-tempo').textContent = formatarTempo(tempo);

  // Detalhe por módulo
  renderDetalheModulo();

  // Gabarito escondido
  document.getElementById('gabarito-lista').style.display = 'none';
  document.getElementById('btn-toggle-gabarito').querySelector('span')?.remove();

  mostrarTela('tela-resultado');
}

// ====== DETALHE POR MÓDULO ======
function renderDetalheModulo() {
  const modulos = {};
  Estado.respostas.forEach(r => {
    const m = r.questao.modulo;
    if (!modulos[m]) modulos[m] = { acertos: 0, total: 0 };
    modulos[m].total++;
    if (r.acertou) modulos[m].acertos++;
  });

  const detEl = document.getElementById('resultado-detalhe');
  const entries = Object.entries(modulos).sort((a, b) => (b[1].acertos/b[1].total) - (a[1].acertos/a[1].total));

  detEl.innerHTML = `<div class="detalhe-titulo">Desempenho por Módulo</div>` +
    entries.map(([modulo, data]) => {
      const pct = Math.round((data.acertos / data.total) * 100);
      const cor = pct >= 70 ? '#34a853' : pct >= 50 ? '#fbbc04' : '#ea4335';
      return `
        <div class="detalhe-row">
          <span class="detalhe-modulo">${modulo}</span>
          <div class="detalhe-bar-wrap">
            <div class="detalhe-bar" style="width:${pct}%;background:${cor}"></div>
          </div>
          <span class="detalhe-pct" style="color:${cor}">${pct}%</span>
        </div>
      `;
    }).join('');
}

// ====== GABARITO ======
function toggleGabarito() {
  const lista = document.getElementById('gabarito-lista');
  const btn = document.getElementById('btn-toggle-gabarito');

  if (lista.style.display === 'none') {
    lista.style.display = 'block';
    btn.innerHTML = `
      <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
      Fechar Gabarito
    `;

    lista.innerHTML = Estado.respostas.map((r, i) => `
      <div class="gabarito-item ${r.acertou ? 'acerto' : 'erro'}">
        <div class="gabarito-num">Questão ${i + 1}</div>
        <div class="gabarito-pergunta">${r.questao.pergunta}</div>
        <div class="gabarito-correta">✅ ${r.questao.correta}</div>
        ${!r.acertou ? `<div class="gabarito-sua">❌ Sua resposta: ${r.respostaEscolhida}</div>` : ''}
      </div>
    `).join('');

  } else {
    lista.style.display = 'none';
    btn.innerHTML = `
      <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
      Ver Gabarito Completo
    `;
  }
}

// ====== TIMER ======
function pararTimer() {
  if (Estado.timerInterval) {
    clearInterval(Estado.timerInterval);
    Estado.timerInterval = null;
  }
}

// ====== INICIALIZAR APP ======
document.addEventListener('DOMContentLoaded', inicializar);
