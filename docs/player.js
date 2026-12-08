import {tutorials} from './tutorials.js';
import {render} from './renderer.js';
import {translate} from './i18n.js';
const locale=document.documentElement.lang;const T=s=>translate(s,locale);
const format=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
for(const el of document.querySelectorAll('[data-tutorial]')){const tutorial=tutorials.find(t=>t.id===el.dataset.tutorial);const canvas=el.querySelector('canvas');const play=el.querySelector('[data-play]');const seek=el.querySelector('input');const output=el.querySelector('output');let time=0,running=false,last=0,frame;
const paint=()=>{render(canvas,tutorial,time,locale);seek.value=time;output.value=`${format(time)} / ${format(tutorial.duration)}`;};
function stop(){running=false;play.textContent=T('Play');cancelAnimationFrame(frame);}
function tick(now){if(!running)return;if(last)time=Math.min(tutorial.duration,time+(now-last)/1000);last=now;paint();if(time>=tutorial.duration)stop();else frame=requestAnimationFrame(tick);}
play.onclick=()=>{if(running){stop();return;}if(time>=tutorial.duration)time=0;running=true;last=0;play.textContent=T('Pause');frame=requestAnimationFrame(tick);};
el.querySelector('[data-restart]').onclick=()=>{stop();time=0;paint();};seek.oninput=()=>{time=Number(seek.value);last=0;paint();};
for(const button of el.closest('.tutorial').querySelectorAll('[data-chapter]'))button.onclick=()=>{stop();time=Number(button.dataset.chapter);paint();};
new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop();}).observe(el);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});paint();}
const hero=document.querySelector('#hero-scene');if(hero)render(hero,tutorials[0],31,locale);
