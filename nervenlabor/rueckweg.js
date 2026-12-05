"use strict";
const query=new URLSearchParams(location.search);
const tab=Array.from(document.querySelectorAll("button[data-mode]")).find(b=>b.dataset.mode===query.get("station"));
if(tab)tab.click();
const backTo=query.get("aufgabe");
if(/^thema\/(?:motoneuron|messung|membran|ionen|ruhe|aktion)\/\d+$/.test(backTo)){
 const back=document.getElementById("trainer-return");
 back.href="../index.html#"+backTo;
 back.textContent="← Zur Übungsaufgabe";
}
