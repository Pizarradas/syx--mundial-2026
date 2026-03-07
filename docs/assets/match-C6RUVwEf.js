import"./main-D6onmpCc.js";import{initThemeSwitcher as u}from"./theme-switcher-DZAwelVK.js";import{initNav as p}from"./nav-D3emr-Zh.js";import{initScrollProgress as y,initNavScroll as h,initReveals as c}from"./reveal-DJ9gMFCV.js";import{p as f}from"./timeline-anim-0pO8TZlN.js";import{f as i,a as r}from"./football-data-Cf8vuGsb.js";import{a as b}from"./match-card-DDKjgFdi.js";import"./vendor-gsap-_Qf3pySx.js";const l={finished:["A match that delivered exactly what the tournament needed — clarity and conviction.","The scoreline tells one story, but the performance wrote another.","Every knockout demands a winner. Tonight, there was no doubt."],scheduled:["The anticipation builds. Two nations preparing for the most consequential 90 minutes of their campaign.","Form says one thing. History says another. On the pitch, only the ball decides.","This fixture has been circled since the draw. Now it's time to deliver."],live:["Live and unfolding — every moment could rewrite the narrative."]};function g(e){const n=l[e.status]||l.scheduled,a=e.id%n.length;return n[a]}function m(e){document.getElementById("match-selector-section").style.display="none",document.getElementById("match-detail").style.display="block",document.getElementById("match-page-title").textContent=`${e.homeTeam.name} vs ${e.awayTeam.name}`,document.getElementById("breadcrumb-match").textContent=`${e.homeTeam.code} vs ${e.awayTeam.code}`;const n=document.getElementById("match-banner");n.innerHTML=`
    <div class="featured-match-banner__team featured-match-banner__team--home">
      <span class="featured-match-banner__flag">${r(e.homeTeam.code,e.homeTeam.name)}</span>
      <span class="featured-match-banner__name">${e.homeTeam.name}</span>
    </div>
    <div class="featured-match-banner__center">
      ${e.score.display?`<span style="font-family:var(--semantic-font-family-heading);font-size:calc(14*var(--base-measure));font-weight:700;color:var(--semantic-color-text-inverse);line-height:1;">${e.score.display}</span>`:'<span class="featured-match-banner__vs">vs</span>'}
      <span class="match-card__status match-card__status--${e.status}" style="margin-top:var(--layout-gap-1);">
        ${{live:"Live",finished:"Full Time",scheduled:e.timeLabel||"Upcoming"}[e.status]||""}
      </span>
      <span class="featured-match-banner__meta">${e.dateLabel}</span>
    </div>
    <div class="featured-match-banner__team featured-match-banner__team--away">
      <span class="featured-match-banner__flag">${r(e.awayTeam.code,e.awayTeam.name)}</span>
      <span class="featured-match-banner__name">${e.awayTeam.name}</span>
    </div>
  `;const a=document.getElementById("match-meta-strip");a.innerHTML=[{value:e.stage.name,label:"Stage"},e.group?{value:`Group ${e.group}`,label:"Group"}:null,{value:e.dateLabel,label:"Date"},{value:e.venue,label:"Venue"},{value:e.city??"—",label:"City"}].filter(Boolean).map(({value:t,label:o})=>`
    <div class="data-strip__item">
      <span class="data-strip__value" style="font-size: calc(4*var(--base-measure)); font-weight: 600;">${t}</span>
      <span class="data-strip__label">${o}</span>
    </div>
  `).join(""),document.getElementById("match-stage-label").textContent=e.stage.name,document.getElementById("match-story-headline").textContent=`${e.homeTeam.name} ${e.score.display?e.score.display:"vs"} ${e.awayTeam.name}`,document.getElementById("match-story-body").textContent=g(e);const s=document.getElementById("match-team-links");s.innerHTML=`
    <a href="team.html?team=${e.homeTeam.code}" class="btn btn--secondary">
      ${r(e.homeTeam.code,e.homeTeam.name)} ${e.homeTeam.name}
    </a>
    <a href="team.html?team=${e.awayTeam.code}" class="btn btn--secondary">
      ${r(e.awayTeam.code,e.awayTeam.name)} ${e.awayTeam.name}
    </a>
    <a href="compare.html?a=${e.homeTeam.code}&b=${e.awayTeam.code}" class="btn btn--primary">Compare →</a>
  `,setTimeout(c,100)}async function d(){u(),p(),y(),h(),f();const n=new URLSearchParams(window.location.search).get("id");if(n)try{const a=await i.getMatch(n);if(a){m(a);return}}catch{}try{const a=await i.getMatches(),s=document.getElementById("match-picker");s.innerHTML=a.map(t=>`
      <button style="background:none;border:none;cursor:pointer;text-align:left;padding:0;" data-match-id="${t.id}" aria-label="View ${t.homeTeam.name} vs ${t.awayTeam.name}">
        ${b(t,{compact:!0})}
      </button>
    `).join(""),s.querySelectorAll("[data-match-id]").forEach(t=>{t.addEventListener("click",async()=>{const o=await i.getMatch(t.dataset.matchId);o&&(m(o),history.replaceState({},"",`?id=${o.id}`))})})}catch(a){console.error("[Match] Failed to load matches:",a)}c()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d):d();
