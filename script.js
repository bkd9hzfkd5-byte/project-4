const decks = {
  Chemistry: [
    { question: "What is H2O?", answer: "Water" },
    { question: "What charge does an electron have?", answer: "Negative" }
  ],
  French: [
    { question: "How do you say 'thank you' in French?", answer: "Merci" }
  ],
  Accounting: [],
  "Logic / Math": []
};

let currentClass = null;
let currentIndex = 0;
let showingQuestion = true;

/** Js functions code bellow */
function getCurrentDeck() {
  if (!currentClass) {
    return [];
  }
  return decks[currentClass] || [];
}

function renderClassLists() {
  const classList = document.getElementById("class-list");
  const classSelect = document.getElementById("create-class-select");

  classList.innerHTML = "";
  classSelect.innerHTML = "";

  Object.keys(decks).forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    if (name === currentClass) {
      li.classList.add("active");
    }
    li.addEventListener("click", () => {
      selectClass(name);
    });
    classList.appendChild(li);

    // Create button
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    classSelect.appendChild(option);
  });

  if (currentClass) {
    classSelect.value = currentClass;
  }
}

/** Select a class and show flashcards for it */
function selectClass(name) {
  currentClass = name;
  currentIndex = 0;
  showingQuestion = true;
  renderClassLists();
  showFlashcard();
}

/* Code for showing the current flashcard in the Study tab */
function showFlashcard() {
  const deck = getCurrentDeck();
  const cardText = document.getElementById("card-text");
  const sideLabel = document.getElementById("card-side-label");

  if (!currentClass) {
    cardText.textContent = "Select a class on the left to start studying.";
    sideLabel.textContent = "Question";
    return;
  }

  if (deck.length === 0) {
    cardText.textContent =
      "No flashcards yet for " +
      currentClass +
      ". Switch to the Create tab to add some!";
    sideLabel.textContent = "Empty";
    return;
  }

  const card = deck[currentIndex];

  if (showingQuestion) {
    sideLabel.textContent = "Question — " + currentClass;
    cardText.textContent = card.question;
  } else {
    sideLabel.textContent = "Answer — " + currentClass;
    cardText.textContent = card.answer;
  }
}

/* Flip the current card to show the other side*/
function flipCard() {
  const deck = getCurrentDeck();
  if (deck.length === 0) return;

  showingQuestion = !showingQuestion;
  showFlashcard();
}

/*Skip button */
function skipCard() {
  const deck = getCurrentDeck();
  if (deck.length === 0) return;

  // Required loop 
  currentIndex = (currentIndex + 1) % deck.length;
  showingQuestion = true;
  showFlashcard();
}

/* Delete the flashcard */
function deleteCurrentCard() {
  const deck = getCurrentDeck();
  if (deck.length === 0) return;

  deck.splice(currentIndex, 1);

  if (currentIndex >= deck.length) {
    currentIndex = 0;
  }
  showingQuestion = true;
  showFlashcard();
}

/* Add a new class */
function addClass(name) {
  if (!name || decks[name]) return;

  decks[name] = [];
  currentClass = name;
  currentIndex = 0;
  showingQuestion = true;
  renderClassLists();
  showFlashcard();
}

/* Add a new flashcard to the selected class. */
function addFlashcard(className, question, answer) {
  if (!decks[className]) {
    decks[className] = [];
  }

  decks[className].push({ question, answer });
}

function switchTab(tabName) {
  const tabButtons = document.querySelectorAll(".tab-button");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  tabContents.forEach((section) => {
    section.classList.toggle("active", section.id === tabName);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  currentClass = Object.keys(decks)[0];
  renderClassLists();
  showFlashcard();

  // Tab buttons code
  document.querySelectorAll(".tab-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Flashcard controls 
  document.getElementById("flip-btn").addEventListener("click", flipCard);
  document.getElementById("skip-btn").addEventListener("click", skipCard);
  document.getElementById("delete-btn").addEventListener("click", deleteCurrentCard);

  const newClassForm = document.getElementById("new-class-form");
  newClassForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("new-class-input");
    const name = input.value.trim();
    if (name.length > 0) {
      addClass(name);
      input.value = "";
    }
  });

  // Create a new flashcard
  const createForm = document.getElementById("create-form");
  createForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const classSelect = document.getElementById("create-class-select");
    const questionInput = document.getElementById("question-input");
    const answerInput = document.getElementById("answer-input");

    const className = classSelect.value;
    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    if (question === "" || answer === "") {
      return;
    }

    addFlashcard(className, question, answer);

    questionInput.value = "";
    answerInput.value = "";

    // Rrefresh display when put into Study mode and adding cards
    if (className === currentClass) {
      showFlashcard();
    }
  });
});
