"use strict";
// Die Bildmitte jeder Marke wird in Prozent der unbeschnittenen Bildfläche angegeben.
const membraneParts=[
 {id:"kopf",x:16.5,y:32,term:"Hydrophiler Kopf",property:"Berührt die wässrige Umgebung.",cue:"Rundes Ende eines Lipids an der Oberfläche",hint:"Die runden Enden haben Kontakt zum Wasser auf beiden Seiten der Membran."},
 {id:"schwanz",x:25,y:44,term:"Hydrophobe Fettsäureschwänze",property:"Liegen einander zugewandt im Inneren der Doppelschicht.",cue:"Schmale Ketten im Inneren",hint:"Überlege, welcher Teil des Phospholipids den Kontakt mit Wasser meidet."},
 {id:"kanal",x:45,y:48,term:"Ionenkanal",property:"Bildet im offenen Zustand eine selektive Pore.",cue:"Protein mit durchgehendem wasserzugänglichem Weg",hint:"Verfolge den offenen Weg von der einen Membranseite bis zur anderen."},
 {id:"carrier",x:81,y:38,term:"Transporter (Carrier)",property:"Bindet ein Teilchen und macht die Bindungsstelle durch Formänderung abwechselnd zugänglich.",cue:"Protein mit einseitig offener Bindungstasche",hint:"Bei diesem Protein endet der sichtbare Zugang in einer Tasche."}
];
const nitrogenForms=[
 {id:"luft",x:55,y:12,symbol:"N₂",term:"Luftstickstoff · N₂",cue:"Gasförmiger molekularer Vorrat in der Atmosphäre",short:"Luft"},
 {id:"ammonium",x:28,y:79,symbol:"NH₄⁺",term:"Ammonium · NH₄⁺",cue:"Positiv geladenes Stickstoffion im Bodenwasser",short:"Boden · Kation"},
 {id:"nitrit",x:52,y:85,symbol:"NO₂⁻",term:"Nitrit · NO₂⁻",cue:"Zwischenprodukt der mikrobiellen Oxidation mit zwei O-Atomen",short:"Zwischenprodukt"},
 {id:"nitrat",x:80,y:74,symbol:"NO₃⁻",term:"Nitrat · NO₃⁻",cue:"Oxidierte, gut wasserlösliche Form mit drei O-Atomen",short:"Bodenwasser"},
 {id:"biomasse",x:15,y:34,symbol:"Biomasse",term:"Organischer Stickstoff",cue:"In Aminosäuren und Proteinen gebundener Stickstoff",short:"Pflanze"}
];
const nitrogenProcesses=[
 {id:"fix",x:43,y:33,term:"Stickstofffixierung",cue:"Vom Luftstickstoff zur gebundenen Form im Bodenwasser",hint:"Nur bestimmte Mikroorganismen können molekularen Luftstickstoff binden."},
 {id:"min",x:10,y:61,term:"Ammonifikation",cue:"Von abgestorbener Biomasse zum Ammonium",hint:"Beim Abbau organischer Stickstoffverbindungen wird Ammonium frei."},
 {id:"nit",x:40,y:82,term:"Nitrifikation",cue:"Zwei Oxidationsschritte im belüfteten Boden",hint:"Lies die beiden aufeinanderfolgenden Bodenpfeile über Nitrit."},
 {id:"ass",x:64,y:49,term:"Assimilation",cue:"Vom aufgenommenen mineralischen Stickstoff zum Pflanzenprotein",hint:"Suche den Einbau in organische Substanz. Auch Ammonium kann als Ausgangsstoff dienen."},
 {id:"den",x:86,y:40,term:"Denitrifikation",cue:"Vom Nitrat über sauerstoffarmes Sediment zurück zur Atmosphäre",hint:"Hier verlässt Stickstoff als Gas den Boden."}
];
const carbonScenes=[
 {id:"blatt",image:"bilder/tree.jpg",term:"Fotosynthese",cue:"Ein Blatt bindet Kohlenstoff aus der Luft in Zucker."},
 {id:"tier",image:"bilder/animal.jpg",term:"Nahrungsaufnahme und Einbau",cue:"Ein Reh frisst Blätter und baut einen Teil ihres Kohlenstoffs in den Körper ein."},
 {id:"abbau",image:"bilder/fungi.jpg",term:"Zellatmung beim Abbau",cue:"Pilze verwerten Totholz und setzen dabei CO₂ frei."},
 {id:"luft",image:"bilder/air.jpg",term:"Verbrennung",cue:"Beim Verbrennen trockenen Holzes gelangt Kohlenstoff als CO₂ in die Luft."}
];
const spikePhases=[
 {id:"anstieg",x:29,y:43,term:"Na⁺-Kanäle öffnen · Na⁺ strömt ein",cue:"Steiler Anstieg nach Erreichen der Schwelle",hint:"Welche Bewegung positiver Ionen macht das Innere rasch positiver?"},
 {id:"abfall",x:47,y:45,term:"Na⁺-Kanäle inaktivieren · K⁺ strömt aus",cue:"Abfall nach der Spitze",hint:"Die Na⁺-Leitfähigkeit sinkt, die K⁺-Leitfähigkeit ist erhöht."},
 {id:"minimum",x:66,y:77,term:"K⁺-Leitfähigkeit weiterhin erhöht",cue:"Kurzzeitiges Unterschreiten des Ruhepotenzials",hint:"K⁺-Kanäle schließen verzögert."},
 {id:"rueckkehr",x:85,y:72,term:"K⁺-Leitfähigkeit nähert sich dem Ruhewert",cue:"Erholung nach dem Minimum",hint:"Die zusätzliche K⁺-Leitfähigkeit klingt wieder ab."}
];
const boardExercise=(scene,title,ask,slots,hint,why)=>({type:"board",scene,title,ask,slots,hint,why});
const membraneLabels=membraneParts.map(p=>({...p,answer:p.term}));
const membraneTraits=membraneParts.map(p=>({...p,answer:p.property,cue:p.term}));
const boardTerms=rows=>rows.map(p=>({...p,answer:p.term}));
const topicById=id=>topics.find(t=>t.id===id);
const mem=topicById("membran").tasks;
mem.splice(0,1,
 boardExercise("bilayer","1 · Den Membrananschnitt beschriften","Setze die vier Fachbegriffe an die nummerierten Stellen des räumlichen Modells.",membraneLabels,"Vergleiche die beiden Bereiche jedes Lipids und die Wege durch die beiden Proteine.","Köpfe weisen ins Wasser, Fettsäureschwänze ins Membraninnere. Der offene Kanal zeigt eine durchgängige Pore. Der Carrier besitzt eine Bindungstasche."),
 boardExercise("traits","2 · Vom Bauteil zur Eigenschaft","Dieselben vier Strukturen sind jetzt benannt. Weise jeder Struktur die passende Eigenschaft zu.",membraneTraits,"Achte auf den Kontakt mit Wasser und auf den Unterschied zwischen Pore und Bindungstasche.","Hydrophile Köpfe grenzen an Wasser, hydrophobe Schwänze liegen innen. Ein Kanal bietet einen durchgehenden Weg. Beim Carrier ändert sich die Zugänglichkeit der Bindungsstelle."));
mem[2].title="3 · Vorhersage am Membranmodell";mem[3].title="4 · Kanal oder Transporter?";mem[4].title="5 · Eine Vorhersage begründen";
const nitrogen=topicById("stickstoff").tasks;
nitrogen[0]=boardExercise("forms","Die Stoffformen im Landschaftsplan","Besetze die fünf nummerierten Stationen mit Stoffkarten. Die Pfeile zeigen mögliche Wege eines Stickstoffatoms.",boardTerms(nitrogenForms),"Achte auf Ladung, Sauerstoffatome und den Unterschied zwischen gelösten Ionen und organischer Bindung.","Bestimmte Bakterien binden Luftstickstoff. Im Bodenwasser liegt das Produkt überwiegend als Ammonium vor. Pflanzen können NH₄⁺ oder NO₃⁻ aufnehmen und den Stickstoff in Biomasse einbauen.");
nitrogen[1]=boardExercise("processes","Wer schließt den Stickstoffkreislauf?","Die Stoffformen stehen bereits im Plan. Setze die fünf Prozesskarten an die passenden Pfeile.",boardTerms(nitrogenProcesses),"Verfolge Ausgangsstoff, Zielstoff und Sauerstoffangebot. Die zwei grünen Pfeile im Boden bilden zusammen einen Prozess.","Mikroorganismen fixieren N₂ und setzen beim Abbau organischen Materials mineralischen Stickstoff frei. Nitrifikation führt über Nitrit zu Nitrat. Pflanzen assimilieren mineralischen Stickstoff. Durch Denitrifikation kann N₂ in die Atmosphäre zurückkehren.");
topicById("kohlenstoff").tasks[1]=boardExercise("carbon","Kohlenstoff auf vier Bildstationen","Welche Prozesse bewegen den Kohlenstoff? Lege je eine Prozesskarte zum passenden Bildbefund.",boardTerms(carbonScenes),"Verfolge den Kohlenstoff vom Ausgangsstoff zu seinem Ziel.","Fotosynthese bindet CO₂. Nahrung überträgt organisch gebundenen Kohlenstoff. Zellatmung und Verbrennung setzen CO₂ frei.");
topicById("aktion").tasks[0]=boardExercise("trace","Die Potenzialkurve lesen","Ordne jedem markierten Kurvenabschnitt den dominierenden Kanalzustand bzw. Ionenstrom zu.",boardTerms(spikePhases),"Verfolge, wann das Zellinnere positiver oder negativer wird.","Auf den Na⁺-Einstrom folgen Inaktivierung der Na⁺-Kanäle und K⁺-Ausstrom. Weil K⁺-Kanäle verzögert schließen, liegt das Potenzial kurzzeitig unter dem Ruhewert.");

