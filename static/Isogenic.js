const papers = { 
 "data": [
  {
    "Title":"The Prisoner's Dilemma and polymorphism in yeast SUC genes",
    "Citations":322,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1098\/rsbl.2003.0083"
  },
  {
    "Title":"Evolutionary Double-Bind Treatment Using Radiation Therapy and Natural Killer Cell-Based Immunotherapy in Prostate Cancer",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.ijrobp.2025.09.034"
  },
  {
    "Title":"Genomic localization of the maize cross-incompatibility gene, Gametophyte factor 1 (ga1)",
    "Citations":23,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1525318712"
  },
  {
    "Title":"Competitiveness of reutericyclin producing and nonproducing Limosilactobacillus reuteri in food and intestinal ecosystems: a game of rock, paper, and scissors?",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/lambio\/ovae007"
  },
  {
    "Title":"Exploring the Obesity Epidemic",
    "Citations":7,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/08998280.2012.11928848"
  },
  {
    "Title":"Natural Biased Coin Encoded in the Genome Determines Cell Strategy",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1371\/journal.pone.0103569"
  },
  {
    "Title":"The dependence of radiation-induced genetic instability on yeast cell ploidy",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.21870\/0131-3878-2016-25-4-80-89"
  },
  {
    "Title":"Histological features of knee joint meniscus injuries of the professional athletes practicing various types of sports activities.",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7752\/jpes.2018.s4265"
  },
  {
    "Title":"Modeling the probability distribution of the bacterial burst size via a game-theoretic approach",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1142\/s0219720018500129"
  },
  {
    "Title":"Abstract PO-044: Exploiting a radiotherapy induced immunologic double bind in advanced prostate cancer",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1158\/1557-3265.radsci21-po-044"
  },
  {
    "Title":"Adaptive Therapy As Novel Treatment Strategy in Medical Oncology",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1097\/01.cot.0000874884.65110.b3"
  },
  {
    "Title":"Emergence of Individuality Beyond Nature and Nurture: The Role of Learning, Experience, and Agency",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7134020013"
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
      let va = a[sortKey];
      let vb = b[sortKey];
      const aNum = (va !== '' && va !== null && va !== undefined) ? Number(va) : null;
      const bNum = (vb !== '' && vb !== null && vb !== undefined) ? Number(vb) : null;
      if (aNum !== null && !isNaN(aNum) && bNum !== null && !isNaN(bNum)) {
        return sortAsc ? aNum - bNum : bNum - aNum;
      }
      va = String(va ?? '');
      vb = String(vb ?? '');
      return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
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
