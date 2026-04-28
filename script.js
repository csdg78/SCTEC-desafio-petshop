// Script para validar formulario

function validateForm() {
  const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const feedback = document.getElementById('formError');

  if(name === "" || email === "" || message === "") {
    feedback.innerText = "* Todos os campos debem estar preenchidos."
    return false;
  }

  if(name.length < 3 || name.length > 50) {
    feedback.innerText = "* O nome deve ter entre 3 e 50 caracteres.";
    return false;
  }

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if(!emailPattern.test(email)) {
    feedback.innerText = "* Por favor, insira um endereço de e-mail válido.";
    return false;
  }

  if(message.length < 3) {
    feedback.innerText = "* A menssagem deve ter pelo menos 3 caracteres.";
    return false;
  }

  return true;
}

document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  if(validateForm()) {
    document.getElementById("contactForm").reset();
    alert("Mensagem enviada");    
  }
})