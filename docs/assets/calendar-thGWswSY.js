import"./main-D6onmpCc.js";import{initThemeSwitcher as m}from"./theme-switcher-DZAwelVK.js";import{initNav as u}from"./nav-D3emr-Zh.js";import{initScrollProgress as p,initNavScroll as f,initReveals as g}from"./reveal-DJ9gMFCV.js";import{p as v}from"./timeline-anim-0pO8TZlN.js";import{f as y}from"./football-data-Cf8vuGsb.js";import{a as h}from"./match-card-DDKjgFdi.js";import"./vendor-gsap-_Qf3pySx.js";let l=[],o="",n="";function _(t){const e={};for(const r of t){const a=r.dateLabel;e[a]||(e[a]=[]),e[a].push(r)}return e}function i(){const t=document.getElementById("calendar-content");if(!t)return;let e=l;if(o&&(e=e.filter(a=>a.stage.id===o)),n&&(e=e.filter(a=>a.status===n)),!e.length){t.innerHTML='<div class="empty-state"><div class="empty-state__icon">📅</div><p class="empty-state__title">No matches found</p><p class="empty-state__text">Try adjusting your filters.</p></div>';return}const r=_(e);t.innerHTML=Object.entries(r).map(([a,s])=>`
    <div class="match-day-group" data-reveal style="margin-bottom: var(--layout-gap-4);">
      <div class="match-day-group__header">
        <span class="match-day-group__date">${a}</span>
        <span class="match-day-group__count">${s.length} match${s.length>1?"es":""}</span>
      </div>
      <div class="match-day-group__matches cards-grid cards-grid--3">
        ${s.map(d=>h(d)).join("")}
      </div>
    </div>
  `).join(""),setTimeout(g,50)}async function c(){m(),u(),p(),f(),v();try{l=await y.getMatches(),i()}catch(t){console.error("[Calendar] Failed to load matches:",t)}document.getElementById("stage-filter").querySelectorAll("button").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll("#stage-filter button").forEach(e=>e.classList.remove("is-active")),t.classList.add("is-active"),o=t.dataset.stage,i()})}),document.getElementById("status-filter").querySelectorAll("button").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll("#status-filter button").forEach(e=>e.classList.remove("is-active")),t.classList.add("is-active"),n=t.dataset.status,i()})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",c):c();
