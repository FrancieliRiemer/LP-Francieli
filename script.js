// Brincadeira "ache os bugs": os itens com data-bug no HTML são os errados.
const tela = document.getElementById('tela');
const placar = document.getElementById('placar');
const achados = document.getElementById('achados');
const recomecar = document.getElementById('recomecar');
const total = tela.querySelectorAll('[data-bug]').length;

function atualizarPlacar() {
  const n = achados.children.length;
  placar.textContent = n === total
    ? `Achou os ${total}! Pode vir testar comigo.`
    : `${n} de ${total} encontrados`;
  recomecar.hidden = n !== total;
}

tela.addEventListener('click', (evento) => {
  const item = evento.target.closest('button');
  if (!item || item.classList.contains('achado')) return;

  if (!item.dataset.bug) {
    item.classList.add('ok');
    placar.textContent = 'Esse está certo. Continue procurando!';
    return;
  }

  item.classList.add('achado');
  const linha = document.createElement('li');
  linha.textContent = item.dataset.bug;
  achados.append(linha);
  atualizarPlacar();
});

recomecar.addEventListener('click', () => {
  tela.querySelectorAll('button').forEach((b) => b.classList.remove('achado', 'ok'));
  achados.replaceChildren();
  atualizarPlacar();
  tela.querySelector('button').focus();
});
