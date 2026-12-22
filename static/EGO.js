const papers = { 
 "data": [
  {
    "Title":"Ego Sum Game",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1215\/9780822399070-019"
  },
  {
    "Title":"Lose your Self-Control to Video Game Violence: The Dual Impact of Ego Depletion and Violent Video Game Play on Aggression",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2603848401"
  },
  {
    "Title":"An Application of Games as an Assessing Tool for ego strength of Children in Game Play Therapy",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2886338805"
  },
  {
    "Title":"Ego-perspective enhanced fitness training experience of AR Try to Move game",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.54254\/2755-2721\/41\/20230766"
  },
  {
    "Title":"Narratywizowanie przesz\u0142o\u015bci w cyfrowym ego-dokumencie na przyk\u0142adzie gry autobiograficznej Cosmic Top Secret",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.14746\/i.2025.38.47.8"
  },
  {
    "Title":"Game Theoretic Motion Planning for Multi-robot Racing",
    "Citations":98,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-05816-6_16"
  },
  {
    "Title":"Enhancing Game-Theoretic Autonomous Car Racing Using Control Barrier Functions",
    "Citations":52,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/icra40945.2020.9196757"
  },
  {
    "Title":"Game play : therapeutic use of childhood games",
    "Citations":53,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1565233775"
  },
  {
    "Title":"Sweetened blood sweetens behavior. Ego depletion, glucose, guilt, and prosocial behavior",
    "Citations":22,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.appet.2014.05.023"
  },
  {
    "Title":"EGO\u2010TRAP: A Mobile Augmented Reality Tool for Science Learning in a Semi\u2010formal Setting",
    "Citations":19,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1111\/j.2151-6952.2010.00050.x"
  },
  {
    "Title":"Can Good People Commit Evil Acts? Evidence of Ego-depletion on Individuals' Altruistic Behavior",
    "Citations":14,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3724\/sp.j.1041.2014.00841"
  },
  {
    "Title":"Task-involved versus Ego-Involved: Motivating children to exercise in a pervasive exergame",
    "Citations":6,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1109\/percomw.2011.5766922"
  },
  {
    "Title":"\u201cBring Your A-game and Leave your Ego at the Door!\u201d: Songwriting Camps as Sites for the (Re-)production of Practice-based Knowledge",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5429\/2079-3871(2023)v13i1.2en"
  },
  {
    "Title":"Study on environmental serious game design from the game UI\/UX",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.22819\/kscg.2016.29.4.002"
  },
  {
    "Title":"Reflection and Expression in an Ego-Shooter Environment",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W1492105221"
  },
  {
    "Title":"Incisive Real-Time Biosafety Decision-Making Under Societal Reopening: An Ego-Level Decision-Tree Understructure for a Serious Game (in the COVID-19 Pandemic Era)",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.4018\/978-1-7998-4087-9.ch005"
  },
  {
    "Title":"The great Game",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.19386867"
  },
  {
    "Title":"PSN Game: Game-theoretic Prediction and Planning via a Player Selection Network",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.65109\/nzap5192"
  },
  {
    "Title":"Cooperative Differential Games on Networks with Ego-Network Partner Sets",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7223516486"
  },
  {
    "Title":"A Non-Visual, Ego-Centric Predictive World Model for RoboCup Soccer Games",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.48550\/arxiv.2612.13376"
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
