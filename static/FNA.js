const papers = { 
 "data": [
  {
    "Title":"A Fibonacci Property of Wythoff Pairs",
    "Citations":30,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/00150517.1976.12430540"
  },
  {
    "Title":"Through-the-needle microforceps biopsy: a powerful tool but for selected patients",
    "Citations":13,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1055\/a-1243-0545"
  },
  {
    "Title":"EUS is trending!",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4103\/eus.eus_22_18"
  },
  {
    "Title":"Abstracts of Papers Submitted to the 47th Meeting of the American Pancreatic Association, October 26\u201329, 2016, Boston, Massachusetts",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1097\/mpa.0000000000000714"
  },
  {
    "Title":"Gawain's Passive Quest",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2765753729"
  },
  {
    "Title":"A Flexible Network Access Scheme for M2M Communications in Heterogeneous Wireless Networks",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3837\/tiis.2015.10.002"
  },
  {
    "Title":"An Alternative Quantization Protocol for the History Dependent Parrondo Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.48550\/arxiv.0806.1544"
  },
  {
    "Title":"Hip, Groin & Thigh Pain In A Semi-professional Football Player",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1249\/01.mss.0000386361.10527.81"
  },
  {
    "Title":"Indeterminate Thyroid Cancer: Molecular Testing Changing Game, but Specific Rules Unclear",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1097\/01.cot.0000457032.72466.a1"
  },
  {
    "Title":"The Game Changing Utility of EUS-FNA for Pancreatic Evaluation: Not All Pancreas Masses on CT Are Pancreas Tumors!",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.14309\/01.ajg.0000598080.00494.73"
  },
  {
    "Title":"DNA and RNA extraction for molecular analyses from EUS-acquired pancreatic neoplasia samples employing different needles: a cohort of more than 300 cases",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1055\/s-0045-1805174"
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
