const cycleOfFourths = ["C", "F", "Bb", "Eb", "Ab", "Db", "Gb", "B", "E", "A", "D", "G"];

    function getFourth(note) {
      const index = cycleOfFourths.indexOf(note);
      return cycleOfFourths[(index + 1) % cycleOfFourths.length];
    }

    function shuffle(array) {
      return array.sort(() => Math.random() - 0.5);
    }

    function nextQuestion() {
      const currentIndex = Math.floor(Math.random() * cycleOfFourths.length);
      const currentNote = cycleOfFourths[currentIndex];
      const correctAnswer = getFourth(currentNote);

      document.getElementById("questionNote").textContent = currentNote;

      const wrongOptions = shuffle(
        cycleOfFourths.filter(n => n !== correctAnswer && n !== currentNote)
      ).slice(0, 3);

      const options = shuffle([correctAnswer, ...wrongOptions]);

      const container = document.getElementById("optionsContainer");
      container.innerHTML = "";

      options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => {
          if (option === correctAnswer) {
            btn.classList.add("correct");
          } else {
            btn.classList.add("wrong");
          }
          setTimeout(nextQuestion, 1000);
        };
        container.appendChild(btn);
      });
    }

    nextQuestion();