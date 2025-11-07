const dadosEscalas = {
      A: { correct: ["A", "B", "C", "D", "E", "F", "G"], wrong: [["A", "B", "C#", "D", "E", "F", "G"], ["A", "Bb", "C", "D", "E", "F", "G"], ["A", "B", "C", "D#", "E", "F#", "G"]] },
      Bb: { correct: ["Bb", "C", "Db", "Eb", "F", "Gb", "Ab"], wrong: [["Bb", "C", "D", "Eb", "F", "Gb", "Ab"], ["Bb", "C", "Db", "E", "F", "Gb", "Ab"], ["Bb", "C", "Db", "Eb", "F#", "Gb", "Ab"]] },
      B: { correct: ["B", "C#", "D", "E", "F#", "G", "A"], wrong: [["B", "C#", "D#", "E", "F#", "G", "A"], ["B", "C#", "D", "E", "F", "G", "A"], ["B", "D", "E", "F#", "G", "A", "C"]] },
      C: { correct: ["C", "D", "Eb", "F", "G", "Ab", "Bb"], wrong: [["C", "D", "E", "F", "G", "Ab", "Bb"], ["C", "D", "Eb", "F#", "G", "Ab", "Bb"], ["C", "D", "Eb", "F", "G", "A", "Bb"]] },
      "C#": { correct: ["C#", "D#", "E", "F#", "G#", "A", "B"], wrong: [["C#", "D#", "E", "F", "G#", "A", "B"], ["C#", "D#", "E", "F#", "G", "A", "B"], ["C#", "D", "E", "F#", "G#", "A", "B"]] },
      D: { correct: ["D", "E", "F", "G", "A", "Bb", "C"], wrong: [["D", "E", "F#", "G", "A", "Bb", "C"], ["D", "Eb", "F", "G", "A", "Bb", "C"], ["D", "E", "F", "G#", "A", "Bb", "C"]] },
      Eb: { correct: ["Eb", "F", "Gb", "Ab", "Bb", "Cb", "Db"], wrong: [["Eb", "F", "G", "Ab", "Bb", "Cb", "Db"], ["Eb", "F", "Gb", "A", "Bb", "Cb", "Db"], ["Eb", "F", "Gb", "Ab", "B", "Cb", "Db"]] },
      E: { correct: ["E", "F#", "G", "A", "B", "C", "D"], wrong: [["E", "F#", "G#", "A", "B", "C", "D"], ["E", "F", "G", "A", "B", "C", "D"], ["E", "F#", "G", "A", "Bb", "C", "D"]] },
      F: { correct: ["F", "G", "Ab", "Bb", "C", "Db", "Eb"], wrong: [["F", "G", "A", "Bb", "C", "Db", "Eb"], ["F", "G", "Ab", "B", "C", "Db", "Eb"], ["F", "G", "Ab", "Bb", "C#", "Db", "Eb"]] },
      "F#": { correct: ["F#", "G#", "A", "B", "C#", "D", "E"], wrong: [["F#", "G#", "A", "B", "C#", "D#", "E"], ["F#", "G", "A", "B", "C#", "D", "E"], ["F#", "G#", "A#", "B", "C#", "D", "E"]] },
      G: { correct: ["G", "A", "Bb", "C", "D", "Eb", "F"], wrong: [["G", "A", "B", "C", "D", "Eb", "F"], ["G", "A", "Bb", "C", "Db", "Eb", "F"], ["G", "A", "Bb", "C", "D", "E", "F#"]] },
      Ab: { correct: ["Ab", "Bb", "Cb", "Db", "Eb", "Fb", "Gb"], wrong: [["Ab", "Bb", "B", "Db", "Eb", "Fb", "Gb"], ["Ab", "Bb", "Cb", "D", "Eb", "Fb", "Gb"], ["Ab", "Bb", "Cb", "Db", "E", "Fb", "Gb"]] }
    };

    function novaPergunta() {
      const tonicas = Object.keys(dadosEscalas);
      const sorteada = tonicas[Math.floor(Math.random() * tonicas.length)];
      const correta = dadosEscalas[sorteada].correct;
      const erradas = dadosEscalas[sorteada].wrong;
      const opcoes = [...erradas, correta]
        .map(e => e.join("-"))
        .sort(() => Math.random() - 0.5);

      document.getElementById("tonica").innerText = sorteada;
      const container = document.getElementById("opcoes");
      container.innerHTML = "";

      opcoes.forEach(opcaoTexto => {
        const botao = document.createElement("button");
        botao.textContent = opcaoTexto;

        botao.onclick = () => {
          const botoes = document.querySelectorAll(".options button");
          botoes.forEach(b => (b.disabled = true));

          if (opcaoTexto === correta.join("-")) {
            botao.classList.add("correct");
          } else {
            botao.classList.add("incorrect");
          }

          setTimeout(novaPergunta, 1000);
        };

        container.appendChild(botao);
      });
    }

    novaPergunta();