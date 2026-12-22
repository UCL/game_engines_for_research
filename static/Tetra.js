const papers = { 
 "data": [
  {
    "Title":": A Computer-Searched Catalogue of Loops, Arches, Domes and Spheres from 1-Tetra and 1-Octa.",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.25202295"
  },
  {
    "Title":"Game of ligands: tuning the photodynamic activity of P(v) porphyrins in aqueous media",
    "Citations":6,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1039\/d5dt00808e"
  },
  {
    "Title":"Function of Tetra (4-Aminophenyl) Porphyrin in Altering the Electronic Performances of Reduced Graphene Oxide-Based Field Effect Transistor",
    "Citations":8,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.3390\/molecules24213960"
  },
  {
    "Title":"Front Cover: Benzoxaborole Catalyst for Site\u2010Selective Modification of Polyols (Eur. J. Org. Chem. 11\/2020)",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1002\/ejoc.202000223"
  },
  {
    "Title":"Beer foam: achieving a suitable head",
    "Citations":61,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1016\/b978-0-12-669201-3.00001-4"
  },
  {
    "Title":"Syntheses and Crystal Structures of Intramolecularly Stabilized Organo Aluminum, Gallium, and Indium Compounds Containing the C,P-Chelating o-Carboranylphosphino Ligand [o-C2B10H10(CH2PMe2)-C,P]- (CabC,P). X-ray Structure of Pentacoordinated Group 13 Metal Complexes (CabC,P)2MX (M = Ga, In; X = Cl)",
    "Citations":14,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1021\/om050496z"
  },
  {
    "Title":"Forecasting fish biomasses, densities, productions, and bioaccumulation potentials of mid-atlantic wadeable streams",
    "Citations":2,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1002\/ieam.1644"
  },
  {
    "Title":"Dealing with Change: Recreating Missouri River Backwater Habitat",
    "Citations":1,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.1061\/40737(2004)401"
  },
  {
    "Title":"PROCESI I PRODHIMIT T\u00cb QUM\u00cbSHTIT T\u00cb KONDENSUAR T\u00cb \u00cbMB\u00cbLSUAR",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.59858\/bshr10000145"
  },
  {
    "Title":"Saving Bambi: Whole genome sequencing of Dama dama (fallow deer) and an investigation into their profound lack of genetic diversity.",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.17030\/uclan.thesis.00059311"
  },
  {
    "Title":"THE NAKAMOTO EINSTEIN MURRAY PRIME ZETA DISCRETE GRAND UNIFIED RETROTHEOREM OF PHYSICS",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.21113473"
  },
  {
    "Title":"Loops as a Language: Hedroboros and How People and AI Hold Ideas",
    "Citations":0,
    "Game Engine - Actual":"Unknown",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.25208559"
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
