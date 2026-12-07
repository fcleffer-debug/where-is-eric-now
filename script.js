const mapEvents = {
  1:{title:"WHERE'S ERIC",desc:"South Carolina / Georgia state line. A quiet road trip becomes a matter of public interest. The first tracking anomaly is detected.",status:"ARCHIVED / SIGNAL ACQUIRED"},
  2:{title:"TO SAUCE & SURVEIL",desc:"Alabama. Vance-Guard closes in. Deputy Calloway notices the Airstream. The situation becomes considerably less relaxing.",status:"ARCHIVED / PURSUIT ACTIVE"},
  3:{title:"FREQUENCY & FOLLICLES",desc:"Noxubee Wildlife Refuge. A cast-iron skillet enters the signal-disruption theory. Sparky Higgins is added to the record.",status:"ARCHIVED / SIGNAL JAMMED"},
  4:{title:"ESCAPE FROM ALLIGATOR ALCATRAZ",desc:"Tybee Island, Georgia, and a Louisiana detour. Benicio acquires a Buick Roadmaster. The factions converge on an empty levee.",status:"ARCHIVED / SUBJECT NOT FOUND"},
  5:{title:"THE BAYOU BLACKOUT",desc:"Bayou Teche / Atchafalaya Parish, Louisiana. Benicio and Calloway compare notes. The levee is quiet. Suspiciously quiet.",status:"OPEN / SIGNAL LOST"}
};
document.querySelectorAll(".map-point").forEach(point=>{
  const select=()=>{const n=point.dataset.point;document.querySelectorAll(".map-point").forEach(p=>p.classList.toggle("active",p===point));const e=mapEvents[n];document.getElementById("mapNumber").textContent=String(n).padStart(2,"0")+" / 05";document.getElementById("mapTitle").textContent=e.title;document.getElementById("mapDescription").textContent=e.desc;document.getElementById("mapStatus").textContent=e.status;};
  point.addEventListener("click",select);point.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select();}});
});
const dossiers={
 guard:["F-01","VANCE-GUARD","A highly motivated support network whose methods include coordinated travel, conspicuous neon-pink sunhats, and megaphone-based communications. Brenda is believed to be in charge. Brenda denies nothing.","KNOWN EQUIPMENT: PINK SUNHATS / MEGAPHONE / UNLIMITED DETERMINATION"],
 news:["F-02","NEWS 4","A mobile broadcast operation led by Veronica Vane. If a camera can be pointed at the Airstream, it will be. A helicopter may be involved. Ratings are presumed to be at stake.","KNOWN EQUIPMENT: LIVE TRUCK / HELICOPTER / BREAKING-NEWS GRAPHIC"],
 badge:["F-03","THE BADGE","Deputy Calloway has observed the Airstream and developed a professional interest that appears to extend well beyond the original jurisdiction. Paperwork status: unclear.","KNOWN EQUIPMENT: BADGE / NOTEBOOK / INTERSTATE CONFUSION"],
 method:["F-04","THE METHOD","An operative whose commitment to understanding Eric Vance has become unusually personal. Recently acquired a Buick Roadmaster. Emotional range: complicated.","KNOWN EQUIPMENT: BUICK ROADMASTER / METHOD ACTING / FLAMINGO BUCKET HAT"],
 team:["F-05","TEAM OVERLANDER","Eric wants a quiet trip. Melany wants a nightly check-in. Birdie wants to be included in everything. This is the team the rest of the factions should leave alone.","KNOWN EQUIPMENT: AIRSTREAM / PHONE CHARGER / MINIATURE LIFE VEST"]
};
document.querySelectorAll(".faction-card").forEach(card=>card.addEventListener("click",()=>{
  const d=dossiers[card.dataset.faction];document.getElementById("dossierCode").textContent=d[0];document.getElementById("dossierTitle").textContent=d[1];document.getElementById("dossierText").textContent=d[2];document.getElementById("dossierNote").textContent=d[3];
  document.querySelectorAll(".faction-card").forEach(c=>c.style.borderColor="");card.style.borderColor="#f0a34a";
  document.getElementById("dossier").scrollIntoView({behavior:"smooth",block:"nearest"});
}));
const nav=document.getElementById("mainNav");document.getElementById("menuToggle").addEventListener("click",()=>nav.classList.toggle("open"));nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("sightingForm").addEventListener("submit",e=>{
  e.preventDefault();
  const report={location:document.getElementById("sightingLocation").value.trim(),details:document.getElementById("sightingDetails").value.trim(),faction:document.getElementById("sightingFaction").value,date:new Date().toISOString()};
  const reports=JSON.parse(localStorage.getItem("ericSightings")||"[]");reports.push(report);localStorage.setItem("ericSightings",JSON.stringify(reports));
  const msg=document.getElementById("formMessage");msg.textContent="REPORT LOGGED LOCALLY. CASE REFERENCE: WE-"+String(reports.length).padStart(4,"0")+". (Stored in this browser only.)";msg.classList.add("success");e.target.reset();
});
