"use strict";

function nitrogenOverlay(processes){
 const routes=[
  ["fix","M545 153 Q370 323 284 736"],
  ["min","M126 386 Q25 655 240 793"],
  ["nit","M311 808 L485 850"],
  ["nit","M555 851 L760 757"],
  ["ass","M800 692 Q736 455 595 472 Q335 485 180 363"],
  ["den","M834 709 Q1000 248 589 125"]
 ];
 const colors={fix:"#463052",min:"#60432b",nit:"#006447",ass:"#375523",den:"#543d60"};
 const ids=Object.keys(colors);
 const defs=ids.map(id=>'<marker id="arrow-'+id+'" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L12 6 L0 12 Z" fill="'+colors[id]+'" stroke="#fff9df" stroke-width="1"/></marker>').join("");
 const paths=routes.map(([id,path])=>'<path d="'+path+'" stroke="#fffae5" stroke-width="11"/><path d="'+path+'" stroke="'+colors[id]+'" stroke-width="5" marker-end="url(#arrow-'+id+')"/>').join("");
 const labels=processes?nitrogenForms.map(p=>'<span class="chemical" style="left:'+p.x+'%;top:'+p.y+'%">'+esc(p.symbol)+'</span>').join(""):"";
 return '<svg class="path-overlay" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><defs>'+defs+'</defs><g fill="none" stroke-linecap="round">'+paths+'</g></svg>'+labels;
}
function voltageChart(){
 const x0=90,y0=252;
 const xTick=(n,x)=>'<path d="M'+x+' '+y0+'v5"/><text x="'+x+'" y="274" text-anchor="middle">'+n+'</text>';
 const yTick=(n,y)=>'<path d="M85 '+y+'h5"/><text x="77" y="'+(y+5)+'" text-anchor="end">'+n+'</text>';
 return '<svg class="trace-chart" viewBox="0 0 700 300" role="img" aria-label="Modellkurve über sechs Millisekunden. Vom Ruhewert bei minus 70 Millivolt steigt sie zur positiven Spitze, fällt unter den Ruhewert und erholt sich."><rect width="700" height="300" fill="#153d3c"/><g stroke="#87b5a8" fill="none"><path d="M90 30V252H660"/><path stroke-dasharray="5 6" d="M90 210H660 M90 176H660"/></g><g class="axis-labels">'+[0,1,2,3,4,5,6].map((n,i)=>xTick(n,x0+i*94)).join("")+[[30,40],[0,91],[-50,176],[-70,210]].map(([n,y])=>yTick(n,y)).join("")+'<text x="20" y="23">mV</text><text x="636" y="293">ms</text></g><path fill="none" stroke="#90eed3" stroke-width="5" stroke-linecap="round" d="M90 210 C143 210 157 207 184 176 C198 155 235 42 261 40 C280 39 296 80 329 135 S424 231 462 232 S552 211 596 210 H654"/></svg>';
}
function boardResult(q,a){
 const filled=q.slots.filter(s=>a.placements?.[s.id]).length;
 const wrong=q.slots.filter(s=>a.placements?.[s.id]!==s.id);
 return {filled,wrong,complete:filled===q.slots.length,correct:wrong.length===0};
}
function boardFeedback(q,a){
 if(!a.status)return "";
 const result=boardResult(q,a);
 if(result.correct)return '<div class="feedback"><strong>Der Plan stimmt.</strong><p>'+esc(q.why)+'</p></div>';
 const mistakes=result.wrong.filter(s=>a.placements?.[s.id]);
 return '<div class="feedback bad"><strong>'+result.filled+' von '+q.slots.length+' Feldern belegt.</strong>'+
 (mistakes.length?'<p>Schau noch einmal auf '+mistakes.map(s=>'Feld '+(q.slots.indexOf(s)+1)).join(", ")+'.</p><p>'+esc(mistakes[0].hint||q.hint)+'</p>':'<p>Besetze die noch freien Felder und prüfe erneut.</p>')+'</div>';
}
function startBoard(q,a,update){
 const root=el("workboard");
 let selectedCard=null,selectedSlot=null;
 const placed=a.placements||={};
 const slots=q.slots;
 // Ignore placements from earlier versions of a board if their card or field was removed.
 for(const [field,card] of Object.entries(placed)){
  if(!slots.some(s=>s.id===field)||!slots.some(s=>s.id===card))delete placed[field];
 }
 // Fixed order makes returning to a saved attempt predictable.
 const cards=[...slots].sort((a,b)=>a.answer.localeCompare(b.answer,"de"));
 if(cards.every((card,i)=>card.id===slots[i].id))cards.push(cards.shift());
 const byId=id=>slots.find(s=>s.id===id);
 const placeIndex=id=>slots.findIndex(s=>placed[s.id]===id);
 const flag=s=>a.status && placed[s.id]?(placed[s.id]===s.id?"right":"wrong"):"";
 const caption=(s,i)=>'Feld '+(i+1)+': '+s.cue+(placed[s.id]?' · '+byId(placed[s.id]).answer:' · frei');
 const pinText=s=>q.scene==="traits"?s.term:placed[s.id]?(byId(placed[s.id]).symbol||byId(placed[s.id]).term):'';
 const marker=(s,i)=>'<button type="button" class="pin '+flag(s)+'" data-slot="'+s.id+'" style="left:'+s.x+'%;top:'+s.y+'%" aria-pressed="'+(selectedSlot===s.id)+'" aria-label="'+esc(caption(s,i))+'" title="'+esc(caption(s,i))+'">'+(i+1)+(pinText(s)?'<span class="pin-label">'+esc(pinText(s))+'</span>':'')+'</button>';
 function figure(){
   if(q.scene==="carbon")return '<div class="photo-stations">'+slots.map((s,i)=>'<button type="button" class="photo-slot '+flag(s)+'" data-slot="'+s.id+'" aria-pressed="'+(selectedSlot===s.id)+'"><img src="'+s.image+'" alt=""><span><b>'+ (i+1)+' · '+esc(s.cue)+'</b><em>'+esc(byId(placed[s.id])?.answer||"Karte ablegen")+'</em></span></button>').join("")+'</div>';
   const nitrogen=q.scene==="forms"||q.scene==="processes", trace=q.scene==="trace";
   const art=trace?voltageChart():'<img class="scene-art" src="bilder/'+(nitrogen?'wiese':'membran')+'.jpg" alt="'+(nitrogen?'Wiese im Anschnitt mit Klee, Wurzeln und einem Teich mit nassem Sediment.':'Räumliches Membranmodell mit zwei äußeren Kugelreihen, innenliegenden Ketten und zwei unterschiedlich geformten Proteinen.')+'">';
   const explanation=nitrogen?'Bei der Fixierung entsteht zunächst Ammoniak (NH₃). Im Bodenwasser liegt der gebundene Stickstoff überwiegend als Ammonium vor. Die beiden grünen Bodenpfeile zeigen zwei Schritte eines Prozesses.':trace?'Schematische Potenzialkurve eines erholten Axonabschnitts. Gestrichelte Linien: Schwelle (−50 mV) und Ruhewert (−70 mV).':'Räumliches Modell im Anschnitt. Oberhalb und unterhalb der Doppelschicht liegen wässrige Lösungen.';
   return '<figure><div class="scene '+(trace?'chart-scene':'')+'">'+art+(nitrogen?nitrogenOverlay(q.scene==="processes"):"")+slots.map(marker).join("")+'</div><figcaption>'+esc(explanation)+'</figcaption></figure>';
 }
 function renderBoard(focus){
  const scene=figure();
  const deck=cards.map(c=>{const index=placeIndex(c.id);return '<button type="button" draggable="true" class="work-card" data-card="'+c.id+'" aria-pressed="'+(selectedCard===c.id)+'"><span>'+esc(c.answer)+'</span>'+(index>=0?'<small>Feld '+(index+1)+'</small>':'')+'</button>';}).join("");
  const entries=q.scene==="carbon"?"":'<div class="field-list">'+slots.map((s,i)=>'<button type="button" class="field-key '+flag(s)+'" data-slot="'+s.id+'" aria-label="'+esc(caption(s,i))+'" aria-pressed="'+(selectedSlot===s.id)+'"><b>'+(i+1)+'</b><span>'+esc(s.cue)+'<em>'+esc(byId(placed[s.id])?.answer||"Karte ablegen")+'</em></span></button>').join("")+'</div>';
  root.innerHTML='<p class="board-guide">Ziehe eine Karte auf ein Feld oder tippe erst die Karte und dann das Feld an. Zum Ändern kannst du eine andere Karte darüberlegen.</p><div class="board-grid"><div>'+scene+'</div><section class="deck"><h3>Kartenvorrat</h3>'+deck+'</section></div>'+entries+'<div class="board-foot"><span aria-live="polite">'+(selectedCard?'Ausgewählt: '+esc(byId(selectedCard).answer):selectedSlot?'Feld '+(slots.indexOf(byId(selectedSlot))+1)+' ausgewählt. Wähle eine Karte.':boardResult(q,a).filled+' / '+slots.length+' Felder belegt')+'</span>'+(selectedSlot&&placed[selectedSlot]?'<button type="button" data-clear>Feld leeren</button>':'')+'</div>';
  if(focus)root.querySelector(focus)?.focus({preventScroll:true});
 }
 function place(card,slot){
  if(!byId(card)||!byId(slot))return;
  const previous=placeIndex(card);
  if(previous>=0)delete placed[slots[previous].id];
  placed[slot]=card;selectedCard=selectedSlot=null;update();renderBoard('[data-slot="'+slot+'"]');
 }
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute("data-clear")){delete placed[selectedSlot];const slot=selectedSlot;selectedSlot=null;update();renderBoard('[data-slot="'+slot+'"]');return;}
  if(b.dataset.card){if(selectedSlot){place(b.dataset.card,selectedSlot);return;}selectedCard=selectedCard===b.dataset.card?null:b.dataset.card;renderBoard('[data-card="'+b.dataset.card+'"]');}
  else if(b.dataset.slot){if(selectedCard){place(selectedCard,b.dataset.slot);return;}selectedSlot=selectedSlot===b.dataset.slot?null:b.dataset.slot;renderBoard('[data-slot="'+b.dataset.slot+'"]');}
 };
 root.ondragstart=e=>{const c=e.target.closest("[data-card]");if(!c)return;e.dataTransfer.setData("text/plain",c.dataset.card);e.dataTransfer.effectAllowed="move";};
 root.ondragover=e=>{const target=e.target.closest("[data-slot]");if(!target)return;e.preventDefault();e.dataTransfer.dropEffect="move";target.classList.add("drop-hover");};
 root.ondragleave=e=>e.target.closest("[data-slot]")?.classList.remove("drop-hover");
 root.ondragend=()=>root.querySelectorAll(".drop-hover").forEach(s=>s.classList.remove("drop-hover"));
 root.ondrop=e=>{const s=e.target.closest("[data-slot]");if(s){e.preventDefault();place(e.dataTransfer.getData("text/plain"),s.dataset.slot);}};
 renderBoard();
}

