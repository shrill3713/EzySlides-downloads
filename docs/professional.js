// Meeting software example follows Zoom Workplace 7.1.9 Mac labels; no real meeting or deletion occurs.
export function drawProfessional(api,s,time,layout){
 const {ctx,box,text,centered,titlebar,media,icon,audience,fullscreenAudience,monitor,editor,compact,withEditorSpace}=api;
 const ink='#192c39',muted='#506271',blue='#146cc9',line='#b9c8d0',green='#187c52';
 function labelButton(x,y,w,label,fill=blue){box(x,y,w,34,fill,5);centered(label,x+w/2,y+23,15,'#fff',550,w-18);}
 function wrap(value,x,y,width,size=16,color=ink){
  // text() performs translation; ask the shared translator for wrapping first.
  const translated=api.translate(value);let row='',baseline=y;ctx.font=`400 ${size}px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif`;
  for(const {segment} of new Intl.Segmenter(api.locale,{granularity:'word'}).segment(translated)){
   if(row&&ctx.measureText(row+segment).width>width){text(row.trimEnd(),x,baseline,size,color,400,null,true);row=segment.trimStart();baseline+=size+7;}else row+=segment;
  }text(row,x,baseline,size,color,400,null,true);return baseline;
 }
 function avatar(x,y,w,h,label){
  ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,5);ctx.clip();const participant=label==='Participant';box(x,y,w,h,participant?'#443650':'#254456',5);ctx.fillStyle=participant?'#c8b3cc':'#a5c8c6';ctx.beginPath();ctx.arc(x+w/2,y+h*.35,Math.min(w,h)*.15,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(x+w/2,y+h*.8,w*.26,h*.27,0,0,7);ctx.fill();text(label,x+10,y+h-12,14,'#fff');ctx.restore();
 }
 function dock(){
  box(180,623,470,40,'#e8eff0',11,line);
  for(const [x,type]of [[225,'Finder'],[315,'EzySlides'],[405,'Encryption software'],[495,'Meeting software']]){
   box(x-14,629,28,28,type==='EzySlides'?'#d64d46':type==='Meeting software'?'#315d86':'#677f8f',6);
   if(type==='EzySlides')icon(x,643,'playlist','#fff',21);
   else if(type==='Encryption software'){box(x-6,640,12,11,'#fff',2);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,639,4,Math.PI,0);ctx.stroke();}
   else if(type==='Meeting software'){box(x-9,637,12,11,'#fff',3);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x+4,640);ctx.lineTo(x+10,636);ctx.lineTo(x+10,649);ctx.lineTo(x+4,645);ctx.fill();}
   else{ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-7,646);ctx.quadraticCurveTo(x,652,x+7,646);ctx.moveTo(x,632);ctx.lineTo(x-2,646);ctx.stroke();}
  }
  box(610,632,20,25,'#fff',3,line);box(607,629,26,4,'#677f8f',2);if(s.trashed){text('3',614,650,13,blue,600);}
 }
 function meetingWindow(){
  box(345,225,370,230,'#fff',8,line);titlebar(345,225,370,'Zoom Meeting');
  if(s.meetingSettings){
   text('Settings',358,275,18,ink,600);box(355,286,350,29,'#e9eff4',5);text('Meetings & webinars',365,306,14,ink,550,320);
   text('Meeting window view',360,334,14,ink,550,302);text('Dual window',360,359,14,muted,400,290);
   box(676,333,17,17,s.dualEnabled?blue:'#fff',9,line);if(s.dualEnabled){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(684.5,341.5,4,0,7);ctx.fill();}
   text('My video',360,388,14,ink,600);
   wrap('Show me as an active speaker when I talk',360,413,302,14,muted);
   box(676,422,17,17,s.selfEnabled?blue:'#fff',3,line);if(s.selfEnabled)text('✓',678,435,14,'#fff',600);
  }else{
   avatar(357,267,167,129,'You');avatar(536,267,167,129,'Participant');const ax=s.speaker==='participant'?536:357;box(ax,267,167,129,'transparent',5,green);
   // Profile button opens Settings in the current desktop example.
   ctx.fillStyle='#617f92';ctx.beginPath();ctx.arc(687,250,9,0,7);ctx.fill();
   labelButton(588,413,108,s.sharing?'Stop share':'Share',s.sharing?'#b63d35':green);
   text('Meeting controls',359,437,14,muted);
  }
 }
 function speaker(){
  box(771,183,767,488,'#101419',16);avatar(788,202,733,446,s.speaker==='participant'?'Participant':'You');box(788,202,733,446,'transparent',5,green);
 }
 function picker(){
  box(65,235,640,355,'#fff',10,line);titlebar(65,235,640,'Share screen');
  wrap('Select a window or an application that you want to share',85,293,600,19,ink);
  text('Entire screen',85,341,16,muted,550);
  box(85,354,225,126,'#d7e4e7',6,line);box(100,369,91,62,'#b9cdd3',3);box(202,369,91,62,'#b9cdd3',3);
  text('Application windows',345,341,16,ink,600);
  box(340,350,345,194,s.shareSelected?'#e2f0fa':'#f1f5f7',7,s.shareSelected?blue:line);
  box(350,360,325,140,'#000');media(Math.max(s.live,0),388,360,249,140);
  wrap('EzySlides Presentation Output',350,517,320,16,ink);
  if(s.shareSelected){ctx.fillStyle=blue;ctx.beginPath();ctx.arc(665,529,9,0,7);ctx.fill();centered('✓',665,534,13,'#fff',600);}
  labelButton(571,550,115,'Share',s.shareSelected?green:'#8ca0a9');
 }
 function downloads(){
  box(170,230,1230,374,'#fff',10,line);titlebar(170,230,1230,'Safari');
  box(430,265,720,29,'#edf1f5',5);centered('Sample media',790,286,15,muted);
  text('Presentation media',205,318,24,ink,650);
  for(const [i,name]of ['Welcome.jpg','Motion.mp4','Closing.jpg'].entries()){
   box(195,330+i*66,1178,55,'#f3f6f8',6);text(name,222,364+i*66,20,ink);labelButton(1150,330+i*66,200,(s.savedCount||0)>i?'Downloaded':'Download');
  }
  if(s.savePanel){
   box(745,290,635,276,'#f5f6f8',10,line);text('Save As:',768,327,17,muted,400,87);
   box(862,301,495,37,'#fff',5,line);text(['Welcome.jpg','Motion.mp4','Closing.jpg'][s.saveFile],877,327,18,ink);
   text('Where:',768,368,17,muted,400,87);box(862,340,495,37,'#fff',5,blue);text(s.saveDestination?'Encrypted Media':'Downloads',877,365,18,ink);
   text('Local folder',770,413,16,muted);text('Encrypted Media',878,452,21,green,600);
   labelButton(1235,508,118,'Save');box(1100,508,118,34,'#e5eaf0',5);centered('Cancel',1159,531,15,ink);
  }
 }
 function sourceFinder(){
  const trash=s.trashOpen;
  box(170,235,1230,350,'#fff',10,line);titlebar(170,235,1230,'Finder');
  text(trash?'Trash':'Encrypted Media',200,298,22,trash?ink:green,600);
  if(trash){box(1235,260,128,30,'#edf1f5',5,line);centered('Empty',1299,281,16,ink,550);}
  const visible=trash?s.trashed:s.sourcesSaved;
  if(visible)for(let i=0;i<3;i++){
   if(s.sourceSelection&&!trash)box(790,311+i*46,582,38,blue,4);
   text(['01 Welcome.jpg','02 Motion.mp4','03 Closing.jpg'][i],810,338+i*46,20,s.sourceSelection&&!trash?'#fff':ink);
  }
  else centered(trash?'Trash is empty':'This folder is empty',870,428,22,muted);
  if(s.trashConfirm){
   box(735,312,640,245,'#f5f6f8',12,line);wrap('Are you sure you want to permanently erase the items in the Trash?',757,349,594,22,ink);
   wrap('You can’t undo this action.',757,432,594,18,muted);labelButton(1195,502,159,'Empty Trash','#b63d35');box(1060,502,118,34,'#e5eaf0',5);centered('Cancel',1119,525,15,ink);
  }
  dock();
 }
 function settings(){
  box(145,225,470,360,'#fff',10,line);titlebar(145,225,470,'EzySlides Settings');
  for(const [label,x,width]of [['Language',174,86],['Appearance',272,106],['Subtitles',390,148],['Data',550,54]])text(label,x,279,14,s.dataSettings==='data'&&label==='Data'?blue:muted,550,width);
  if(s.dataSettings==='data'){
   text('Playlist Library',169,324,19,ink,600);text('App-managed playlist library',169,350,14,muted);
   text('Show Playlist Library in Finder',169,382,14,blue);text('Playlist Data',169,419,19,ink,600);
   wrap('Remove all playlists and media copied into EzySlides. Original files stay where they are.',169,444,420,15,muted);
   labelButton(169,480,212,'Erase All Data…','#b63d35');
  }else{text('Language',169,332,20,ink,600);text('System Default',169,372,17,muted);}
 }
 function confirmation(){
  box(105,275,570,280,'#f8fafb',12,line);
  const all=s.confirm==='all',slide=s.confirm==='slide';wrap(all?'Erase all EzySlides data?':slide?'Remove this slide from the playlist?':'Delete this playlist and its managed media?',125,310,530,21,ink);
  if(all)wrap('This removes every playlist and its managed media, discards any unsaved slide draft, and resets the app appearance. This cannot be undone.',125,363,525,16,muted);
  else if(slide)text('03 Closing.jpg',125,370,19,ink,550);
  else{ text('Professional session',125,370,19,ink,550);wrap('Other playlists and original source files stay where they are.',125,406,525,16,muted);}
  box(292,505,112,36,'#edf1f5',5,line);centered('Cancel',348,529,15,ink,500);
  labelButton(415,505,230,all?'Erase All Data':slide?'Remove Slide':'Delete Permanently','#b63d35');
 }
 if(s.phase==='tools'){
  for(const [x,name,detail]of [[102,'EzySlides','Control the presentation'],[580,'Encryption software','Protect source media'],[1058,'Meeting software','Connect remote participants']]){
   box(x,278,380,260,'#fff',12,line);text(name,x+24,325,24,ink,650,335);wrap(detail,x+24,378,332,20,muted);
   if(name==='EzySlides')icon(x+310,485,'playlist',blue,54);
   else if(name==='Encryption software'){box(x+282,465,46,41,'#677f8f',7);ctx.strokeStyle='#677f8f';ctx.lineWidth=7;ctx.beginPath();ctx.arc(x+305,462,14,Math.PI,0);ctx.stroke();}
   else icon(x+305,483,'play',blue,50);
  }
 }else if(s.phase==='source-cleanup'){sourceFinder();
 }else if(s.phase==='media'){
  if(s.secureStage==='unlock'){
   box(145,235,560,310,'#fff',10,line);titlebar(145,235,560,'Encryption software');text('Encrypted Media',170,305,25,ink,600);text('Unlock the encrypted folder',170,349,18,muted);box(170,377,505,42,'#edf1f5',6);text('••••••••',185,405,22,muted);labelButton(518,463,150,'Unlock');
  }else if(s.secureStage==='browser'){downloads();}else{
   box(170,235,1230,350,'#fff',10,line);titlebar(170,235,1230,'Finder');text('Local download folder',194,298,20,ink,600);text('Encrypted Media',825,298,20,green,600);
   box(787,310,590,235,'#f0f5f4',7,line);
   const plain=['Welcome.jpg','Motion.mp4','Closing.jpg'],numbered=['01 Welcome.jpg','02 Motion.mp4','03 Closing.jpg'];
   for(let i=0;i<3;i++){
    text(plain[i],200,337+i*46,18,muted);
    if(s.sourcesSaved){if(s.renameIndex===i+1)box(811,315+i*46,550,34,'#e8f2fb',5,blue);text(s.renamed||s.renameIndex>=i+1?numbered[i]:plain[i],825,338+i*46,18,ink);}
   }
   if(s.renameIndex)text('Return to confirm rename',825,518,16,muted);
  }
 }else{
  if(s.compact)compact();else withEditorSpace(editor);
  if(s.meeting&&s.phase!=='cleanup')meetingWindow();
  // Both secondary windows remain open; only the frontmost one is drawn.
  if(s.front==='meeting')speaker();else if(s.destination){if(s.fullscreen)fullscreenAudience();else audience(819,238,670,367,true);}else{audience(62,550,220,112,true);text('Choose its destination in Output → Display',830,422,20,muted,400,670);}
  monitor();dock();
  if(s.sharing){box(772,184,765,486,'transparent',15,green);text('Remote participants see EzySlides Presentation Output',786,696,16,green,600,737);}
  if(s.sharePicker)picker();if(s.dataSettings)settings();if(s.confirm)confirmation();
 }
}
