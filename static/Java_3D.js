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
    "Game Engine - Actual":"Marmalade",
    "Link":"https:\/\/openalex.org\/W2345396441"
  },
  {
    "Title":"A high-level 3D visualization API for Java and ImageJ.",
    "Citations":14,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1186\/1471-2105-11-274"
  },
  {
    "Title":"The Rutgers Arm, a rehabilitation system in virtual reality: a pilot study.",
    "Citations":"",
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1089\/cpb.2006.9.148"
  },
  {
    "Title":"A modular framework for development and interlaboratory sharing and validation of diffusion tensor tractography algorithms.",
    "Citations":6,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1007\/s10278-006-9948-5"
  },
  {
    "Title":"Jabiru: harnessing Java 3D behaviors for device and display portability.",
    "Citations":"",
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1109\/mcg.2005.42"
  },
  {
    "Title":"4D bioinformatics: a new look at the ribosome as an example.",
    "Citations":"",
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1080\/1521654031000136255"
  },
  {
    "Title":"FPV: fast protein visualization using Java 3D.",
    "Citations":"",
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1093\/bioinformatics\/btg104"
  },
  {
    "Title":"Using CAVE technology for functional genomics studies.",
    "Citations":"",
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1089\/152091502321118874"
  },
  {
    "Title":"MoldaNet: a network distributed molecular graphics and modelling program that integrates secure signed applet and Java 3D technologies.",
    "Citations":"",
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1016\/s1093-3263(99)00004-2"
  },
  {
    "Title":"Spilling the beans on java 3D: a tool for the virtual anatomist.",
    "Citations":"",
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1002\/(SICI)1097-0185(19990415)257:2<73::AID-AR8>3.0.CO;2-B"
  },
  {
    "Title":"Low-cost Virtual Rehabilitation of the Hand for Patients Post-Stroke",
    "Citations":139,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1109\/iwvr.2006.1707518"
  },
  {
    "Title":"Waving Real Hand Gestures Recorded by Wearable Motion Sensors to a Virtual Car and Driver in a Mixed-Reality Parking Game",
    "Citations":52,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1109\/cig.2007.368076"
  },
  {
    "Title":"Web3D in ocean science learning environments: virtual big beef creek",
    "Citations":40,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.1145\/504502.504517"
  },
  {
    "Title":"Investigating the Impact of Mental Stress on Electrocardiological Signals through the Use of Virtual Reality",
    "Citations":9,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.3390\/technologies12090159"
  },
  {
    "Title":"Penerapan heutagogi gamifikasi terhadap evaluasi pembelajaran geografi di sekolah menengah pertama",
    "Citations":4,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/doi.org\/10.17977\/um034v29i2p190-197"
  },
  {
    "Title":"Using a didactic game engine to teach computer science",
    "Citations":1,
    "Game Engine - Actual":"enJine",
    "Link":"https:\/\/openalex.org\/W2915942230"
  },
  {
    "Title":"Collision Handling and Shadow Casting in Virtual-Prismaker.",
    "Citations":1,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/openalex.org\/W1547285719"
  },
  {
    "Title":"The Utilization of Java 3D in Educational Virtual Reality",
    "Citations":0,
    "Game Engine - Actual":"Java 3D",
    "Link":"https:\/\/openalex.org\/W2383654062"
  },
  {
    "Title":"CWT - \u8de8\u5e73\u53f0Java\u904a\u6232\u958b\u767c\u4e4bAWT\/Swing\u67b6\u69cb",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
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
