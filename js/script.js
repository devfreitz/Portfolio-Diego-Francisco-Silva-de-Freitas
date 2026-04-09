// Deixei o JavaScript separado para organizar melhor o projeto

document.addEventListener("DOMContentLoaded", function () {
  iniciarTema();
  iniciarFormulario();
});

/* Sistema do tema */
function iniciarTema() {
  const botaoTema = document.getElementById("botao-tema");
  const temaSalvo = localStorage.getItem("tema-site");

  // O site começa claro. Só ativa escuro se estiver salvo no navegador.
  if (temaSalvo === "escuro") {
    document.body.classList.add("tema-escuro");
  }

  atualizarIconeTema();

  if (botaoTema) {
    botaoTema.addEventListener("click", function () {
      document.body.classList.toggle("tema-escuro");

      if (document.body.classList.contains("tema-escuro")) {
        localStorage.setItem("tema-site", "escuro");
      } else {
        localStorage.setItem("tema-site", "claro");
      }

      atualizarIconeTema();
    });
  }
}

function atualizarIconeTema() {
  const botaoTema = document.getElementById("botao-tema");

  if (!botaoTema) {
    return;
  }

  if (document.body.classList.contains("tema-escuro")) {
    botaoTema.textContent = "☀️";
  } else {
    botaoTema.textContent = "🌙";
  }
}

/* Sistema do formulário */
function iniciarFormulario() {
  const formulario = document.getElementById("form-contato");

  if (!formulario) {
    return;
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const mensagem = document.getElementById("mensagem");

    const erroNome = document.getElementById("erro-nome");
    const erroEmail = document.getElementById("erro-email");
    const erroMensagem = document.getElementById("erro-mensagem");
    const status = document.getElementById("mensagem-status");

    const valorNome = nome.value.trim();
    const valorEmail = email.value.trim();
    const valorMensagem = mensagem.value.trim();

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let formularioValido = true;

    limparErros(nome, erroNome);
    limparErros(email, erroEmail);
    limparErros(mensagem, erroMensagem);
    status.textContent = "";

    if (valorNome === "") {
      mostrarErro(nome, erroNome, "Por favor, preencha o nome.");
      formularioValido = false;
    }

    if (valorEmail === "") {
      mostrarErro(email, erroEmail, "Por favor, preencha o e-mail.");
      formularioValido = false;
    } else if (!emailValido.test(valorEmail)) {
      mostrarErro(email, erroEmail, "Digite um e-mail válido.");
      formularioValido = false;
    }

    if (valorMensagem === "") {
      mostrarErro(mensagem, erroMensagem, "Por favor, preencha a mensagem.");
      formularioValido = false;
    }

    if (!formularioValido) {
      return;
    }

    status.textContent = "Mensagem enviada com sucesso!";
    alert("Mensagem enviada com sucesso!");
    formulario.reset();
  });
}

function mostrarErro(campo, elementoErro, mensagem) {
  campo.classList.add("campo-invalido");
  elementoErro.textContent = mensagem;
}

function limparErros(campo, elementoErro) {
  campo.classList.remove("campo-invalido");
  elementoErro.textContent = "";
}