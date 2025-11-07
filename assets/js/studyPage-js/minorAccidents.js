const minorFlatScales = {
      "Cm": 3,
      "C#m": 4,
      "Dm": 1,
      "Ebm": 5,
      "Em": 1,
      "Fm": 4,
      "F#m": 3,
      "Gm": 2,
      "Abm": 5,
      "Am": 0,
      "Bbm": 5,
      "Bm": 2
    };

    function shuffle(array) {
      return array.sort(() => Math.random() - 0.5);
    }

    function nextQuestion() {
      const keys = Object.keys(minorFlatScales);
      const randomKey = keys[Math.floor(Math.random() * keys.length)];
      const correct = minorFlatScales[randomKey];

      document.getElementById("questionNote").textContent = randomKey;

      const wrong = [];
      while (wrong.length < 3) {
        const num = Math.floor(Math.random() * 8);
        if (num !== correct && !wrong.includes(num)) {
          wrong.push(num);
        }
      }

      const options = shuffle([correct, ...wrong]);
      const container = document.getElementById("optionsContainer");
      container.innerHTML = "";

      options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = `${option} bemóis`;
        btn.onclick = () => {
          btn.classList.add(option === correct ? "correct" : "wrong");
          setTimeout(nextQuestion, 1000);
        };
        container.appendChild(btn);
      });
    }

    nextQuestion();