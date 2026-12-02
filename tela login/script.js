const form = document.getElementById("formLogin");
const campoLogin = document.getElementById("login");
const campoSenha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");
const btnLimpar = document.getElementById("limpar");

form.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const login = campoLogin.value.trim();
  const senha = campoSenha.value;

// validar login e senha
  if (login === "aluno" && senha === "1234") {
    mensagem.textContent = "Acesso válido! Redirecionando...";
    mensagem.className = "sucesso";

    setTimeout(function() {
      window.location.href = "../tela do calculo/index.html";
    }, 1000);
  } else {
    mensagem.textContent = "Login ou senha inválidos. Tente novamente.";
    mensagem.className = "erro";
  }
});

// limpa tudo
btnLimpar.addEventListener("click", function() {
  form.reset();
  mensagem.textContent = "";
  campoLogin.focus();
});