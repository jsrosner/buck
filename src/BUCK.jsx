import { useState, useEffect, useCallback } from "react";

// ── Fonts loaded via @import inside the style tag below ──

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --sand: #F5F0E8;
  --sand-dark: #E8E0CC;
  --ink: #1A1714;
  --ink-light: #4A4540;
  --ink-muted: #8A837A;
  --rust: #C4552A;
  --rust-light: #F0D5C8;
  --sage: #4A6741;
  --sage-light: #D8E8D5;
  --sky: #2E5F8A;
  --sky-light: #D0E2F0;
  --gold: #B8860B;
  --gold-light: #F5E8C0;
  --white: #FDFCFA;
  --border: rgba(26,23,20,0.12);
  --border-strong: rgba(26,23,20,0.22);
  --radius: 10px;
  --shadow: 0 2px 12px rgba(26,23,20,0.08);
}

body { font-family: 'DM Sans', sans-serif; background: var(--sand); color: var(--ink); }

h1, h2, h3, .display { font-family: 'Playfair Display', serif; }

.app { min-height: 100vh; background: var(--sand); }

/* ── Header ── */
.header {
  background: var(--ink);
  color: var(--sand);
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-title {
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.header-title span { color: var(--rust-light); font-style: italic; }
.header-nav { display: flex; gap: 2px; }
.nav-btn {
  background: none; border: none; cursor: pointer;
  color: rgba(245,240,232,0.6);
  font-family: 'DM Sans', sans-serif;
  font-size: 13px; font-weight: 400;
  padding: 6px 14px; border-radius: 6px;
  transition: all 0.15s;
  display: flex; align-items: center; gap: 6px;
}
.nav-btn:hover { color: var(--sand); background: rgba(255,255,255,0.08); }
.nav-btn.active { color: var(--sand); background: rgba(255,255,255,0.13); font-weight: 500; }
.nav-icon { font-size: 15px; }

/* ── Page layout ── */
.page { padding: 2rem; max-width: 1100px; margin: 0 auto; }
.page-title {
  font-family: 'Playfair Display', serif;
  font-size: 28px; font-weight: 600;
  color: var(--ink);
  margin-bottom: 1.5rem;
}
.page-title em { color: var(--rust); font-style: italic; }

/* ── Cards & Panels ── */
.card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem 1.5rem;
}
.card-sm { padding: 1rem 1.1rem; }

/* ── Buttons ── */
.btn {
  display: inline-flex; align-items: center; gap: 6px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px; font-weight: 500;
  padding: 8px 16px; border-radius: 7px;
  border: 1px solid var(--border-strong);
  background: var(--white); color: var(--ink);
  cursor: pointer; transition: all 0.15s;
}
.btn:hover { background: var(--sand); }
.btn:disabled { opacity: 0.55; cursor: not-allowed; }
.btn-primary { background: var(--rust); color: white; border-color: var(--rust); }
.btn-primary:hover { background: #B04A22; border-color: #B04A22; }
.btn-sm { font-size: 12px; padding: 5px 11px; border-radius: 6px; }
.btn-ghost { border-color: transparent; background: transparent; }
.btn-ghost:hover { background: var(--sand-dark); }
.btn-danger { color: #C0392B; }
.btn-danger:hover { background: #FDF0EE; border-color: #F5C6C0; }

/* ── Form elements ── */
.label { font-size: 12px; font-weight: 500; color: var(--ink-light); margin-bottom: 5px; display: block; }
.input, .select, .textarea {
  width: 100%; padding: 9px 12px;
  font-family: 'DM Sans', sans-serif; font-size: 14px;
  border: 1px solid var(--border-strong); border-radius: 7px;
  background: var(--white); color: var(--ink);
  outline: none; transition: border-color 0.15s;
}
.input:focus, .select:focus, .textarea:focus { border-color: var(--rust); }
.textarea { resize: vertical; min-height: 80px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
.form-group { margin-bottom: 12px; }

/* ── Tags / Badges ── */
.tag {
  display: inline-flex; align-items: center;
  font-size: 11px; font-weight: 500;
  padding: 3px 9px; border-radius: 20px;
  border: 1px solid transparent;
}
.tag-nature  { background: var(--sage-light);  color: var(--sage);  border-color: #C0D8BC; }
.tag-coast   { background: var(--sky-light);   color: var(--sky);   border-color: #B0CEDE; }
.tag-city    { background: var(--gold-light);  color: var(--gold);  border-color: #E0CCA0; }
.tag-desert  { background: #F5E8DA; color: #8A5030; border-color: #E0C8A8; }
.tag-food    { background: var(--rust-light); color: var(--rust); border-color: #E8C0A8; }
.tag-other   { background: var(--sand-dark); color: var(--ink-light); border-color: var(--border-strong); }

.status-wish { background: var(--gold-light); color: var(--gold); border-color: #E0CCA0; }
.status-done { background: var(--sage-light); color: var(--sage); border-color: #C0D8BC; }

/* ── Grid layouts ── */
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
@media(max-width:700px){.grid-2,.grid-3,.grid-4{grid-template-columns:1fr;}}

/* ── Stats ── */
.stat-card { text-align: center; padding: 1.2rem; }
.stat-num { font-family: 'Playfair Display', serif; font-size: 36px; color: var(--rust); line-height: 1; }
.stat-label { font-size: 12px; color: var(--ink-muted); margin-top: 4px; }

/* ── Wishlist specific ── */
.place-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem 1.1rem;
  transition: box-shadow 0.15s;
}
.place-card:hover { box-shadow: var(--shadow); }
.place-name { font-family: 'Playfair Display', serif; font-size: 16px; font-weight: 600; margin-bottom: 4px; }
.place-meta { font-size: 12px; color: var(--ink-muted); display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.place-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
.place-actions { display: flex; gap: 6px; margin-top: 10px; }
.place-notes { font-size: 13px; color: var(--ink-light); margin-top: 6px; line-height: 1.5; }

/* ── Priority stars ── */
.stars { display: flex; gap: 2px; }
.star { font-size: 12px; cursor: pointer; }
.star.filled { color: var(--gold); }
.star.empty { color: var(--border-strong); }

/* ── Calendar ── */
.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-top: 12px;
}
.cal-header-cell {
  text-align: center; font-size: 11px; font-weight: 500;
  color: var(--ink-muted); padding: 6px 0;
}
.cal-cell {
  min-height: 72px;
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 5px;
  background: var(--white);
  cursor: pointer;
  transition: border-color 0.15s;
  position: relative;
}
.cal-cell:hover { border-color: var(--rust); }
.cal-cell.other-month { opacity: 0.4; }
.cal-cell.today { border-color: var(--rust); border-width: 2px; }
.cal-cell.has-trip { background: var(--rust-light); border-color: #E0B8A0; }
.cal-cell.weekend { background: #F8F4EE; }
.cal-date { font-size: 11px; font-weight: 500; color: var(--ink-muted); margin-bottom: 3px; }
.cal-trip-label {
  font-size: 10px; font-weight: 500;
  color: var(--rust);
  line-height: 1.3;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.cal-nav { display: flex; align-items: center; gap: 12px; }
.cal-month { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 600; }
.cal-year-strip {
  display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 1rem;
}
.cal-year-btn {
  font-size: 12px; padding: 4px 12px; border-radius: 20px;
  border: 1px solid var(--border-strong);
  background: var(--white); cursor: pointer; transition: all 0.15s;
  font-family: 'DM Sans', sans-serif; color: var(--ink-light);
}
.cal-year-btn.active { background: var(--ink); color: var(--sand); border-color: var(--ink); }
.weekends-left {
  background: var(--rust-light);
  border: 1px solid #E0B8A0;
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 13px;
  color: var(--rust);
  display: flex; align-items: center; gap: 8px;
}

/* ── Trip log ── */
.trip-row {
  display: flex; align-items: flex-start;
  gap: 1rem; padding: 1rem 0;
  border-bottom: 1px solid var(--border);
}
.trip-row:last-child { border-bottom: none; }
.trip-date-box {
  min-width: 52px; text-align: center;
  background: var(--ink); color: var(--sand);
  border-radius: 8px; padding: 6px 8px;
}
.trip-date-day { font-family: 'Playfair Display', serif; font-size: 22px; line-height: 1; }
.trip-date-mon { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; }
.trip-name { font-family: 'Playfair Display', serif; font-size: 16px; font-weight: 600; }
.trip-detail { font-size: 12px; color: var(--ink-muted); margin-top: 3px; }
.trip-rating { display: flex; gap: 2px; font-size: 14px; margin-top: 4px; }

/* ── Miles ── */
.miles-bar-wrap { margin: 6px 0; }
.miles-bar-bg { height: 8px; background: var(--sand-dark); border-radius: 4px; overflow: hidden; }
.miles-bar-fill { height: 100%; border-radius: 4px; transition: width 0.4s; }
.car-compare {
  display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;
  margin-top: 1rem;
}
.compare-card {
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 1.1rem;
}
.compare-card.winner { border-color: var(--sage); border-width: 2px; }
.compare-card.winner-label {
  font-size: 11px; font-weight: 500; color: var(--sage);
  margin-bottom: 4px;
}
.compare-cost { font-family: 'Playfair Display', serif; font-size: 28px; color: var(--ink); }
.compare-label { font-size: 12px; color: var(--ink-muted); }

/* ── Modal ── */
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(26,23,20,0.55);
  z-index: 1000;
  display: flex; align-items: center; justify-content: center;
  padding: 1rem;
}
.modal {
  background: var(--white);
  border-radius: 14px;
  padding: 1.75rem;
  width: 100%; max-width: 480px;
  max-height: 90vh; overflow-y: auto;
  box-shadow: 0 20px 60px rgba(26,23,20,0.25);
}
.modal-title { font-family: 'Playfair Display', serif; font-size: 22px; margin-bottom: 1.25rem; }
.modal-footer { display: flex; gap: 8px; justify-content: flex-end; margin-top: 1.25rem; }

/* ── Toast ── */
.toast {
  position: fixed; bottom: 24px; right: 24px; z-index: 9999;
  background: var(--ink); color: var(--sand);
  padding: 10px 18px; border-radius: 8px;
  font-size: 13px; font-weight: 500;
  animation: toastIn 0.2s ease;
}
@keyframes toastIn { from{transform:translateY(8px);opacity:0} to{transform:translateY(0);opacity:1} }

/* ── Misc ── */
.divider { border: none; border-top: 1px solid var(--border); margin: 1.25rem 0; }
.empty-state { text-align: center; padding: 3rem 1rem; color: var(--ink-muted); }
.empty-icon { font-size: 36px; margin-bottom: 12px; }
.empty-text { font-size: 15px; }
.chip-row { display: flex; gap: 6px; flex-wrap: wrap; }
.chip {
  padding: 5px 12px; border-radius: 20px; font-size: 12px;
  border: 1px solid var(--border-strong); cursor: pointer;
  font-family: 'DM Sans', sans-serif; background: var(--white);
  color: var(--ink-light); transition: all 0.12s;
}
.chip.active { background: var(--ink); color: var(--sand); border-color: var(--ink); }
.flex-between { display: flex; align-items: center; justify-content: space-between; }
.flex-gap { display: flex; align-items: center; gap: 8px; }
.mb1 { margin-bottom: 8px; }
.mb2 { margin-bottom: 16px; }
.mb3 { margin-bottom: 24px; }
.mt1 { margin-top: 8px; }
.mt2 { margin-top: 16px; }
.text-muted { color: var(--ink-muted); font-size: 13px; }
.text-sm { font-size: 13px; }
.font-serif { font-family: 'Playfair Display', serif; }
`;

// ── Constants ──
const TAGS = ["nature","coast","city","desert","food","other"];
const TAG_LABELS = { nature:"🌲 Nature", coast:"🌊 Coast", city:"🏙 City", desert:"🏜 Desert", food:"🍽 Food", other:"✦ Other" };
const REGIONS = ["NorCal","SoCal","Bay Area","Central CA","Southwest","Pacific NW","National Park","Other US"];
const TRIP_TYPES = [{id:"roundtrip",label:"Round trip"},{id:"oneway",label:"One way"}];

const DURATION_OPTIONS = [
  {id:"half", label:"Half day"},
  {id:"full", label:"Full day"},
  {id:"2",    label:"2 days"},
  {id:"3",    label:"3 days"},
  {id:"4",    label:"4 days"},
  {id:"5",    label:"5 days"},
  {id:"6",    label:"6 days"},
  {id:"7",    label:"1 week"},
];

function durationLabel(d){
  if(!d||d==="full") return "Full day";
  if(d==="half") return "Half day";
  const n=Number(d);
  if(n===7) return "1 week";
  return `${n} days`;
}

function durationDays(d){
  if(!d||d==="half"||d==="full") return 1;
  return Number(d)||1;
}

// Returns all YYYY-MM-DD strings an adventure occupies
function adventureDates(p){
  if(!p.scheduled_date) return [];
  const n=durationDays(p.duration);
  const dates=[];
  for(let i=0;i<n;i++){
    const d=new Date(p.scheduled_date+"T12:00:00");
    d.setDate(d.getDate()+i);
    dates.push(d.toISOString().slice(0,10));
  }
  return dates;
}
const CURRENT_YEAR = new Date().getFullYear();

// ── Helpers ──
function tagClass(t){ return `tag tag-${t}`; }
function statusClass(s){ return `tag status-${s}`; }
function statusLabel(s){ return s==="wish"?"Wishlist":"Done"; }
function uuid(){ return Math.random().toString(36).slice(2,10); }

async function lookupDistance(destination){
  if(!destination.trim()) return null;
  const res=await fetch("https://api.anthropic.com/v1/messages",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      model:"claude-sonnet-4-20250514",
      max_tokens:200,
      system:`You are a driving distance calculator. Given a destination, return ONLY a JSON object with these fields:
- miles_one_way: integer, driving miles from San Francisco, CA
- miles_round_trip: integer (miles_one_way * 2)
- region: one of ["Bay Area","NorCal","SoCal","Central CA","Southwest","Pacific NW","National Park","Other US"]
- confidence: "high" or "estimate"
Return ONLY valid JSON, no other text.`,
      messages:[{role:"user",content:`Driving distance from San Francisco, CA to: ${destination}`}]
    })
  });
  const d=await res.json();
  const text=d.content?.find(b=>b.type==="text")?.text||"";
  try{ return JSON.parse(text.replace(/```json|```/g,"").trim()); }
  catch{ return null; }
}

function fmtDate(d){ if(!d)return""; const dt=new Date(d+"T12:00:00"); return dt.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}); }
function weekendsLeftInYear(year){
  const today=new Date(); const end=new Date(year,11,31);
  let count=0; let d=today>new Date(year,0,1)?new Date(today):new Date(year,0,1);
  while(d<=end){if(d.getDay()===6){count++;}d.setDate(d.getDate()+1);}
  return count;
}

// ── Stars component ──
function Stars({value,onChange,size=13}){
  return <div className="stars">
    {[1,2,3,4,5].map(i=>(
      <span key={i} className={`star ${i<=value?"filled":"empty"}`}
        style={{fontSize:size}} onClick={()=>onChange&&onChange(i)}>★</span>
    ))}
  </div>;
}

// ── Toast ──
function Toast({msg,onDone}){
  useEffect(()=>{ const t=setTimeout(onDone,2200); return()=>clearTimeout(t); },[]);
  return <div className="toast">{msg}</div>;
}

// ── Main App ──
export default function App(){
  const [tab,setTab]=useState("wishlist");
  const [data,setData]=useState(null);
  const [loading,setLoading]=useState(true);
  const [toast,setToast]=useState(null);

  // load shared data
// Load
useEffect(() => {
  const saved = localStorage.getItem("adventure_app_v1");
  setData(saved ? JSON.parse(saved) : defaultData());
  setLoading(false);
}, []);

// Save
useEffect(() => {
  if (!data || loading) return;
  localStorage.setItem("adventure_app_v1", JSON.stringify(data));
}, [data]);

  function showToast(msg){ setToast(msg); }

  if(loading) return <div className="app" style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",fontFamily:"'DM Sans',sans-serif",color:"#8A837A"}}>Loading your adventures…</div>;

  const tabs=[
    {id:"wishlist",label:"Wishlist",icon:"♡"},
    {id:"calendar",label:"Calendar",icon:"◻"},
    {id:"log",label:"Trip Log",icon:"✓"},
    {id:"miles",label:"Miles & Car",icon:"⊙"},
    {id:"dashboard",label:"Dashboard",icon:"◈"},
  ];

  return(
    <div className="app">
      <style>{STYLES}</style>
      <header className="header">
        <div className="header-title">Adventure <span>Together</span></div>
        <nav className="header-nav">
          {tabs.map(t=>(
            <button key={t.id} className={`nav-btn${tab===t.id?" active":""}`} onClick={()=>setTab(t.id)}>
              <span className="nav-icon">{t.icon}</span>{t.label}
            </button>
          ))}
        </nav>
      </header>

      {tab==="wishlist" && <WishlistTab data={data} setData={setData} showToast={showToast}/>}
      {tab==="calendar" && <CalendarTab data={data} setData={setData} showToast={showToast}/>}
      {tab==="log" && <LogTab data={data} setData={setData} showToast={showToast}/>}
      {tab==="miles" && <MilesTab data={data} setData={setData} showToast={showToast}/>}
      {tab==="dashboard" && <DashboardTab data={data} setData={setData}/>}

      {toast && <Toast msg={toast} onDone={()=>setToast(null)}/>}
    </div>
  );
}

// ── Default data ──
function defaultData(){
  return {
    places:[
      {id:uuid(),name:"Drive the Pacific Coast Highway",destination:"Big Sur, CA",region:"NorCal",status:"wish",notes:"Highway 1 south from Carmel — McWay Falls, Bixby Bridge, lunch in Big Sur.",miles_from_sf:150,trip_type:"roundtrip",duration:"full",scheduled_date:"",trip_notes:"",rating:0,added:new Date().toISOString().slice(0,10)},
      {id:uuid(),name:"Explore the Point Reyes headlands",destination:"Point Reyes National Seashore, CA",region:"NorCal",status:"wish",notes:"Tule elk reserve, lighthouse, and Tomales Bay oysters on the way back.",miles_from_sf:70,trip_type:"roundtrip",duration:"full",scheduled_date:"",trip_notes:"",rating:0,added:new Date().toISOString().slice(0,10)},
      {id:uuid(),name:"First time in Yosemite",destination:"Yosemite Valley, CA",region:"National Park",status:"wish",notes:"Tunnel View at sunrise, hike to Vernal Fall, stay overnight if possible.",miles_from_sf:170,trip_type:"roundtrip",duration:"2",scheduled_date:"",trip_notes:"",rating:0,added:new Date().toISOString().slice(0,10)},
      {id:uuid(),name:"Desert night skies",destination:"Joshua Tree National Park, CA",region:"SoCal",status:"wish",notes:"Boulders, stargazing, and the Cholla Cactus Garden.",miles_from_sf:375,trip_type:"roundtrip",duration:"2",scheduled_date:"",trip_notes:"",rating:0,added:new Date().toISOString().slice(0,10)},
      {id:uuid(),name:"Wine tasting in the vines",destination:"Napa Valley, CA",region:"Bay Area",status:"wish",notes:"Picnic at a winery, cycle part of the Napa Valley Vine Trail.",miles_from_sf:55,trip_type:"roundtrip",duration:"half",scheduled_date:"",trip_notes:"",rating:0,added:new Date().toISOString().slice(0,10)},
    ],
    settings:{
      years_left:3,
      zipcar_per_mile:0.38,
      lease_monthly:350,
    }
  };
}

// ══════════════════════════════════════
// WISHLIST TAB
// ══════════════════════════════════════
function WishlistTab({data,setData,showToast}){
  const [filter,setFilter]=useState("all");  const [sort,setSort]=useState("name");
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState(emptyForm());
  const [lookingUp,setLookingUp]=useState(false);
  const [lookupMsg,setLookupMsg]=useState("");

  function emptyForm(){ return {name:"",destination:"",region:"NorCal",status:"wish",notes:"",miles_from_sf:"",trip_type:"roundtrip",driving:true,duration:"full",scheduled_date:"",trip_notes:"",rating:0}; }

  // computed display miles based on trip_type
  function displayMiles(p){
    if(!p.miles_from_sf) return null;
    return p.trip_type==="oneway" ? p.miles_from_sf : p.miles_from_sf*2;
  }

  async function handleLookupDistance(){
    const target=form.destination.trim()||form.name.trim();
    if(!target){ setLookupMsg("Enter a destination first."); return; }
    setLookingUp(true); setLookupMsg("");
    try{
      const r=await lookupDistance(target);
      if(r){
        setForm(f=>({...f,miles_from_sf:r.miles_one_way,region:r.region||f.region}));
        const shown=form.trip_type==="oneway"?r.miles_one_way:r.miles_round_trip;
        setLookupMsg(`${r.miles_one_way} mi one-way · ${r.miles_round_trip} mi round trip${r.confidence==="estimate"?" (estimate)":""}`);
      } else { setLookupMsg("Couldn't look that up — enter manually."); }
    }catch{ setLookupMsg("Error looking up distance."); }
    setLookingUp(false);
  }

  function openAdd(){ setForm(emptyForm()); setModal("add"); setLookupMsg(""); }
  function openEdit(p){ setForm({...p,miles_from_sf:p.miles_from_sf||"",trip_type:p.trip_type||"roundtrip",driving:p.driving!==false,duration:p.duration||"full",scheduled_date:p.scheduled_date||"",trip_notes:p.trip_notes||"",rating:p.rating||0}); setModal(p); setLookupMsg(""); }
  function closeModal(){ setModal(null); setLookupMsg(""); }

  function save(){
    if(!form.name.trim()) return;
    const record={...form,miles_from_sf:Number(form.miles_from_sf)||0};
    if(modal==="add"){
      setData(d=>({...d,places:[...d.places,{...record,id:uuid(),added:new Date().toISOString().slice(0,10)}]}));
      showToast("Adventure added ✓");
    } else {
      setData(d=>({...d,places:d.places.map(p=>p.id===modal.id?{...record,id:modal.id}:p)}));
      showToast("Updated ✓");
    }
    closeModal();
  }

  function del(id){ setData(d=>({...d,places:d.places.filter(p=>p.id!==id)})); showToast("Removed"); }
  function setStatus(id,status){ setData(d=>({...d,places:d.places.map(p=>p.id===id?{...p,status}:p)})); }

  let places=[...data.places];
  if(filter==="scheduled") places=places.filter(p=>p.scheduled_date);
  else if(filter==="unscheduled") places=places.filter(p=>!p.scheduled_date&&p.status!=="done");
  else if(filter==="done") places=places.filter(p=>p.status==="done");
  if(sort==="name") places.sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==="miles") places.sort((a,b)=>(a.miles_from_sf||0)-(b.miles_from_sf||0));

  return(
    <div className="page">
      <div className="flex-between mb3">
        <h1 className="page-title">Adventures to <em>have</em></h1>
        <button className="btn btn-primary" onClick={openAdd}>+ Add adventure</button>
      </div>

      <div className="flex-gap mb2" style={{flexWrap:"wrap",gap:"10px 16px"}}>
        <div className="chip-row">
          {[
            {id:"all",label:"All"},
            {id:"scheduled",label:"Scheduled"},
            {id:"unscheduled",label:"Unscheduled"},
            {id:"done",label:"Done"},
          ].map(f=>(
            <button key={f.id} className={`chip${filter===f.id?" active":""}`} onClick={()=>setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <select className="select" style={{width:"auto",fontSize:"12px",padding:"5px 10px"}} value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="name">Sort: name</option>
          <option value="miles">Sort: distance</option>
        </select>
      </div>

      {places.length===0 && (
        <div className="empty-state">
          <div className="empty-icon">✦</div>
          <div className="empty-text">No adventures yet. What do you want to do together?</div>
        </div>
      )}

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:"12px"}}>
        {places.map(p=>{
          const dm=displayMiles(p);
          return(
            <div key={p.id} className="place-card" onClick={()=>openEdit(p)} style={{cursor:"pointer"}}>
              <div className="mb1">
                <div className="place-name">{p.name}</div>
              </div>
              {p.destination && (
                <div style={{fontSize:"13px",color:"var(--rust)",fontWeight:500,marginBottom:"3px"}}>
                  ⊙ {p.destination}
                </div>
              )}
              <div className="place-meta">
                <span>{p.region}</span>
                {p.driving!==false && dm>0 && (
                  <span>~{dm} mi {p.trip_type==="oneway"?"one-way":"round trip"}</span>
                )}
              </div>
              {p.notes && <div className="place-notes">{p.notes}</div>}
              <div className="place-tags" style={{marginTop:"8px"}}>
                <span className={statusClass(p.status)}>{statusLabel(p.status)}</span>
                {p.driving===false && <span className="tag tag-other">No car</span>}
                {p.duration&&p.duration!=="full"&&<span className="tag tag-other">{durationLabel(p.duration)}</span>}
                {p.scheduled_date && (
                  <span className="tag" style={{background:"var(--ink)",color:"var(--sand)",borderColor:"var(--ink)",fontSize:"11px"}}>
                    📅 {fmtDate(p.scheduled_date)}{durationDays(p.duration)>1?` – ${fmtDate(adventureDates(p).at(-1))}` :""}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&closeModal()}>
          <div className="modal">
            <div className="modal-title">{modal==="add"?"New adventure":"Edit adventure"}</div>

            <div className="form-group">
              <label className="label">Adventure name <span style={{color:"var(--ink-muted)",fontWeight:400}}>(what you'll do)</span></label>
              <input className="input" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Drive the Pacific Coast Highway"/>
            </div>

            <div className="form-group">
              <label className="label">Destination <span style={{color:"var(--ink-muted)",fontWeight:400}}>(where you're going)</span></label>
              <input className="input" value={form.destination||""} onChange={e=>setForm(f=>({...f,destination:e.target.value}))} placeholder="e.g. Big Sur, CA"/>
            </div>

            <div className="form-group">
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <label className="label" style={{marginBottom:0}}>Driving?</label>
                <div style={{display:"flex",border:"1px solid var(--border-strong)",borderRadius:"7px",overflow:"hidden"}}>
                  {[{id:true,label:"Yes 🚗"},{id:false,label:"No"}].map(opt=>(
                    <button key={String(opt.id)}
                      onClick={()=>setForm(f=>({...f,driving:opt.id}))}
                      style={{
                        padding:"6px 14px",fontSize:"12px",
                        fontFamily:"'DM Sans',sans-serif",fontWeight:form.driving===opt.id?500:400,
                        border:"none",
                        borderLeft:opt.id===false?"1px solid var(--border-strong)":"none",
                        cursor:"pointer",
                        background:form.driving===opt.id?"var(--ink)":"var(--white)",
                        color:form.driving===opt.id?"var(--sand)":"var(--ink-light)",
                        transition:"all 0.12s",
                      }}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {form.driving!==false && (
            <div className="form-group">
              <label className="label">Distance from SF</label>
              <div style={{display:"flex",gap:"6px",alignItems:"stretch"}}>
                <input className="input" type="number" value={form.miles_from_sf} onChange={e=>setForm(f=>({...f,miles_from_sf:e.target.value}))} placeholder="one-way miles" style={{flex:1}}/>
                <div style={{display:"flex",border:"1px solid var(--border-strong)",borderRadius:"7px",overflow:"hidden",flexShrink:0}}>
                  {TRIP_TYPES.map(tt=>(
                    <button key={tt.id}
                      onClick={()=>setForm(f=>({...f,trip_type:tt.id}))}
                      style={{
                        padding:"0 12px",fontSize:"12px",
                        fontFamily:"'DM Sans',sans-serif",fontWeight:form.trip_type===tt.id?500:400,
                        border:"none",
                        borderLeft:tt.id==="roundtrip"?"1px solid var(--border-strong)":"none",
                        cursor:"pointer",
                        background:form.trip_type===tt.id?"var(--ink)":"var(--white)",
                        color:form.trip_type===tt.id?"var(--sand)":"var(--ink-light)",
                        transition:"all 0.12s",whiteSpace:"nowrap",
                      }}>
                      {tt.label}
                    </button>
                  ))}
                </div>
                <button className="btn btn-sm" onClick={handleLookupDistance} disabled={lookingUp} style={{whiteSpace:"nowrap"}}>
                  {lookingUp?"…":"Look up ✦"}
                </button>
              </div>
              {form.miles_from_sf>0 && (
                <div style={{fontSize:"11px",color:"var(--ink-muted)",marginTop:"5px"}}>
                  {form.trip_type==="roundtrip"
                    ? `${form.miles_from_sf} mi each way → ${Number(form.miles_from_sf)*2} mi total`
                    : `${form.miles_from_sf} mi one-way`}
                </div>
              )}
              {lookupMsg && <div style={{fontSize:"11px",color:"var(--sage)",marginTop:"4px"}}>{lookupMsg}</div>}
            </div>
            )}

            <div className="form-row">
              <div>
                <label className="label">Region</label>
                <select className="select" value={form.region} onChange={e=>setForm(f=>({...f,region:e.target.value}))}>
                  {REGIONS.map(r=><option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Duration</label>
                <select className="select" value={form.duration||"full"} onChange={e=>setForm(f=>({...f,duration:e.target.value}))}>
                  {DURATION_OPTIONS.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="label">Notes <span style={{color:"var(--ink-muted)",fontWeight:400}}>(what you want to do, see, eat)</span></label>
              <textarea className="textarea" value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder="What makes this adventure worth doing?"/>
            </div>

            <hr style={{border:"none",borderTop:"1px solid var(--border)",margin:"16px 0"}}/>
            <div style={{fontSize:"13px",fontWeight:500,color:"var(--ink-light)",marginBottom:"12px",display:"flex",alignItems:"center",gap:"6px"}}>
              📅 Schedule this adventure
            </div>

            <div className="form-group">
              <label className="label">Start date</label>
              <input className="input" type="date" value={form.scheduled_date||""} onChange={e=>setForm(f=>({...f,scheduled_date:e.target.value}))}/>
            </div>

            {form.scheduled_date && durationDays(form.duration)>1 && (
              <div style={{fontSize:"11px",color:"var(--sage)",marginBottom:"12px",marginTop:"-4px"}}>
                ✦ {fmtDate(form.scheduled_date)} → {fmtDate(adventureDates({...form}).at(-1))} ({durationDays(form.duration)} days)
              </div>
            )}

            <div className="form-group">
              <label className="label">Rating <span style={{color:"var(--ink-muted)",fontWeight:400}}>(after the trip)</span></label>
              <Stars value={form.rating||0} onChange={v=>setForm(f=>({...f,rating:v}))} size={22}/>
            </div>

            <div className="form-group">
              <label className="label">Trip notes <span style={{color:"var(--ink-muted)",fontWeight:400}}>(after you go)</span></label>
              <textarea className="textarea" value={form.trip_notes||""} onChange={e=>setForm(f=>({...f,trip_notes:e.target.value}))} placeholder="How was it? What did you discover?" style={{minHeight:"60px"}}/>
            </div>

            <div className="modal-footer">
              {modal!=="add" && <button className="btn btn-ghost btn-danger" onClick={()=>{del(modal.id);closeModal();}}>Delete</button>}
              <button className="btn" onClick={closeModal}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>{modal==="add"?"Add adventure":"Save changes"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════
// CALENDAR TAB
// ══════════════════════════════════════
function CalendarTab({data,setData,showToast}){
  const today=new Date();
  const [year,setYear]=useState(today.getFullYear());
  const [month,setMonth]=useState(today.getMonth());
  const [modal,setModal]=useState(null); // {date, existing?: adventure}

  const years=[today.getFullYear(),today.getFullYear()+1,today.getFullYear()+2];
  const wkLeft=weekendsLeftInYear(year);
  const scheduledThisYear=data.places.filter(p=>p.scheduled_date&&p.scheduled_date.startsWith(String(year))).length;

  const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];

  function getDaysInMonth(y,m){
    return {first:new Date(y,m,1).getDay(), days:new Date(y,m+1,0).getDate()};
  }
  const {first,days}=getDaysInMonth(year,month);
  const prevDays=new Date(year,month,0).getDate();

  function adventureOnDate(d){
    const ds=`${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    return data.places.find(p=>adventureDates(p).includes(ds));
  }

  function isStartDate(p, d){
    const ds=`${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    return p.scheduled_date===ds;
  }

  function clickDay(d,isCurrentMonth){
    if(!isCurrentMonth) return;
    const ds=`${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const existing=data.places.find(p=>adventureDates(p).includes(ds));
    setPickerDurations({});
    setModal({date:ds, existing:existing||null});
  }

  function assignAdventure(adventureId, duration){
    setData(d=>({
      ...d,
      places:d.places.map(p=>{
        // clear any adventure whose dates overlap with new assignment's dates
        const newDates=adventureDates({scheduled_date:modal.date, duration:duration||"full"});
        if(p.id!==adventureId && p.scheduled_date && adventureDates(p).some(dt=>newDates.includes(dt)))
          return {...p, scheduled_date:"", duration:"full"};
        if(p.id===adventureId){
          return {...p, scheduled_date:modal.date, duration:duration||"full"};
        }
        return p;
      })
    }));
    showToast("Adventure scheduled ✓");
    setModal(null);
  }

  function clearDate(){
    if(!modal.existing) return setModal(null);
    setData(d=>({
      ...d,
      places:d.places.map(p=>p.id===modal.existing.id
        ?{...p, scheduled_date:"", duration:"full"}
        :p)
    }));
    showToast("Date cleared");
    setModal(null);
  }

  function prevMonth(){ if(month===0){setMonth(11);setYear(y=>y-1);}else setMonth(m=>m-1); }
  function nextMonth(){ if(month===11){setMonth(0);setYear(y=>y+1);}else setMonth(m=>m+1); }

  const cells=[];
  for(let i=0;i<first;i++) cells.push({day:prevDays-first+1+i,current:false});
  for(let i=1;i<=days;i++) cells.push({day:i,current:true});
  const remaining=42-cells.length;
  for(let i=1;i<=remaining;i++) cells.push({day:i,current:false});

  const todayStr=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;

  // adventures available to schedule (not done, sorted by priority)
  const available=[...data.places]
    .filter(p=>p.status!=="done")
    .sort((a,b)=>b.priority-a.priority);

  // per-adventure duration selection in the picker
  const [pickerDurations,setPickerDurations]=useState({});

  return(
    <div className="page">
      <h1 className="page-title">Plan your <em>year</em></h1>

      <div className="weekends-left mb3">
        <span>⟳</span>
        <span>About <strong>{wkLeft} weekends</strong> left in {year} — {scheduledThisYear} adventure{scheduledThisYear!==1?"s":""} scheduled</span>
      </div>

      <div className="cal-year-strip mb2">
        {years.map(y=>(
          <button key={y} className={`cal-year-btn${year===y?" active":""}`} onClick={()=>setYear(y)}>{y}</button>
        ))}
      </div>

      <div className="card mb2">
        <div className="flex-between mb2">
          <button className="btn btn-ghost btn-sm" onClick={prevMonth}>← Prev</button>
          <div className="cal-month">{MONTHS[month]} {year}</div>
          <button className="btn btn-ghost btn-sm" onClick={nextMonth}>Next →</button>
        </div>

        <div className="cal-grid">
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=>(
            <div key={d} className="cal-header-cell">{d}</div>
          ))}
          {cells.map((c,i)=>{
            const adv=c.current?adventureOnDate(c.day):null;
            const ds=c.current?`${year}-${String(month+1).padStart(2,"0")}-${String(c.day).padStart(2,"0")}`:"";
            const isToday=ds===todayStr;
            const dow=i%7;
            const isWknd=(dow===0||dow===6);
            const isStart=adv&&c.current&&isStartDate(adv,c.day);
            const isMulti=adv&&durationDays(adv.duration)>1;
            return(
              <div key={i}
                className={`cal-cell${!c.current?" other-month":""}${isToday?" today":""}${adv?" has-trip":""}${(!adv&&isWknd&&c.current)?" weekend":""}`}
                onClick={()=>clickDay(c.day,c.current)}>
                <div className="cal-date">{c.day}</div>
                {adv && isStart && <div className="cal-trip-label">{adv.name}{isMulti?` (${durationLabel(adv.duration)})`:""}</div>}
                {adv && !isStart && <div style={{fontSize:"9px",color:"var(--rust)",fontStyle:"italic",lineHeight:1.3}}>↳ {adv.name}</div>}
              </div>
            );
          })}
        </div>
        <div className="text-muted mt1" style={{fontSize:"11px"}}>Click any day to schedule an adventure · weekends highlighted</div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setModal(null)}>
          <div className="modal" style={{maxWidth:"420px"}}>
            <div className="modal-title" style={{fontSize:"18px"}}>
              {fmtDate(modal.date)}
            </div>

            {modal.existing ? (
              <div>
                <div style={{background:"var(--rust-light)",border:"1px solid #E0B8A0",borderRadius:"8px",padding:"12px 14px",marginBottom:"16px"}}>
                  <div style={{fontSize:"13px",color:"var(--rust)",fontWeight:500,marginBottom:"2px"}}>Currently scheduled</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:"16px"}}>{modal.existing.name}</div>
                  {modal.existing.destination&&<div style={{fontSize:"12px",color:"var(--ink-muted)",marginTop:"2px"}}>⊙ {modal.existing.destination}</div>}
                </div>
                <div style={{fontSize:"13px",color:"var(--ink-light)",marginBottom:"10px"}}>Reassign to a different adventure:</div>
              </div>
            ) : (
              <div style={{fontSize:"13px",color:"var(--ink-light)",marginBottom:"14px"}}>Which adventure happens on this day?</div>
            )}

            <div style={{display:"flex",flexDirection:"column",gap:"6px",maxHeight:"340px",overflowY:"auto"}}>
              {available.length===0 && (
                <div className="text-muted" style={{padding:"1rem 0",textAlign:"center"}}>No unscheduled adventures — add some on the Wishlist tab.</div>
              )}
              {available.map(p=>{
                const dm=p.miles_from_sf>0?(p.trip_type==="oneway"?p.miles_from_sf:p.miles_from_sf*2):0;
                const isSelected=modal.existing?.id===p.id;
                const dur=pickerDurations[p.id]||(p.duration||"full");
                return(
                  <div key={p.id}
                    style={{
                      border:`1px solid ${isSelected?"var(--rust)":"var(--border)"}`,
                      borderRadius:"8px",
                      background:isSelected?"var(--rust-light)":"var(--white)",
                      overflow:"hidden",
                    }}>
                    <button
                      onClick={()=>assignAdventure(p.id,dur)}
                      style={{
                        display:"flex",alignItems:"flex-start",gap:"10px",
                        padding:"10px 12px 6px",width:"100%",
                        border:"none",background:"transparent",
                        cursor:"pointer",textAlign:"left",
                      }}>
                      <div style={{flex:1}}>
                        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"14px",color:"var(--ink)"}}>{p.name}</div>
                        <div style={{fontSize:"11px",color:"var(--ink-muted)",marginTop:"2px",display:"flex",gap:"8px",flexWrap:"wrap"}}>
                          {p.destination&&<span style={{color:"var(--rust)"}}>⊙ {p.destination}</span>}
                          {dm>0&&<span>~{dm} mi</span>}
                          {p.scheduled_date&&<span style={{color:"var(--sky)"}}>currently {fmtDate(p.scheduled_date)}</span>}
                        </div>
                      </div>
                    </button>
                    <div style={{padding:"0 12px 10px",display:"flex",alignItems:"center",gap:"6px"}}>
                      <span style={{fontSize:"11px",color:"var(--ink-muted)"}}>Duration:</span>
                      <div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>
                        {DURATION_OPTIONS.map(o=>(
                          <button key={o.id}
                            onClick={e=>{e.stopPropagation();setPickerDurations(pd=>({...pd,[p.id]:o.id}));}}
                            style={{
                              fontSize:"10px",padding:"2px 7px",borderRadius:"4px",
                              border:`1px solid ${dur===o.id?"var(--ink)":"var(--border)"}`,
                              background:dur===o.id?"var(--ink)":"var(--white)",
                              color:dur===o.id?"var(--sand)":"var(--ink-light)",
                              cursor:"pointer",fontFamily:"'DM Sans',sans-serif",
                            }}>
                            {o.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="modal-footer" style={{marginTop:"14px"}}>
              {modal.existing && <button className="btn btn-ghost btn-danger btn-sm" onClick={clearDate}>Clear date</button>}
              <button className="btn btn-sm" onClick={()=>setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════
// TRIP LOG TAB
// ══════════════════════════════════════
function LogTab({data,setData,showToast}){
  const scheduled=[...data.places].filter(p=>p.scheduled_date).sort((a,b)=>b.scheduled_date.localeCompare(a.scheduled_date));
  const done=scheduled.filter(p=>p.status==="done");
  const upcoming=scheduled.filter(p=>p.status!=="done");

  function markDone(id){
    setData(d=>({...d,places:d.places.map(p=>p.id===id?{...p,status:"done"}:p)}));
    showToast("Marked as done! ✓");
  }

  function TripRow({p}){
    const dt=p.scheduled_date?new Date(p.scheduled_date+"T12:00:00"):null;
    const dm=p.miles_from_sf>0?(p.trip_type==="oneway"?p.miles_from_sf:p.miles_from_sf*2):0;
    return(
      <div className="trip-row">
        {dt?(
          <div className="trip-date-box">
            <div className="trip-date-day">{dt.getDate()}</div>
            <div className="trip-date-mon">{dt.toLocaleString("en",{month:"short"})} {dt.getFullYear()}</div>
          </div>
        ):<div style={{minWidth:"52px"}}/>}
        <div style={{flex:1}}>
          <div className="trip-name">{p.name}</div>
          <div className="trip-detail">
            {p.destination&&<span style={{color:"var(--rust)"}}>⊙ {p.destination} · </span>}
            {p.duration&&p.duration!=="full"&&<span>{durationLabel(p.duration)} · </span>}
            {dm>0&&<span>{dm} mi {p.trip_type==="oneway"?"OW":"RT"} · </span>}
            {p.trip_notes&&<span className="text-muted">{p.trip_notes.slice(0,80)}{p.trip_notes.length>80?"…":""}</span>}
          </div>
          {p.rating>0&&<div className="trip-rating"><Stars value={p.rating} size={14}/></div>}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"4px",alignItems:"flex-end"}}>
          {p.status!=="done"&&<button className="btn btn-sm" onClick={()=>markDone(p.id)}>Done ✓</button>}
          {p.status==="done"&&<span className="tag tag-nature">✓ Done</span>}
        </div>
      </div>
    );
  }

  return(
    <div className="page">
      <h1 className="page-title">Your <em>journey</em> so far</h1>

      {done.length>0&&(
        <div className="card mb3">
          <div className="font-serif" style={{fontSize:"17px",marginBottom:"12px"}}>Completed adventures</div>
          {done.map(p=><TripRow key={p.id} p={p}/>)}
        </div>
      )}

      {upcoming.length>0&&(
        <div className="card mb3">
          <div className="font-serif" style={{fontSize:"17px",marginBottom:"12px",color:"var(--ink-light)"}}>Upcoming</div>
          {upcoming.map(p=><TripRow key={p.id} p={p}/>)}
        </div>
      )}

      {scheduled.length===0&&(
        <div className="empty-state">
          <div className="empty-icon">✦</div>
          <div className="empty-text">No trips scheduled yet. Head to the Calendar tab to plan your first adventure.</div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════
// MILES & CAR TAB
// ══════════════════════════════════════
function MilesTab({data,setData,showToast}){
  const [edit,setEdit]=useState(false);
  const [s,setS]=useState({...data.settings});

  // Only count adventures that have been scheduled (have a date)
  const scheduledPlaces=data.places.filter(p=>p.scheduled_date&&p.miles_from_sf>0&&p.driving!==false);
  const totalMiles=scheduledPlaces.reduce((acc,p)=>{
    const m=p.trip_type==="oneway"?p.miles_from_sf:p.miles_from_sf*2;
    return acc+m;
  },0);
  const tripCount=scheduledPlaces.length;
  const avgMiles=tripCount>0?Math.round(totalMiles/tripCount):0;

  // Zipcar cost
  const zipcarTotal=Math.round(totalMiles*(s.zipcar_per_mile||0.38));

  // Lease projection — over same miles
  const milesPerMonth=totalMiles>0?(totalMiles/(Math.max(1,tripCount)/4)):500;
  const monthlyLeaseCost=(s.lease_monthly||350)+(milesPerMonth*0.15); // approx insurance/gas extra
  const zipcarMonthly=milesPerMonth*(s.zipcar_per_mile||0.38);
  const leaseIsWinner=monthlyLeaseCost<zipcarMonthly;

  // Breakeven months
  const breakeven=milesPerMonth>0?Math.round((s.lease_monthly||350)/(Math.max(0.01,(s.zipcar_per_mile||0.38)-0.15))/milesPerMonth):999;

  function saveSettings(){
    setData(d=>({...d,settings:{...s}}));
    showToast("Settings saved ✓");
    setEdit(false);
  }

  const tripMilesData=[...scheduledPlaces].sort((a,b)=>a.scheduled_date.localeCompare(b.scheduled_date));
  const runningTotal=[];
  let acc=0;
  tripMilesData.forEach(p=>{
    const m=p.trip_type==="oneway"?p.miles_from_sf:p.miles_from_sf*2;
    acc+=m;
    runningTotal.push({name:p.name,miles:m,total:acc});
  });

  return(
    <div className="page">
      <h1 className="page-title">Miles & <em>car costs</em></h1>

      <div className="grid-4 mb3">
        <div className="card stat-card">
          <div className="stat-num">{totalMiles.toLocaleString()}</div>
          <div className="stat-label">total miles driven</div>
        </div>
        <div className="card stat-card">
          <div className="stat-num">{tripCount}</div>
          <div className="stat-label">trips taken</div>
        </div>
        <div className="card stat-card">
          <div className="stat-num">{avgMiles}</div>
          <div className="stat-label">avg miles / trip</div>
        </div>
        <div className="card stat-card">
          <div className="stat-num">${zipcarTotal.toLocaleString()}</div>
          <div className="stat-label">zipcar cost so far</div>
        </div>
      </div>

      {runningTotal.length>0&&(
        <div className="card mb3">
          <div className="font-serif" style={{fontSize:"17px",marginBottom:"14px"}}>Miles over time</div>
          {runningTotal.map((r,i)=>(
            <div key={i} className="miles-bar-wrap">
              <div className="flex-between" style={{fontSize:"12px",marginBottom:"3px"}}>
                <span style={{color:"var(--ink-light)"}}>{r.name}</span>
                <span style={{color:"var(--ink-muted)"}}>{r.total.toLocaleString()} mi total</span>
              </div>
              <div className="miles-bar-bg">
                <div className="miles-bar-fill" style={{width:`${Math.min(100,r.total/Math.max(1,runningTotal[runningTotal.length-1].total)*100)}%`,background:"var(--rust)"}}/>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card mb3">
        <div className="flex-between mb2">
          <div className="font-serif" style={{fontSize:"17px"}}>Zipcar vs. leasing</div>
          <button className="btn btn-sm" onClick={()=>setEdit(e=>!e)}>{edit?"Cancel":"Edit rates"}</button>
        </div>

        {edit&&(
          <div>
            <div className="form-row">
              <div>
                <label className="label">Zipcar rate ($/mile)</label>
                <input className="input" type="number" step="0.01" value={s.zipcar_per_mile} onChange={e=>setS(x=>({...x,zipcar_per_mile:Number(e.target.value)}))}/>
              </div>
              <div>
                <label className="label">Lease monthly ($)</label>
                <input className="input" type="number" value={s.lease_monthly} onChange={e=>setS(x=>({...x,lease_monthly:Number(e.target.value)}))}/>
              </div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={saveSettings}>Save</button>
            <hr className="divider"/>
          </div>
        )}

        <div className="car-compare">
          <div className={`compare-card${!leaseIsWinner?" winner":""}`}>
            {!leaseIsWinner&&<div className="compare-card.winner-label" style={{fontSize:"11px",color:"var(--sage)",marginBottom:"4px",fontWeight:500}}>✓ Better value now</div>}
            <div className="compare-cost">${Math.round(zipcarMonthly).toLocaleString()}<span style={{fontSize:"14px",color:"var(--ink-muted)"}}>/mo</span></div>
            <div className="compare-label" style={{marginTop:"4px"}}>Zipcar (at current usage)</div>
            <div className="text-muted mt1">${(s.zipcar_per_mile||0.38).toFixed(2)}/mile · ~{Math.round(milesPerMonth)} mi/mo</div>
          </div>
          <div className={`compare-card${leaseIsWinner?" winner":""}`}>
            {leaseIsWinner&&<div style={{fontSize:"11px",color:"var(--sage)",marginBottom:"4px",fontWeight:500}}>✓ Better value now</div>}
            <div className="compare-cost">${Math.round(monthlyLeaseCost).toLocaleString()}<span style={{fontSize:"14px",color:"var(--ink-muted)"}}>/mo</span></div>
            <div className="compare-label" style={{marginTop:"4px"}}>Lease (est. incl. insurance/gas)</div>
            <div className="text-muted mt1">${s.lease_monthly}/mo base</div>
          </div>
        </div>

        {!leaseIsWinner&&breakeven<99&&(
          <div className="weekends-left mt2">
            <span>⟳</span>
            <span>At your current mileage, leasing breaks even in about <strong>{breakeven} months</strong>. Drive more = lease wins sooner.</span>
          </div>
        )}
        {leaseIsWinner&&(
          <div className="weekends-left mt2" style={{background:"var(--sage-light)",borderColor:"#B0D0AC",color:"var(--sage)"}}>
            <span>✓</span>
            <span>Leasing is already the better value at your current mileage.</span>
          </div>
        )}
      </div>

      <div className="card">
        <div className="font-serif" style={{fontSize:"17px",marginBottom:"10px"}}>Years remaining</div>
        <div className="flex-gap">
          <label className="label" style={{marginBottom:0}}>Years left in the US:</label>
          <input className="input" type="number" style={{width:"80px"}} value={s.years_left||3}
            onChange={e=>{
              const v=Number(e.target.value);
              setS(x=>({...x,years_left:v}));
              setData(d=>({...d,settings:{...d.settings,years_left:v}}));
            }}/>
          <span className="text-muted">= ~{Math.round((s.years_left||3)*52)} weekends</span>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════
// DASHBOARD TAB
// ══════════════════════════════════════
function DashboardTab({data}){
  const totalPlaces=data.places.length;
  const donePlaces=data.places.filter(p=>p.status==="done").length;
  const wishPlaces=data.places.filter(p=>p.status==="wish").length;
  const scheduledPlaces=data.places.filter(p=>p.scheduled_date&&p.miles_from_sf>0&&p.driving!==false);
  const totalMiles=scheduledPlaces.reduce((a,p)=>a+(p.trip_type==="oneway"?p.miles_from_sf:p.miles_from_sf*2),0);
  const totalTrips=data.places.filter(p=>p.scheduled_date).length;
  const yearsLeft=data.settings?.years_left||3;
  const weekendsLeft=weekendsLeftInYear(new Date().getFullYear());
  const pct=totalPlaces>0?Math.round(donePlaces/totalPlaces*100):0;

  const byRegion={};
  data.places.forEach(p=>{ byRegion[p.region]=(byRegion[p.region]||0)+1; });
  const topRegions=Object.entries(byRegion).sort((a,b)=>b[1]-a[1]).slice(0,5);

  const recent=[...data.places].filter(p=>p.scheduled_date).sort((a,b)=>b.scheduled_date.localeCompare(a.scheduled_date)).slice(0,3);

  return(
    <div className="page">
      <h1 className="page-title">Your <em>adventure</em> at a glance</h1>

      <div className="grid-4 mb3">
        <div className="card stat-card">
          <div className="stat-num">{pct}%</div>
          <div className="stat-label">of wishlist done</div>
        </div>
        <div className="card stat-card">
          <div className="stat-num">{totalTrips}</div>
          <div className="stat-label">trips taken</div>
        </div>
        <div className="card stat-card">
          <div className="stat-num">{totalMiles.toLocaleString()}</div>
          <div className="stat-label">miles on the road</div>
        </div>
        <div className="card stat-card">
          <div className="stat-num">{weekendsLeft}</div>
          <div className="stat-label">weekends left this year</div>
        </div>
      </div>

      <div className="grid-2 mb3">
        <div className="card">
          <div className="font-serif" style={{fontSize:"17px",marginBottom:"14px"}}>Wishlist progress</div>
          <div style={{marginBottom:"8px"}}>
            <div className="flex-between text-sm mb1">
              <span>Done</span><span style={{color:"var(--sage)"}}>{donePlaces}</span>
            </div>
            <div className="miles-bar-bg"><div className="miles-bar-fill" style={{width:`${totalPlaces?donePlaces/totalPlaces*100:0}%`,background:"var(--sage)"}}/></div>
          </div>
          <div>
            <div className="flex-between text-sm mb1">
              <span>Wishlist</span><span style={{color:"var(--gold)"}}>{wishPlaces}</span>
            </div>
            <div className="miles-bar-bg"><div className="miles-bar-fill" style={{width:`${totalPlaces?wishPlaces/totalPlaces*100:0}%`,background:"var(--gold)"}}/></div>
          </div>
        </div>

        <div className="card">
          <div className="font-serif" style={{fontSize:"17px",marginBottom:"14px"}}>Places by region</div>
          {topRegions.length===0&&<div className="text-muted">Add places to see regions</div>}
          {topRegions.map(([r,n])=>(
            <div key={r} style={{marginBottom:"8px"}}>
              <div className="flex-between text-sm mb1"><span>{r}</span><span>{n}</span></div>
              <div className="miles-bar-bg"><div className="miles-bar-fill" style={{width:`${n/Math.max(1,topRegions[0][1])*100}%`,background:"var(--rust)"}}/></div>
            </div>
          ))}
        </div>
      </div>

      <div className="card mb3">
        <div className="font-serif" style={{fontSize:"17px",marginBottom:"12px"}}>Time horizon</div>
        <div style={{display:"flex",alignItems:"center",gap:"2rem",flexWrap:"wrap"}}>
          <div>
            <div style={{fontSize:"13px",color:"var(--ink-muted)",marginBottom:"4px"}}>Years remaining</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:"42px",lineHeight:1,color:"var(--rust)"}}>{yearsLeft}</div>
          </div>
          <div>
            <div style={{fontSize:"13px",color:"var(--ink-muted)",marginBottom:"4px"}}>That's roughly</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:"42px",lineHeight:1,color:"var(--ink)"}}>{Math.round(yearsLeft*52)}</div>
            <div style={{fontSize:"13px",color:"var(--ink-muted)"}}>weekends</div>
          </div>
          <div>
            <div style={{fontSize:"13px",color:"var(--ink-muted)",marginBottom:"4px"}}>Still on your wishlist</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:"42px",lineHeight:1,color:"var(--sage)"}}>{wishPlaces}</div>
            <div style={{fontSize:"13px",color:"var(--ink-muted)"}}>places to go</div>
          </div>
        </div>
        <div className="weekends-left mt2">
          <span>✦</span>
          <span>You have {Math.round(yearsLeft*52)} weekends to visit {wishPlaces} more places — that's one new adventure every {wishPlaces>0?Math.round(Math.round(yearsLeft*52)/wishPlaces):0} weekends.</span>
        </div>
      </div>

      {recent.length>0&&(
        <div className="card">
          <div className="font-serif" style={{fontSize:"17px",marginBottom:"12px"}}>Recent adventures</div>
          {recent.map(p=>{
            const dm=p.miles_from_sf>0?(p.trip_type==="oneway"?p.miles_from_sf:p.miles_from_sf*2):0;
            return(
              <div key={p.id} className="flex-between" style={{padding:"8px 0",borderBottom:"1px solid var(--border)"}}>
                <div>
                  <div style={{fontWeight:500,fontSize:"14px"}}>{p.name}</div>
                  <div className="text-muted">{fmtDate(p.scheduled_date)}{dm>0?` · ${dm} mi`:""}</div>
                </div>
                {p.rating>0&&<Stars value={p.rating} size={13}/>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
