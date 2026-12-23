const papers = { 
 "data": [
  {
    "Title":"Sweet care against sugar bitterness, designing health-based electronic game",
    "Citations":5,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1177\/1460458218799444"
  },
  {
    "Title":"The Juba Sugar Estate Game",
    "Citations":5,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/bf01112807"
  },
  {
    "Title":"Hybrid Game for dealing with changes in blood sugar level of children with Diabetes",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W3048956108"
  },
  {
    "Title":"Narrative and Content Combine in a Learning Game for Virtual Heritage",
    "Citations":29,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.15496\/publikation-3315"
  },
  {
    "Title":"Roles of Serious Game in Diabetes Patient Education",
    "Citations":19,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1177\/10468781221120686"
  },
  {
    "Title":"An educational game to learn type 1 diabetes management.",
    "Citations":20,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2407214747"
  },
  {
    "Title":"Blood Sugar Balance",
    "Citations":10,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1525\/abt.2023.85.5.270"
  },
  {
    "Title":"Effect of implementing a mobile game on improving dietary information in diabetic patients",
    "Citations":13,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.47176\/mjiri.35.68"
  },
  {
    "Title":"Building an education ecology on serious game design and development for the One Laptop Per Child and Sugar platforms: A service learning course builds a base for peer mentoring, Cooperative Education internships and sponsored research",
    "Citations":8,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/icegic.2010.5716882"
  },
  {
    "Title":"Virtual Learning Object to Support the Teaching of Sugar Production Technology",
    "Citations":3,
    "Game Engine - Actual":"FazGame",
    "Link":"https:\/\/doi.org\/10.1109\/icalt.2019.00017"
  },
  {
    "Title":"The Human Gut Game",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1525\/abt.2023.85.2.106"
  },
  {
    "Title":"From \u201cCane\u201d to \u201cSugar\u201d: Empowering Taisugar History of Digital Design with \u201cInteractive Visual Storytelling\u201d",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-22012-9_31"
  },
  {
    "Title":"A \u201cTrivia\u201d game to teach nutrition",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/s0022-3182(86)80232-1"
  },
  {
    "Title":"KALO AND SUGA: A Mobile Game On Awareness Of Calorie and Sugar Intake For Teenagers",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/openalex.org\/W3126430903"
  },
  {
    "Title":"Game Virtual Reality Sorgum Untuk Ketahanan Pangan",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.32664\/smatika.v15i01.2049"
  },
  {
    "Title":"Enhancing Public Knowledge on Sugar Consumption Limits Through Educational Games with Fuzzy Logic Implementation",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.31937\/ijnmt.v13i1.4787"
  },
  {
    "Title":"ON THE DEVELOPMENT OF A DIETARY CASUAL GAME FOR DISEASE MANAGEMENT",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7219315828"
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
