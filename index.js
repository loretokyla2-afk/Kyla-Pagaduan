 const COLS = {
  students: ["name"], parents: ["name"],
  student_parents: ["student_id", "parent_id"],
  departments: ["name"], classrooms: ["name"], teachers: ["name"], subjects: ["name"],
  enrollments: ["student_id", "subject_id"],
  grades: ["student_id", "subject_id", "grade"],
};

const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>School Information and Management System</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#2a1220;color:#ffe4ef;font-family:system-ui,sans-serif;padding:14px 14px 60px}
h1{font-family:Georgia,serif;font-size:24px;margin:16px 0 4px}
.sub{opacity:.7;margin-bottom:14px;font-size:14px}
nav{display:flex;gap:8px;overflow-x:auto;padding-bottom:10px}
nav button{white-space:nowrap;border:0;border-radius:20px;padding:10px 16px;background:#4a2040;color:#ffe4ef;font-size:15px}
nav button.on{background:#ff7eb6;color:#2a1220;font-weight:700}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
.card{background:#3a1a30;border:2px solid #6b2f5c;border-radius:20px;padding:22px 8px;text-align:center}
.card b{display:block;font-family:Georgia,serif;font-size:34px;color:#ff7eb6}
.box{background:#3a1a30;border:2px solid #6b2f5c;border-radius:16px;padding:14px;margin-top:14px}
input,select{width:100%;padding:12px;margin:6px 0;border-radius:10px;border:1px solid #6b2f5c;background:#2a1220;color:#ffe4ef;font-size:16px}
.add{width:100%;padding:12px;border:0;border-radius:10px;background:#ff7eb6;color:#2a1220;font-weight:700;font-size:16px;margin-top:6px}
.row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #6b2f5c}
.del{border:0;background:#7a2a4a;color:#fff;border-radius:8px;padding:8px 12px}
.empty{opacity:.6;padding:10px 0}
</style></head><body>
<div style="font-size:30px">🌸</div>
<h1>School Information and Management System</h1>
<div class="sub">Welcome, Kyla L. Pagaduan 🌸</div>
<nav id="nav"></nav>
<div id="app"></div>
<script>
var S={
 students:{l:"Student",f:[["name","Name"]]},
 parents:{l:"Parent",f:[["name","Name"]]},
 student_parents:{l:"Student Parents",f:[["student_id","Student","students"],["parent_id","Parent","parents"]]},
 departments:{l:"Department",f:[["name","Name"]]},
 classrooms:{l:"Classroom",f:[["name","Name"]]},
 teachers:{l:"Teacher",f:[["name","Name"]]},
 subjects:{l:"Subject",f:[["name","Name"]]},
 enrollments:{l:"Enrollment",f:[["student_id","Student","students"],["subject_id","Subject","subjects"]]},
 grades:{l:"Grades",f:[["student_id","Student","students"],["subject_id","Subject","subjects"],["grade","Grade","num"]]}
};
var D={},cur="home";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nm(t,id){var r=(D[t]||[]).find(function(x){return x.rid==id});return r?r.name:"#"+id}
async function load(){
 for(var t in S){var r=await fetch("/api/"+t);D[t]=r.ok?await r.json():[]}
 draw()
}
function go(v){cur=v;draw()}
function draw(){
 var n='<button class="'+(cur=="home"?"on":"")+'" onclick="go(\\'home\\')">Home</button>';
 for(var t in S)n+='<button class="'+(cur==t?"on":"")+'" onclick="go(\\''+t+'\\')">'+S[t].l+'</button>';
 document.getElementById("nav").innerHTML=n;
 var h="";
 if(cur=="home"){
  h='<div class="grid">';
  for(var t in S)h+='<div class="card" onclick="go(\\''+t+'\\')"><b>'+(D[t]||[]).length+'</b>'+S[t].l+'</div>';
  h+='</div>';
 }else{
  var s=S[cur];
  h='<div class="box"><b>Add '+s.l+'</b>';
  s.f.forEach(function(f){
   if(f[2]=="num")h+='<input id="f_'+f[0]+'" type="number" step="0.01" placeholder="'+f[1]+'">';
   else if(f[2]){h+='<select id="f_'+f[0]+'"><option value="">Select '+f[1]+'</option>';
    (D[f[2]]||[]).forEach(function(o){h+='<option value="'+o.rid+'">'+esc(o.name)+'</option>'});h+='</select>'}
   else h+='<input id="f_'+f[0]+'" placeholder="'+f[1]+'">';
  });
  h+='<button class="add" onclick="save()">Save</button></div><div class="box">';
  var rows=D[cur]||[];
  if(!rows.length)h+='<div class="empty">Walay data pa.</div>';
  rows.forEach(function(r){
   var txt=s.f.map(function(f){return f[2]&&f[2]!="num"?nm(f[2],r[f[0]]):esc(r[f[0]])}).join(" • ");
   h+='<div class="row"><span>'+txt+'</span><button class="del" onclick="del('+r.rid+')">Delete</button></div>';
  });
  h+='</div>';
 }
 document.getElementById("app").innerHTML=h;
}
async function save(){
 var b={},ok=true;
 S[cur].f.forEach(function(f){
  var el=document.getElementById("f_"+f[0]);
  var v=el?el.value.trim():"";
  if(v==="")ok=false;
  b[f[0]]=v
 });
 if(!ok){alert("Pun-a tanan.");return}
 var r=await fetch("/api/"+cur,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});
 if(!r.ok){var e=await r.text();alert("Error: "+e);return}
 await load()
}
async function del(id){
 if(!confirm("I-delete?"))return;
 await fetch("/api/"+cur+"/"+id,{method:"DELETE"});
 load()
}
load();
</script></body></html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts[0] !== "api") {
      return new Response(PAGE, { headers: { "content-type": "text/html;charset=utf-8" } });
    }
    const t = parts[1];
    if (!COLS[t]) return Response.json({ error: "not found" }, { status: 404 });
    try {
      if (request.method === "GET") {
        const { results } = await env.DB.prepare(
          `SELECT rowid AS rid, * FROM ${t} ORDER BY rowid DESC`
        ).all();
        return Response.json(results);
      }
      if (request.method === "POST") {
        const b = await request.json();
        const cols = COLS[t];
        const q = `INSERT INTO ${t} (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`;
        await env.DB.prepare(q).bind(...cols.map((c) => b[c])).run();
        return Response.json({ ok: true });
      }
      if (request.method === "DELETE") {
        await env.DB.prepare(`DELETE FROM ${t} WHERE rowid = ?`).bind(parts[2]).run();
        return Response.json({ ok: true });
      }
    } catch (e) {
      return Response.json({ error: String(e) }, { status: 500 });
    }
    return new Response("Method not allowed", { status: 405 });
  },
};
