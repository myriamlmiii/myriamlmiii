const el=id=>document.getElementById(id);
const data=JSON.parse(document.getElementById("example").textContent);
const kinds={action:"Action agent",review:"Review agent",question:"Question agent",decision:"Decision agent"};
const why={review:"A conditional offer needs confirmation. Nobody is assigned this task.",question:"A question can suggest work without assigning it. Check the discussion before treating it as resolved.",decision:"The speaker explicitly recorded a group decision. Verify the wording before sharing."};
let current=0;
function show(i){
 current=i;
 const t=data.turns[i], a=data.items.find(x=>x.cue===t.id);
 el("kind").textContent=kinds[a.kind]+" · Draft";
 el("title").textContent=a.kind==="review"?"Hold for human review":a.text;
 el("why").textContent=a.kind==="action"?"Owner: "+a.owner+" · Due: "+(a.due||"unspecified")+". The speaker made a first-person commitment.":why[a.kind];
 el("quote").textContent=t.quote;
 el("source").textContent=t.speaker+" · "+t.start.slice(3,8);
 [...el("list").children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
}
data.turns.forEach((t,i)=>{
 const b=document.createElement("button"), name=document.createElement("b");
 b.className="turn"; name.textContent=t.start.slice(3,8)+"  "+t.speaker;
 b.append(name,document.createTextNode(t.quote));
 b.onclick=()=>{show(i);if(innerWidth<=780) el("result").scrollIntoView({block:"nearest"})};
 el("list").append(b);
});
el("next").onclick=()=>show((current+1)%data.turns.length);show(4);
