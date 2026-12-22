const papers = { 
 "data": [
  {
    "Title":"Electromagnetic field visualization in virtual reality",
    "Citations":28,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1119\/1.5080224"
  },
  {
    "Title":"A Social Humanoid Robot as a Playfellow for Vocabulary Enhancement",
    "Citations":21,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/irc.2018.00044"
  },
  {
    "Title":"Investigating the Usability of the Leap Motion Controller: Gesture-Based Interaction with a 3D Virtual Environment",
    "Citations":13,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2761867489"
  },
  {
    "Title":"Pengembangan Media Edubuddy Menggunakan Ren\u2019py untuk Meningkatkan Keterampilan Membaca Nyaring Siswa Kelas II Sekolah Dasar",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.53494\/jpvr.v3i2.266"
  },
  {
    "Title":"Augmenting Blueprints: A Mobile AR Viewer for Architectural Prototypes",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1109\/accai61061.2024.10602426"
  },
  {
    "Title":"A Living Lab Test Apartment for autonomy improvement of elderly and disabled people",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/j.rehab.2015.07.140"
  },
  {
    "Title":"Planning For Non-Player Characters By Learning From Demonstration",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2884010831"
  },
  {
    "Title":"Portmanteau word-play for vocabulary enhancement with humanoid robot support",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1142\/s2529737618500065"
  },
  {
    "Title":"Mastering Unreal Engine: A Beginner's Guide",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1201\/9781003214731"
  },
  {
    "Title":"Cosmopoiesis: To Code the Drawing",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2979201267"
  },
  {
    "Title":"Unity-based adventure game asset creation engine design",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3047074838"
  },
  {
    "Title":"Portmanteau word-play for vocabulary enhancement with humanoid robot support",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1142\/9789811203480_0014"
  },
  {
    "Title":"Non-Global Game Theory Preprint",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7116825204"
  },
  {
    "Title":"Video games as spatial fictions from the trans",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7134994234"
  },
  {
    "Title":"Free Instagram followers 1000",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7209012320"
  },
  {
    "Title":"Free Instagram followers Free Instagram followers no survey no download 2014",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7209379019"
  },
  {
    "Title":"bingo blitz free credits 2015",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7209814356"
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
