export const TRAVEL_SECONDS = 0.28;
export const PRE_CLICK_PAUSE_SECONDS = 1;
export const CLICK_HOLD_SECONDS = 1.65;
export const CLICK_INDICATOR = { radius:9, clearRadius:4.5, fillOpacity:0.18, outlineOpacity:0.5 };
export const smooth = x => { const t=Math.max(0,Math.min(1,x)); return t*t*(3-2*t); };
export const mixPoint = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*smooth(t));
export function pointerAt(tutorial,time,map=p=>p.slice(0,2)){
  let point=map([90,630]),click=false,age=Infinity;
  for(const event of tutorial.steps){
    const target=event.drag?event.drag.to:event.pointer;
    if(target&&event.at<=time){point=map(target);age=time-event.at;click=age<CLICK_HOLD_SECONDS;}
  }
  for(const event of tutorial.steps){
    if(!event.pointer&&!event.drag)continue;
    const clickAt=event.drag?event.drag.start:event.at;
    const target=map(event.drag?event.drag.from:event.pointer);
    const arriveAt=clickAt-PRE_CLICK_PAUSE_SECONDS;
    const travelAt=arriveAt-TRAVEL_SECONDS;
    if(event.drag&&time>=event.drag.start&&time<=event.drag.end){
      const d=event.drag;
      return {point:mixPoint(map(d.from),map(d.to),(time-d.start)/(d.end-d.start)),click:true,dragging:true,hovering:false,age:0};
    }
    if(time>=travelAt&&time<arriveAt)return {point:mixPoint(point,target,(time-travelAt)/TRAVEL_SECONDS),click:false,dragging:false,hovering:false,age:Infinity};
    if(time>=arriveAt&&time<clickAt)return {point:target,click:false,dragging:false,hovering:true,age:Infinity};
  }
  return {point,click,dragging:false,hovering:false,age};
}

export const clickIndicatorRgb=pixels=>pixels.filter(([r,g,b])=>r>100&&r>g*1.4&&r>b*1.4).length>=Math.ceil(pixels.length/2)?'128,128,128':'214,77,70';
