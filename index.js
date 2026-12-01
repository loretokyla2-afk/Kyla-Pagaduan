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
