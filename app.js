// Dati delle flashcard
const flashcardData = [
  {
    "ID": "G01",
    "Tipo": "Gancio Testuale",
    "Categoria": "Ispirazione - Trasformazione", 
    "Fronte": "GANCIO ISPIRAZIONE - TRASFORMAZIONE",
    "Retro": "Sara aveva attacchi di panico ogni giorno... oggi è una manager di successo. Ecco cosa è cambiato."
  },
  {
    "ID": "G02", 
    "Tipo": "Gancio Testuale",
    "Categoria": "Autorità - Debunking",
    "Fronte": "GANCIO AUTORITÀ - DEBUNKING", 
    "Retro": "Ti hanno detto che gli antidepressivi creano dipendenza? Ti stanno mentendo..."
  },
  {
    "ID": "G03",
    "Tipo": "Gancio Testuale", 
    "Categoria": "Aiuto - Soluzione Rapida",
    "Fronte": "GANCIO AIUTO - SOLUZIONE RAPIDA",
    "Retro": "Se hai un attacco d'ansia, questa tecnica ti salva in 2 minuti..."
  },
  {
    "ID": "T01",
    "Tipo": "Tecnica Terapeutica",
    "Categoria": "Psicologia Pratica",
    "Fronte": "TECNICA: Tecnica 4-7-8",
    "Retro": "COME: Inspira 4 sec → Trattieni 7 sec → Espira 8 sec → Ripeti 4 volte\n\nUSO: Attacchi di ansia immediati"
  },
  {
    "ID": "T02", 
    "Tipo": "Tecnica Terapeutica",
    "Categoria": "Psicologia Pratica",
    "Fronte": "TECNICA: Tecnica 5-4-3-2-1",
    "Retro": "COME: 5 cose che vedi, 4 che senti, 3 che annusi, 2 che assapori, 1 che tocchi\n\nUSO: Pensieri ossessivi e grounding"
  },
  {
    "ID": "T03",
    "Tipo": "Tecnica Terapeutica", 
    "Categoria": "Psicologia Pratica",
    "Fronte": "TECNICA: Box Breathing",
    "Retro": "COME: Inspira 4 → Trattieni 4 → Espira 4 → Trattieni 4 → Ripeti 10 volte\n\nUSO: Stress e situazioni di pressione"
  },
  {
    "ID": "M01",
    "Tipo": "Debunking Scientifico",
    "Categoria": "Autorità", 
    "Fronte": "MITO: Gli antidepressivi creano dipendenza",
    "Retro": "REALTÀ: Studio su 120.000 pazienti dimostra che NON creano dipendenza fisica. I sintomi da sospensione sono diversi dalla dipendenza.\n\nFONTE: Journal of Clinical Psychiatry 2019"
  },
  {
    "ID": "M02",
    "Tipo": "Debunking Scientifico",
    "Categoria": "Autorità",
    "Fronte": "MITO: Usiamo solo il 10% del cervello", 
    "Retro": "REALTÀ: Le neuroimmagini mostrano che usiamo quasi tutto il cervello, anche a riposo. Anche compiti semplici attivano multiple aree.\n\nFONTE: Harvard Study 2020"
  },
  {
    "ID": "F01",
    "Tipo": "Formula Titoli",
    "Categoria": "Copywriting",
    "Fronte": "FORMULA: PROBLEMA ➜ SOLUZIONE", 
    "Retro": "ESEMPI: ANSIA ➜ CALMA, TIMIDO ➜ SPEAKER, DEPRESSO ➜ FELICE\n\nPERCHÉ FUNZIONA: Mostra trasformazione diretta"
  },
  {
    "ID": "F02", 
    "Tipo": "Formula Titoli",
    "Categoria": "Copywriting",
    "Fronte": "FORMULA: DOMANDA PROVOCATORIA",
    "Retro": "ESEMPI: ANTIDEPRESSIVI = DROGA?, VACCINI = AUTISMO?, DONNE PIÙ EMOTIVE?\n\nPERCHÉ FUNZIONA: Sfida credenze e attira click"
  }
];

// Stato dell'applicazione
let currentCardIndex = 0;
let filteredCards = [...flashcardData];
let isFlipped = false;
let isRandomMode = false;
let studyStats = {
  studiedToday: 0,
  easyCount: 0,
  mediumCount: 0,
  hardCount: 0,
  totalAnswered: 0
};

// Elementi DOM
const elements = {
  flashcard: document.getElementById('flashcard'),
  cardId: document.getElementById('cardId'),
  cardIdBack: document.getElementById('cardIdBack'),
  frontContent: document.getElementById('frontContent'),
  backContent: document.getElementById('backContent'),
  progressText: document.getElementById('progressText'),
  progressFill: document.getElementById('progressFill'),
  progressPercentage: document.getElementById('progressPercentage'),
  tipoFilter: document.getElementById('tipoFilter'),
  categoriaFilter: document.getElementById('categoriaFilter'),
  studyModeBtn: document.getElementById('studyModeBtn'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  flipBtn: document.getElementById('flipBtn'),
  easyBtn: document.getElementById('easyBtn'),
  mediumBtn: document.getElementById('mediumBtn'),
  hardBtn: document.getElementById('hardBtn'),
  studiedToday: document.getElementById('studiedToday'),
  accuracy: document.getElementById('accuracy'),
  totalCards: document.getElementById('totalCards'),
  easyCount: document.getElementById('easyCount')
};

// Funzioni utility
function getTipoClass(tipo) {
  const tipoMap = {
    'Gancio Testuale': 'tipo-gancio-testuale',
    'Tecnica Terapeutica': 'tipo-tecnica-terapeutica',
    'Debunking Scientifico': 'tipo-debunking-scientifico',
    'Formula Titoli': 'tipo-formula-titoli'
  };
  return tipoMap[tipo] || '';
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function updateCategories() {
  const selectedTipo = elements.tipoFilter.value;
  const categories = new Set();
  
  flashcardData.forEach(card => {
    if (!selectedTipo || card.Tipo === selectedTipo) {
      categories.add(card.Categoria);
    }
  });
  
  elements.categoriaFilter.innerHTML = '<option value="">Tutte le Categorie</option>';
  Array.from(categories).sort().forEach(categoria => {
    const option = document.createElement('option');
    option.value = categoria;
    option.textContent = categoria;
    elements.categoriaFilter.appendChild(option);
  });
}

function applyFilters() {
  const selectedTipo = elements.tipoFilter.value;
  const selectedCategoria = elements.categoriaFilter.value;
  
  filteredCards = flashcardData.filter(card => {
    const tipoMatch = !selectedTipo || card.Tipo === selectedTipo;
    const categoriaMatch = !selectedCategoria || card.Categoria === selectedCategoria;
    return tipoMatch && categoriaMatch;
  });
  
  if (isRandomMode) {
    filteredCards = shuffleArray(filteredCards);
  }
  
  currentCardIndex = 0;
  updateCard();
  updateProgress();
  updateStats();
}

function updateCard() {
  if (filteredCards.length === 0) return;
  
  const card = filteredCards[currentCardIndex];
  
  // Reset flip state
  elements.flashcard.classList.remove('flipped');
  isFlipped = false;
  
  // Update content
  elements.cardId.textContent = card.ID;
  elements.cardIdBack.textContent = card.ID;
  elements.frontContent.textContent = card.Fronte;
  elements.backContent.textContent = card.Retro;
  
  // Update background classe
  const flashcardFront = elements.flashcard.querySelector('.flashcard-front');
  flashcardFront.className = 'flashcard-front ' + getTipoClass(card.Tipo);
  
  // Update navigation buttons
  elements.prevBtn.disabled = currentCardIndex === 0;
  elements.nextBtn.disabled = currentCardIndex === filteredCards.length - 1;
}

function updateProgress() {
  if (filteredCards.length === 0) return;
  
  const progress = ((currentCardIndex + 1) / filteredCards.length) * 100;
  elements.progressText.textContent = `Flashcard ${currentCardIndex + 1} di ${filteredCards.length}`;
  elements.progressFill.style.width = `${progress}%`;
  elements.progressPercentage.textContent = `${Math.round(progress)}%`;
}

function updateStats() {
  elements.studiedToday.textContent = studyStats.studiedToday;
  elements.totalCards.textContent = filteredCards.length;
  elements.easyCount.textContent = studyStats.easyCount;
  
  const accuracy = studyStats.totalAnswered > 0 
    ? Math.round((studyStats.easyCount / studyStats.totalAnswered) * 100)
    : 0;
  elements.accuracy.textContent = `${accuracy}%`;
}

function flipCard() {
  elements.flashcard.classList.toggle('flipped');
  isFlipped = !isFlipped;
  
  // Update button text
  elements.flipBtn.innerHTML = isFlipped 
    ? '<i class="fas fa-undo"></i> Gira Carta'
    : '<i class="fas fa-undo"></i> Gira Carta';
}

function nextCard() {
  if (currentCardIndex < filteredCards.length - 1) {
    currentCardIndex++;
    updateCard();
    updateProgress();
  }
}

function prevCard() {
  if (currentCardIndex > 0) {
    currentCardIndex--;
    updateCard();
    updateProgress();
  }
}

function handleDifficultyChoice(difficulty) {
  studyStats.totalAnswered++;
  studyStats.studiedToday++;
  
  switch (difficulty) {
    case 'easy':
      studyStats.easyCount++;
      break;
    case 'medium':
      studyStats.mediumCount++;
      break;
    case 'hard':
      studyStats.hardCount++;
      break;
  }
  
  updateStats();
  
  // Visual feedback
  const buttons = {
    easy: elements.easyBtn,
    medium: elements.mediumBtn,
    hard: elements.hardBtn
  };
  
  const button = buttons[difficulty];
  button.style.transform = 'scale(0.95)';
  setTimeout(() => {
    button.style.transform = '';
    nextCard();
  }, 200);
}

function toggleStudyMode() {
  isRandomMode = !isRandomMode;
  
  if (isRandomMode) {
    filteredCards = shuffleArray(filteredCards);
    elements.studyModeBtn.innerHTML = '<i class="fas fa-list"></i> Sequenziale';
  } else {
    // Restore original order
    applyFilters();
    elements.studyModeBtn.innerHTML = '<i class="fas fa-random"></i> Casuale';
  }
  
  currentCardIndex = 0;
  updateCard();
  updateProgress();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  // Initialize
  updateCategories();
  updateCard();
  updateProgress();
  updateStats();
  
  // Filter events
  elements.tipoFilter.addEventListener('change', function() {
    updateCategories();
    applyFilters();
  });
  
  elements.categoriaFilter.addEventListener('change', applyFilters);
  
  // Navigation events
  elements.prevBtn.addEventListener('click', prevCard);
  elements.nextBtn.addEventListener('click', nextCard);
  elements.flipBtn.addEventListener('click', flipCard);
  elements.flashcard.addEventListener('click', flipCard);
  
  // Study mode toggle
  elements.studyModeBtn.addEventListener('click', toggleStudyMode);
  
  // Difficulty buttons
  elements.easyBtn.addEventListener('click', () => handleDifficultyChoice('easy'));
  elements.mediumBtn.addEventListener('click', () => handleDifficultyChoice('medium'));
  elements.hardBtn.addEventListener('click', () => handleDifficultyChoice('hard'));
  
  // Keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        prevCard();
        break;
      case 'ArrowRight':
        e.preventDefault();
        nextCard();
        break;
      case ' ':
        e.preventDefault();
        flipCard();
        break;
      case '1':
        e.preventDefault();
        handleDifficultyChoice('easy');
        break;
      case '2':
        e.preventDefault();
        handleDifficultyChoice('medium');
        break;
      case '3':
        e.preventDefault();
        handleDifficultyChoice('hard');
        break;
      case 'r':
      case 'R':
        e.preventDefault();
        toggleStudyMode();
        break;
    }
  });
  
  // Touch events for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  elements.flashcard.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  });
  
  elements.flashcard.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swipe left - next card
        nextCard();
      } else {
        // Swipe right - previous card
        prevCard();
      }
    }
  }
  
  // Show keyboard hints on desktop
  if (window.innerWidth > 768) {
    const hintsHtml = `
      <div class="keyboard-hints" id="keyboardHints">
        ← → Naviga | Spazio: Gira | 1,2,3: Difficoltà | R: Modalità
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', hintsHtml);
    
    // Show hints briefly on load
    setTimeout(() => {
      document.getElementById('keyboardHints').classList.add('show');
      setTimeout(() => {
        document.getElementById('keyboardHints').classList.remove('show');
      }, 3000);
    }, 1000);
  }
  
  // Auto-save progress periodically (in memory)
  setInterval(updateStats, 30000); // Update every 30 seconds
});

// Prevent context menu on flashcard for better mobile experience
elements.flashcard.addEventListener('contextmenu', function(e) {
  e.preventDefault();
});

// Handle window resize
window.addEventListener('resize', function() {
  // Adjust layout if needed
  if (window.innerWidth <= 768) {
    // Mobile adjustments
    const keyboardHints = document.getElementById('keyboardHints');
    if (keyboardHints) {
      keyboardHints.style.display = 'none';
    }
  }
});

// Add focus management for accessibility
elements.flashcard.setAttribute('tabindex', '0');
elements.flashcard.setAttribute('role', 'button');
elements.flashcard.setAttribute('aria-label', 'Clicca per girare la flashcard');

// Add ARIA live region for screen readers
const liveRegion = document.createElement('div');
liveRegion.setAttribute('aria-live', 'polite');
liveRegion.setAttribute('aria-atomic', 'true');
liveRegion.className = 'sr-only';
liveRegion.id = 'liveRegion';
document.body.appendChild(liveRegion);

// Update screen reader announcements
function announceCardChange() {
  const card = filteredCards[currentCardIndex];
  const message = `${card.Tipo}, ${card.Categoria}. Flashcard ${currentCardIndex + 1} di ${filteredCards.length}`;
  liveRegion.textContent = message;
}

// Update the updateCard function to include accessibility
const originalUpdateCard = updateCard;
updateCard = function() {
  originalUpdateCard();
  setTimeout(announceCardChange, 100); // Delay for smooth experience
};