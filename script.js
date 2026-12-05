const formulario = document.querySelector('.forms form');
const secaoForms = document.querySelector('.forms');

formulario.addEventListener('submit', function(event) {
  event.preventDefault();
  const nome = document.getElementById('nome').value;
  formulario.style.display = 'none';

  const aviso = document.createElement('div');
  aviso.className = 'mensagem-sucesso';
  aviso.innerHTML = `Obrigado, ${nome}! Formulário enviado com sucesso! ✨`;
  secaoForms.appendChild(aviso);
});