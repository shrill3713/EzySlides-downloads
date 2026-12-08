export const AUDIENCE_DISPLAY={x:771,y:183,w:767,h:488};
import {sceneAt} from './tutorials.js';
import {smooth} from './motion.js';
// All coordinates use the renderer's 1600 × 900 logical canvas.
export function layoutAt(tutorial,time){
  const s=sceneAt(tutorial,time);
  const single=['new-playlist','add-media','sort-slides'].includes(tutorial.id)||(tutorial.professional&&['tools','media','source-cleanup'].includes(s.phase));
  const editorScale=single?1.04:((tutorial.id==='two-displays'||tutorial.professional)||(s.monitor&&!s.compact))?0.75:1;
  const editorOrigin=single?[tutorial.id==='add-media'?72:452,225]:[62,225];
  let controller=s.compact?{x:s.compactCorner?82:184,y:s.compactCorner?225:259,w:236,h:340}:{x:editorOrigin[0],y:editorOrigin[1],w:650*editorScale,h:410*editorScale};
  const movingController=tutorial.steps.find(e=>e.drag&&e.at===9&&tutorial.id==='compact'&&time>=e.drag.start&&time<e.at);
  if(movingController){const a=smooth((time-movingController.drag.start)/(movingController.at-movingController.drag.start));controller={x:184-102*a,y:259-34*a,w:236,h:340};}
  let monitor=null;
  if(s.monitor){
    monitor=s.compact?{x:s.monitorMoved?425:345,y:s.monitorMoved?395:360,w:s.monitorLarge?280:180,h:s.monitorLarge?188:132}:{x:480,y:550,w:220,h:112};
    if(tutorial.professional&&s.compact)monitor={x:425,y:490,w:280,h:120};
    const drag=tutorial.steps.find(e=>e.drag&&e.at>time&&e.drag.start<=time);
    if(drag&&tutorial.id==='compact'){
      const a=smooth((time-drag.drag.start)/(drag.at-drag.drag.start));
      if(drag.at===23){monitor.x=345+80*a;monitor.y=360+35*a;}
      if(drag.at===29){monitor.w=180+100*a;monitor.h=132+56*a;}
    }
  }
  return {controller,monitor,editorScale,editorOrigin,single};
}
export function overlaps(a,b,padding=0){return a.x-padding<b.x+b.w&&a.x+a.w+padding>b.x&&a.y-padding<b.y+b.h&&a.y+a.h+padding>b.y;}

export function pointOnCanvas(layout,point,compact=false){
  if(point[2]==='desktop'||compact||(layout.single&&point[0]>800))return point.slice(0,2);
  return [layout.editorOrigin[0]+(point[0]-62)*layout.editorScale,layout.editorOrigin[1]+(point[1]-198)*layout.editorScale];
}
