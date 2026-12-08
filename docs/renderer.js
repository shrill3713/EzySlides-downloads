import {sceneAt} from './tutorials.js';
import {layoutAt,pointOnCanvas,AUDIENCE_DISPLAY} from './layout.js';
import {MAC_MENU_BAR,menuRows} from './mac-desktop.js';
import {translate} from './i18n.js';
import {drawProfessional} from './professional.js';
import {pointerAt,CLICK_INDICATOR,clickIndicatorRgb} from './motion.js';
const C={ink:'#192c39',muted:'#506271',coral:'#d64d46',blue:'#146cc9',line:'#d4dde3'};
export function render(canvas,tutorial,time,locale='en'){const T=str=>translate(str,locale);const ctx=canvas.getContext('2d');ctx.save();ctx.scale(canvas.width/1600,canvas.height/900);
const box=(x,y,w,h,fill,r=0,stroke=null)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}};
const text=(str,x,y,size=18,color=C.ink,weight=400,maxWidth=null,alreadyTranslated=false)=>{const value=alreadyTranslated?str:T(str);ctx.fillStyle=color;ctx.font=`${weight} ${size}px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif`;if(maxWidth&&ctx.measureText(value).width>maxWidth){size=Math.max(12,size*maxWidth/ctx.measureText(value).width);ctx.font=`${weight} ${size}px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif`;}if(maxWidth)ctx.fillText(value,x,y,maxWidth);else ctx.fillText(value,x,y);};
const line=(x,y,x2,y2)=>{ctx.strokeStyle=C.line;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();};
const s=sceneAt(tutorial,time);const layout=layoutAt(tutorial,time);const t=time;const single=layout.single;
const map=p=>pointOnCanvas(layout,p,s.compact);const pointer=pointerAt(tutorial,t,map);
function media(id,x,y,w,h){box(x,y,w,h,id===0?'#dfeeea':id===1?'#183b51':'#f6d9c8');ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
if(id===0){box(x+w*.64,y-h*.15,w*.55,h*1.5,'#9dc5b4',w*.3);text('WELCOME',x+w*.08,y+h*.42,Math.max(10,w*.055),'#245a49',700);text('A little room for big ideas.',x+w*.08,y+h*.58,Math.max(8,w*.032),'#245a49');}
if(id===1){for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(x+w*(.25+i*.16)+Math.sin(t*.8+i)*w*.025,y+h*.52+Math.cos(t+i)*h*.14,w*(.07+i*.008),0,7);ctx.fillStyle=['#efb27d','#f07865','#82b3ba','#b0cbba','#c9dfe1'][i];ctx.fill();}text('IDEAS IN MOTION',x+w*.07,y+h*.2,Math.max(10,w*.045),'#fff',600);}
if(id===2){text('THANK YOU',x+w*.08,y+h*.44,Math.max(10,w*.06),'#83402f',700);text('See you next time.',x+w*.08,y+h*.61,Math.max(8,w*.037),'#83402f');}ctx.restore();}
if(tutorial.id==='sample'){media(tutorial.sampleId,0,0,1600,900);ctx.restore();return;}
function icon(cx,cy,name,color=C.ink,size=18){
ctx.save();ctx.translate(cx,cy);ctx.scale(size/20,size/20);ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.lineCap='round';ctx.lineJoin='round';
const triangle=(x1,y1,x2,y2,x3,y3)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineTo(x3,y3);ctx.closePath();ctx.fill();};
if(name==='play')triangle(-5,-7,7,0,-5,7);
else if(name==='stop')ctx.fillRect(-5,-5,10,10);
else if(name==='next'){triangle(-7,-7,3,0,-7,7);ctx.fillRect(5,-7,2.5,14);}
else if(name==='pause'){ctx.fillRect(-6,-7,4,14);ctx.fillRect(2,-7,4,14);}
else if(name==='ellipsis'){for(const x of [-6,0,6]){ctx.beginPath();ctx.arc(x,0,1.5,0,7);ctx.fill();}}
else if(name.startsWith('mode')){ctx.beginPath();ctx.roundRect(-8,-7,16,14,2);ctx.stroke();const o=name==='mode'? -4:-2, i=name==='mode'?-2:-4;ctx.beginPath();ctx.moveTo(-3,o);ctx.lineTo(0,i);ctx.lineTo(3,o);ctx.moveTo(-3,-o);ctx.lineTo(0,-i);ctx.lineTo(3,-o);ctx.stroke();}
else if(name==='document'){ctx.beginPath();ctx.moveTo(-7,-9);ctx.lineTo(2,-9);ctx.lineTo(7,-4);ctx.lineTo(7,8);ctx.lineTo(-7,8);ctx.closePath();ctx.moveTo(2,-9);ctx.lineTo(2,-4);ctx.lineTo(7,-4);ctx.stroke();ctx.beginPath();ctx.arc(6,6,4,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(3.5,6);ctx.lineTo(8.5,6);ctx.moveTo(6,3.5);ctx.lineTo(6,8.5);ctx.stroke();}
else if(name==='playlist'){ctx.beginPath();ctx.roundRect(-7,-4,14,10,1.5);ctx.moveTo(-6,-7);ctx.lineTo(6,-7);ctx.moveTo(-4,-10);ctx.lineTo(4,-10);ctx.stroke();ctx.beginPath();ctx.arc(7,6,4,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(4.5,6);ctx.lineTo(9.5,6);ctx.moveTo(7,3.5);ctx.lineTo(7,8.5);ctx.stroke();}
ctx.restore();}
function centered(str,x,y,size=18,color=C.ink,weight=400,maxWidth=null){ctx.save();ctx.textAlign='center';text(str,x,y,size,color,weight,maxWidth);ctx.restore();}
function titlebar(x,y,w,label){box(x,y,w,30,'#edf0f3',8);for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x+17+i*19,y+15,5,0,7);ctx.fillStyle=['#ff6058','#ffbd2e','#28c840'][i];ctx.fill();}centered(label,x+w/2,y+20,14,C.muted,400,w-125);}
function macMenuBar(){
const {x,y,h}=MAC_MENU_BAR,w=single?1495:690;ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,488,16);ctx.clip();box(x,y,w,h,'#cedde1');
const finder=(s.finder&&!s.drop)||(tutorial.professional&&s.desktopApp==='Finder');const labels=(tutorial.professional&&s.desktopApp&&s.desktopApp!=='EzySlides'&&s.desktopApp!=='Finder')?[[s.desktopApp,55],['File',230],['Edit',273],['View',317],['Window',368],['Help',452]]:finder?[['Finder',55],['File',118],['Edit',161],['View',205],['Go',257],['Window',300],['Help',384]]:[['EzySlides',55],['File',162],['Edit',205],['View',249],['Output',300],['Window',379],['Help',463]];
if(s.menu?.menuBar==='output')box(292,y,74,h,'#bdcdd3',4);if(s.menu?.menuBar==='app')box(49,y,108,h,'#bdcdd3',4);
for(const [i,[label,left]]of labels.entries())text(label,left,y+19,14,C.ink,i===0?650:400,(labels[i+1]?.[1]??x+w-100)-left-10);
// Familiar system status area, kept out of the application's menu hit targets.
box(x+w-90,y+9,17,10,'#f7fafb',2,C.muted);box(x+w-87,y+12,10,4,C.muted,1);box(x+w-72,y+12,2,4,C.muted,1);text('9:41',x+w-57,y+19,13,C.muted);ctx.restore();}
function popup(menu,forceSelected=-1){
if(menu.parent)popup(menu.parent,menu.parentSelected);
ctx.save();const desktop=menu.space==='desktop';if(!desktop&&!s.compact){ctx.translate(...layout.editorOrigin);ctx.scale(layout.editorScale,layout.editorScale);ctx.translate(-62,-198);}
const width=menu.width||275,rows=menuRows(menu),header=menu.native?8:45;
const menuFill=menu.windowList?'#242424':'#fff';box(menu.x,menu.y,width,header+rows.length*34+(menu.native?8:0),menuFill,menu.windowList?15:7,menu.windowList?'#5e5e5e':'#aebcc7');
if(menu.dock){ctx.fillStyle=menuFill;ctx.beginPath();ctx.moveTo(menu.x+menu.width/2-9,menu.y+header+rows.length*34+7);ctx.lineTo(menu.x+menu.width/2,menu.y+header+rows.length*34+17);ctx.lineTo(menu.x+menu.width/2+9,menu.y+header+rows.length*34+7);ctx.fill();}
if(!menu.native)text(menu.title,menu.x+14,menu.y+27,15,C.muted,600,width-28);
let p=pointer.point;if(p&&!desktop&&!s.compact)p=[62+(p[0]-layout.editorOrigin[0])/layout.editorScale,198+(p[1]-layout.editorOrigin[1])/layout.editorScale];
for(const row of rows){if(menu.dock&&!menu.windowList&&[3,4,5].includes(row.index))line(menu.x+10,row.y,menu.x+width-10,row.y);const selected=row.index===forceSelected||(p&&p[0]>=row.x&&p[0]<=row.x+row.w&&p[1]>=row.y&&p[1]<=row.y+row.h);if(selected)box(row.x,row.y,row.w,row.h-1,C.blue,4);if(menu.windowList){
 const color=selected?'#fff':'#dedede',cy=row.y+17;
 box(menu.x+39,cy-7,17,13,'transparent',2,color);for(const dot of [42,45,48]){ctx.fillStyle=color;ctx.beginPath();ctx.arc(menu.x+dot,cy-4,0.65,0,7);ctx.fill();}
 if(row.index===menu.currentWindow)text('✓',menu.x+13,row.y+25,20,color,600);
 if(row.index===menu.minimizedWindow){ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(menu.x+20,cy-7);ctx.lineTo(menu.x+25,cy);ctx.lineTo(menu.x+20,cy+7);ctx.lineTo(menu.x+15,cy);ctx.closePath();ctx.stroke();}
 text(row.label,menu.x+67,row.y+24,19,color,500,width-110);
 }else text(row.label,menu.x+14,row.y+24,17,selected?'#fff':C.ink,400,width-80);}
if(menu.windowList){ctx.strokeStyle='#4a4a4a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(menu.x+25,menu.y+header+rows.length*34+3);ctx.lineTo(menu.x+width-25,menu.y+header+rows.length*34+3);ctx.stroke();}
ctx.restore();}
function fullscreenAudience(){const {x,y,w,h}=AUDIENCE_DISPLAY;ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,16);ctx.clip();audience(x,y,w,h,false);ctx.restore();}
function audience(x,y,w,h,chrome,label='Audience'){box(x,y,w,h,'#000',chrome?7:0);let off=chrome?30:0;if(chrome)titlebar(x,y,w,label);if(s.live>=0){const ah=h-off;const mh=Math.min(ah,w*9/16);const mw=mh*16/9;media(s.live,x+(w-mw)/2,y+off+(ah-mh)/2,mw,mh);}}
function monitor(){if(!layout.monitor)return;const {x,y,w,h}=layout.monitor;
box(x-2,y-2,w+4,h+4,'#fff',8,C.line);audience(x,y,w,h,true,'Local Monitor');if(s.compact)text('Local Monitor',x,y+h+22,14,C.muted);}
// Window controls and context menus follow the app window transform.
// Native Mac menus remain anchored to the display menu bar.
function withEditorSpace(draw){ctx.save();ctx.translate(...layout.editorOrigin);ctx.scale(layout.editorScale,layout.editorScale);ctx.translate(-62,-198);draw();ctx.restore();}
function editor(){box(62,198,650,410,'#fff',9,'#aebcc7');titlebar(62,198,650,'EzySlides');
box(70,238,180,31,'#f3f5f7',5,C.line);text((s.empty||s.noSelection)?'Choose Playlist':(s.playlistName||'Weekend presentation'),80,259,14,C.ink,400,160);box(265,238,124,31,'#f3f5f7',5,C.line);icon(281,253,'document',C.ink,16);text('Add Files…',296,259,14,C.ink,400,86);box(610,238,38,31,'#f3f5f7',5,C.line);icon(629,253.5,'mode',C.ink,20);icon(682,253.5,'ellipsis',C.ink,20);line(63,281,711,281);
if(s.empty){box(268,321,238,130,'#f5f6f8',8,C.line);icon(386,366,'playlist',C.blue,54);centered('Create a Playlist',386,420,22,C.ink,500,218);}else if(s.blank){text('Add files or drop media here',245,410,21,C.muted,400,440);}else{const names=['01 Welcome.jpg','02 Motion.mp4','03 Closing.jpg','04 Notes.png','05 Extra.jpg'];const ord=[...s.order];if(s.extra)ord.push(3);if(s.extra>1)ord.push(4);ord.forEach((id,i)=>{let y=287+i*(ord.length>3?50:63);if(s.drop&&id===4)box(72,y,630,58,'#eaf5ff',4,C.blue);box(72,y,630,(ord.length>3?47:58),s.selected===id?'#e9edf1':'#fff',5,s.live===id?C.coral:null);media(id%3,82,y+9,70,(ord.length>3?30:40));text(names[id],166,y+26,17);text(id===1?'Video · MP4':'Image',166,y+(ord.length>3?42:47),13,C.muted);if(s.live===id)text('On air',561,y+33,14,C.coral,600);icon(658,y+29,'ellipsis',C.ink,18);});}
line(63,551,711,551);text(s.live>=0?'On air · '+['01 Welcome.jpg','02 Motion.mp4','03 Closing.jpg'][s.live]:'Standby',78,582,14,s.live>=0?C.coral:C.muted,600);button(430,561,40,'▶',true);button(474,561,36,'■');button(514,561,40,'▶|');button(558,561,38,'Ⅱ');button(600,561,40,'⋯');}
function button(x,y,w,label,blue=false){const disabled=(label==='▶'&&(s.empty||s.blank))||(['■','Ⅱ'].includes(label)&&s.live<0);if(disabled)blue=false;box(x,y,w,29,blue?C.blue:'#edf1f5',5,blue?null:C.line);const names={'▶':'play','■':'stop','▶|':'next','Ⅱ':'pause','⋯':'ellipsis'};if(names[label])icon(x+w/2,y+14.5,names[label],blue?'#fff':disabled?'#9aabb5':C.ink,17);else centered(label,x+w/2,y+20,16,blue?'#fff':C.ink,500);}
function compact(){const {x,y}=layout.controller;box(x,y,236,340,'#fff',9,C.line);titlebar(x,y,236,'Controller');text(s.playlistName||'Weekend presentation',x+10,y+58,15,C.ink,400,185);box(x+200,y+39,28,27,'#edf1f5',4,C.line);icon(x+214,y+52.5,'mode-expand',C.ink,18);for(let i=0;i<3;i++){box(x+8,y+75+i*55,220,50,i===s.selected?'#e9edf1':'#fff',4,i===s.live?C.coral:null);media(i,x+14,y+84+i*55,54,30);text(['Welcome','Motion','Closing'][i],x+78,y+104+i*55,15);}text(s.live<0?'Standby':'On air · '+['Welcome','Motion','Closing'][s.live],x+12,y+282,15,s.live<0?C.muted:C.coral);button(x+10,y+300,36,'▶',true);button(x+51,y+300,36,'■');button(x+92,y+300,40,'▶|');button(x+136,y+300,36,'Ⅱ');button(x+177,y+300,40,'⋯');}
box(0,0,1600,900,'#f2f6f7');text('EZYSLIDES  /  MAC TUTORIAL',62,61,18,C.coral,700);text(tutorial.title,62,112,38,C.ink,650);if(tutorial.professional){const chapter=[...tutorial.chapters].reverse().find(c=>c.at<=time);text(chapter.title,1050,61,18,C.muted,600,470);}
text('Operator display',62,174,17,C.muted,600);if(!single)text('Audience display',786,174,17,C.muted,600);
if(single)box(43,183,1495,488,'#cedde1',16);else{box(43,183,690,488,'#cedde1',16);box(771,183,767,488,'#dce6e9',16);} // two independent desktops
macMenuBar();
if(tutorial.professional){drawProfessional({ctx,box,text,centered,titlebar,media,icon,audience,fullscreenAudience,monitor,editor,compact,withEditorSpace,translate:T,locale},s,t,layout);}else{
if(s.compact)compact();else withEditorSpace(editor);
if(single){}else if(s.destination){if(s.fullscreen)fullscreenAudience();else audience(819,238,670,367,!s.frameless);}else{audience(62,550,220,112,!s.frameless);text('Choose its destination in Output → Display',830,422,20,C.muted,400,670);}
monitor();
if(s.finder){box(886,263,530,310,'#fff',9,C.line);titlebar(886,263,530,'Finder · Demo media');box(886,293,106,280,'#edf1f5');text('Favorites',899,325,13,C.muted,600,86);text('Downloads',899,359,13,C.muted,400,86);text('Demo media',899,391,13,C.ink,400,86);text('Name',1008,319,14,C.muted);if(s.finderSelected)box(1005,331,395,37,C.blue,5);icon(1025,350,'document',s.finderSelected?'#fff':C.ink,19);text('05 Extra.jpg',1050,356,18,s.finderSelected?'#fff':C.ink,500);text('Drag this file into EzySlides',930,520,17,C.muted);}
}
if(s.dialog)withEditorSpace(()=>{box(185,298,410,186,'#f5f6f8',12,C.line);text(s.dialog==='new'?'New Playlist':s.dialog==='folder'?'Choose a folder':'Choose files',210,333,22,C.ink,600);box(210,346,360,40,'#fff',5,C.line);text(s.dialog==='new'?(s.typed||'Playlist name'):s.dialog==='folder'?(s.folderName?'Encrypted Media /':'Demo media /'):'04 Notes.png',225,373,18,s.typed?C.ink:C.muted);if(s.dialog==='folder')text('01 Welcome.jpg   02 Motion.mp4   03 Closing.jpg',210,407,14,C.muted);button(460,s.dialog==='new'?399:436,105,s.dialog==='new'?'Create':'Open',true);});
if(s.menu)popup(s.menu);
// Keep the pointer and dragged preview in the blank part of their hit areas.
if(pointer.point){const [x,y]=pointer.point;if(pointer.dragging&&(['add-media','sort-slides'].includes(tutorial.id)||tutorial.professional)){box(x+18,y+22,155,40,'#e7f1fb',5,C.blue);text(tutorial.professional?'3 media files':tutorial.id==='add-media'?'05 Extra.jpg':'03 Closing.jpg',x+25,y+48,15,C.ink,400,140);}
if(pointer.click){
// A small translucent halo with a clear center keeps the pressed control legible.
const marker=CLICK_INDICATOR;const pixels=[];for(const dx of [-4,0,4])for(const dy of [-4,0,4])pixels.push([...ctx.getImageData(Math.round((x+dx)*canvas.width/1600),Math.round((y+dy)*canvas.height/900),1,1).data]);const rgb=clickIndicatorRgb(pixels);ctx.save();ctx.beginPath();ctx.arc(x,y,marker.radius,0,Math.PI*2);ctx.arc(x,y,marker.clearRadius,0,Math.PI*2,true);ctx.fillStyle=`rgba(${rgb},${marker.fillOpacity})`;ctx.fill('evenodd');ctx.beginPath();ctx.arc(x,y,marker.radius,0,Math.PI*2);ctx.strokeStyle=`rgba(${rgb},${rgb==='128,128,128'?.95:marker.outlineOpacity})`;ctx.lineWidth=1.1;ctx.stroke();ctx.restore();}
ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+3,y+24);ctx.lineTo(x+9,y+17);ctx.lineTo(x+17,y+17);ctx.closePath();ctx.fillStyle=C.ink;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();}
box(43,711,1495,132,'#fff',16);text(String(tutorial.steps.indexOf(s.active)+1).padStart(2,'0'),72,758,22,C.coral,700);
const words=Array.from(new Intl.Segmenter(locale,{granularity:'word'}).segment(T(s.caption)),part=>part.segment);let row='',yy=759;for(const word of words){const test=row+word;ctx.font='500 25px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';if(row&&ctx.measureText(test).width>1290){text(row.trimEnd(),125,yy,25,C.ink,500,null,true);row=word.trimStart();yy+=36;}else row=test;}text(row,125,yy,25,C.ink,500,null,true);
text('Illustrated Mac demonstration · filenames appear only in the operator interface',62,877,15,C.muted);ctx.restore();}

export function renderMedia(canvas,id,time){render(canvas,{id:"sample",sampleId:id,steps:[{at:0,text:"",patch:{}}]},time);}
