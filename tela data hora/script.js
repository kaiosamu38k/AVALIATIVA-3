function atualizarDataHora() {
  const agora = new Date();
  document.getElementById("relogio").textContent = agora.toLocaleString("pt-BR");
}
atualizarDataHora();
setInterval(atualizarDataHora, 1000);

const btnDobem = document.getElementById("btnDobem");
const painelDobem = document.getElementById("painelDobem");
const audioDobem = document.getElementById("audioDobem");

function fecharDobem() {
  painelDobem.classList.remove("ativo");
  audioDobem.pause();
  audioDobem.currentTime = 0;
}

btnDobem.addEventListener("click", function () {
  painelDobem.classList.add("ativo");
  audioDobem.currentTime = 0;
  audioDobem.play().catch(function () {});
});

painelDobem.addEventListener("click", fecharDobem);

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape" && painelDobem.classList.contains("ativo")) {
    fecharDobem();
  }
});
