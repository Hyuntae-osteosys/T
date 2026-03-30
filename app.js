document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const sections = {
    home: document.getElementById('home-sec'),
    learn: document.getElementById('learn-sec'),
    quiz: document.getElementById('quiz-sec'),
  };

  const btnGoLearn = document.getElementById('btn-go-learn');
  const btnGoQuiz = document.getElementById('btn-go-quiz');
  const btnsBack = document.querySelectorAll('.btn-back');

  // Learn UI
  const danSelector = document.getElementById('dan-selector');
  const learnTitle = document.getElementById('learn-title');
  const learnList = document.getElementById('learn-list');

  // Quiz UI
  const quizText = document.getElementById('quiz-text');
  const quizOptions = document.getElementById('quiz-options');
  const starCountEl = document.getElementById('star-count');
  const feedbackText = document.getElementById('quiz-feedback');

  // State
  let stars = 0;
  let currentQuiz = null;

  // --- Navigation ---
  function showSection(name) {
    Object.values(sections).forEach(sec => sec.classList.add('hidden'));
    sections[name].classList.remove('hidden');
  }

  btnGoLearn.addEventListener('click', () => {
    showSection('learn');
    renderLearnDan(2); // default to 2단
  });

  btnGoQuiz.addEventListener('click', () => {
    showSection('quiz');
    stars = 0;
    updateStars();
    feedbackText.className = 'feedback-text';
    feedbackText.innerText = '';
    generateQuiz();
  });

  btnsBack.forEach(btn => {
    btn.addEventListener('click', () => {
      showSection('home');
    });
  });

  // --- Learn Mode ---
  function initLearnSelect() {
    danSelector.innerHTML = '';
    for (let i = 2; i <= 9; i++) {
      const btn = document.createElement('button');
      btn.className = 'dan-btn';
      btn.innerText = `${i}단`;
      btn.addEventListener('click', () => renderLearnDan(i));
      danSelector.appendChild(btn);
    }
  }

  function renderLearnDan(dan) {
    // update active state
    Array.from(danSelector.children).forEach(btn => {
      if (btn.innerText === `${dan}단`) btn.classList.add('active');
      else btn.classList.remove('active');
    });

    learnTitle.innerText = `✨ ${dan}단 ✨`;
    learnList.innerHTML = '';

    for (let i = 1; i <= 9; i++) {
      const row = document.createElement('div');
      row.className = 'learn-row';
      
      const txt = document.createElement('span');
      txt.innerText = `${dan} x ${i} = ${dan * i}`;
      
      const apples = document.createElement('div');
      apples.className = 'visual-apples';
      
      const count = dan * i;
      if (count <= 12) {
        apples.innerText = '🍎'.repeat(count);
      } else {
        apples.innerText = `🍎x${count}`;
      }

      row.appendChild(txt);
      row.appendChild(apples);
      learnList.appendChild(row);
    }
  }
  
  initLearnSelect();

  // --- Quiz Mode ---
  function updateStars() {
    starCountEl.innerText = stars;
  }

  function generateQuiz() {
    // Random dan 2 to 9
    const dan = Math.floor(Math.random() * 8) + 2;
    // Random multiplier 1 to 9
    const mult = Math.floor(Math.random() * 9) + 1;
    const answer = dan * mult;
    
    currentQuiz = answer;
    quizText.innerText = `${dan} x ${mult} = ?`;

    // generate options
    let options = [answer];
    while (options.length < 4) {
      // mix of close answers
      const wrongDan = Math.floor(Math.random() * 8) + 2;
      const wrongMult = Math.floor(Math.random() * 9) + 1;
      const wrongAnswer = wrongDan * wrongMult;
      
      if (!options.includes(wrongAnswer) && wrongAnswer !== answer) {
        options.push(wrongAnswer);
      }
    }

    // shuffle
    options = options.sort(() => Math.random() - 0.5);

    quizOptions.innerHTML = '';
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerText = opt;
      btn.addEventListener('click', (e) => checkAnswer(opt, e.target));
      quizOptions.appendChild(btn);
    });

    // reset feedback
    feedbackText.innerText = '';
    feedbackText.className = 'feedback-text';
  }

  function checkAnswer(selected, btnEl) {
    if (selected === currentQuiz) {
      // Correct!
      feedbackText.innerText = '🎉 딩동댕! 정답! 🎉';
      feedbackText.className = 'feedback-text feedback-correct';
      stars++;
      updateStars();
      
      // Confetti Effect
      if (window.confetti) {
        window.confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#4facfe', '#ff7e5f', '#ffe259', '#2ecc71', '#ff9a9e']
        });
      }

      // disable all buttons temporarily
      const allBtns = document.querySelectorAll('.option-btn');
      allBtns.forEach(b => b.disabled = true);

      // next question after delay
      setTimeout(() => {
        generateQuiz();
      }, 1500);

    } else {
      // Wrong!
      feedbackText.innerText = '🤔 앗, 다시 생각해볼까? 🤔';
      feedbackText.className = 'feedback-text feedback-wrong';
      btnEl.classList.add('shake');
      
      setTimeout(() => {
        btnEl.classList.remove('shake');
      }, 400);
    }
  }

});
