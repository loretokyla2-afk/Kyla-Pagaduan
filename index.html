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
body{margin:0;min-height:100vh;background:radial-gradient(circle at 15% 10%,#4a1d3b,#2a1220 55%);color:#ffe4ef;font-family:system-ui,sans-serif;padding:14px 14px 60px;position:relative;overflow-x:hidden}
.fl{position:fixed;z-index:0;pointer-events:none;opacity:.22}
main{position:relative;z-index:1;max-width:640px;margin:0 auto}
h1{font-family:Georgia,serif;font-size:24px;margin:10px 0 4px}
h2{font-family:Georgia,serif;margin:6px 0}
.sub{opacity:.75;margin-bottom:12px;font-size:14px}
nav{display:flex;gap:8px;overflow-x:auto;padding-bottom:10px}
nav button{white-space:nowrap;border:0;border-radius:20px;padding:10px 16px;background:#4a2040;color:#ffe4ef;font-size:15px}
nav button.on{background:#ff7eb6;color:#2a1220;font-weight:700}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
.card{background:#3a1a30cc;border:2px solid #6b2f5c;border-radius:20px;padding:22px 8px;text-align:center}
.card b{display:block;font-family:Georgia,serif;font-size:34px;color:#ff7eb6}
.box{background:#3a1a30dd;border:2px solid #6b2f5c;border-radius:16px;padding:14px;margin-top:14px}
input,select{width:100%;padding:12px;margin:6px 0;border-radius:10px;border:1px solid #6b2f5c;background:#2a1220;color:#ffe4ef;font-size:16px}
.add{width:100%;padding:12px;border:0;border-radius:10px;background:#ff7eb6;color:#2a1220;font-weight:700;font-size:16px;margin-top:6px}
.gh{width:100%;padding:10px;border:1px solid #ff7eb6;border-radius:10px;background:none;color:#ff7eb6;font-size:15px;margin-top:8px}
.row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid #6b2f5c}
.row span{flex:1}
.ed{border:0;background:#8a3f78;color:#fff;border-radius:8px;padding:8px 12px}
.del{border:0;background:#a02a4a;color:#fff;border-radius:8px;padding:8px 12px}
.empty{opacity:.6;padding:10px 0}
.err{color:#ffb3c9;min-height:20px;font-size:14px}
.top{display:flex;justify-content:space-between;align-items:center}
.top button{border:1px solid #ff7eb6;background:none;color:#ff7eb6;border-radius:10px;padding:8px 12px}
</style></head><body>
<div id="decor"></div>
<main id="root"></main>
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
var D={},cur="home",me=null,editId=null,mode="login";
function flower(s,c){var p="";for(var i=0;i<8;i++)p+='<ellipse cx="0" cy="-26" rx="13" ry="28" fill="'+c+'" transform="rotate('+(i*45)+')"/>';
 return '<svg width="'+s+'" height="'+s+'" viewBox="-60 -60 120 120">'+p+'<circle r="14" fill="#f5c542"/></svg>'}
document.getElementById("decor").innerHTML=
 '<div class="fl" style="top:-40px;right:-50px">'+flower(220,"#ff7eb6")+'</div>'+
 '<div class="fl" style="bottom:-60px;left:-60px">'+flower(260,"#d86bd0")+'</div>'+
 '<div class="fl" style="top:45%;right:-70px">'+flower(160,"#ffb3d1")+'</div>';
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nm(t,id){var r=(D[t]||[]).find(function(x){return x.rid==id});return r?r.name:"#"+id}
async function api(u,m,b){var r=await fetch(u,{method:m||"GET",headers:{"Content-Type":"application/json"},body:b?JSON.stringify(b):undefined});
 var j=await r.json().catch(function(){return{}});j._ok=r.ok;return j}
async function init(){var j=await api("/api/me");if(j._ok){me=j;await load()}else{me=null;draw()}}
async function load(){for(var t in S){var r=await api("/api/"+t);D[t]=Array.isArray(r)?r:[]}draw()}
function go(v){cur=v;editId=null;draw()}
function title(){return '<div style="font-size:28px">🌸</div><h1>School Information and Management System</h1>'}
function authView(){
 var su=mode=="signup";
 return title()+'<div class="box"><h2>'+(su?"Sign up":"Log in")+'</h2>'+
 (su?'<input id="a_name" placeholder="Full name">':'')+
 '<input id="a_user" placeholder="Username" autocapitalize="none">'+
 '<input id="a_pass" type="password" placeholder="Password (4+ characters)">'+
 '<div class="err" id="err"></div>'+
 '<button class="add" onclick="auth()">'+(su?"Create account":"Log in")+'</button>'+
 '<button class="gh" onclick="mode=\\''+(su?"login":"signup")+'\\';draw()">'+(su?"Naa nay account? Log in":"Wala pay account? Sign up")+'</button></div>';
}
async function auth(){
 var b={username:document.getElementById("a_user").value,password:document.getElementById("a_pass").value};
 if(mode=="signup")b.name=document.getElementById("a_name").value;
 var j=await api("/api/"+mode,"POST",b);
 if(!j._ok){document.getElementById("err").textContent=j.error||"Error";return}
 init()
}
async function logout(){await api("/api/logout","POST");me=null;draw()}
function draw(){
 var root=document.getElementById("root");
 if(!me){root.innerHTML=authView();return}
 var h='<div class="top">'+title().replace('<div style="font-size:28px">🌸</div>','')+'<button onclick="logout()">Logout</button></div>';
 h+='<div class="sub">Welcome, '+esc(me.name)+' 🌸</div><nav>';
 h+='<button class="'+(cur=="home"?"on":"")+'" data-v="home" onclick="go(this.dataset.v)">Home</button>';
 for(var t in S)h+='<button class="'+(cur==t?"on":"")+'" data-v="'+t+'" onclick="go(this.dataset.v)">'+S[t].l+'</button>';
 h+='</nav>';
 if(cur=="home"){
  h+='<div class="grid">';
  for(var t in S)h+='<div class="card" data-v="'+t+'" onclick="go(this.dataset.v)"><b>'+(D[t]||[]).length+'</b>'+S[t].l+'</div>';
  h+='</div>';
 }else{
  var s=S[cur],cr=editId?(D[cur].find(function(x){return x.rid==editId})||{}):{};
  h+='<div class="box"><b>'+(editId?"Update ":"Add ")+s.l+'</b>';
  s.f.forEach(function(f){
   var v=cr[f[0]]==null?"":cr[f[0]];
   if(f[2]=="num")h+='<input id="f_'+f[0]+'" type="number" step="0.01" placeholder="'+f[1]+'" value="'+esc(v)+'">';
   else if(f[2]){h+='<select id="f_'+f[0]+'"><option value="">Select '+f[1]+'</option>';
    (D[f[2]]||[]).forEach(function(o){h+='<option value="'+o.rid+'"'+(o.rid==v?" selected":"")+'>'+esc(o.name)+'</option>'});h+='</select>'}
   else h+='<input id="f_'+f[0]+'" placeholder="'+f[1]+'" value="'+esc(v)+'">';
  });
  h+='<button class="add" onclick="save()">'+(editId?"Update":"Save")+'</button>';
  if(editId)h+='<button class="gh" onclick="editId=null;draw()">Cancel</button>';
  h+='</div><div class="box">';
  var rows=D[cur]||[];
  if(!rows.length)h+='<div class="empty">Walay data pa.</div>';
  rows.forEach(function(r){
   var txt=s.f.map(function(f){return f[2]&&f[2]!="num"?esc(nm(f[2],r[f[0]])):esc(r[f[0]])}).join(" • ");
   h+='<div class="row"><span>'+txt+'</span><button class="ed" onclick="edit('+r.rid+')">Edit</button><button class="del" onclick="del('+r.rid+')">Delete</button></div>';
  });
  h+='</div>';
 }
 root.innerHTML=h;
}
function edit(id){editId=id;draw();window.scrollTo(0,0)}
async function save(){
 var b={},ok=true;
 S[cur].f.forEach(function(f){var v=document.getElementById("f_"+f[0]).value;if(v==="")ok=false;b[f[0]]=v});
 if(!ok){alert("Pun-a tanan.");return}
 await api(editId?"/api/"+cur+"/"+editId:"/api/"+cur,editId?"PUT":"POST",b);
 editId=null;load()
}
async function del(id){
 if(!confirm("I-delete ni?"))return;
 await api("/api/"+cur+"/"+id,"DELETE");
 load()
}
init();
</script></body></html>`;

async function hash(pw, salt) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + pw));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const rand = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
const json = (o, status = 200, headers = {}) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", ...headers } });
const cookie = (v, age) => `sid=${v}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${age}`;

async function startSession(env, userId) {
  const token = rand() + rand();
  await env.DB.prepare("INSERT INTO sessions (token, user_id) VALUES (?, ?)").bind(token, userId).run();
  return token;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts[0] !== "api") {
      return new Response(PAGE, { headers: { "content-type": "text/html;charset=utf-8" } });
    }
    const a = parts[1];
    const sid = (request.headers.get("cookie") || "").match(/sid=([a-f0-9]+)/)?.[1];

    try {
      if (a === "signup" && request.method === "POST") {
        const b = await request.json();
        const username = String(b.username || "").trim().toLowerCase();
        const name = String(b.name || "").trim();
        const password = String(b.password || "");
        if (!username || !name || password.length < 4) return json({ error: "Pun-a tanan. Password 4+ ka letra." }, 400);
        const ex = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username).first();
        if (ex) return json({ error: "Gigamit na ang username." }, 400);
        const salt = rand();
        const r = await env.DB.prepare("INSERT INTO users (username, name, salt, password_hash) VALUES (?, ?, ?, ?)")
          .bind(username, name, salt, await hash(password, salt)).run();
        const token = await startSession(env, r.meta.last_row_id);
        return json({ ok: true }, 200, { "set-cookie": cookie(token, 604800) });
      }
      if (a === "login" && request.method === "POST") {
        const b = await request.json();
        const u = await env.DB.prepare("SELECT * FROM users WHERE username = ?")
          .bind(String(b.username || "").trim().toLowerCase()).first();
        if (!u || (await hash(String(b.password || ""), u.salt)) !== u.password_hash)
          return json({ error: "Sayop ang username o password." }, 401);
        const token = await startSession(env, u.id);
        return json({ ok: true }, 200, { "set-cookie": cookie(token, 604800) });
      }
      if (a === "logout") {
        if (sid) await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(sid).run();
        return json({ ok: true }, 200, { "set-cookie": cookie("", 0) });
      }

      const user = sid
        ? await env.DB.prepare("SELECT u.id, u.name, u.username FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?").bind(sid).first()
        : null;
      if (!user) return json({ error: "Login una." }, 401);
      if (a === "me") return json(user);

      if (!COLS[a]) return json({ error: "not found" }, 404);
      const cols = COLS[a];
      const id = parts[2];

      if (request.method === "GET") {
        const { results } = await env.DB.prepare(`SELECT rowid AS rid, * FROM ${a} ORDER BY rowid DESC`).all();
        return json(results);
      }
      const b = request.method === "DELETE" ? {} : await request.json();
      if (request.method === "POST") {
        await env.DB.prepare(`INSERT INTO ${a} (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`)
          .bind(...cols.map((c) => b[c])).run();
        return json({ ok: true });
      }
      if (request.method === "PUT") {
        await env.DB.prepare(`UPDATE ${a} SET ${cols.map((c) => c + " = ?").join(", ")} WHERE rowid = ?`)
          .bind(...cols.map((c) => b[c]), id).run();
        return json({ ok: true });
      }
      if (request.method === "DELETE") {
        await env.DB.prepare(`DELETE FROM ${a} WHERE rowid = ?`).bind(id).run();
        return json({ ok: true });
      }
    } catch (e) {
      return json({ error: String(e) }, 500);
    }
    return json({ error: "Method not allowed" }, 405);
  },
};
