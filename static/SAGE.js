const papers = { 
 "data": [
  {
    "Title":"A Serious Game \"DiaPed\": Impact on Therapeutic Education for Children with Type 1 Diabetes in Tunisia.",
    "Citations":27,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1177\/30502225251357044"
  },
  {
    "Title":"Identifying Key Principles and Commonalities in Digital Serious Game Design Frameworks: Scoping Review.",
    "Citations":68,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.2196\/54075"
  },
  {
    "Title":"A Pilot Controlled Trial of Relaxation Training Combined with a Video Game Reinforcing Emotional Regulation to Improve Anger Management in Children and Adolescents.",
    "Citations":"",
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/s10802-024-01259-w"
  },
  {
    "Title":"The Treasures of Renal Isle: Evaluating a Gamified Module While Enhancing Student Learning.",
    "Citations":9,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1177\/23779608241290683"
  },
  {
    "Title":"Using Gaming to Promote Vaccination Among Youth: A Systematic Review.",
    "Citations":46,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1177\/23779608241256998"
  },
  {
    "Title":"Testing a Behavioral Activation Gaming App for Depression During Pregnancy: Multimethod Pilot Study.",
    "Citations":54,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.2196\/44029"
  },
  {
    "Title":"SAGE: Semantic-aware gray-box game regression testing with large language models",
    "Citations":6,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/s10515-026-00635-8"
  },
  {
    "Title":"Case study \u2014 critical analysis of the educational game 56 Sage Street",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/bf03395950"
  },
  {
    "Title":"Extending SAGE: a simple adaptable game engine",
    "Citations":0,
    "Game Engine - Actual":"SAGE",
    "Link":"https:\/\/openalex.org\/W384363862"
  },
  {
    "Title":"A Review of Research Questions, Theories and Methodologies for Game-Based Learning",
    "Citations":15,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2894513333"
  },
  {
    "Title":"Game Genre Evolution for Educational Games",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W1525425186"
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
