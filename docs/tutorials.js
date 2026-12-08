import {CLICK_HOLD_SECONDS} from './motion.js';
// Single source of truth for browser playback, transcripts, and exported films.
const step=(at,text,patch={},pointer=null,drag=null)=>({at,text,patch,pointer,drag,delay:patch.menu===null?1.4:patch.dialog===null?1.2:patch.dialog?0.8:patch.compact?0.8:patch.menu?0.45:0});
import {appMenu,outputMenu,displayMenu,windowOptionsMenu,desktopPoint as screen} from './mac-desktop.js';
export const tutorials=[
{id:'two-displays',title:'Two displays. One clear presentation.',duration:66,summary:'Choose the audience display, go fullscreen, and present a JPG, an MP4, then a JPG.',steps:[
step(0,'Connect a second display. Keep your editor on the smaller main display.'),
step(4,'Open Output and choose Show Local Monitor.',{menu:outputMenu},screen(358,197)),
step(7,'The optional Local Monitor shows exactly what the audience sees.',{menu:null,monitor:true},screen(541,338)),
step(11,'Open Output in the Mac menu bar.',{menu:outputMenu},screen(358,197)),
step(13,'Choose Display to see the connected screens.',{menu:displayMenu},screen(541,270)),
step(15,'Choose Audience Display for your audience window.',{menu:null,destination:true},screen(262,312)),
step(19,'Choose Output → Enter Full Screen.',{menu:outputMenu},screen(358,197)),
step(22,'The audience display is now fullscreen.',{menu:null,fullscreen:true},screen(541,304)),
step(26,'Select 01 Welcome.jpg, then press Play Selected from Start.',{selected:0},[494,315]),
step(29,'Play sends the first JPG to the audience.',{live:0},[461,568]),
step(34,'Select 02 Motion.mp4. The JPG stays on air until you press Play.',{selected:1},[494,378]),
step(39,'Press Play to start the MP4 on the audience display.',{live:1},[461,568]),
step(46,'Press Next Slide to open the final JPG.',{selected:2,live:2},[546,568]),
step(52,'Open Output and choose Exit Full Screen.',{menu:{...outputMenu,items:['Show Audience Window','Display  ›','Exit Full Screen','Show Local Monitor','Window Options  ›']}},screen(358,197)),
step(55,'The audience window returns to windowed mode.',{menu:null,fullscreen:false},screen(541,304)),
step(60,'Press Stop to end the slide and return the audience output to standby.',{live:-1},[503,568])]},
{id:'frameless',title:'A window without the frame.',duration:24,summary:'Remove the audience window’s title bar when you are not using fullscreen.',initial:{live:1,destination:true},steps:[
step(0,'Keep the audience output windowed. Notice its title bar.'),
step(5,'Open Output in the Mac menu bar.',{menu:outputMenu},screen(358,197)),
step(7,'Choose Window Options.',{menu:windowOptionsMenu},screen(541,372)),
step(9,'Turn on Frameless. The title bar disappears; playback continues.',{frameless:true,menu:null},screen(266,380)),
step(15,'Open Output again.',{menu:outputMenu},screen(358,197)),
step(17,'Choose Window Options again.',{menu:{...windowOptionsMenu,items:['✓ Frameless','Local Monitor Always on Top']}},screen(541,372)),
step(19,'Turn Frameless off to restore the window title bar.',{frameless:false,menu:null},screen(266,380))]},
{id:'compact',title:'Keep control within reach.',duration:60,summary:'Place the compact controller in a corner and size the optional local monitor to suit you.',initial:{live:0,destination:true,fullscreen:true},steps:[
step(0,'Start in the full editor. Audience playback is already running.'),
step(5,'Click Show Compact Controller.',{compact:true},[642,244]),
step(9,'Drag the compact controller into a corner.',{compactCorner:true},[280,274],{from:[280,274],to:[178,240],start:8.25,end:9}),
step(13,'Open Controller Options and choose Show Local Monitor.',{menu:{x:184,y:365,title:'Controller Options',items:['Controller Always on Top','Show Local Monitor','Playlist Playback  ›']}},[291,531]),
step(17,'The Local Monitor is optional and has no extra audio.',{menu:null,monitor:true},[427,450]),
step(23,'Drag the monitor to a convenient position.',{monitorMoved:true},[510,375],{from:[510,375],to:[590,410],start:22.2,end:23}),
step(29,'Drag a corner to resize the monitor.',{monitorLarge:true},[704,587],{from:[604,526],to:[704,587],start:28.2,end:29}),
step(33,'The monitor stays beside the controller. Neither window covers the other.'),
step(37,'Press Stop in the compact controller to return to standby.',{live:-1},[163,531]),
step(42,'Select Welcome in the compact slide list.',{selected:0},[292,325]),
step(46,'Press Play Selected from Start to show Welcome again.',{live:0},[121,531]),
step(51,'Press Next Slide to play Motion on the audience display.',{selected:1,live:1},[206,531]),
step(56,'Press Stop to finish. The monitor and audience output return to standby.',{live:-1},[163,531]) ]},
{id:'new-playlist',title:'Start with a playlist.',duration:18,summary:'Create your first playlist using the large central icon.',initial:{empty:true},steps:[
step(0,'With no playlists, use the large central Create a Playlist button.'),
step(5,'Click the large Create a Playlist button.',{dialog:'new'},[475,357]),
step(9,'Give your playlist a name.',{typed:'Weekend presentation'},[550,368]),
step(13,'Click Create. Your new playlist is selected.',{dialog:null,empty:false,blank:true},[553,406]),
step(16,'You are ready to add media.') ]},
{id:'add-media',title:'Three ways to add media.',duration:54,summary:'Import a folder, choose individual files, or drag files from Finder.',initial:{blank:true},steps:[
step(0,'Select a playlist. First, add a whole folder.'),
step(4,'Open Add Files… and choose Add Folder….',{menu:{x:280,y:270,title:'Add Files…',native:true,items:['Add Files…','Add Folder…']}},[379,246]),
step(8,'Choose your folder in the file picker.',{menu:null,dialog:'folder'},[520,329]),
step(12,'Click Open to import its media.',{dialog:null,blank:false},[553,442]),
step(17,'Files appear in filename order: 01 Welcome, 02 Motion, 03 Closing.'),
step(22,'Next, choose Add Files… to select individual media.',{menu:{x:280,y:270,title:'Add Files…',native:true,items:['Add Files…','Add Folder…']}},[379,246]),
step(26,'Select the files you want in the file picker.',{menu:null,dialog:'files'},[520,295]),
step(30,'Click Open. The chosen files are added.',{dialog:null,extra:1},[553,442]),
step(33,'Open Finder beside the editor on the same Mac display.',{finder:true}),
step(35,'Select the file you want to add.',{finderSelected:true},screen(1350,349)),
step(41,'Drag the selected file into the slide list.',{extra:2,drop:true},[494,485],{from:screen(1350,349),to:[494,485],start:40.15,end:41}),
step(47,'Drop it to add it to the playlist.',{finder:false,drop:false}),
step(51,'Folder, files, or drag-and-drop: choose the method that suits you.') ]},
{id:'sort-slides',title:'Put every slide in its place.',duration:36,summary:'Reorder slides by dragging, or use the Move Up and Move Down commands.',steps:[
step(0,'Start with three slides in filename order.'),
step(7,'Drag 03 Closing.jpg above the first slide.',{order:[2,0,1],selected:2},[494,299],{from:[494,441],to:[494,299],start:4.6,end:7}),
step(12,'The playlist now follows your new order.'),
step(16,'Open the first slide’s ⋯ menu.',{menu:{x:480,y:310,title:'03 Closing.jpg',native:true,items:['Move Up','Move Down']}},[658,315]),
step(20,'Choose Move Down to move it one position lower.',{menu:null,order:[0,2,1]},[720,369]),
step(25,'Open the same slide’s ⋯ menu again.',{menu:{x:480,y:373,title:'03 Closing.jpg',native:true,items:['Move Up','Move Down']}},[658,378]),
step(29,'Choose Move Up to move it back.',{menu:null,order:[2,0,1]},[720,398]),
step(33,'Drag for larger moves. Use the menu for one position at a time.') ]},
{id:'professional',title:'Present in a professional environment.',duration:382,professional:true,summary:'Download media to a local folder, present locally and online, then clean up the library and source files.',initial:{phase:'tools',blank:true,libraryCount:2,playlistName:'Professional session',desktopApp:'EzySlides'},chapters:[{at:0,title:'Prepare media'},{at:65,title:'Set up EzySlides'},{at:122,title:'Set up meeting software'},{at:164,title:'Share and return'},{at:232,title:'Clean up data'}],steps:[
step(0,'Use three tools: EzySlides, encryption software, and meeting software.'),
step(4,'Choose a local download folder. For sensitive media, unlock an encrypted folder first.',{phase:'media',secureStage:'unlock',desktopApp:'Encryption software'},screen(619,480)),
step(8,'Open the sample media page in your browser.',{secureStage:'browser',desktopApp:'Safari'}),
step(12,'Download the first JPG. The browser asks where to save it.',{saveFile:0,savePanel:true},screen(1338,343)),
step(16,'Choose the local destination. This example uses the unlocked Encrypted Media folder.',{saveDestination:true},screen(1248,354)),
step(20,'Click Save to download the first image into that folder.',{savePanel:false,savedCount:1},screen(1340,530)),
step(24,'Download the MP4 to the same folder.',{saveFile:1,savePanel:true},screen(1338,409)),
step(28,'Click Save for the video.',{savePanel:false,savedCount:2},screen(1340,530)),
step(32,'Download the final JPG.',{saveFile:2,savePanel:true},screen(1338,475)),
step(36,'Save the last image alongside the first two files.',{savePanel:false,savedCount:3,sourcesSaved:true},screen(1340,530)),
step(40,'Open the local download folder in Finder.',{secureStage:'finder',desktopApp:'Finder'}),
step(44,'Rename the first image with the prefix 01.',{renameIndex:1},screen(1250,320)),
step(48,'Name the video 02 Motion.mp4.',{renameIndex:2},screen(1250,366)),
step(52,'Name the last image 03 Closing.jpg.',{renameIndex:3},screen(1250,412)),
step(56,'The files are ready in order. This encrypted-folder setup helps maintain data privacy in a professional environment.',{renameIndex:0,renamed:true}),
step(61,'The browser downloaded directly into this folder, with no extra Downloads copy in this example.'),
step(65,'Open EzySlides and select a playlist for this presentation.',{phase:'slides',desktopApp:'EzySlides'}),
step(69,'Open Add Files… to use the folder import method.',{menu:{x:280,y:270,title:'Add Files…',native:true,items:['Add Files…','Add Folder…']}},[379,246]),
step(72,'Choose Add Folder… and select the encrypted folder.',{menu:null,dialog:'folder',folderName:'Encrypted Media'},[520,329]),
step(76,'Click Open to import the numbered media.',{dialog:null,blank:false},[553,442]),
step(80,'Import creates local copies. Protect the EzySlides library with device or disk encryption too.'),
step(86,'Open Output in the Mac menu bar.',{menu:outputMenu},screen(358,197)),
step(89,'Choose Display to select the second screen.',{menu:displayMenu},screen(541,270)),
step(92,'Send the audience window to Audience Display.',{menu:null,destination:true},screen(262,312)),
step(97,'Open Output again to choose fullscreen.',{menu:outputMenu},screen(358,197)),
step(100,'Choose Enter Full Screen for the audience window.',{menu:null,fullscreen:true},screen(541,304)),
step(105,'Switch to the compact controller on the operator display.',{compact:true,compactCorner:true},[642,244]),
step(110,'Open Controller Options to enable the local view.',{menu:{x:184,y:365,title:'Controller Options',items:['Controller Always on Top','Show Local Monitor','Playlist Playback  ›']}},screen(291,531)),
step(113,'Choose Show Local Monitor. Keep it separate from the controller.',{menu:null,monitor:true},screen(427,450)),
step(118,'EzySlides is ready: compact controls here, fullscreen output on the second display.'),
step(122,'Open your meeting software from the Dock.',{phase:'meeting',meeting:true,desktopApp:'Meeting software'},screen(495,645)),
step(126,'Open the profile menu, then Settings.',{menu:{x:420,y:275,width:285,space:'desktop',native:true,items:['Settings']}},screen(687,250)),
step(130,'Open Meetings & webinars in Settings.',{menu:null,meetingSettings:true},screen(677,300)),
step(134,'For Meeting window view, choose Dual window.',{dualEnabled:true,front:'meeting'},screen(685,341)),
step(139,'Enable the option that shows you as the active speaker while talking.',{selfEnabled:true},screen(685,430)),
step(144,'Close Settings and return to the meeting.',{meetingSettings:false,front:'meeting'},screen(362,240)),
step(148,'Meeting controls stay on the operator display. Speaker view occupies the second display.'),
step(152,'When another participant talks, their video fills the second meeting window.',{speaker:'participant'}),
step(158,'When you talk, your video appears in the same place because the self-speaker option is enabled.',{speaker:'operator'}),
step(164,'Right-click EzySlides in the Dock to show its window list.',{menu:{x:218,y:508,width:360,space:'desktop',native:true,items:['EzySlides Presentation Output','EzySlides Controller']}},screen(315,645)),
step(168,'Select EzySlides Presentation Output to bring it in front of speaker view.',{menu:null,front:'slides',desktopApp:'EzySlides'},screen(550,533)),
step(173,'Press Play in the compact controller to show the first image.',{live:0},screen(121,531)),
step(178,'In the meeting controls, select Share.',{sharePicker:true,desktopApp:'Meeting software'},screen(674,429)),
step(184,'Under Application windows, select EzySlides Presentation Output on the audience display.',{shareSelected:true,shareTarget:'presentation-output'},screen(661,375)),
step(189,'Confirm Share to share only EzySlides Presentation Output with meeting participants.',{sharePicker:false,sharing:true},screen(672,563)),
step(195,'Participants and local viewers see the same slide. Use Next Slide to play the video.',{live:1,selected:1},screen(206,531)),
step(202,'Use Next Slide again. The local monitor follows the same output.',{live:2,selected:2},screen(206,531)),
step(210,'Select Stop share before returning the second screen to the meeting.',{sharing:false},screen(674,429)),
step(215,'Press Stop in EzySlides to return its audience output to standby.',{live:-1,desktopApp:'EzySlides'},screen(163,531)),
step(220,'Right-click the meeting software icon in the Dock. Both meeting windows are named Zoom Meeting.',{menu:{x:320,y:497,width:350,space:'desktop',native:true,dock:true,windowList:true,currentWindow:1,minimizedWindow:2,audienceWindow:0,items:['Zoom Meeting','Zoom Meeting','Zoom Workplace']}},screen(495,645)),
step(224,'Choose the Zoom Meeting window on the large audience display. Its position in the list can vary.',{menu:null,front:'meeting',desktopApp:'Meeting software'},screen(640,522)),
step(229,'Screen sharing has ended. The room is back to the meeting.'),
step(232,'Close the optional Local Monitor before cleanup.',{monitor:false},screen(442,505)),
step(236,'Return to the full editor to manage the library.',{phase:'cleanup',compact:false,desktopApp:'EzySlides'},screen(304,266)),
step(240,'Open the last slide’s ellipsis menu to remove that slide.',{menu:{x:480,y:300,title:'03 Closing.jpg',native:true,items:['Preview / Edit','Play This Slide','Rename Slide…','Duplicate Slide','Move Up','Move Down','Save Original Media…','Remove from Playlist…']}},[658,441]),
step(244,'Choose Remove from Playlist… for the selected slide.',{menu:null,confirm:'slide'},[720,563]),
step(249,'Review the selected slide before removing it. Other slides stay in the playlist.'),
step(254,'Confirm Remove Slide.',{confirm:null,removedSlide:true,order:[0,1],selected:0},screen(625,514)),
step(258,'Only the chosen slide was removed. The playlist and the two remaining slides are still available.'),
step(264,'Right-click the selected playlist name to open its actions.',{menu:{x:70,y:270,width:360,native:true,items:['New Playlist','Import Playlist…','Rename Playlist','Share Playlist…','Export Playlist…','Delete Playlist']}},[235,246]),
step(268,'Choose Delete Playlist for this presentation only.',{menu:null,confirm:'playlist'},[405,465]),
step(274,'Review the confirmation: only this playlist and its managed media will be removed.'),
step(279,'Confirm Delete Permanently for the demo playlist.',{confirm:null,deletedPlaylist:true,noSelection:true,empty:true,blank:true,libraryCount:1},screen(625,514)),
step(284,'Open the playlist picker. The other playlist is still available.',{menu:{x:70,y:270,width:360,native:true,items:['Other playlist','New Playlist…']}},[235,246]),
step(288,'Select the remaining playlist. Deleting one playlist did not remove the others.',{menu:null,noSelection:false,empty:false,blank:false,playlistName:'Other playlist',order:[0,1,2]},[405,295]),
step(294,'Open EzySlides in the menu bar, then Settings….',{menu:{x:55,y:211,width:280,space:'desktop',menuBar:'app',native:true,items:['Settings…']}},screen(144,197)),
step(298,'Open Settings to see the app-wide data controls.',{menu:null,dataSettings:'language'},screen(310,236)),
step(303,'Select the Data tab.',{dataSettings:'data'},screen(590,266)),
step(308,'Choose Erase All Data… to remove every playlist and its imported media.',{confirm:'all'},screen(365,491)),
step(313,'This also discards unsaved drafts and resets appearance. Review the confirmation.'),
step(317,'Confirm Erase All Data for this demonstration.',{confirm:null,dataSettings:null,erasedAll:true,empty:true,libraryCount:0},screen(625,514)),
step(323,'The whole EzySlides library is empty. Delete Playlist removed one; Erase All Data removed all.'),
step(329,'The app cleanup leaves original downloads and saved exports elsewhere. Next, remove the source downloads.'),
step(335,'Open the encrypted source folder again in Finder.',{phase:'source-cleanup',desktopApp:'Finder',sourceSelection:false}),
step(339,'Select the three source files. Only the demonstration files are selected.',{sourceSelection:true},screen(1190,333)),
step(343,'Right-click the selection to open Finder’s file actions.',{menu:{x:930,y:350,width:400,space:'desktop',native:true,items:['Open','Open With  ›','Move to Trash','Get Info']}},screen(1300,425)),
step(347,'Choose Move to Trash. The source folder becomes empty; the files are still recoverable in Trash.',{menu:null,sourcesSaved:false,trashed:true},screen(1300,443)),
step(353,'Open Trash from the Dock and review the three demonstration files.',{trashOpen:true},screen(620,645)),
step(358,'Choose Empty after checking that Trash contains only files you intend to remove.',{trashConfirm:true},screen(1348,279)),
step(363,'Review the warning: emptying Trash permanently removes these files from normal recovery.',{},null),
step(368,'Confirm Empty Trash for the simulated files.',{trashConfirm:false,trashed:false,trashEmptied:true},screen(1342,523)),
step(374,'Trash is empty. Saved exports, other copies, and backups need separate cleanup; this is not a secure disk wipe.')
]}
];
// Reuse the long tutorial's cleanup actions so both demonstrations stay in sync.
const conference=tutorials.find(t=>t.id==='professional');
const {caption:cleanupCaption,active:cleanupActive,...cleanupInitial}=sceneAt(conference,238);
const cleanupTimes=[[240,4],[244,8],[254,14],[258,18],[264,22],[268,26],[279,32],[284,36],[288,40],[294,44],[298,48],[303,52],[308,56],[317,62],[323,66],[329,70],[335,74],[339,78],[343,82],[347,86],[353,90],[358,94],[363,99],[368,104],[374,110]];
tutorials.push({id:'delete-data',title:'Delete slides, playlists, and data.',duration:116,professional:true,standalone:true,
 summary:'Remove one slide, delete a playlist, erase the app library, and clean up source files.',initial:cleanupInitial,
 chapters:[{at:0,title:'Remove Slide'},{at:22,title:'Delete Playlist'},{at:44,title:'Erase All Data'},{at:74,title:'Source files'}],
 steps:[step(0,'Choose what to remove. Each action has a different scope.'),...cleanupTimes.map(([sourceAt,at])=>({...conference.steps.find(e=>e.at===sourceAt),at}))]});
// Prefer the shared app ellipsis menu over platform menu bars.
for(const tutorial of tutorials){
 let shift=0;const adjusted=[];
 for(const original of tutorial.steps){
  const e={...original,sourceAt:original.at,at:original.at+shift,patch:{...original.patch}};
  if(e.drag)e.drag={...e.drag,start:e.drag.start+shift,end:e.drag.end+shift};
  const menu=e.patch.menu;
  if(menu?.title==='Output'&&!menu.windowList){
   const exit=menu.items.includes('Exit Full Screen');
   adjusted.push({...e,text:'Open the app window’s ellipsis menu.',patch:{menu:appMenu},pointer:[682,253]});
   shift+=3;e.at+=3;delete e.sourceAt;e.text='Choose Output from the app menu.';
   e.patch.menu=exit?{...outputMenu,items:outputMenu.items.map(label=>label==='Enter Full Screen'?'Exit Full Screen':label)}:outputMenu;e.pointer=[670,368];
  }else if(menu?.title==='Display')e.pointer=[410,431];
  else if(menu?.title==='Window Options')e.pointer=[410,499];
  else if(menu?.menuBar==='app'){
   e.text='Open the app window’s ellipsis menu to access Settings….';e.patch.menu=appMenu;e.pointer=[682,253];
  }else if(menu?.items.includes('Delete Playlist')){
   adjusted.push({...e,text:'Open the app window’s ellipsis menu.',patch:{menu:appMenu},pointer:[682,253]});
   shift+=3;e.at+=3;delete e.sourceAt;e.text='Choose Playlist from the app menu.';
   e.patch.menu={...menu,x:70,y:270,width:365,parent:appMenu,parentSelected:0};e.pointer=[670,300];
  }
  // Every selection uses the blank trailing area of its actual menu row.
  if(e.patch.menu===null){
   const before=original.text;
   if(e.patch.monitor===true)e.pointer=(tutorial.id==='professional')?screen(427,529):[410,397];
   if(e.patch.destination)e.pointer=[660,469];
   if(e.patch.fullscreen!==undefined)e.pointer=[410,465];
   if(e.patch.frameless!==undefined)e.pointer=[660,505];
   if(e.patch.dataSettings==='language')e.pointer=[670,402];
   if(e.patch.confirm==='playlist')e.pointer=[410,465];
  }
  if(e.patch.menu?.title==='Controller Options')e.patch.menu={...e.patch.menu,items:['Show Full Editor','Show Output','Controller Always on Top','Show Local Monitor']};
  if(e.patch.menu===null&&e.patch.monitor&&e.text.includes('Local Monitor')&&tutorial.id==='compact')e.pointer=[427,529];
  e.text=e.text.replace('Choose Output → Enter Full Screen.','Choose Enter Full Screen in the app’s Output menu.').replace('Open Output in the Mac menu bar.','Open the app’s Output menu.').replace('Open EzySlides in the menu bar, then Settings….','Open the app window’s ellipsis menu to access Settings….');
  adjusted.push(e);
 }
 tutorial.steps=adjusted;tutorial.duration+=shift;
 if(tutorial.chapters)for(const chapter of tutorial.chapters){
  const source=tutorial.steps.find(e=>e.sourceAt===chapter.at);if(source)chapter.at=source.at;
 }
}
export function timeFromSource(tutorial,time){
 const event=[...tutorial.steps].reverse().find(e=>e.sourceAt!==undefined&&e.sourceAt<=time);
 return event?event.at+time-event.sourceAt:time;
}
// Keep the clicked screen visible until the full click marker has finished.
for(const tutorial of tutorials.filter(t=>t.professional))for(const event of tutorial.steps){
 if(event.pointer||event.drag)event.delay=Math.max(event.delay,CLICK_HOLD_SECONDS+.15);
}
export function sceneAt(tutorial,time){
  const s={selected:0,live:-1,order:[0,1,2],...tutorial.initial};
  let active=tutorial.steps[0];
  for(const event of tutorial.steps){
    if(event.at>time)break;
    if(time>=event.at+(event.delay||0))Object.assign(s,event.patch);
    active=event;
  }
  const moving=tutorial.steps.find(e=>e.drag&&time>=e.drag.start&&time<e.at);
  return {...s,caption:(moving||active).text,active};
}
