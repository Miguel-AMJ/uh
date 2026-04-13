const matches = [
  {
    id: 1,
    teams: 'Flamengo x Palmeiras',
    date: 'Hoje às 20:00',
    odds: [
      { label: 'Flamengo', value: 2.05 },
      { label: 'Empate', value: 3.30 },
      { label: 'Palmeiras', value: 3.15 },
    ],
  },
  {
    id: 2,
    teams: 'Corinthians x São Paulo',
    date: 'Hoje às 21:45',
    odds: [
      { label: 'Corinthians', value: 2.40 },
      { label: 'Empate', value: 3.10 },
      { label: 'São Paulo', value: 2.90 },
    ],
  },
  {
    id: 3,
    teams: 'Barcelona x Real Madrid',
    date: 'Amanhã às 16:00',
    odds: [
      { label: 'Barcelona', value: 2.25 },
      { label: 'Empate', value: 3.50 },
      { label: 'Real Madrid', value: 2.80 },
    ],
  },
];

const betSlip = [];
const matchCards = document.getElementById('matchCards');
const betSlipContainer = document.getElementById('betSlip');
const selectionCount = document.getElementById('selectionCount');
const estimatedReturn = document.getElementById('estimatedReturn');
const clearButton = document.getElementById('clearButton');

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function renderMatches() {
  matchCards.innerHTML = '';

  matches.forEach((match) => {
    const card = document.createElement('article');
    card.className = 'card';

    const info = document.createElement('div');
    info.className = 'card-info';
    info.innerHTML = `
      <h3>${match.teams}</h3>
      <p>${match.date}</p>
    `;

    const oddsList = document.createElement('div');
    oddsList.className = 'odds';

    match.odds.forEach((odd) => {
      const button = document.createElement('button');
      button.textContent = `${odd.label} - ${formatCurrency(odd.value)}`;
      button.onclick = () => addToBetSlip(match, odd);
      oddsList.appendChild(button);
    });

    card.appendChild(info);
    card.appendChild(oddsList);
    matchCards.appendChild(card);
  });
}

function renderBetSlip() {
  betSlipContainer.innerHTML = '';

  if (betSlip.length === 0) {
    betSlipContainer.innerHTML = '<p class="empty">Nenhuma aposta selecionada ainda.</p>';
    clearButton.disabled = true;
    selectionCount.textContent = '0';
    estimatedReturn.textContent = '0,00';
    return;
  }

  betSlip.forEach((item, index) => {
    const betItem = document.createElement('div');
    betItem.className = 'bet-item';

    const text = document.createElement('div');
    text.innerHTML = `
      <p><strong>${item.match.teams}</strong></p>
      <p>${item.odd.label} • ${formatCurrency(item.odd.value)}</p>
    `;

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remover';
    removeButton.onclick = () => removeFromBetSlip(index);

    betItem.appendChild(text);
    betItem.appendChild(removeButton);
    betSlipContainer.appendChild(betItem);
  });

  clearButton.disabled = false;
  selectionCount.textContent = betSlip.length;
  estimatedReturn.textContent = formatCurrency(calculateEstimatedReturn());
}

function addToBetSlip(match, odd) {
  if (betSlip.some((item) => item.match.id === match.id)) {
    alert('Você já adicionou uma seleção para este jogo.');
    return;
  }

  betSlip.push({ match, odd });
  renderBetSlip();
}

function removeFromBetSlip(index) {
  betSlip.splice(index, 1);
  renderBetSlip();
}

function clearBetSlip() {
  betSlip.length = 0;
  renderBetSlip();
}

function calculateEstimatedReturn() {
  if (betSlip.length === 0) return 0;

  return betSlip.reduce((total, item) => total * item.odd.value, 1) * 20;
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) section.scrollIntoView({ behavior: 'smooth' });
}

renderMatches();
renderBetSlip();
