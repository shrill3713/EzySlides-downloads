import {siteRelativePath} from './site-path.js';
import {locales,localePath,resolveLocale} from './i18n.js';
const storageKey='ezyslides.website.language';
let saved;try{saved=localStorage.getItem(storageKey);}catch{}
const explicit=new URLSearchParams(location.search).get('lang');
const selected=locales.includes(explicit)?explicit:locales.includes(saved)?saved:resolveLocale(navigator.languages||[navigator.language]);
const localized=/^\/(zh-Hans|ko|ru|ja)(?:\/|$)/.test(siteRelativePath(location.pathname));
if(!localized&&selected!=='en'){
  location.replace(localePath(selected,location.pathname)+location.search+location.hash);
}else{
  const picker=document.querySelector('#site-language');
  if(picker){picker.value=document.documentElement.lang;picker.addEventListener('change',()=>{
    const locale=picker.value;try{localStorage.setItem(storageKey,locale);}catch{}
    const query=locale==='en'?'?lang=en':'';
    location.assign(localePath(locale,location.pathname)+query+location.hash);
  });}
}
