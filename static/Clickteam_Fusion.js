const papers = { 
 "data": [
  {
    "Title":"Supporting Primary Students with Disabilities and Neurological Differences in Developing Digital Thinking Skills Through an Inclusive Game-Making Club",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-21970-2_11"
  },
  {
    "Title":"\u8dd1\u9177\u904a\u6232\u300a\u70cf\u560e\u6bd4\u524c\u6bcd\u300b\u5275\u4f5c\u8ad6\u8ff0\u8207\u539f\u4f4f\u6c11\u5143\u7d20\u5728\u6578\u4f4d\u904a\u6232\u8a2d\u8a08\u4e4b\u61c9\u7528",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2545021536"
  },
  {
    "Title":"Getting Started with Clickteam Fusion",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2551088750"
  },
  {
    "Title":"THE RELEVANCE OF DEVELOPING CRITICAL THINKING IN FUTURE CYBERSPORTS SPECIALISTS THROUGH THE STUDY OF THE DISCIPLINE \u201cCOMPUTER GAMING THEORY\u201d USING THE CLICKTEAM FUSION 2.5 PROGRAM",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.31392\/udu-nc.series15.2025.05k(191).08"
  },
  {
    "Title":"2D-pelidemon tekeminen Defold-pelimoottorilla",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7245370708"
  },
  {
    "Title":"Mobiilipelin toteuttaminen ja sill\u00e4 ansaitseminen",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7245735533"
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
