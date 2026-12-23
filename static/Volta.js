const papers = { 
 "data": [
  {
    "Title":"\u00b5VR Forum",
    "Citations":0,
    "Game Engine - Actual":"Unreal Engine",
    "Link":"https:\/\/openalex.org\/W7132264672"
  },
  {
    "Title":"Uma Volta Pelo Sistema Solar: Aprendendo Astronomia atrav\u00e9s de um Serious Game",
    "Citations":6,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5753\/sbgames_estendido.2022.225644"
  },
  {
    "Title":"Cria\u00e7\u00e3o de um simulador educacional para empreendedores: simulando novos neg\u00f3cios B2B de base tecnol\u00f3gica",
    "Citations":11,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.11606\/t.12.2009.tde-04112009-172621"
  },
  {
    "Title":"The design of exergaming systems for autonomous rehabilitation",
    "Citations":7,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W3038504782"
  },
  {
    "Title":"Interac\u00e7\u00e3o e colabora\u00e7\u00e3o no contexto dos jogos : the Sims Carnival Game Creator",
    "Citations":1,
    "Game Engine - Actual":"The Sims Carnival Game Creator",
    "Link":"https:\/\/openalex.org\/W2265705545"
  },
  {
    "Title":"A guideline towards designing serious games in manufacturing education",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W3035518121"
  },
  {
    "Title":"Desenvolvimento e avalia\u00e7\u00e3o do serious game anjos azuis voltado para a educa\u00e7\u00e3o patrimonial",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.20396\/tsc.v7i1.14697"
  },
  {
    "Title":"Violent dad in child shoes: a moment before : ViDaCS serious game in a multi-dimensional action research promoting awareness about gender-based violence perpetrators",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.6093\/978-88-6887-094-2"
  },
  {
    "Title":"A framework for real time MMO game content generation",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2504480998"
  },
  {
    "Title":"Battleship : sistema di controlli gerarchici per entit\u00e0 di gioco NPC complesse",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2567302110"
  },
  {
    "Title":"ROLE-PLAYING GAME NO ENSINO H\u00cdBRIDO: pr\u00e1ticas interdisciplinares",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.17143\/ciaed\/xxvciaed.2019.30695"
  },
  {
    "Title":"weDraw Movement Corpus",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.2548827"
  },
  {
    "Title":"REHAB SAGA: DE VOLTA \u00c0 VIDA \u2014 O DESENVOLVIMENTO DE UM JOGO S\u00c9RIO SOBRE OS PERIGOS DA IMPRUD\u00caNCIA NO TR\u00c2NSITO E A IMPORT\u00c2NCIA DA FISIOTERAPIA NA REABILITA\u00c7\u00c3O",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.23900\/eddcs.978-65-02-15714-5_3"
  },
  {
    "Title":"Educare all\u2019accessibilit\u00e0 e all\u2019inclusione attraverso Fortnite: il caso Kimap City",
    "Citations":0,
    "Game Engine - Actual":"Unreal Editor for Fortnite",
    "Link":"https:\/\/doi.org\/10.61007\/qdc.2025.4.367"
  },
  {
    "Title":"Piano Learn VR",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.71910\/supsi.13344"
  },
  {
    "Title":"Analisi sull\u2019incidenza dei Serious Game nella formazione digitale dei docenti dell\u2019Universit\u00e0 di Foggia.",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.14274\/lombardi-dario_phd2026-04-01"
  },
  {
    "Title":"WOUND GAME: TECNOLOGIA L\u00daDICO-EDUCATIVA PARA A APRENDIZAGEM DE ENFERMAGEM NA PREVEN\u00c7\u00c3O, AVALIA\u00c7\u00c3O E TRATAMENTO DE FERIDAS",
    "Citations":0,
    "Game Engine - Actual":"Construct 2",
    "Link":"https:\/\/openalex.org\/W7215170501"
  },
  {
    "Title":"Madeleines: Un gioco di enigmi in una biblioteca digitale",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7215482680"
  },
  {
    "Title":"Un videogioco a Paestum. Assedianti e assediati: ricostruzione virtuale di una battaglia intorno alle mura",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7250783990"
  }
]}
// The following is mostly copy and pasted (with thanks) from:
// https://medium.com/@rihab.beji099/transform-json-data-into-dynamic-html-tables-with-ease-c3ad579f6e59
// The functions to sort the table by clicking the header was added by Claude Sonnet 4.6

// Replaces the contents of a table cell with a link
function setLink(td, url, text, newTab) {
  const a = document.createElement('a');
  a.href = url;
  a.textContent = text;
  if (newTab) a.target = '_blank';
  td.replaceChildren(a);
}

// Function to generate the table
function generateTable(data) {
  if (!data || data.length === 0) return "No data available.";
  // Create the table element
  const table = document.createElement('table');

  const keys = Object.keys(data[0]);
  const visibleKeys = keys.filter(k => k !== 'Link');

  // Sort state
  let sortKey = null;
  let sortAsc = true;

  // Generate table headers
  const headerRow = document.createElement('tr');
  visibleKeys.forEach(key => {
    const th = document.createElement('th');
    th.textContent = key.charAt(0).toUpperCase() + key.slice(1); // Capitalize header
    th.style.cursor = 'pointer';
    th.title = 'Click to sort';
    th.addEventListener('click', () => {
      if (sortKey === key) {
        sortAsc = !sortAsc;
      } else {
        sortKey = key;
        sortAsc = true;
      }
      headerRow.querySelectorAll('th').forEach(h => {
        h.textContent = h.textContent.replace(/ [▲▼]$/, '');
      });
      th.textContent += sortAsc ? ' ▲' : ' ▼';
      renderRows();
    });
    headerRow.appendChild(th);
  });
  table.appendChild(headerRow);

  function makeRow(item) {
    const row = document.createElement('tr');
    visibleKeys.forEach(key => {
      const td = document.createElement('td');
      td.textContent = item[key] ?? ""; // Fill empty fields with blank
      if (key === 'Title'){
        setLink(td, item['Link'], item[key], true);
      };
      row.appendChild(td);
    });
    return row;
  }

  function renderRows() {
    while (table.rows.length > 1) table.deleteRow(1);

    const sorted = [...data].sort((a, b) => {
      if (!sortKey) return 0;
      const va = String(a[sortKey] ?? '');
      const vb = String(b[sortKey] ?? '');
      // Keep missing values at the bottom, whichever way the table is sorted
      const aMissing = va === '' || va === '-';
      const bMissing = vb === '' || vb === '-';
      if (aMissing || bMissing) return aMissing - bMissing;
      // numeric compares numbers within text by value, so "9% of 10" < "87% of 6"
      const order = va.localeCompare(vb, undefined, { numeric: true });
      return sortAsc ? order : -order;
    });

    sorted.forEach(item => table.appendChild(makeRow(item)));
  }

  renderRows();
  return table;
}
// Render the table
const container = document.getElementById('table-container');
const table = generateTable(papers.data);
if (table) container.appendChild(table);
