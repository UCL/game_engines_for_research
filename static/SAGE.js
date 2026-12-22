const papers = { 
 "data": [
  {
    "Title":"Identifying Key Principles and Commonalities in Digital Serious Game Design Frameworks: Scoping Review.",
    "Citations":68,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.2196\/54075"
  },
  {
    "Title":"SAGE: Semantic-aware gray-box game regression testing with large language models",
    "Citations":6,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/s10515-026-00635-8"
  },
  {
    "Title":"Case study \u2014 critical analysis of the educational game 56 Sage Street",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/bf03395950"
  },
  {
    "Title":"Extending SAGE: a simple adaptable game engine",
    "Citations":0,
    "Game Engine - Actual":"SAGE",
    "Link":"https:\/\/openalex.org\/W384363862"
  },
  {
    "Title":"The Impact of Online Game Addiction on Adolescent Mental Health: A Systematic Review and Meta-analysis",
    "Citations":116,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3889\/oamjms.2021.6234"
  },
  {
    "Title":"Effects of Organophosphorus Insecticides on Sage Grouse in Southeastern Idaho",
    "Citations":75,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/3809623"
  },
  {
    "Title":"The SAGE handbook of leadership",
    "Citations":58,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5860\/choice.49-0972"
  },
  {
    "Title":"Spatial Heterogeneity in Response of Male Greater Sage-Grouse Lek Attendance to Energy Development",
    "Citations":50,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1371\/journal.pone.0097132"
  },
  {
    "Title":"Brood Habitats of Sympatric Sage Grouse and Columbian Sharp-Tailed Grouse in Wyoming",
    "Citations":63,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/3808905"
  },
  {
    "Title":"Movements and Radionuclide Concentrations of Sage Grouse in Southeastern Idaho",
    "Citations":46,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2307\/3808063"
  },
  {
    "Title":"Longest sage\u2010grouse migratory behavior sustained by intact pathways",
    "Citations":29,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1002\/jwmg.21274"
  },
  {
    "Title":"Nesting Ecology of Greater Sage\u2010Grouse Centrocercus urophasianus at the Eastern Edge of their Historic Distribution",
    "Citations":28,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.2981\/09-005"
  },
  {
    "Title":"Introducing the Berkeley Method of Entrepreneurship \u2013 a Game-Based Teaching Approach",
    "Citations":20,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.18260\/p.24367"
  },
  {
    "Title":"A Review of Research Questions, Theories and Methodologies for Game-Based Learning",
    "Citations":15,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W2894513333"
  },
  {
    "Title":"The Hats Game. the Power of Constructors",
    "Citations":10,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/s10958-021-05355-w"
  },
  {
    "Title":"Finding Meaning in Abstract Games: A Deep Reading of Sage Solitaire",
    "Citations":4,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.26503\/dl.v2016i1.794"
  },
  {
    "Title":"Social Effects of Online Game Addiction in Adolescents: A Systematic Review",
    "Citations":5,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/openalex.org\/W3174402116"
  },
  {
    "Title":"Game Genre Evolution for Educational Games",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W1525425186"
  },
  {
    "Title":"Book reviews : PASSIONATE SOCIOLOGY Ann Game and Andrew Metcalfe London, Sage, 1996, viii, 182 pp., \u00a335.00 (hardback)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1177\/144078339703300322"
  },
  {
    "Title":"She got Game: Das Spiel der Frau in der F\u00fchrungsrolle",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-658-07498-2_18"
  },
  {
    "Title":"Book Reviews No Shame in My Game: The Working Poor in the Inner City. By Katherine Newman. New York: Alfred A. Knopf and Russell Sage Foundation, 1999. Pp. 388. $27.95 (cloth).",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1086\/516417"
  },
  {
    "Title":"Parathyroid Identification and Preservation: Is Autofluorescence a Game Changer?",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1089\/ve.2020.0190"
  },
  {
    "Title":"CHAPTER SEVEN. Harvest Management for Greater Sage-Grouse: A CHANGING PARADIGM FOR GAME BIRD MANAGEMENT",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1525\/9780520948686-011"
  },
  {
    "Title":"Data from: Greater sage-grouse (Centrocercus urophasianus) microsatellite genotypes and sample metadata, Northeastern Wyoming (2017\u20132023)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5061\/dryad.15dv41pd3"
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
