const papers = { 
 "data": [
  {
    "Title":"Osmin's rage: philosophical reflections on opera, drama, and text",
    "Citations":12,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5860\/choice.27-0229"
  },
  {
    "Title":"Moodophilia: A Response to No\ufffdl Carroll and Margaret Moore",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/j.1540-594x.2007.00264.x"
  },
  {
    "Title":"Aesthetics : A Reader in Philosophy of the Arts",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1606840060"
  },
  {
    "Title":"Portable Game Based Instruction of American Sign Language",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W8815801"
  },
  {
    "Title":"KIVY, PETER. De Gustibus: Arguing about Taste and Why We Do It. Oxford University Press, 2015, 192 pp., $50.00 cloth",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/jaac.12664"
  },
  {
    "Title":"Building Your First Multi-Level Game in Kivy",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-1-4842-5031-0_5"
  },
  {
    "Title":"Quantum Tic Tac Toe",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.55041\/isjem04948"
  },
  {
    "Title":"MENGEMBANGKAN GAME MAGIC LINE BERBASIS ANDROID MENGGUNAKAN ALGORITMA A*",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7217307402"
  },
  {
    "Title":"1254-UC Interactive Game Hub & Engagement Analysis for the Carters Lake Visitor Center",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7237387256"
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
