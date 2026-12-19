const $=s=>document.querySelector(s);
const rupiah=n=>"Rp"+Math.round(n||0).toLocaleString("id-ID");
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$("#nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));

let players=[],announcements=[],historyItems=[];
async function loadPublicData(){
 if(!db){$("#playerMeta").textContent="Supabase belum dikonfigurasi. Database masih kosong.";return}
 try{
  const [p,a,h]=await Promise.all([db.from("players").select("id,name,description").order("name"),db.from("announcements").select("id,title,body,category,published_at").order("published_at",{ascending:false}),db.from("history").select("id,year,title,description,photo_url,created_at").order("year",{ascending:true})]);
  if(p.error||a.error||h.error)throw(p.error||a.error||h.error);
  players=p.data||[];announcements=a.data||[];historyItems=h.data||[];
  $("#playerMeta").textContent=`${players.length} PLAYER TERDAFTAR`;
  renderPlayers();renderAnnouncements();renderHistory();
 }catch(e){toast("Gagal memuat data: "+e.message);$("#playerMeta").textContent="Database belum bisa diakses."}
}
function renderPlayers(q=""){
 const list=players.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()));
 $("#playerMeta").textContent=`${list.length} HASIL DITEMUKAN`;
 $("#playerResults").innerHTML=list.length?list.map(p=>`<article class="player-card"><h3>${esc(p.name)}</h3><p>${esc(p.description||"Informasi belum ditambahkan.")}</p></article>`).join(""):`<div class="empty-state">${q?"PLAYER NOT FOUND":"DATABASE KOSONG"}<small>${q?"Coba periksa ejaan nama player.":"Data player akan muncul setelah admin menambahkannya."}</small></div>`;
}
$("#playerSearch").addEventListener("input",e=>renderPlayers(e.target.value.trim()));
$("#searchBtn").addEventListener("click",()=>renderPlayers($("#playerSearch").value.trim()));
$("#clearSearch").addEventListener("click",()=>{$("#playerSearch").value="";renderPlayers();});
function renderAnnouncements(){
 $("#announcementList").innerHTML=announcements.length?announcements.map(a=>`<article class="content-card"><div class="meta">${esc(a.category||"INFO")} · ${dateFmt(a.published_at)}</div><h3>${esc(a.title)}</h3><p>${esc((a.body||"").slice(0,115))}${(a.body||"").length>115?"…":""}</p><button data-id="${a.id}" class="view-ann">VIEW MORE ↗</button></article>`).join(""):`<div class="empty-state">BELUM ADA PENGUMUMAN<small>Pengumuman terbaru akan tampil di sini.</small></div>`;
 document.querySelectorAll(".view-ann").forEach(b=>b.onclick=()=>{const a=announcements.find(x=>x.id===b.dataset.id);$("#modalCategory").textContent=a.category||"INFO";$("#modalTitle").textContent=a.title;$("#modalBody").textContent=a.body;$("#modalDate").textContent=dateFmt(a.published_at);$("#detailModal").classList.add("show")});
}
function renderHistory(){
 if(!historyItems.length)return;
 $("#historyList").innerHTML=historyItems.map(h=>`<article class="timeline-item"><span class="timeline-year">${esc(h.year)}</span><div class="timeline-card"><span class="event-chip">COMMUNITY HISTORY</span><h3>${esc(h.title)}</h3><p>${esc(h.description||"")}</p>${h.photo_url?`<img src="${attr(h.photo_url)}" alt="Dokumentasi ${attr(h.title)}" loading="lazy">`:""}</div></article>`).join("");
}
function dateFmt(d){return d?new Date(d).toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}):"Tanggal belum diatur"}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}function attr(s){return esc(s)}
$("#amount").addEventListener("input",updateCalc);
function updateCalc(){let n=Number($("#amount").value.replace(/[^\d]/g,""))||0;$("#outAmount").textContent=rupiah(n);$("#outFee").textContent=rupiah(n*.1);$("#outTotal").textContent=rupiah(n*1.1)}
$("#resetCalc").onclick=()=>{$("#amount").value="";updateCalc();toast("Kalkulator di-reset")};
$("#modalClose").onclick=()=>$("#detailModal").classList.remove("show");
$("#detailModal").onclick=e=>{if(e.target.id==="detailModal")$("#detailModal").classList.remove("show")};
loadPublicData();updateCalc();
