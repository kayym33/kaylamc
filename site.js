// Draws the page from content.js, plus the t1ld3 touches: the ASCII noise
// band, the starfield and the day/night switch.
import { content } from "./content.js";

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ESCAPES[char]);
// Only web, mail and local links.
const safeUrl = (url) => (/^(https?:|mailto:)/i.test(url) || /^[\w./-]+$/.test(url) ? url : "#");
const link = ([label, url]) => {
  const outside = /^https?:/i.test(url);
  return `<a href="${esc(safeUrl(url))}"${outside ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(label)}${outside ? " ↗" : ""}</a>`;
};

// The theme: auto follows the system; the button cycles auto, night, day.
const THEMES = ["auto", "night", "day"];
function storedTheme() {
  try {
    return localStorage.getItem("kaylamc.theme") ?? "auto";
  } catch {
    return "auto";
  }
}
function applyTheme(theme) {
  if (theme === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  const button = document.querySelector(".theme");
  if (button) button.textContent = theme;
}

// A row of ASCII noise, a few glyphs in the accent.
function noise(columns, rows = 2) {
  const glyphs = " .,:;'`-~+*";
  const line = () => Array.from({ length: columns }, () => {
    const glyph = Math.random() < 0.82 ? " " : glyphs[1 + Math.floor(Math.random() * (glyphs.length - 1))];
    return glyph !== " " && Math.random() < 0.25 ? `<span class="speck">${glyph}</span>` : glyph;
  }).join("");
  return Array.from({ length: rows }, line).join("\n");
}

function section(id, title, body) {
  return body ? `<section id="${id}"><h2>${esc(title)}</h2>${body}</section>` : "";
}

function projectHtml(project, index) {
  const pictures = project.images.length
    ? `<div class="shots${project.even ? " even" : ""}">${project.images.map(([file, alt]) => `<img src="images/${esc(file)}" alt="${esc(alt)}" loading="lazy">`).join("")}</div>`
    : `<pre class="shot-noise" aria-hidden="true">${noise(64, 6)}</pre>`;
  const photos = project.photos?.length
    ? `<div class="photos">${project.photos.map(([file, alt]) => `<img src="images/${esc(file)}" alt="${esc(alt)}" loading="lazy">`).join("")}</div>`
    : "";
  return `
    <details class="project"${index === 0 ? " open" : ""}>
      <summary><span class="number">${String(index + 1).padStart(2, "0")}</span><h3>${esc(project.name)}</h3><span class="tagline">${esc(project.tagline)}</span><span class="toggle" aria-hidden="true"></span></summary>
      <div class="project-body">
        ${pictures}
        ${photos}
        <p>${esc(project.about)}</p>
        <ul class="stack">${project.stack.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
        <p class="links">${project.links.map(link).join(" · ")}</p>
      </div>
    </details>`;
}

// The uses page: the same look, drawn from content.uses.
function renderUses() {
  const groups = content.uses.map(({ group, items }) => section(group.replace(/\W+/g, "-"), group, `<ul class="uses">${items.map(([what, which, note]) => `<li><span class="what">${esc(what)}</span><span class="which">${esc(which)}${note ? ` <span class="muted">· ${esc(note)}</span>` : ""}</span></li>`).join("")}</ul>`)).join("");
  document.querySelector("main").innerHTML = `
    <section class="hero">
      <h1>uses<span class="cursor" aria-hidden="true">_</span></h1>
      <p class="intro">what i use day to day: the laptop, the code, the audio, and the apps i made for myself.</p>
    </section>
    ${groups}`;
  document.querySelector(".year").textContent = new Date().getFullYear();
}

function render() {
  const c = content;
  const now = c.now.map((item) => `<li><span class="what">${esc(item.what)}</span><span class="where">${esc(item.where)}</span><span class="when">${esc(item.when)}</span>${item.note ? `<p>${esc(item.note)}</p>` : ""}</li>`).join("");
  const more = c.more.map((item) => `<li><b>${item.link ? link([item.title, item.link]) : esc(item.title)}</b>${item.detail ? ` <span class="muted">· ${esc(item.detail)}</span>` : ""}</li>`).join("");
  const skills = Object.entries(c.skills).map(([group, items]) => `<div><h3>${esc(group)}</h3><p>${items.map(esc).join(" · ")}</p></div>`).join("");
  const links = [...c.links.map(link), c.cv ? `<a href="${esc(safeUrl(c.cv))}" download>cv ↓</a>` : ""].filter(Boolean).join(" · ");

  document.querySelector("main").innerHTML = `
    <section class="hero">
      <h1>${esc(c.name)}<span class="cursor" aria-hidden="true">_</span></h1>
      <p class="intro">${esc(c.intro)}</p>
      ${links ? `<p class="links">${links}</p>` : ""}
      <div class="commits" hidden></div>
    </section>
    ${section("now", "now", now && `<ul class="now">${now}</ul>`)}
    ${section("projects", "projects", c.projects.map(projectHtml).join(""))}
    ${section("more", "more", more && `<ul class="more">${more}</ul>`)}
    ${section("skills", "skills", skills && `<div class="skills">${skills}</div>`)}
    ${section("contact", "say hi", links && `<p class="links">${links}</p>`)}`;
  document.querySelector(".year").textContent = new Date().getFullYear();
}

// The commit graph: a year of GitHub contributions in ASCII, one glyph a
// day, denser for busier days and the busiest in the accent. Weeks are
// columns (two characters each), Sunday to Saturday down. contributions.js
// is refreshed daily by .github/workflows/contributions.yml; if it's
// missing the graph stays hidden.
const LEVELS = [":", "+", "*", "#", "@"];
const DAY = 86400000;

function commitLevel(count, cuts) {
  return count === 0 ? -1 : cuts.filter((cut) => count > cut).length;
}

function glyph(level, title) {
  return level < 0
    ? `<span class="z" title="${esc(title)}">.</span>`
    : `<span class="c${level}" title="${esc(title)}">${LEVELS[level]}</span>`;
}

async function drawCommits() {
  const box = document.querySelector(".commits");
  if (!box) return;
  let data;
  try {
    ({ contributions: data } = await import("./contributions.js"));
  } catch {
    return;
  }
  const start = Date.parse(`${data.start}T00:00:00Z`);
  const day = (index) => new Date(start + index * DAY);
  const label = (date) => date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).toLowerCase();
  // Levels split the busy days into fifths, so a few huge days don't flatten the rest.
  const busy = data.counts.filter((count) => count > 0).sort((a, b) => a - b);
  const cuts = [0.2, 0.45, 0.7, 0.9].map((share) => busy[Math.floor(share * (busy.length - 1))] ?? 0);
  const weeks = Math.ceil(data.counts.length / 7);

  // Month names over the week holding the 1st, when there's room.
  const months = Array(weeks * 2).fill(" ");
  let free = 0;
  for (let week = 0; week < weeks; week++) {
    const first = day(week * 7);
    const name = first.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }).toLowerCase().slice(0, 3);
    if (first.getUTCDate() <= 7 && week * 2 >= free && week * 2 + 3 <= months.length) {
      [...name].forEach((char, offset) => { months[week * 2 + offset] = char; });
      free = week * 2 + 4;
    }
  }
  const rows = [0, 1, 2, 3, 4, 5, 6].map((weekday) => {
    let row = "";
    for (let week = 0; week < weeks; week++) {
      const index = week * 7 + weekday;
      if (index >= data.counts.length) break;
      const count = data.counts[index];
      row += glyph(commitLevel(count, cuts), `${count} contribution${count === 1 ? "" : "s"} on ${label(day(index))}`) + " ";
    }
    return row;
  });
  const names = ["", "mon", "", "wed", "", "fri", ""];
  const legend = LEVELS.map((_, level) => glyph(level, "")).join(" ");
  box.innerHTML = `
    <p class="commits-head">${esc(data.total.toLocaleString("en-GB"))} contributions in the last year</p>
    <div class="commit-graph">
      <pre class="days" aria-hidden="true">\n${names.join("\n")}</pre>
      <pre class="weeks" aria-hidden="true">${months.join("")}\n${rows.join("\n")}</pre>
    </div>
    <p class="commits-key" aria-hidden="true">less ${glyph(-1, "")} ${legend} more</p>`;
  box.setAttribute("aria-label", `${data.total} GitHub contributions in the last year`);
  box.hidden = false;
  // On a narrow screen, start at the latest weeks.
  const graph = box.querySelector(".commit-graph");
  graph.scrollLeft = graph.scrollWidth;
}

function fillNoise() {
  const columns = Math.ceil(window.innerWidth / 7);
  document.querySelector(".noise").innerHTML = noise(columns);
}

applyTheme(storedTheme());
document.querySelector(".theme").addEventListener("click", () => {
  const next = THEMES[(THEMES.indexOf(storedTheme()) + 1) % THEMES.length];
  try {
    localStorage.setItem("kaylamc.theme", next);
  } catch {
    // Storage is off: it lasts until the page closes.
  }
  applyTheme(next);
});
if (document.body.dataset.page === "uses") renderUses();
else render();
// Projects are drop-downs (the first starts open); a printout shows them all.
addEventListener("beforeprint", () => document.querySelectorAll("details.project").forEach((project) => { project.open = true; }));
fillNoise();
drawCommits();
// The noise twinkles now and then, unless motion is turned down.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(fillNoise, 2400);
