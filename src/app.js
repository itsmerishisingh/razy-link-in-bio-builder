(function(){var L=window.LinkBioLogic,$=function(id){return document.getElementById(id)};
var state={name:"",handle:"",bio:"",theme:"paper",links:[{label:"Portfolio",url:""},{label:"Instagram",url:""},{label:"YouTube",url:""}]};
try{var saved=JSON.parse(localStorage.getItem("razy-link-bio")||"null");if(saved&&saved.links)state=saved;}catch(e){}
function esc(s){return L.escapeHtml(s)}
function renderLinks(){$("links").innerHTML=state.links.map(function(l,i){
 return '<div class="row"><input data-i="'+i+'" data-k="label" placeholder="Label" value="'+esc(l.label)+'"><input data-i="'+i+'" data-k="url" placeholder="example.com" value="'+esc(l.url)+'"><button class="secondary small" data-del="'+i+'" type="button" aria-label="Remove link">×</button></div>'}).join("");
 document.querySelectorAll("#links input").forEach(function(el){el.addEventListener("input",function(){state.links[+el.dataset.i][el.dataset.k]=el.value;update(false)})});
 document.querySelectorAll("[data-del]").forEach(function(el){el.addEventListener("click",function(){state.links.splice(+el.dataset.del,1);update(true)})});}
function update(rebuild){state.name=$("name").value;state.handle=$("handle").value;state.bio=$("bio").value;state.theme=$("theme").value;
 if(rebuild)renderLinks();
 try{localStorage.setItem("razy-link-bio",JSON.stringify(state))}catch(e){}
 var c=L.completeness(state);$("score").textContent=c.score+"%";$("bar").style.width=c.score+"%";
 $("missing").textContent=c.missing.length?"Still missing: "+c.missing.join(", ")+".":"Ready to download.";
 var t=L.THEMES[state.theme]||L.THEMES.paper,links=L.cleanLinks(state.links);
 var initials=(state.name||"Your Name").split(/\s+/).slice(0,2).map(function(w){return w[0]||""}).join("").toUpperCase();
 $("preview").style.background=t.bg;$("preview").style.color=t.ink;
 $("preview").innerHTML='<div class="avatar" style="background:'+t.card+'">'+esc(initials)+'</div><h2>'+esc(state.name||"Your Name")+'</h2>'+
 (state.handle?'<p class="muted">@'+esc(state.handle.replace(/^@/,''))+'</p>':'')+(state.bio?'<p>'+esc(state.bio)+'</p>':'')+
 (links.length?links.map(function(l){return '<a class="plink" style="background:'+t.card+'" href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer">'+esc(l.label)+'</a>'}).join(""):'<p class="muted">Add valid links to see them here.</p>');}
["name","handle","bio","theme"].forEach(function(id){$(id).addEventListener("input",function(){update(false)});$(id).addEventListener("change",function(){update(false)})});
$("add").onclick=function(){state.links.push({label:"",url:""});update(true)};
$("sample").onclick=function(){state={name:"Rishi Singh",handle:"itsmerishisingh",bio:"Full Stack Developer | Product & Brand Designer, building RAZY.",theme:"paper",links:[{label:"My Portfolio",url:"www.razy.dpdns.org"},{label:"Instagram",url:"instagram.com/razyofficiall"},{label:"GitHub",url:"github.com/itsmerishisingh"}]};
 $("name").value=state.name;$("handle").value=state.handle;$("bio").value=state.bio;$("theme").value=state.theme;update(true)};
$("download").onclick=function(){var blob=new Blob([L.generateHtml(state)],{type:"text/html"}),a=document.createElement("a");
 a.href=URL.createObjectURL(blob);a.download=L.slugify(state.name)+"-links.html";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},500);
 $("status").textContent="Downloaded "+a.download+" — host it on GitHub Pages, Netlify or Vercel."};
$("copy").onclick=function(){navigator.clipboard.writeText(L.generateHtml(state)).then(function(){$("status").textContent="HTML copied."},function(){$("status").textContent="Copy failed — use Download instead."})};
$("name").value=state.name||"";$("handle").value=state.handle||"";$("bio").value=state.bio||"";$("theme").value=state.theme||"paper";update(true);})();
