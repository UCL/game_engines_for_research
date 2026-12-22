const papers = { 
 "data": [
  {
    "Title":"Mote: A Musical Adventure Game",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W3211261889"
  },
  {
    "Title":"Initial usability assessment of off-the-shelf video game consoles for clinical game-based motor rehabilitation",
    "Citations":184,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1179\/108331909x12488667117258"
  },
  {
    "Title":"Virtual Reality and Serious Games in Healthcare",
    "Citations":181,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-642-17824-5_9"
  },
  {
    "Title":"Pervasive games in a mote-enabled virtual world using tuple space middleware",
    "Citations":31,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/1230040.1230098"
  },
  {
    "Title":"Sensorium games: usability considerations for pervasive gaming",
    "Citations":9,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/1085313.1085347"
  },
  {
    "Title":"Immersive multiplayer tennis with microsoft kinect and body sensor networks",
    "Citations":7,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/2393347.2396526"
  },
  {
    "Title":"Elevers m\u00f8te med komplekse utfordringer i digitale spill i naturfag Students\u2019 dealing with complex issues in video gaming in school science",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5617\/nordina.779"
  },
  {
    "Title":"Interactive Exploration System: A User-Centered Interaction Approach in Semantics Visualizations",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/cw.2012.45"
  },
  {
    "Title":"Learning through Virtual Environment",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.35940\/ijeat.f1062.0886s219"
  },
  {
    "Title":"Dreams, Freedom of Speech, and the Demonic Affiliations of Robin Goodfellow",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17613\/147gk-h7h45"
  },
  {
    "Title":"Er olje og gass kontroversielt i geofagsundervisningen? : et casestudie av arrangementet PetroChallenge",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2500132845"
  },
  {
    "Title":"Estimating the orientation of a game controller from inertial and magnetic measurements",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2942088380"
  },
  {
    "Title":"Projeto Pula-Carrapato: o jogo digital como forma de di\u00e1logo para a preven\u00e7\u00e3o em sa\u00fade de um p\u00fablico infantojuvenil",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W3088293580"
  },
  {
    "Title":"Book Reviews",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/j.1540-6563.2001.tb01480.x"
  },
  {
    "Title":"Supply and Demand - A Multiplayer Classroom Learning Game",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7236884658"
  },
  {
    "Title":"Exploring the Potential of a Serious Game as a Pre-simulation Strategy for Novice Nursing Students",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7236906112"
  },
  {
    "Title":"Supply and Demand - A Multiplayer Classroom Learning Game",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7236965616"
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
