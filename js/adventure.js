const missionData = GEM_DATA.missions;
const place = document.querySelector("#mission-place");
const title = document.querySelector("#mission-title");
const copy = document.querySelector("#mission-copy");
const nudge = document.querySelector("#mission-nudge");
const status = document.querySelector("#mission-status");
const saveButton = document.querySelector("#save-mission");
const savedNode = document.querySelector("#saved-missions");
let current = null;
let lastIndex = -1;
function getSaved() { try { return JSON.parse(localStorage.getItem(`${GEM_DATA.storageKey}:missions`) || "[]"); } catch { return []; } }
function setSaved(items) { try { localStorage.setItem(`${GEM_DATA.storageKey}:missions`, JSON.stringify(items)); } catch {} }
function renderSaved() {
  const items = getSaved();
  savedNode.replaceChildren();
  if (!items.length) { const empty=document.createElement("p"); empty.className="empty-note"; empty.textContent="Your list is waiting for its first little adventure."; savedNode.append(empty); return; }
  items.forEach((mission, i) => {
    const card=document.createElement("article"); card.className="saved-mission";
    const info=document.createElement("div"); const label=document.createElement("p"); label.className="gem-label"; label.textContent=mission.place;
    const heading=document.createElement("h3"); heading.textContent=mission.title; const text=document.createElement("p"); text.textContent=mission.copy;
    info.append(label, heading, text);
    const remove=document.createElement("button"); remove.className="button button-remove"; remove.type="button"; remove.textContent="Remove"; remove.setAttribute("aria-label",`Remove saved mission: ${mission.title}`);
    remove.addEventListener("click",()=>{ const next=getSaved(); next.splice(i,1); setSaved(next); renderSaved(); });
    card.append(info, remove); savedNode.append(card);
  });
}
document.querySelector("#new-mission").addEventListener("click", () => {
  let next; do { next=Math.floor(Math.random()*missionData.length); } while (missionData.length>1 && next===lastIndex);
  lastIndex=next; current=missionData[next];
  place.textContent=current.place; title.textContent=current.title; copy.textContent=current.copy; nudge.textContent=current.nudge;
  document.querySelector("#mission-index").textContent=`Mission ${next+1} · a small adventure`;
  saveButton.disabled=false; status.textContent="Your next little mission is ready.";
});
saveButton.addEventListener("click",()=>{
  if(!current) return;
  const items=getSaved();
  if(items.some(item=>item.title===current.title)){status.textContent="This one is already in your saved list.";return;}
  items.unshift(current); setSaved(items.slice(0,12)); renderSaved(); status.textContent="Saved on this device. Keep it close.";
});
renderSaved();
