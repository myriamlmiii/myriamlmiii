const test=require("node:test");
const assert=require("node:assert/strict");
const drive=import("../docs/robotics/drive.mjs");
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8);
test("straight and reverse",async()=>{
 const {pose}=await drive;
 for(const speed of [-1,0,1]){const r=pose(speed,speed,.4,3);close(r.x,3*speed);close(r.y,0);close(r.heading,0);}
});
test("opposing wheels turn in place",async()=>{
 const r=(await drive).pose(-.2,.2,.4,Math.PI);
 close(r.distance,0);close(r.heading,Math.PI);
});
test("a complete circle returns to the origin",async()=>{
 const r=(await drive).pose(.2,.6,.4,2*Math.PI);
 close(r.x,0);close(r.y,0);close(r.distance,.8*Math.PI);
});
test("one stopped wheel pivots about that wheel",async()=>{
 const {pose}=await drive;const r=pose(0,.4,.4,Math.PI/2);
 close(r.x,.2);close(r.y,.2);
 assert.throws(()=>pose(0,0,0,2),RangeError);
});
