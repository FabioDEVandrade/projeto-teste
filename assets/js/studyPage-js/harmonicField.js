const graus = ["I", "II", "III", "IV", "V", "VI", "VII"];
    let intervalo;
    let contagem = 4;

    function iniciar() {
      parar();
      contagem = 4;
      document.getElementById("contador").textContent = contagem;
      document.getElementById("acorde").textContent = "---";

      intervalo = setInterval(() => {
        contagem--;
        if (contagem > 0) {
          document.getElementById("contador").textContent = contagem;
        } else {
          const sorteio = Math.floor(Math.random() * graus.length);
          const grauAtual = graus[sorteio];

          document.getElementById("contador").textContent = "▶";
          document.getElementById("acorde").textContent = grauAtual;

          contagem = 5;
        }
      }, 1000);
    }

    function parar() {
      clearInterval(intervalo);
    }

    document.getElementById("start").addEventListener("click", iniciar);
    document.getElementById("stop").addEventListener("click", parar);