const papers = { 
 "data": [
  {
    "Title":"Video games and heritage intersect: an investigation of Black Myth: Wukong from antiquarian to critical perspectives",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/13642529.2025.2582284"
  },
  {
    "Title":"Instructional and Gaming Elements: What Are They and Where Do They Intersect?",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1017\/cbo9781107280137.004"
  },
  {
    "Title":"Intersectionality Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-12771-8_57"
  },
  {
    "Title":"Fixing Intersect Regions in Racetrack Generation",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/dsit67006.2025.11390032"
  },
  {
    "Title":"Digital Game-Based Learning: Foundations, Applications, and Critical Issues",
    "Citations":48,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1093\/acrefore\/9780190264093.013.1438"
  },
  {
    "Title":"Pseudo-finite hard instances for a student-teacher game with a Nisan-Wigderson generator",
    "Citations":29,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2168\/lmcs-8(3:9)2012"
  },
  {
    "Title":"The Policy Blame Game: How Polarization Distorts Democratic Accountability across the Local, State, and Federal Level",
    "Citations":15,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1017\/spq.2022.21"
  },
  {
    "Title":"Demo overview-Matryoshka: design of NDN multiplayer online game",
    "Citations":7,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/2660129.2660139"
  },
  {
    "Title":"Scaffolding Self-regulated Learning in Game-Based Learning Environments Based on Complex Systems Theory",
    "Citations":7,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-11647-6_7"
  },
  {
    "Title":"Fun By Design: The Game Design Activity and Its Iterative Process as (Playful) Learning Practices",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7146\/tjcp.v3i1.23643"
  },
  {
    "Title":"Hack, Slash & Backstab: A Post-Mortem of University Game Development at Scale",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.14434\/ijdl.v12i1.31263"
  },
  {
    "Title":"Exploring the Use of Machine Learning as Game Mechanic \u2013 Demonstrative Learning Multiplayer Game Prototype",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/mipr49039.2020.00087"
  },
  {
    "Title":"Design and Development of the \u201cPETUALANGAN AKSA\u201d Game as Javanese Alphabet Introduction Media",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.17509\/edsence.v5i2.65067"
  },
  {
    "Title":"EEMOTIONAL INTELLIGENCE IN GAME ELEMENTS FOR FORMING HIGHER FEELINGS IN ACTIVE AND DEEPER LEARNING",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.28925\/2414-0325.2024.162"
  },
  {
    "Title":"Tragic Oedipus, Precarious Oedipus: Inheritance, Legacy and Crisis\u2019 Imaginary in Game of Thrones",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.13125\/2039-6597\/2694"
  },
  {
    "Title":"Game User Research as a Service",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.13140\/rg.2.1.1137.2409"
  },
  {
    "Title":"Multiplayer Game-Based Language Learning",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.4018\/978-1-7998-9732-3.ch021"
  },
  {
    "Title":"The Remaking of The Slum: Strategies for Adapting Alu\u00edsio Azevedo\u2019s Novel to a Board Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.6084\/m9.figshare.11756814"
  },
  {
    "Title":"From Checklists to Playability: A systematic mapping of player reviews to the Game Accessibility Guidelines",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.26503\/dl.v2026i3.2833"
  },
  {
    "Title":"Rules to the game : (Black) doctoral socialization at U.S. historically white institutions",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.26153\/tsw\/64020"
  },
  {
    "Title":"Crafting virtual cities: procedural generation of 3D urban environments with general-purpose game engines",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/14626268.2026.2692347"
  },
  {
    "Title":"\u2018I feel like the game is really lacking good pants\u2019: What is the relationship between Infinity Nikki players\u2019 gender expression and their desires for diverse in-game dress-up options?",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7253072154"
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
