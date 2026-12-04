"use strict";
const basic = '<html><head><title>Example</title></head><body><h1>Example business</h1><img src="example.png"><p>Welcome.</p></body></html>';
const improved = '<html lang="en"><head><title>Example Business | Website Audit Services</title><meta name="description" content="Example Business provides technical website audits and practical guidance for improving your site content."><link rel="canonical" href="https://example.org/"><meta property="og:title" content="Example Business"></head><body><h1>Website audit services</h1><img src="example.png" alt="Example illustration"><p>We provide website audits.</p></body></html>';
const source = document.getElementById("source"), results = document.getElementById("results"), summary = document.getElementById("summary"), download = document.getElementById("download");
let report = null;
function run() {
  if (!source.value.trim() || source.value.length > 100000) { summary.textContent = "Enter HTML within the size limit."; results.replaceChildren(); report = null; download.disabled = true; return; }
  // The template contents remain inert and are never appended to the active DOM.
  // Full-document html/head/body tags are normalized by fragment parsing; language is not checked.
  const template = document.createElement("template");
  template.innerHTML = source.value;
  const root = template.content;
  const meta = (key, value) => Array.from(root.querySelectorAll("meta")).find(el => (el.getAttribute(key) || "").toLowerCase() === value)?.getAttribute("content")?.trim() || "";
  const title = root.querySelector("title")?.textContent.trim() || "";
  const description = meta("name", "description");
  const headings = root.querySelectorAll("h1").length;
  const canonical = Array.from(root.querySelectorAll("link[rel]")).some(el => el.getAttribute("rel").toLowerCase().split(/\s+/).includes("canonical") && (el.getAttribute("href") || "").trim());
  const missingAlt = root.querySelectorAll("img:not([alt])").length;
  const checks = [
    ["Page title exists", Boolean(title)],
    ["Title length (suggested 30–60)", title.length >= 30 && title.length <= 60],
    ["Meta description exists", Boolean(description)],
    ["Description length (suggested 70–160)", description.length >= 70 && description.length <= 160],
    ["Exactly one H1 (advisory)", headings === 1],
    ["Canonical link present", canonical],
    ["All images have alt attributes", missingAlt === 0],
    ["Open Graph title present", Boolean(meta("property","og:title"))],
    ["No noindex token in general robots meta", !meta("name","robots").toLowerCase().split(/[,\s]+/).includes("noindex")]
  ].map(([label, passed]) => ({label, passed}));
  const passed = checks.filter(x => x.passed).length;
  report = {mode:"browser_preview_subset", passed, total:checks.length, checks, disclaimer:"Advisory local checks only; not a ranking or indexability guarantee."};
  summary.textContent = passed + " / " + checks.length + " checks passed";
  results.replaceChildren();
  for (const check of checks) {
    const li = document.createElement("li"); li.className = check.passed ? "pass" : "review";
    li.textContent = (check.passed ? "Pass — " : "Review — ") + check.label; results.append(li);
  }
  download.disabled = false;
}
function load(value){source.value=value;run();}
document.getElementById("basic").addEventListener("click",()=>load(basic));
document.getElementById("improved").addEventListener("click",()=>load(improved));
document.getElementById("audit").addEventListener("click",run);
source.addEventListener("input",()=>{report=null;download.disabled=true;summary.textContent="Edited — run checks again";results.replaceChildren();});
download.addEventListener("click",()=>{if(!report)return;const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)+"\n"],{type:"application/json"}));const link=document.createElement("a");link.href=url;link.download="open-seo-preview.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
load(basic);
