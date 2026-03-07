import"./main-D6onmpCc.js";import{initThemeSwitcher as f}from"./theme-switcher-DZAwelVK.js";import{initNav as y}from"./nav-D3emr-Zh.js";import{initScrollProgress as b,initNavScroll as v,initReveals as m}from"./reveal-DJ9gMFCV.js";import{p as h}from"./timeline-anim-0pO8TZlN.js";import{f as r,a as u}from"./football-data-Cf8vuGsb.js";import{r as _}from"./match-card-DDKjgFdi.js";import"./vendor-gsap-_Qf3pySx.js";async function p(e){document.getElementById("team-selector-section").style.display="none",document.getElementById("team-detail").style.display="block",document.getElementById("team-flag").innerHTML=u(e.code,e.name),document.getElementById("team-code").textContent=e.code,document.getElementById("team-name").textContent=e.name,document.getElementById("team-group").textContent=e.group?`Group ${e.group} · ${e.confederation??""}`:e.confederation??"",document.getElementById("breadcrumb-team").textContent=e.name,document.getElementById("page-title").textContent=e.name;const n=document.getElementById("compare-link");n&&(n.href=`compare.html?a=${e.code}`);const t=document.getElementById("team-header-stats");if(t){const a=e.stats;t.innerHTML=[{value:a.points,label:"Points"},{value:a.played,label:"Played"},{value:`${a.won}/${a.drawn}/${a.lost}`,label:"W/D/L"},{value:`${a.goalsFor}–${a.goalsAgainst}`,label:"Goals"}].map(({value:o,label:i})=>`
      <div class="team-header__stat">
        <span class="team-header__stat-value">${o}</span>
        <span class="team-header__stat-label">${i}</span>
      </div>
    `).join("")}const s=document.getElementById("stats-strip");if(s){const a=e.stats;s.innerHTML=[{value:a.points,label:"Points",sub:null},{value:a.won,label:"Wins",sub:null,cls:"data-strip__value--win"},{value:a.drawn,label:"Draws",sub:null,cls:"data-strip__value--draw"},{value:a.lost,label:"Losses",sub:null,cls:"data-strip__value--loss"},{value:a.goalsFor,label:"Goals For",sub:null},{value:a.goalsAgainst,label:"Goals Ag.",sub:null},{value:(a.goalDifference>=0?"+":"")+a.goalDifference,label:"Goal Diff.",sub:null}].map(({value:o,label:i,sub:c,cls:g=""})=>`
      <div class="data-strip__item">
        <span class="data-strip__value ${g}">${o}</span>
        <span class="data-strip__label">${i}</span>
        ${c?`<span class="data-strip__sub">${c}</span>`:""}
      </div>
    `).join("")}const l=document.getElementById("team-matches");l&&_(e.matches||[],l),setTimeout(m,100)}async function $(){const e=document.getElementById("team-grid");if(e)try{const n=await r.getTeams();e.innerHTML=n.map(t=>`
      <button class="match-card" style="cursor: pointer; text-align: left; background: none; border: 1px solid var(--mun-match-card-border); display: flex; flex-direction: column; align-items: center; gap: calc(2 * var(--base-measure)); padding: var(--layout-pad-3);"
        data-team-code="${t.code}" aria-label="View ${t.name}">
        <span class="team-grid__flag">${u(t.code,t.name)}</span>
        <span style="font-family: var(--semantic-font-family-heading); font-weight: 700; font-size: calc(3.5 * var(--base-measure)); text-align: center;">${t.name}</span>
        <span class="stage-pill stage-pill--groups">Group ${t.group??"?"}</span>
      </button>
    `).join(""),e.querySelectorAll("[data-team-code]").forEach(t=>{t.addEventListener("click",async()=>{const s=t.dataset.teamCode,l=await r.getTeam(s);l&&(p(l),history.replaceState({},"",`?team=${s}`))})})}catch(n){console.error("[Team] Failed to load teams:",n)}}async function d(){f(),y(),b(),v(),h();const n=new URLSearchParams(window.location.search).get("team");if(n)try{const t=await r.getTeam(n);if(t){await p(t);return}}catch{}await $(),setTimeout(m,100)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d();
