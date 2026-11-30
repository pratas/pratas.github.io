document.getElementById('toggleBiography').addEventListener('click', function() {
  const list = document.getElementById('biography');
  list.classList.toggle('hidden');
  this.setAttribute('aria-expanded', String(!list.classList.contains('hidden')));
  this.textContent = list.classList.contains('hidden')
    ? 'Show Biography'
    : 'Hide Biography';
});

document.addEventListener("DOMContentLoaded", function () {
  const topBtn = document.getElementById("topBtn");

  // Mostrar ou esconder o botão consoante o scroll
  window.addEventListener("scroll", function () {
    if ((document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) &&
        document.querySelector(".contact-panel__bottom").getBoundingClientRect().top > window.innerHeight - 55) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  });

  // Voltar ao topo ao clicar
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Search the full bibliography, including authors, titles, venues and years.
function initBibliographySearch(sectionId, prefix, noun) {
  const section = document.getElementById(sectionId);
  const input = document.getElementById(prefix + '-query');
  if (!section || !input) return;
  const form = section.querySelector('.publication-search');
  const clear = section.querySelector('.publication-clear');
  const status = document.getElementById(prefix + '-count');
  const empty = section.querySelector('.publication-empty');
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g,' ').trim();
  const groups = Array.from(section.querySelectorAll(':scope > ol')).map(list => ({
    list, heading: list.previousElementSibling,
    entries: Array.from(list.children).filter(el => el.tagName === 'LI').map(el => ({el, text:normalize(el.textContent)}))
  }));
  const total = groups.reduce((n,g) => n + g.entries.length, 0);
  function update() {
    const terms = normalize(input.value).split(' ').filter(Boolean);
    let matches = 0;
    for (const group of groups) {
      let count = 0;
      for (const entry of group.entries) {
        const found = terms.every(term => entry.text.includes(term));
        entry.el.hidden = !found;
        if (found) count++;
      }
      group.list.hidden = count === 0;
      if (group.heading?.tagName === 'H3') group.heading.hidden = count === 0;
      matches += count;
    }
    clear.hidden = input.value.length === 0;
    status.textContent = terms.length ? `${matches} of ${total} ${noun}` : '';
    empty.hidden = matches !== 0;
  }
  form.hidden = false;
  input.addEventListener('input',update);
  input.addEventListener('keydown',event => {
    if (event.key === 'Escape') { input.value = ''; update(); }
  });
  clear.addEventListener('click',() => {input.value = ''; update(); input.focus();});
  update();
}
initBibliographySearch('Publications', 'publication', 'publications');
initBibliographySearch('Students', 'thesis', 'dissertations');
