const papers = { 
 "data": [
  {
    "Title":"A Study on the Effectiveness of VR Rehabilitation Training Content for Older Individuals with Total Knee Replacement: Pilot Study.",
    "Citations":29,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.3390\/healthcare12151500"
  },
  {
    "Title":"Development and implementation of the frog-in-maze game to study upper limb movement in people with Parkinson's disease.",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1038\/s41598-023-49382-w"
  },
  {
    "Title":"Game-based intradialytic non-weight-bearing exercise training on gait speed and balance in older adults with diabetes: a single-blind randomized controlled trial.",
    "Citations":14,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1038\/s41598-023-41290-3"
  },
  {
    "Title":"Seated gait training with arm swing synchronized to a walking virtual avatar.",
    "Citations":"",
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1038\/s41598-026-56629-9"
  },
  {
    "Title":"AWATO: A Serious Game to Improve Cybersecurity Awareness",
    "Citations":19,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-031-05637-6_33"
  },
  {
    "Title":"Fine Motor Serious Game Training Improves Gait in Parkinson\u2019s Disease: A Pilot Study",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1101\/2025.09.16.676299"
  },
  {
    "Title":"The Right Foot in the Wrong Place: Half-Life Character LocomotionCharacter Locomotion in Half-Life: Alyx",
    "Citations":5,
    "Game Engine - Actual":"Source 2",
    "Link":"https:\/\/doi.org\/10.1145\/3450623.3469664"
  },
  {
    "Title":"Comparative Study of Effects of Motor-Sensing-Input-Based Game and Conventional Rehabilitation on Gait and Balance in Children with Spastic Diplegic Cerebral Palsy: A Randomized Controlled Trial",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1016\/j.apmr.2024.02.197"
  },
  {
    "Title":"A Study on the Impact of Stepping Gamification on Improving Gait Ability in Elderly People",
    "Citations":2,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5143\/jesk.2024.43.3.245"
  },
  {
    "Title":"Tangible Pointer Trailing and Signal Appreciation for Electronic Video Gaming",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5120\/cae2016652105"
  },
  {
    "Title":"Interactive Game Carpet with Gait Analysis for Children's Lower Limb Training",
    "Citations":1,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1145\/3628516.3659401"
  },
  {
    "Title":"VR Threat Analysis for Information Assurance of VR Device and Game System",
    "Citations":1,
    "Game Engine - Actual":"Quake engine",
    "Link":"https:\/\/doi.org\/10.13089\/jkiisc.2018.28.2.437"
  },
  {
    "Title":"Development of a serious game for gait intervention in Augmented reality: a prospective study on the impact of virtual feedback on walking speed. Abstract Background. Improving walking speed can be a time consuming and tiresome process for people with disabilities. Integrating augmented reality (AR) games into gait training programs could increase motivation and engagement in rehabilitation sessions. Research question. Does an AR game with visual feedback help to achieve or exceed target walking speed without increasing variability in walking speed? Methods. This prospective study presents the game framework used to develop five AR mini-game activities for gait training. These mini-games combine different feedback modalities. 15 he (Preprint)",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.2196\/preprints.34457"
  },
  {
    "Title":"Echoes of Change: Game Driven Urban Regeneration",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.26686\/wgtn.25472191"
  },
  {
    "Title":"A World Built of Actors: The Ironic Design Language of Game Engines",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.65272\/978-88-6977-566-6_4"
  },
  {
    "Title":"Longitudinal Changes in Spatiotemporal Gait Parameters During Serious Game-Assisted Self-Paced Treadmill Training in Older Adults",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.5281\/zenodo.22213908"
  },
  {
    "Title":"Little Learning Machines: Real-Time Deep Reinforcement Learning as a Casual Creativity Game",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7239659272"
  },
  {
    "Title":"Cyber Detective : a STRIDE-based gamified cybersecurity awareness platform using React",
    "Citations":0,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/openalex.org\/W7252958257"
  },
  {
    "Title":"Adaptations of Prefrontal Brain Activity, Executive Functions, and Gait in Healthy Elderly Following Exergame and Balance Training: A Randomized-Controlled Study",
    "Citations":210,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.3389\/fnagi.2016.00278"
  },
  {
    "Title":"From Classroom to Metaverse: A Study on Gamified Constructivist Teaching in Higher Education",
    "Citations":30,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-981-99-8385-8_8"
  },
  {
    "Title":"Designing Policy Network with Deep Learning in Turn-Based Strategy Games",
    "Citations":3,
    "Game Engine - Actual":"Not stated",
    "Link":"https:\/\/doi.org\/10.1007\/978-3-030-65883-0_12"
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
