// Native menu-bar coordinates are in display space, independent of app windows.
export const MAC_MENU_BAR={x:43,y:183,h:28};
// Shared app-window ellipsis menus. The Mac menu bar is decorative only.
export const appMenu={title:'App Menu',x:455,y:275,width:250,native:true,items:['Playlist  ›','View  ›','Output  ›','Settings…']};
export const outputMenu={title:'Output',x:70,y:270,width:365,native:true,items:['Standby Screen Settings…','Playlist Playback  ›','Show Output','Show Local Monitor','Display  ›','Enter Full Screen','Window Options  ›'],parent:appMenu,parentSelected:2};
export const displayMenu={title:'Display',x:435,y:410,width:250,native:true,items:['Built-in Display','Audience Display'],parent:outputMenu,parentSelected:4};
export const windowOptionsMenu={title:'Window Options',x:435,y:480,width:250,native:true,items:['Frameless','Local Monitor Always on Top'],parent:outputMenu,parentSelected:6};
export const desktopPoint=(x,y)=>[x,y,'desktop'];
export function menuRows(menu){const header=menu.native?8:45;return menu.items.map((label,index)=>({label,index,x:menu.x+5,y:menu.y+header+index*34,w:(menu.width||275)-10,h:34}));}
