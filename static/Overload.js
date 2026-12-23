const papers = { 
 "data": [
  {
    "Title":"Serious Games for Lean Manufacturing: The 5S Game",
    "Citations":63,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/rita.2013.2284955"
  },
  {
    "Title":"SeGAE: A Serious Game Authoring Environment",
    "Citations":43,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/icalt.2010.153"
  },
  {
    "Title":"Math Learning Environment with Game-Like Elements: An Experimental Framework",
    "Citations":29,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.4018\/ijgbl.2012040106"
  },
  {
    "Title":"My Little Robot: User Preferences in Game Agent Customization",
    "Citations":20,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/3410404.3414241"
  },
  {
    "Title":"Mastering the Game: How Level Structure and Game Elements Shape Competency Acquisition",
    "Citations":8,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.34190\/ecgbl.18.1.2695"
  },
  {
    "Title":"Game-Based Learning Design Optimized for Cognitive Load",
    "Citations":10,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-25102-3_20"
  },
  {
    "Title":"PADANAN PINTAR: TOWARDS A GAME-BASED APPROACH FOR REGULATING SENSORY AND EMOTIONAL OVERLOAD IN CHILDREN WITH ASD",
    "Citations":6,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.32890\/jcisc2024.3.7"
  },
  {
    "Title":"Game Multimedia in Numeracy Learning for Elementary School Students",
    "Citations":8,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1088\/1757-899x\/180\/1\/012068"
  },
  {
    "Title":"Info Overload: A Cooperative Evacuation Game",
    "Citations":4,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.48550\/arxiv.2407.09559"
  },
  {
    "Title":"Coordinate Geometry Learning Environment with Game-Like Properties",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-642-13437-1_36"
  },
  {
    "Title":"A Coordinate Geometry Learning Environment with Game-Like Properties",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-642-13437-1_97"
  },
  {
    "Title":"Exercise intensity during interactive video game",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/s1569-1993(14)60311-8"
  },
  {
    "Title":"Debate-Based Learning Game for Constructing Mathematical Proofs",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-319-61581-3_4"
  },
  {
    "Title":"Data-driven Security Game - STIX and Stones",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2896150928"
  },
  {
    "Title":"Using a Serious Game to Illustrate Supervisory Control Technology",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-319-40030-3_34"
  },
  {
    "Title":"The Influence of Child and Game Characteristics on the Learning Progress of a Serious Game Stimulating Number Sense",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W2513180603"
  },
  {
    "Title":"Engagement Overload: Using Augmented Reality to Promote Student Interest in Computing",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.18260\/1-2--19499"
  },
  {
    "Title":"Neuroadaptive game design for cognitive enhancement",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/openalex.org\/W7155578225"
  },
  {
    "Title":"Mastering the Game: How Level Structure and Game Elements Shape Competency Acquisition",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7196929808"
  },
  {
    "Title":"Designing Inclusive Visual Feedback in Video Games: Supporting Neurodivergent Players by Reducing Sensory Overload",
    "Citations":0,
    "Game Engine - Actual":"Unity",
    "Link":"https:\/\/doi.org\/10.18420\/muc2026-mci-src-298"
  },
  {
    "Title":"Video Game Programming with Python to Develop Logical Thinking in High School: A Methodological Proposal to Counter Cognitive Overload in the Age of Artificial Intelligence.",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.21203\/rs.3.rs-10944131\/v1"
  },
  {
    "Title":"Game-Based Language Learning: Supporting Students with ADHD",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7236917988"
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
