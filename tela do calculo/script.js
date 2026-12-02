function validarDados() {
  const nome = document.getElementById("nome").value.trim();
  const n1 = parseFloat(document.getElementById("nota1").value);
  const n2 = parseFloat(document.getElementById("nota2").value);
  const n3 = parseFloat(document.getElementById("nota3").value);
  const n4 = parseFloat(document.getElementById("nota4").value);
  const msgErro = document.getElementById("erro");

  for (const nota of [n1, n2, n3, n4]) {
    if (nome === "" || isNaN(nota) || nota < 0 || nota > 10) {
      msgErro.textContent = "Erro: Preencha o nome e digite notas válidas (0 a 10).";
      return null;
    }
  }

  msgErro.textContent = "";
  return { nome, media: (n1 + n2 + n3 + n4) / 4 };
}

// Botao media
document.getElementById("btnMedia").addEventListener("click", function() {
  const dados = validarDados();
  if (!dados) return;

  document.getElementById("resNome").textContent = dados.nome;
  document.getElementById("resMedia").textContent = dados.media.toFixed(2);
});

// Botao situaçao
document.getElementById("btnSituacao").addEventListener("click", function() {
  const dados = validarDados();
  if (!dados) return;

  const spanSituacao = document.getElementById("resSituacao");

  if (dados.media >= 6) {
    spanSituacao.textContent = "Aprovado";
    spanSituacao.className = "aprovado";
  } else {
    spanSituacao.textContent = "Reprovado";
    spanSituacao.className = "reprovado";
  }
});

// Botao limpar
document.getElementById("btnLimpar").addEventListener("click", function() {
  document.getElementById("formNotas").reset();
  document.getElementById("erro").textContent = "";
  document.getElementById("resNome").textContent = "-";
  document.getElementById("resMedia").textContent = "-";

  const spanSituacao = document.getElementById("resSituacao");
  spanSituacao.textContent = "-";
  spanSituacao.className = "";
});
