(() => {
const root=document.documentElement,key='eduvista-theme-v1';
let theme='light';try{theme=localStorage.getItem(key)||'light'}catch(_){}
root.dataset.theme=theme;
const sync=()=>document.querySelectorAll('[data-theme-toggle]').forEach(button=>{button.textContent=root.dataset.theme==='dark'?'☀ Light mode':'☾ Dark mode';button.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme');button.setAttribute('aria-pressed',String(root.dataset.theme==='dark'))});
document.addEventListener('DOMContentLoaded',()=>{sync();document.querySelectorAll('[data-theme-toggle]').forEach(button=>button.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(key,root.dataset.theme)}catch(_){}sync()}))});
})();