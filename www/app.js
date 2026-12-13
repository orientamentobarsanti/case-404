if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(console.error);
  });
}

let deferredPrompt;
const installBtn = document.getElementById('install-btn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add('hidden');
});

// Dati delle Schede Indizio (Ambientazione Scolastica)
const EVIDENCE_DB = {
  briefing: {
    tag: 'INDIZIO #01 // IL CASO',
    title: 'La verifica sparita',
    text: 'Ieri pomeriggio alle 16:30 qualcuno è entrato nell’aula informatica e ha copiato su una chiavetta USB il file della verifica di Matematica del Prof. Rossi. La porta non è stata forzata.'
  },
  log_porta: {
    tag: 'INDIZIO #02 // REGISTRO',
    title: 'Chiavi dell’aula informatica',
    text: 'Il bidello ha consegnato le chiavi dell’aula informatica alle 16:15 a Giulia, rappresentante di classe, che doveva stampare dei volantini per il torneo di pallavolo.'
  },
  alibi_giulia: {
    tag: 'INDIZIO #03 // TESTIMONIANZA',
    title: 'Il messaggio di Giulia',
    text: '"Alle 16:20 ho finito di stampare e sono corsa in palestra ad allenarmi. Ho lasciato la mia felpa con le chiavi in tasca sulla panchina dello spogliatoio. Matteo era lì vicino che aspettava il suo turno."'
  },
  wifi_scuola: {
    tag: 'INDIZIO #04 // CRONOLOGIA PC',
    title: 'Accesso al computer del Prof',
    text: 'Alle 16:32 dal PC del Prof. Rossi è stato aperto anche un sito di trucchi per videogiochi (Brawl Stars) e poi è stata collegata una chiavetta USB con il nome "MATTEO_USB".'
  },
  verdict_win: {
    tag: 'CASO RISOLTO!',
    title: 'Colpevole trovato: Matteo',
    text: 'Matteo ha preso le chiavi dalla felpa di Giulia nello spogliatoio, è entrato in aula informatica alle 16:30 e ha copiato la verifica sulla sua chiavetta USB!'
  }
};

// Albero narrativo della Chat
const STORY = {
  start: {
    messages: [
      { type: 'system', text: 'GRUPPO SEGRETO // DETECTIVE DELLA 5ª C' },
      { type: 'npc', sender: 'Leo (Capogruppo)', text: 'Ehi! Il Prof. Rossi è furioso: qualcuno ha rubato la verifica di Mate dal suo PC ieri pomeriggio e minaccia di annullare la gita se non salta fuori il colpevole! Leggi la prima scheda e dimmi cosa facciamo.' }
    ],
    unlock: ['briefing'],
    choices: [
      { text: 'Chiedi al bidello chi aveva le chiavi', next: 'check_keys' },
      { text: 'Scrivi in chat a Giulia', next: 'ask_giulia' }
    ]
  },
  check_keys: {
    messages: [
      { type: 'npc', sender: 'Leo (Capogruppo)', text: 'Ho appena parlato con il bidello. Alle 16:15 ha dato le chiavi dell’aula informatica a Giulia! Ho aggiunto la scheda nel fascicolo.' }
    ],
    unlock: ['log_porta'],
    choices: [
      { text: 'Chiedi subito spiegazioni a Giulia', next: 'ask_giulia' },
      { text: 'Controlla la cronologia del PC del Prof', next: 'check_pc' }
    ]
  },
  ask_giulia: {
    messages: [
      { type: 'npc', sender: 'Giulia', text: 'Ma io non c’entro niente! Ho stampato i volantini e alle 16:20 sono andata in palestra. Avevo le chiavi nella felpa sullo spogliatoio... e lì c’era solo Matteo!' }
    ],
    unlock: ['alibi_giulia'],
    choices: [
      { text: 'Verifica chi ha preso le chiavi dal bidello', next: 'check_keys' },
      { text: 'Controlla il PC dell’aula informatica', next: 'check_pc' }
    ]
  },
  check_pc: {
    messages: [
      { type: 'npc', sender: 'Sara (Esperta PC)', text: 'Ragazzi, guardate cosa ho trovato nella cronologia del computer del Prof! Alle 16:32 qualcuno ha collegato una chiavetta USB. Guardate la nuova scheda!' }
    ],
    unlock: ['wifi_scuola'],
    choices: [
      { text: 'Rileggi tutte le schede e fai il nome del colpevole', next: 'accuse_menu' }
    ]
  },
  accuse_menu: {
    messages: [
      { type: 'system', text: 'MOMENTO DELLA VERITÀ: CHI È STATO?' },
      { type: 'npc', sender: 'Leo (Capogruppo)', text: 'Abbiamo tutti gli indizi. Chi ha copiato la verifica di Matematica?' }
    ],
    choices: [
      { text: '👉 È stata Giulia', next: 'end_fail_giulia', style: 'accuse' },
      { text: '👉 È stato Matteo', next: 'end_win', style: 'accuse' },
      { text: '👉 È stato il bidello', next: 'end_fail_bidello', style: 'accuse' }
    ]
  },
  end_win: {
    messages: [
      { type: 'npc', sender: 'Leo (Capogruppo)', text: 'Grande! Matteo ha confessato e ha restituito la chiavetta al Prof. Rossi prima che scoprisse tutto. La gita è salva!' },
      { type: 'system', text: 'MISSIONE COMPLETATA // GITA SALVA!' }
    ],
    unlock: ['verdict_win'],
    choices: [
      { text: 'Gioca di nuovo', next: 'reset' }
    ]
  },
  end_fail_giulia: {
    messages: [
      { type: 'npc', sender: 'Leo (Capogruppo)', text: 'Sbagliato! Alle 16:32 Giulia era in palestra con tutta la squadra di pallavolo, non poteva essere al PC. Riprova!' },
      { type: 'system', text: 'PISTA SBAGLIATA // CONTROLLA MEGLIO LE SCHEDE' }
    ],
    choices: [
      { text: 'Riprova a scegliere il colpevole', next: 'accuse_menu' }
    ]
  },
  end_fail_bidello: {
    messages: [
      { type: 'npc', sender: 'Leo (Capogruppo)', text: 'Ma no! Il bidello non gioca di certo a Brawl Stars alle 16:32 e non ha una chiavetta chiamata "MATTEO_USB". Riprova!' },
      { type: 'system', text: 'PISTA SBAGLIATA // CONTROLLA MEGLIO LE SCHEDE' }
    ],
    choices: [
      { text: 'Riprova a scegliere il colpevole', next: 'accuse_menu' }
    ]
  }
};

let unlockedCards = new Set();

const chatMessagesEl = document.getElementById('chat-messages');
const chatChoicesEl = document.getElementById('chat-choices');
const cardsGridEl = document.getElementById('cards-grid');
const evidenceCountEl = document.getElementById('evidence-count');

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  });
});

document.getElementById('reset-btn').addEventListener('click', () => startNode('start', true));

function renderCards() {
  cardsGridEl.innerHTML = '';
  unlockedCards.forEach(key => {
    const item = EVIDENCE_DB[key];
    if (!item) return;
    const card = document.createElement('div');
    card.className = 'evidence-card';
    card.innerHTML = `
      <span class="tag">${item.tag}</span>
      <h3>${item.title}</h3>
      <p>${item.text.replace(/\n/g, '<br>')}</p>
    `;
    cardsGridEl.appendChild(card);
  });
  evidenceCountEl.textContent = unlockedCards.size;
}

function appendMessage(msg) {
  const div = document.createElement('div');
  div.className = `msg ${msg.type}`;
  if (msg.type === 'npc') {
    div.innerHTML = `<span class="sender">${msg.sender}</span>${msg.text}`;
  } else {
    div.textContent = msg.text;
  }
  chatMessagesEl.appendChild(div);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

function startNode(nodeKey, clear = false) {
  if (nodeKey === 'reset' || clear) {
    chatMessagesEl.innerHTML = '';
    unlockedCards.clear();
    nodeKey = 'start';
  }

  const node = STORY[nodeKey];
  if (!node) return;

  if (node.unlock) {
    node.unlock.forEach(id => unlockedCards.add(id));
    renderCards();
  }

  node.messages.forEach(m => appendMessage(m));

  chatChoicesEl.innerHTML = '';
  node.choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = `choice-btn ${choice.style || ''}`;
    btn.textContent = choice.text;
    btn.addEventListener('click', () => {
      if (choice.next !== 'reset') {
        appendMessage({ type: 'player', text: choice.text });
      }
      startNode(choice.next);
    });
    chatChoicesEl.appendChild(btn);
  });
}

startNode('start');