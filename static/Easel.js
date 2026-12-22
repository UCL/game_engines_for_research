const papers = { 
 "data": [
  {
    "Title":"A Review on Developing an Arcade Game Machine and an Arcade Game using Raspberry Pi and Pygame",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5120\/21323-4353"
  },
  {
    "Title":"The Fine Art of Advertising",
    "Citations":37,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W616483817"
  },
  {
    "Title":"Pengaruh Permainan Sirkuit Akar Pensil Terhadap Hasil Belajar Gerak Dasar Pencak Silat Kelas V SD",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.31539\/jpjo.v7i1.6387"
  },
  {
    "Title":"Antique Images in Contemporary Russian Easel Sculpture: Problem of Interpretation",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.18688\/aa155-8-89"
  },
  {
    "Title":"Non-invasive Analysis of the Pigment Palette Used by the Renaissance Painter Sofonisba Anguissola",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-17594-7_21"
  },
  {
    "Title":"Peer Influences in Early Childhood Painting.",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W210755066"
  },
  {
    "Title":"CONTEMPORARY ASPECTS IN THE FORMING OF THE ARCHITECTURAL AND ART ENVIRONMENT OF THE CITY",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.34660\/inf.2023.59.15.143"
  },
  {
    "Title":"From category to context: Reconsidering classroom play",
    "Citations":49,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/s0885-2006(05)80072-9"
  },
  {
    "Title":"\u0421\u0442\u0438\u043b\u0435\u0443\u0442\u0432\u043e\u0440\u044e\u044e\u0447\u0456 \u0410\u0441\u043f\u0435\u043a\u0442\u0438 \u0425\u0443\u0434\u043e\u0436\u043d\u044c\u043e\u0433\u043e \u0412\u0456\u0442\u0440\u0430\u0436\u0443 \u0412 \u041a\u043e\u043d\u0442\u0435\u043a\u0441\u0442\u0456 \u041f\u043e\u0441\u0442\u043c\u043e\u0434\u0435\u0440\u043d\u0456\u0437\u043c\u0443",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.1443097"
  },
  {
    "Title":"Texas golf legends",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W573289020"
  },
  {
    "Title":"Bondespelet: En analys a\u03bd Pehr H\u00f6rbergs skulpturverk",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/00233607308603827"
  },
  {
    "Title":"Three women artists in postwar France: Anna-Eva Bergman, Germaine Richier, Maria Helena Vieira da Silva",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/fh\/crad029"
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
