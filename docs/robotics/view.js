import {pose} from "./drive.mjs";
const el=id=>document.getElementById(id);
const set=(id,attr,val)=>el(id).setAttribute(attr,val);
let id,t=0,v,scale,points,pixel,start;
function draw(){
 const q=pose(...v,t),[x,y]=pixel(q);
 set("robot","transform","translate("+x+","+y+") rotate("+(-q.heading*180/Math.PI)+")");
 set("travel","d","M"+points.slice(0,Math.floor(t*40)+1).join(" L")+" L"+x+","+y);
 el("status").textContent=t.toFixed(1)+" s · "+q.distance.toFixed(2)+" m travelled · "+q.omega.toFixed(2)+" rad/s";
}
function reset(){
 cancelAnimationFrame(id); id=null; t=0;
 v=["left","right","track"].map(i=>Number(el(i).value));
 ["l","r","w"].forEach((name,n)=>el(name).value=v[n].toFixed(2)+(n===2?" m":" m/s"));
 const q=Array.from({length:241},(_,i)=>pose(...v,i/40));
 const xs=q.map(a=>a.x),ys=q.map(a=>a.y);
 const mid=a=>(Math.max(...a)+Math.min(...a))/2;
 const dx=mid(xs),dy=mid(ys);
 scale=Math.min(195,420/Math.max(.1,Math.max(...xs)-Math.min(...xs)),254/Math.max(.1,Math.max(...ys)-Math.min(...ys)));
 pixel=a=>[260+scale*(a.x-dx),182-scale*(a.y-dy)];
 points=q.map(pixel);
 set("scale","d","M26 369v6h"+(.5*scale)+"v-6");
 set("origin","cx",points[0][0]);set("origin","cy",points[0][1]);
 set("ahead","d","M"+points.join(" L"));
 el("go").textContent="Run 6 seconds";el("state").textContent="Ready";draw();
}
function frame(now){
 t=Math.min(6,(now-start)/1000);draw();
 if(t<6)id=requestAnimationFrame(frame);
 else{id=null;el("go").textContent="Replay";el("state").textContent="Done"}
}
el("reset").onclick=reset;
el("go").onclick=()=>{
 if(id!=null){cancelAnimationFrame(id);id=null;el("go").textContent="Resume";el("state").textContent="Paused";return}
 if(t===6)t=0;
 start=performance.now()-1000*t;el("go").textContent="Pause";el("state").textContent="Running";id=requestAnimationFrame(frame);
};
document.querySelectorAll("input").forEach(x=>x.oninput=reset);
document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{[el("left").value,el("right").value]=b.dataset.v.split(",");reset()});
reset();
