const papers = { 
 "data": [
  {
    "Title":"ENIGMA: An explainable digital twin security solution for cyber\u2013physical systems",
    "Citations":1161,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/j.compind.2023.103961"
  },
  {
    "Title":"Dialogue Design for a Robot-Based Face-Mirroring Game to Engage Autistic Children with Emotional Expressions",
    "Citations":29,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-319-70022-9_54"
  },
  {
    "Title":"Innovative Pedagogy in Engineering Ethics: Validating a Digital Role-Playing Game for Malaysian Pre-university Students",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/istem-ed65612.2025.11129441"
  },
  {
    "Title":"Measuring Preferences in Game Mechanics: Towards Personalized Chocolate-Covered Broccoli",
    "Citations":11,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-34644-7_2"
  },
  {
    "Title":"Innovative Pedagogy in Engineering Ethics: A Digital Game-based Approach for Malaysian Pre-university Students",
    "Citations":5,
    "Game Engine - Actual":"RPG Maker MZ",
    "Link":"https:\/\/doi.org\/10.1109\/ieem62345.2024.10857174"
  },
  {
    "Title":"Enigma Pirata: praticando Teoria dos Conjuntos e desenvolvendo o Pensamento Computacional",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5753\/sbgames.2024.241107"
  },
  {
    "Title":"The enigma of the sphinx",
    "Citations":7,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/cyber.2003.1253442"
  },
  {
    "Title":"Game based learning and metacognition: working with quantitative metacognitive feed-back based on subjective probability without loosing the game play",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W849736933"
  },
  {
    "Title":"Modelling Suspicion as a Game Mechanism for Designing a Computer-Played Investigation Character.",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2399221930"
  },
  {
    "Title":"In Pursuit of the Enigma: a Project in Computer Assisted Teaching in Aid of Harmonious Social Relations",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1080\/0952398950320211"
  },
  {
    "Title":"El enigma de la poes\u00eda desarrollo de un videojuego para motivar la lectura de poes\u00eda en adolescentes",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.24275\/uama.5812.9753"
  },
  {
    "Title":"SUPPLEMENTARY MATERIAL 1 - Unraveling the Enigma of Digestion: A Digital Educational Activity as a tool for teaching digestive system physiology",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.6084\/m9.figshare.32314650"
  },
  {
    "Title":"Unraveling the enigma of digestion: a digital educational activity as a tool for teaching digestive system physiology",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1152\/advan.00194.2025"
  },
  {
    "Title":"CHRISTOPHER, THE GAME: O LEGADO DE ALAN TURING",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7220573709"
  },
  {
    "Title":"Enigma da Sintaxe: um relato de experi\u00eancia do processo de desenvolvimento de um jogo educacional sobre morfossintaxe",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5753\/sbgames.2026.26452"
  },
  {
    "Title":"Designing an Immersive Serious Game for Learning Historical Cryptography: Simulating Enigma K",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-032-33509-8_31"
  },
  {
    "Title":"\u00ab Pi\u00e8ges \u00e0 l\u2019h\u00f4pital : gare au MHR \u00bb : cr\u00e9ation d\u2019un escape-game \u00e0 destination des soignants",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/j.phacli.2025.09.194"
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
