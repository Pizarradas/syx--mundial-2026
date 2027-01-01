import"./main-DNX_shfS.js";import{initThemeSwitcher as g}from"./theme-switcher-DZAwelVK.js";import{initNav as h}from"./nav-D3emr-Zh.js";import{initScrollProgress as y,initNavScroll as $,initReveals as _}from"./reveal-DJ9gMFCV.js";import{p as B,a as M}from"./timeline-anim-0pO8TZlN.js";import{f as E,a as m}from"./football-data-Cf8vuGsb.js";import"./vendor-gsap-_Qf3pySx.js";let o=[],t=null,s=null;const w=[{key:"points",label:"Points"},{key:"played",label:"Matches Played"},{key:"won",label:"Wins"},{key:"drawn",label:"Draws"},{key:"lost",label:"Losses"},{key:"goalsFor",label:"Goals Scored"},{key:"goalsAgainst",label:"Goals Conceded"},{key:"goalDifference",label:"Goal Difference"}];function d(){if(!t||!s)return;document.getElementById("empty-compare").style.display="none",document.getElementById("comparison-results").style.display="block";const c=document.getElementById("compare-header");c.innerHTML=`
    <div class="compare-header__team compare-header__team--a">
      <span class="compare-header__flag">${m(t.code,t.name)}</span>
      <span class="compare-header__name">${t.name}</span>
      <span class="compare-header__group">${t.group?`Group ${t.group}`:""}</span>
    </div>
    <span class="compare-header__vs">vs</span>
    <div class="compare-header__team compare-header__team--b">
      <span class="compare-header__flag">${m(s.code,s.name)}</span>
      <span class="compare-header__name">${s.name}</span>
      <span class="compare-header__group">${s.group?`Group ${s.group}`:""}</span>
    </div>
  `;const l=document.getElementById("compare-stats");l.innerHTML=w.map(({key:n,label:e})=>{const a=t.stats[n]??0,r=s.stats[n]??0,i=Math.max(Math.abs(a),Math.abs(r),1),u=Math.min(100,Math.abs(a)/i*100),v=Math.min(100,Math.abs(r)/i*100),b=a>r,f=r>a;return`
      <div class="compare-stat" data-reveal>
        <span class="compare-stat__value compare-stat__value--a ${b?"compare-stat__value--winner":""}">${a}</span>
        <span class="compare-stat__label">${e}</span>
        <span class="compare-stat__value compare-stat__value--b ${f?"compare-stat__value--winner":""}">${r}</span>
        <div class="compare-stat__bars">
          <div class="compare-stat__bar">
            <div class="compare-stat__bar-fill compare-stat__bar-fill--a" style="width: ${u}%;"></div>
          </div>
          <div class="compare-stat__divider"></div>
          <div class="compare-stat__bar">
            <div class="compare-stat__bar-fill compare-stat__bar-fill--b" style="width: ${v}%;"></div>
          </div>
        </div>
      </div>
    `}).join(""),setTimeout(()=>{_(),M()},50)}async function p(){g(),h(),y(),$(),B();try{o=await E.getTeams();const e=o.map(a=>`<option value="${a.code}">${a.name} (${a.code})</option>`).join("");document.getElementById("select-a").insertAdjacentHTML("beforeend",e),document.getElementById("select-b").insertAdjacentHTML("beforeend",e)}catch(e){console.error("[Compare] Failed to load teams:",e)}const c=new URLSearchParams(window.location.search),l=c.get("a"),n=c.get("b");l&&(document.getElementById("select-a").value=l,t=o.find(e=>e.code===l.toUpperCase())??null),n&&(document.getElementById("select-b").value=n,s=o.find(e=>e.code===n.toUpperCase())??null),t&&s&&d(),document.getElementById("select-a").addEventListener("change",e=>{t=o.find(a=>a.code===e.target.value)??null,t&&s&&d()}),document.getElementById("select-b").addEventListener("change",e=>{s=o.find(a=>a.code===e.target.value)??null,t&&s&&d()}),_()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",p):p();
