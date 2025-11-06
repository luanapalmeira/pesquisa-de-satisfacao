// Captura dos elementos do DOM
const btn = document.getElementById("btn");
const mensagem = document.getElementById("mensagem");
const principal = document.querySelector(".principal");

function mostrarMensagem() {
  // pegar o radio selecionado
  const selecionado = document.querySelector('input[name="modo"]:checked');

  // caso o usuário clique em "Confirmar" sem selecionar nada
  if (!selecionado) {
    mensagem.textContent = "Por favor, selecione um emoji antes de confirmar 😊";
    principal.style.backgroundColor = "#f0f0f0";
    return;
  }

  const valor = selecionado.value;

  if (valor === "1") {
    mensagem.textContent = "Respira fundo, tudo vai ficar bem ❤️";
    principal.style.backgroundColor = "#a2d2ff";
  } else if (valor === "2") {
    mensagem.textContent = "Tudo bem ficar neutro às vezes 😌";
    principal.style.backgroundColor = "#ced4da";
  } else if (valor === "3") {
    mensagem.textContent = "Se sentir bem é muito importante! 😉";
    principal.style.backgroundColor = "#99d98c";
  } else if (valor === "4") {
    mensagem.textContent = "Uau! Espalhe essa felicidade 🤩";
    principal.style.backgroundColor = "#f4a261";
  }

  // Cria o contador
  let tempo = 10;
  const contador = document.createElement("p");
  contador.id = "contador";
  contador.textContent = `${tempo} s`;
  mensagem.insertAdjacentElement("afterend", contador);

  // Atualiza o contador a cada segundo
  const intervalo = setInterval(() => {
    tempo--;
    contador.textContent = `${tempo} s`;

    if (tempo <= 0) {
      clearInterval(intervalo);
      window.location.reload(); // Recarrega a página
    }
  }, 1000);
}

btn.addEventListener("click", mostrarMensagem);
