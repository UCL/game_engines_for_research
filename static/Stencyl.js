const papers = { 
 "data": [
  {
    "Title":"\u017daidim\u0173 varikliai ir j\u0173 pasirinkimo kriterijai",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7132620715"
  },
  {
    "Title":"Games by End-Users: Analyzing Development Environments",
    "Citations":7,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/sbgames54170.2021.00018"
  },
  {
    "Title":"Making games a \"snap\" with Stencyl: a summer computing workshop for K-12 teachers",
    "Citations":25,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/2538862.2538978"
  },
  {
    "Title":"Perancangan dan Pengembangan Permainan \u201cSuper Sigi\u201d Menggunakan Stencyl Sebagai Media Pengenalan Menyikat Gigi",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.14710\/jtsiskom.3.1.2015.65-71"
  },
  {
    "Title":"ADDRESSING EARLY SCHOOL LEAVING AND DISENGAGEMENT FROM EDUCATION THROUGH SERIOUS GAMES' CO-DESIGN",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.12753\/2066-026x-15-101"
  },
  {
    "Title":"\u0e01\u0e32\u0e23\u0e40\u0e02\u0e35\u0e22\u0e19\u0e42\u0e1b\u0e23\u0e41\u0e01\u0e23\u0e21\u0e40\u0e01\u0e21\u0e14\u0e49\u0e27\u0e22 Stencyl \u0e01\u0e32\u0e23\u0e40\u0e23\u0e35\u0e22\u0e19\u0e23\u0e39\u0e49\u0e43\u0e19\u0e41\u0e1a\u0e1a\u0e28\u0e15\u0e27\u0e23\u0e23\u0e29\u0e17\u0e35\u0e48 21: Programming Game with Stencye Learning in the 21St Century",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2465151562"
  },
  {
    "Title":"Stencyl u razvoju mobilne aplikacije",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2802047277"
  },
  {
    "Title":"Razvoj igara u Stencyl okru\u017eenju",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2802063684"
  },
  {
    "Title":"Level 10: \u201cSilly Human \u2026\u201d",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4324\/9781315886794-11"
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
