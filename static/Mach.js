const papers = { 
 "data": [
  {
    "Title":"The RAD: Making Racing Games Equivalently Accessible to People Who Are Blind",
    "Citations":81,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/3173574.3174090"
  },
  {
    "Title":"Personality and situational factors differently influence high Mach and low Mach persons\u2019 decisions in a social dilemma game",
    "Citations":69,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.paid.2014.02.035"
  },
  {
    "Title":"The neural basis of the Machiavellians\u2019 decision making in fair and unfair situations",
    "Citations":36,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.bandc.2015.05.006"
  },
  {
    "Title":"Brightness of the glare illusion",
    "Citations":33,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/1394281.1394297"
  },
  {
    "Title":"Least Squares Vertex Baking",
    "Citations":16,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1111\/j.1467-8659.2011.01991.x"
  },
  {
    "Title":"Machiavellian Individuals\u2019 Reciprocation Tend to be Smaller in a Trust Game",
    "Citations":7,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.22330\/heb\/331\/039-048"
  },
  {
    "Title":"Hypersonic Vehicles: State-of-the-Art and Potential Game Changers for Future Warfare",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2531025390"
  },
  {
    "Title":"Investigating the Effects of Trend Lines with the Microworld GridRail",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2734444641"
  },
  {
    "Title":"Optimization of geometrically limited hypersonic air-breathing cruise missiles",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2514\/6.1989-2353"
  },
  {
    "Title":"The Lying Game: How Often and to Whom Do Individuals With Psychopathic Tendencies Lie?",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W127401795"
  },
  {
    "Title":"Atomix for Microsoft Kinect for Windows",
    "Citations":0,
    "Game Engine - Actual":"XNA",
    "Link":"https:\/\/openalex.org\/W7135599380"
  },
  {
    "Title":"Stochastic Fluid-Structure-Topology Interactions: Rigorous Homogenization and Lasry-Lions Optimal Control of Fractional SPDEs via Kunita Flows",
    "Citations":23,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.22806452"
  },
  {
    "Title":"Design for Air Combat",
    "Citations":10,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2514\/3.60220"
  },
  {
    "Title":"Experimental study of Stagnation Pressure Reaction Control for mid-calibre non-spinning projectiles",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.ast.2020.106449"
  },
  {
    "Title":"An\u00e0lisi i quantificaci\u00f3 de les accions i el temps de joc en l'hoquei sobre patins en equips de l'OK Lliga",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2279067196"
  },
  {
    "Title":"A ragdoll-less approach to physical animations of characters in vehicles",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/3306307.3328146"
  },
  {
    "Title":"Development of a flight simulator for lowend computers",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.1201\/9781003324539-40"
  },
  {
    "Title":"Referees\u2019 Team Sensemaking in Soccer: A Matter of Confidence?",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W4405418833"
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
