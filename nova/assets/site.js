// Filtro por tema no blog (tambem pelo #pilar do endereco) e botao de copiar o link da materia.
// Com tema escolhido a vitrine some e o arquivo mes a mes mostra so as materias do tema, com os meses abertos.
const filtros = document.querySelector('.filtros');
if (filtros) {
  const capa = document.querySelector('.capa');
  const itens = [...capa.querySelectorAll('.linha')];
  const meses = [...capa.querySelectorAll('.mes')];
  const vazio = capa.querySelector('.vazio');
  const aplicar = (tema) => {
    const valido = [...filtros.children].some((b) => b.dataset.filtro === tema) ? tema : '';
    for (const b of filtros.children) b.setAttribute('aria-pressed', String(b.dataset.filtro === valido));
    capa.classList.toggle('filtrando', Boolean(valido));
    for (const i of itens) i.hidden = Boolean(valido) && i.dataset.pilar !== valido;
    for (const m of meses) {
      const k = m.querySelectorAll('.linha:not([hidden])').length;
      m.hidden = !k;
      m.open = Boolean(valido) || m.hasAttribute('data-aberto');
      m.querySelector('.n').textContent = `${k} ${k === 1 ? 'matéria' : 'matérias'}`;
    }
    vazio.hidden = itens.some((i) => !i.hidden);
  };
  filtros.hidden = false;
  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    history.replaceState(null, '', b.dataset.filtro ? `#${b.dataset.filtro}` : location.pathname);
    aplicar(b.dataset.filtro);
  });
  addEventListener('hashchange', () => aplicar(location.hash.slice(1)));
  aplicar(location.hash.slice(1));
}
const copiar = document.querySelector('[data-copiar]');
if (copiar && navigator.clipboard) {
  copiar.hidden = false;
  copiar.addEventListener('click', async () => {
    await navigator.clipboard.writeText(location.href);
    copiar.textContent = 'Link copiado';
  });
}
// fecha o menu do celular ao escolher uma secao
document.querySelector('.menu')?.addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.open = false; });
