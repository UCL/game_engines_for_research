const papers = { 
 "data": [
  {
    "Title":"Evaluation of Game Engines for Cross-Platform Development of Mobile Serious Games for Health.",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2345396441"
  },
  {
    "Title":"Multiplicative Modular Nim (MuM)",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s00182-026-01003-2"
  },
  {
    "Title":"Cryptanalysis, Reverse-Engineering and Design of Symmetric Cryptographic Algorithms",
    "Citations":22,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2615663251"
  },
  {
    "Title":"A new method in encryption of gray scale images using chaos game representation",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s11042-022-12779-2"
  },
  {
    "Title":"Perancangan Teknik Kriptografi Block Cipher Berbasis Pola Permainan Tradisional Rangku Alu",
    "Citations":7,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.28932\/jutisi.v5i2.1714"
  },
  {
    "Title":"Analisis Permutasi Pola Transposisi dengan Game Sudoku dalam Rancangan Kriptografi Block Cipher",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3010542207"
  },
  {
    "Title":"Cryptanalysis of FlexAEAD",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-51938-4_8"
  },
  {
    "Title":"Perancangan Kriptografi Block Cipher Berbasis Pola Bercocok Tanam pada Game Harvest Moon",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2911188663"
  },
  {
    "Title":"in brief",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1049\/el.2019.3740"
  },
  {
    "Title":"S-Box Generation through Chaotic Maps",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/epei63510.2024.10758123"
  },
  {
    "Title":"HRC v0.3.1 \u2014 Hexagonal Resonance Cipher: A Blockwise AEAD with MILP-Verified Wide-Trail Bounds",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.21446246"
  },
  {
    "Title":"Hybrid FPGA-Based Random Number Generator Using Linear Feedback Shift Registers, Thermal Noise Injection, Von Neumann Correction, and Nonlinear Post-Processing for Conway's Game of Life Visual Displays",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.6818538"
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
