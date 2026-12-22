const papers = { 
 "data": [
  {
    "Title":"Molecular Communication Is the Internet of Brain Missing Key: A Comprehensive Overview of Background Technologies and the Generic Framework",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1002\/eng2.70708"
  },
  {
    "Title":"Learning programming with serious games",
    "Citations":49,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.4108\/trans.gbl.01-06.2013.e6"
  },
  {
    "Title":"Robotic pursuit evasion problem in a constrained game area using deep reinforcement learning and self-play training",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.21203\/rs.3.rs-6279213\/v1"
  },
  {
    "Title":"IMERSI DAN NOSTALGIA DALAM GAME A SPACE FOR THE UNBOUND",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.25105\/jsrr.v5i1.15276"
  },
  {
    "Title":"Augmented Reality Gaming Experience: Assessing Satisfaction Level Towards Post Event Behavior for MARA 1.0",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.22610\/imbr.v16i3(i).3929"
  },
  {
    "Title":"A Framework for Constructing Serious Games",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W16785007"
  },
  {
    "Title":"Title not found",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.7588\/worllitetoda.93.2.0087"
  },
  {
    "Title":"AN ANALYSIS OF THE CULTURAL REPRESENTATION IN\"A SPACE FOR THE UNBOUND\u201d VIDEO GAME",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7126143443"
  },
  {
    "Title":"Safe Haven Game - App",
    "Citations":0,
    "Game Engine - Actual":"Godot",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.18495596"
  },
  {
    "Title":"Forest Daydream",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7130780277"
  },
  {
    "Title":"End of Memories: Coming-of-Age, Love, Loss, and Friendship. Ludonarrative Writing in Indie Games about Asia-Pacific",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.51698\/tripodos.2026.59.08"
  },
  {
    "Title":"Pervasive Games with Persistent Worlds",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-319-17632-1_1"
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
