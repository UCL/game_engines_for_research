const papers = { 
 "data": [
  {
    "Title":"Programming HTML5 games using the MelonJS framework",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7128336863"
  },
  {
    "Title":"Perbandingan Game Framework Pada Html5",
    "Citations":2,
    "Game Engine - Actual":"PixiJS, Phaser, MelonJS, Kiwi.js",
    "Link":"https:\/\/doi.org\/10.52771\/bangkitindonesia.v7i1.36"
  },
  {
    "Title":"Pembuatan game \u201cRoro Jonggrang: The Legend Of Prambanan Temple\u201d berbasis html5",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1511032438"
  },
  {
    "Title":"Pembuatan Game \u201cRats Eating Money\u201d Dengan Menggunakan Html5",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1513054438"
  },
  {
    "Title":"PEMBUATAN GAME \u201cPRINCE OF AYODYA\u201d MENGGUNAKAN HTML5",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1525431713"
  },
  {
    "Title":"Pembuatan Game \u201cThe Frog Prince\u201d Menggunakan HTML5",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1931999283"
  },
  {
    "Title":"Pembuatan Game \u201cUnyil The Explorer\u201d Berbasis Html5",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2182231692"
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
