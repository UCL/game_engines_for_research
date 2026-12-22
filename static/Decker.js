const papers = { 
 "data": [
  {
    "Title":"Preservation of video games and their role as cultural heritage",
    "Citations":28,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/jiplp\/jpac090"
  },
  {
    "Title":"A theoretical framework for game jams in applied contexts",
    "Citations":13,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3082105762"
  },
  {
    "Title":"Computergest\u00fctzte Planspiele als Instrument zur F\u00f6rderung von Soft Skills bei Studierenden",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3217\/zfhe-7-04\/04"
  },
  {
    "Title":"HUNTING: A THEORETICAL EXPLANATION WITH MANAGEMENT IMPLICATIONS",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2523668874"
  },
  {
    "Title":"The Lord of the Rings' Interlace: From Tolkien to Tarot",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W214327579"
  },
  {
    "Title":"The American Debate Association",
    "Citations":3,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1080\/00028533.1996.11978003"
  },
  {
    "Title":"Breathing Games: Promoting Respiratory Health Through Co-creation",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1080\/14606925.2017.1352976"
  },
  {
    "Title":"UTAH STATE UNIVERSITY'S ACADEMIC PROGRAM IN WILDLIFE DAMAGE MANAGEMENT",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W1547782714"
  },
  {
    "Title":"Thou Shalt Not Share? Biological Notions in Intellectual Property Law",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W157016134"
  },
  {
    "Title":"Illustrated Beetles of Quail Ridge Reserve",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2583185313"
  },
  {
    "Title":"Olde Tymer: Al Muhlethaler, Urban Aviculturist",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2621361904"
  },
  {
    "Title":"The Cambridge Companion to Women\u2019s Writing in the Romantic Period. Edited by Devoney Looser. Cambridge: Cambridge University Press, 2015. Pp. xxix+238.",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1086\/693153"
  },
  {
    "Title":"\u2026From the Editor",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1002\/joe.21558"
  },
  {
    "Title":"Introduction to the Focus Issue: Women and Museums",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1177\/15501906241263501"
  },
  {
    "Title":"BUILDING FORTITUDE: STRATEGIES FOR TEACHING TENDER TOPICS IN GERONTOLOGY CURRICULA",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1093\/geroni\/igae098.0880"
  },
  {
    "Title":"HELIX Protocol: A Cryptographic Replacement Architecture for Global Healthcare Finance",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2139\/ssrn.5199550"
  },
  {
    "Title":"From Here to There (FH2T): Educator Perceptions of Game-Based Algebraic Learning",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.51388\/20.500.12265\/262"
  },
  {
    "Title":"April 2026 JUOP Editorial: Highlights from the 2026 EAU in London\u2014Part 2",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1097\/ju9.0000000000000472"
  },
  {
    "Title":"Iowa State College Journal of Science 10.4",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W7211503201"
  },
  {
    "Title":"Summer in the City: Baltimore Program Recruits SLPs to Help Students",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1044\/leader.scm1.11162006.4"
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
