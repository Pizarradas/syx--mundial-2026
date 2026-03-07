import{a as l}from"./football-data-Cf8vuGsb.js";const n=`<svg class="match-card__tbd-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
  <circle cx="12" cy="12" r="10"/>
  <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4"/>
  <circle cx="12" cy="18" r="0.5" fill="currentColor"/>
</svg>`;function r(a,e){const s=a.code==="TBD"||a.code==="???";return`
    <div class="match-card__team match-card__team--${e}${s?" match-card__team--tbd":""}">
      <span class="match-card__flag">${s?n:l(a.code,a.name)}</span>
      <span class="match-card__team-name">${s?"To be determined":a.name}</span>
      ${s?"":`<span class="match-card__team-code">${a.code}</span>`}
    </div>`}function _(a,e={}){var t;const{compact:s=!1,featured:c=!1}=e,d=[s?"match-card--compact":"",c?"match-card--featured":""].filter(Boolean).join(" "),i=((t=a.stage)==null?void 0:t.id)??"groups",o=a.score.display?`<span class="match-card__score-display ${a.isLive?"match-card__score-display--live":""}">
         ${a.score.home}<span class="match-card__score-separator"> – </span>${a.score.away}
       </span>`:'<span class="match-card__vs">vs</span>';return`
    <article class="match-card ${d}" data-match-id="${a.id}">
      <header class="match-card__header">
        <span class="stage-pill stage-pill--${i}">
          ${a.stage.short}${a.group?` · Group ${a.group}`:""}
        </span>
        <time class="match-card__date" datetime="${a.utcDate??""}">
          ${a.dateLabel}
        </time>
      </header>

      <div class="match-card__body">
        ${r(a.homeTeam,"home")}
        <div class="match-card__score">${o}</div>
        ${r(a.awayTeam,"away")}
      </div>

      ${s?"":`
      <footer class="match-card__footer">
        <span class="match-card__venue">
          <svg class="match-card__venue-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1a5 5 0 0 0-5 5c0 3.5 5 9 5 9s5-5.5 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>
          ${a.venue}${a.city?`, ${a.city}`:""}
        </span>
        <span class="match-card__status match-card__status--${a.status}">
          ${{live:"Live",finished:"Full Time",scheduled:a.timeLabel||"Upcoming"}[a.status]??a.status}
        </span>
      </footer>`}
    </article>
  `}function m(a,e,s={}){e&&(e.innerHTML=a.length?a.map(c=>_(c,s)).join(""):`<div class="empty-state">
         <div class="empty-state__icon" aria-hidden="true">
           <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="16" cy="16" r="13"/><path d="M16 3a13 13 0 0 1 8 20M8 23A13 13 0 0 1 16 3M16 29a13 13 0 0 1-8-20M24 9A13 13 0 0 1 16 29"/></svg>
         </div>
         <p class="empty-state__title">No matches found</p>
         <p class="empty-state__text">Try adjusting your filters.</p>
       </div>`)}export{_ as a,m as r};
