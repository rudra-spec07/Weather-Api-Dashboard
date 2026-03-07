(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`6a38f335b2791849126dddf295d697e0`;async function t(t){try{let n=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${t}&appid=${e}&units=metric`);if(!n.ok)throw Error(`City not found`);let r=await n.json();return{name:r.name,country:r.sys.country,temp:Math.round(r.main.temp),humidity:r.main.humidity,condition:r.weather[0].main,wind:r.wind.speed,icon:r.weather[0].icon}}catch(e){return{error:e.message}}}async function n(t){try{let n=await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${t}&appid=${e}&units=metric`);if(!n.ok)throw Error(`Forecast error`);return(await n.json()).list.filter(e=>e.dt_txt.includes(`12:00:00`)).slice(0,5).map(e=>({date:e.dt_txt,temp:Math.round(e.main.temp),icon:e.weather[0].icon}))}catch(e){return{error:e.message}}}var r=document.getElementById(`weather-form`),i=document.getElementById(`city`),a=document.getElementById(`output`),o=document.getElementById(`forecast`),s=document.getElementById(`loading`);r.addEventListener(`submit`,async e=>{e.preventDefault();let r=i.value.trim();if(!r)return;d(!0);let o=await t(r);if(d(!1),o.error){a.textContent=o.error;return}c(o),l(await n(r)),localStorage.setItem(`currentCity`,r)});function c(e){a.innerHTML=`

  <h2>${e.name}, ${e.country}</h2>

  <img src="https://openweathermap.org/img/wn/${e.icon}@2x.png">

  <h1>${e.temp}°C</h1>

  <p>${e.condition}</p>

  <div class="details">

    <div class="box">
      <p>Humidity</p>
      <strong>${e.humidity}%</strong>
    </div>

    <div class="box">
      <p>Wind</p>
      <strong>${e.wind} m/s</strong>
    </div>

  </div>

  `,u(e.condition)}function l(e){o.innerHTML=``,e.forEach(e=>{let t=new Date(e.date).toLocaleDateString();o.innerHTML+=`

    <div class="forecast-card">

      <p>${t}</p>

      <img src="https://openweathermap.org/img/wn/${e.icon}.png">

      <p>${e.temp}°C</p>

    </div>

    `})}function u(e){document.body.className=``,e=e.toLowerCase(),e.includes(`clear`)?document.body.classList.add(`sunny`):e.includes(`rain`)?document.body.classList.add(`rain`):e.includes(`cloud`)?document.body.classList.add(`clouds`):e.includes(`snow`)&&document.body.classList.add(`snow`)}function d(e){s.classList.toggle(`hidden`,!e)}async function f(){let e=localStorage.getItem(`currentCity`);if(!e)return;d(!0);let r=await t(e);d(!1),r.error||(c(r),l(await n(e)))}f();