'use strict';
const $=id=>document.getElementById(id);
const portrait=$('portrait'), initials=$('initials');
const photoFiles=['profile.jpg','profile.jpeg','profile.png','profile.JPG','profile.JPEG','profile.PNG','Profile.jpg','Profile.jpeg','Profile.png'];
let photoIndex=0;
function tryPhoto(){ if(photoIndex<photoFiles.length) portrait.src=photoFiles[photoIndex++]; }
portrait.addEventListener('load',()=>{if(portrait.naturalWidth){portrait.hidden=false;initials.hidden=true;}});
portrait.addEventListener('error',tryPhoto);
tryPhoto();
const root=document.documentElement;const themeBtn=$('theme');function applyTheme(theme){root.dataset.theme=theme;themeBtn.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');$('themeIcon').setAttribute('d',theme==='dark'?'M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z':'M20.8 14.1A8.7 8.7 0 0 1 9.9 3.2a8.7 8.7 0 1 0 10.9 10.9Z');}let stored;try{stored=localStorage.getItem('academic-theme')}catch(e){}applyTheme(stored==='dark'?'dark':'light');themeBtn.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('academic-theme',next)}catch(e){}});
