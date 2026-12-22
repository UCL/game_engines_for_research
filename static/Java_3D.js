const papers = { 
 "data": [
  {
    "Title":"Feasibility of modified remotely monitored in-home gaming technology for improving hand function in adolescents with cerebral palsy.",
    "Citations":121,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1109\/TITB.2009.2038995"
  },
  {
    "Title":"Evaluation of Game Engines for Cross-Platform Development of Mobile Serious Games for Health.",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2345396441"
  },
  {
    "Title":"Low-cost Virtual Rehabilitation of the Hand for Patients Post-Stroke",
    "Citations":139,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/iwvr.2006.1707518"
  },
  {
    "Title":"Waving Real Hand Gestures Recorded by Wearable Motion Sensors to a Virtual Car and Driver in a Mixed-Reality Parking Game",
    "Citations":52,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/cig.2007.368076"
  },
  {
    "Title":"Web3D in ocean science learning environments: virtual big beef creek",
    "Citations":40,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1145\/504502.504517"
  },
  {
    "Title":"Investigating the Impact of Mental Stress on Electrocardiological Signals through the Use of Virtual Reality",
    "Citations":9,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3390\/technologies12090159"
  },
  {
    "Title":"Killer Game Programming in Java",
    "Citations":19,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1543990911"
  },
  {
    "Title":"JavaFX Script: Dynamic Java Scripting for Rich Internet\/Client-side Applications",
    "Citations":17,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2474434189"
  },
  {
    "Title":"Penerapan heutagogi gamifikasi terhadap evaluasi pembelajaran geografi di sekolah menengah pertama",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17977\/um034v29i2p190-197"
  },
  {
    "Title":"The 3D Computer Game Design Using Java 3D",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4028\/www.scientific.net\/aef.6-7.1041"
  },
  {
    "Title":"Game design and development",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2396474781"
  },
  {
    "Title":"Using a didactic game engine to teach computer science",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2915942230"
  },
  {
    "Title":"Virtual Reality Programming",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1002\/9781119512608.ch7"
  },
  {
    "Title":"Collision Handling and Shadow Casting in Virtual-Prismaker.",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1547285719"
  },
  {
    "Title":"The Utilization of Java 3D in Educational Virtual Reality",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2383654062"
  },
  {
    "Title":"Animation Objects",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.4018\/978-1-59904-789-8.ch007"
  },
  {
    "Title":"CWT - \u8de8\u5e73\u53f0Java\u904a\u6232\u958b\u767c\u4e4bAWT\/Swing\u67b6\u69cb",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.6842\/nctu.2009.00524"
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
