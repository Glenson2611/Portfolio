/* Central project data: update this array to manage portfolio cards. */
const projects = [
  {id:"henriquez",name:"Henriquez Accounting & Tax Services",url:"https://www.henriquezaccounting.com/",previewUrl:"https://www.henriquezaccounting.com/",category:"Accounting & Professional Services",filter:"WordPress",role:"Website Design & Development",description:"A professional accounting and tax services website focused on clear service information and a trustworthy business presence.",technologies:["WordPress","Divi","Technical SEO"],artClass:"art-henriquez",artTitle:"HENRIQUEZ",featured:true},
  {id:"cormac",name:"Cormac McEnery Law",url:"https://www.cormacmcenerylaw.com/",previewUrl:"https://www.cormacmcenerylaw.com/",category:"Law & Legal Services",filter:"WordPress",role:"Website Design & Development",description:"A law firm website designed to present legal services with a clear structure and professional visual direction.",technologies:["WordPress","Web Design"],artClass:"art-cormac",artTitle:"CORMAC McENERY",featured:true},
  {id:"rock-quarry",name:"Rock Quarry Kennel",url:"https://www.rockquarrykennel.com/",previewUrl:"https://www.rockquarrykennel.com/",category:"Dog Breeding & Kennel",filter:"Squarespace",role:"Website Design & Development",description:"A kennel website with a clean presentation for its breeding program, information, and visitors.",technologies:["Squarespace","Responsive Design"],artClass:"art-kennel",artTitle:"ROCK QUARRY",featured:true},
  {id:"custom-homepage",name:"Custom HTML/CSS Homepage",url:"https://incomparable-hamster-7c3479.netlify.app/",previewUrl:"https://incomparable-hamster-7c3479.netlify.app/",category:"Custom Website Design",filter:"Custom",role:"Frontend Development",description:"A custom homepage concept built directly with HTML and CSS, demonstrating layout, styling, and front-end implementation.",technologies:["HTML5","CSS3"],artClass:"art-custom",artTitle:"CUSTOM BUILD",featured:true},
  /* Add verified URLs and genuine screenshots before publishing these entries. */
  {id:"earth-care-septic",name:"Earth Care Septic",url:"",previewUrl:"",category:"Home Services",filter:"WordPress",role:"Project entry · URL pending",description:"Portfolio entry reserved for this project. Add the verified live URL, details, and a genuine screenshot.",technologies:["WordPress","SEO"],artClass:"art-custom",artTitle:"EARTH CARE",placeholder:true},
  {id:"earth-care-pools",name:"Earth Care Pools",url:"",previewUrl:"",category:"Pool Services",filter:"WordPress",role:"Project entry · URL pending",description:"Portfolio entry reserved for this project. Add the verified live URL, details, and a genuine screenshot.",technologies:["WordPress"],artClass:"art-kennel",artTitle:"EARTH CARE POOLS",placeholder:true},
  {id:"block-adu",name:"Block ADU",url:"",previewUrl:"",category:"Construction & ADU",filter:"WordPress",role:"Project entry · URL pending",description:"Portfolio entry reserved for this project. Add the verified live URL, details, and a genuine screenshot.",technologies:["WordPress"],artClass:"art-cormac",artTitle:"BLOCK ADU",placeholder:true},
  {id:"specter-engineering",name:"Specter Engineering",url:"",previewUrl:"",category:"Engineering",filter:"WordPress",role:"Project entry · URL pending",description:"Portfolio entry reserved for this project. Add the verified live URL, details, and a genuine screenshot.",technologies:["WordPress"],artClass:"art-custom",artTitle:"SPECTER",placeholder:true},
  {id:"calside-paving",name:"CalSide Paving",url:"",previewUrl:"",category:"Paving & Construction",filter:"WordPress",role:"Project entry · URL pending",description:"Portfolio entry reserved for this project. Add the verified live URL, details, and a genuine screenshot.",technologies:["WordPress"],artClass:"art-henriquez",artTitle:"CALSIDE PAVING",placeholder:true},
  {id:"celebration-dj",name:"The Celebration DJ",url:"",previewUrl:"",category:"Events & Entertainment",filter:"Custom",role:"Project entry · URL pending",description:"Portfolio entry reserved for this project. Add the verified live URL, details, and a genuine screenshot.",technologies:["Web Design"],artClass:"art-custom",artTitle:"CELEBRATION DJ",placeholder:true},
  {id:"prada-kennel",name:"Prada Kennel Website",url:"",previewUrl:"",category:"Dog Breeding & Kennel",filter:"WordPress",role:"Project entry · URL pending",description:"Portfolio entry reserved for this project. Add the verified live URL, details, and a genuine screenshot.",technologies:["WordPress"],artClass:"art-kennel",artTitle:"PRADA KENNEL",placeholder:true},
  {id:"additional-work",name:"Additional WordPress & Shopify Projects",url:"",previewUrl:"",category:"Web Development",filter:"WordPress",role:"More work · Details pending",description:"Additional project space. Split this into individual cards when each project's public URL and details are ready.",technologies:["WordPress","Shopify"],artClass:"art-cormac",artTitle:"MORE WORK",placeholder:true}
];

const grid = document.querySelector("#project-grid");
const count = document.querySelector("#project-count");
const modal = document.querySelector("#preview-modal");
const iframe = document.querySelector("#project-iframe");
const frame = document.querySelector("#iframe-frame");
const fallback = document.querySelector("#iframe-fallback");
const modalTitle = document.querySelector("#preview-title");
const openLive = document.querySelector("#open-live");
const fallbackLive = document.querySelector("#fallback-live");
let lastFocused = null;
let iframeTimer = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function renderProjects(filter = "all") {
  const visible = projects.filter(project => filter === "all" || project.filter === filter);
  count.textContent = String(visible.length).padStart(2, "0");
  grid.innerHTML = visible.map(project => {
    const tech = project.technologies.map(item => `<span>${escapeHTML(item)}</span>`).join("");
    const live = project.url ? `<a class="btn btn-small btn-outline" href="${escapeHTML(project.url)}" target="_blank" rel="noopener noreferrer">Live website ↗</a>` : `<span class="btn btn-small btn-outline" aria-label="Live URL not yet added">URL pending</span>`;
    const preview = project.url ? `<button class="btn btn-small btn-primary preview-trigger" type="button" data-project="${escapeHTML(project.id)}">Preview project ↗</button>` : `<button class="btn btn-small btn-outline" type="button" disabled title="Add a verified URL to enable preview">Preview pending</button>`;
    return `<article class="project-card"><div class="project-art ${escapeHTML(project.artClass)}" role="img" aria-label="Decorative project title panel for ${escapeHTML(project.name)}"><div class="art-label"><strong>${escapeHTML(project.artTitle)}</strong>PROJECT VISUAL PLACEHOLDER</div></div><div class="project-info"><div class="project-topline"><span class="project-category">${escapeHTML(project.category)}</span><span class="project-role">${escapeHTML(project.role)}</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p><div class="project-tech">${tech}</div><div class="project-actions">${live}${preview}</div></div></article>`;
  }).join("");
}
function openPreview(project) {
  if (!project || !project.url) return;
  lastFocused = document.activeElement;
  modalTitle.textContent = project.name;
  openLive.href = project.url;
  fallbackLive.href = project.url;
  fallback.classList.remove("show");
  iframe.src = project.previewUrl || project.url;
  frame.classList.remove("tablet", "mobile");
  document.querySelectorAll(".device-btn").forEach(button => button.classList.toggle("active", button.dataset.device === "desktop"));
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
  window.clearTimeout(iframeTimer);
  /* Cross-origin iframe failures cannot be detected reliably. This is a helpful manual fallback, not a false claim of successful detection. */
  iframeTimer = window.setTimeout(() => {
    if (modal.classList.contains("is-open")) fallback.classList.add("show");
  }, 9000);
}
function closePreview() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  window.clearTimeout(iframeTimer);
  iframe.src = "about:blank";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}
grid.addEventListener("click", event => {
  const trigger = event.target.closest(".preview-trigger");
  if (!trigger) return;
  openPreview(projects.find(project => project.id === trigger.dataset.project));
});
document.querySelectorAll(".filter-btn").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-btn").forEach(item => item.classList.toggle("active", item === button));
  renderProjects(button.dataset.filter);
}));
modal.querySelector(".modal-close").addEventListener("click", closePreview);
modal.addEventListener("click", event => { if (event.target === modal) closePreview(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closePreview();
  if (event.key === "Tab" && modal.classList.contains("is-open")) {
    const focusable = [...modal.querySelectorAll('button:not([disabled]),a[href]')].filter(el => el.offsetParent !== null);
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});
document.querySelectorAll(".device-btn").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".device-btn").forEach(item => item.classList.toggle("active", item === button));
  frame.classList.remove("tablet", "mobile");
  if (button.dataset.device !== "desktop") frame.classList.add(button.dataset.device);
}));
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false");
}));
const themeToggle = document.querySelector(".theme-toggle");
themeToggle.addEventListener("click", () => {
  const light = document.documentElement.dataset.theme !== "light";
  document.documentElement.dataset.theme = light ? "light" : "dark";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  themeToggle.querySelector(".theme-icon").textContent = light ? "☾" : "☼";
});
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), {threshold: .12});
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
document.querySelector("#year").textContent = new Date().getFullYear();

/* Configure this address before publishing. The contact form uses the visitor's email app; no backend is required. */
const CONTACT_EMAIL = "YOUR_EMAIL@example.com";
document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (CONTACT_EMAIL === "YOUR_EMAIL@example.com") {
    document.querySelector("#form-note").textContent = "Please update CONTACT_EMAIL in assets/js/script.js with your real email address before using this form.";
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
document.querySelectorAll("[data-placeholder-link]").forEach(link => link.addEventListener("click", event => {
  if (link.getAttribute("href") === "#") { event.preventDefault(); alert("Add your real profile URL in index.html before publishing."); }
}));
renderProjects();
