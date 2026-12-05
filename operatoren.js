"use strict";

const oxygenExperiment = {
 title: "Sauerstoff nach einer Nitratgabe",
 intro: "In zwei Gruppen gleich großer Freilandbecken begrenzt Stickstoff zunächst das Algenwachstum. Direkt nach der Messung an Tag 0 erhält Gruppe A einmalig Nitrat, Gruppe B bleibt unbehandelt. Beleuchtung und Temperatur sind vergleichbar. Gezeigt sind Modellwerte, jeweils die mittlere Sauerstoffkonzentration aus drei Becken morgens um 7 Uhr.",
 chart:oxygenChart,
 days: [0, 2, 4, 6, 8],
 series: [
  {label:"A · mit Nitratgabe", values:[9,9,7,4,6], color:"#005d51"},
  {label:"B · ohne Nitratgabe", values:[9,9,9,8,9], color:"#80440f"}
 ]
};
const soilExperiment = {
 title:"Kohlenstofffreisetzung aus aufgetautem Boden",
 intro:"Gleich große Proben desselben aufgetauten Bodens enthalten abgestorbene Pflanzenreste und Mikroorganismen. Sie werden sieben Tage lang bei 5 °C oder 15 °C entweder gut belüftet oder sauerstoffarm gehalten. Erfasst wird, wie viel Kohlenstoff jede Probe in dieser Zeit als CO₂ abgibt. Die Modellwerte sind Mittelwerte aus je drei Proben. Andere Kohlenstoffflüsse wurden nicht erfasst.",
 data:table(["Bodenbedingung","5 °C (mg C je Probe in 7 Tagen)","15 °C (mg C je Probe in 7 Tagen)"],[
  ["Gut belüftet",4,12],
  ["Sauerstoffarm",2,4]
 ]),
 chart:soilCarbonChart
};
const pondExperiment = {
 title:"Nitrat im Teichmodell",
 intro:"Alle Versuchsbecken starten mit gleich viel Algenbiomasse und gleich vielen Wasserflöhen. Diese kleinen Tiere filtrieren Algen aus dem Wasser. In der Hälfte der Becken leben zusätzlich gleich viele kleine Fische, die Wasserflöhe fressen. Stickstoff begrenzt zu Beginn das Algenwachstum. Zu Versuchsbeginn werden einmalig 0, 2 oder 6 mg Nitrat pro Liter zugesetzt. Licht und Temperatur sind gleich. Das Diagramm zeigt die mittleren Endwerte am 14. Tag aus je vier Becken pro Kombination. Es handelt sich um Modelldaten.",
 chart:pondChart,
 doses:[0,2,6],
 panels:[
  {label:"Algenbiomasse",unit:"mg Trockenmasse/L",max:16,without:[8,6,4],withFish:[8,10,14]},
  {label:"Wasserflohdichte",unit:"Tiere/L",max:40,without:[15,28,40],withFish:[13,12,10]}
 ]
};
const operatorTasks = [
 {
  id:"beschreiben", title:"Ein Diagramm beschreiben", subject:"Zwei Messreihen und eine Erholungsphase", material:oxygenExperiment,
  nrw:"Beschreiben heißt, das Beobachtbare geordnet und mit passenden Fachbegriffen wiederzugeben.",
  expectation:"Benenne zuerst die Diagrammart (zum Beispiel Linien-, Balken- oder Kreisdiagramm) und das Thema. Erkläre hier, wofür die beiden Linien stehen. Benenne anschließend für die x-Achse und die y-Achse jeweils die dargestellte Größe und ihre Einheit. Beschreibe erst dann den Verlauf. Wähle Messwerte, an denen man Gemeinsamkeiten, Unterschiede und Richtungswechsel erkennt.",
  ask:"Beschreiben Sie das Liniendiagramm zur morgendlichen Sauerstoffkonzentration. Gehen Sie auf die Achsen, die Versuchsgruppen sowie die Gemeinsamkeiten und Unterschiede ihrer Verläufe ein.",
  model:"Das Liniendiagramm zeigt, wie sich die morgendliche Sauerstoffkonzentration in Freilandbecken mit einmaliger Nitratgabe (Gruppe A) und ohne Nitratgabe (Gruppe B) entwickelt. Auf der x-Achse ist die Zeit seit Versuchsbeginn in Tagen aufgetragen, auf der y-Achse die mittlere Konzentration des gelösten Sauerstoffs in Milligramm pro Liter (mg/L). An Tag 0 und Tag 2 liegen beide Gruppen bei 9 mg/L. Danach sinkt der Wert in A über 7 mg/L an Tag 4 auf 4 mg/L an Tag 6. In B bleibt er bis Tag 4 bei 9 mg/L und sinkt an Tag 6 auf 8 mg/L. Bis Tag 8 steigen beide Werte wieder: A erreicht 6 mg/L, B mit 9 mg/L erneut den Ausgangswert.",
  short:"„An Tag 6 sinkt der Wert auf 4 mg/L.“ Wer so einsteigt, lässt offen, was gemessen wurde, zu welcher Linie der Wert gehört und wie die Achsen zu lesen sind. Ein einzelner Messpunkt zeigt außerdem noch keinen Verlauf.",
  enough:"Der erste Satz ordnet beide Linien den Versuchsgruppen zu. Der zweite macht mit Größe und Einheit beide Achsen lesbar. Erst danach belegen ausgewählte Werte den gemeinsamen Start, den unterschiedlich starken Rückgang und den Wiederanstieg. Damit lässt sich das Diagramm auch für jemanden nachvollziehen, der es gerade nicht vor sich hat.",
  limit:"„Die Algen sind abgestorben“ wäre eine Erklärung. Das Diagramm zeigt die Sauerstoffkonzentration. Algen wurden für diese Messreihe nicht gezählt."
 },
 {
  id:"auswerten",title:"Ein Diagramm auswerten",subject:"Aus zwei Verläufen eine Antwort gewinnen",material:oxygenExperiment,
  nrw:"Beim Auswerten verknüpfst du einzelne Befunde und gewinnst daraus eine Antwort auf die Untersuchungsfrage.",
  expectation:"Führe kurz in das Diagramm ein. Vergleiche die Morgenwerte beider Gruppen zu denselben Zeitpunkten und mit ihrem gemeinsamen Ausgangswert. Nutze den unbehandelten Ansatz, um zu entscheiden, was für einen Einfluss der Nitratgabe spricht. Benenne die Grenze, wenn du über eine Ursache sprichst.",
  ask:"Werten Sie das Diagramm im Hinblick auf den Einfluss der Nitratgabe auf den morgendlichen Sauerstoffgehalt aus. Berücksichtigen Sie, welchen Schluss die Vergleichsgruppe stützt und wie weit dieser Schluss reicht.",
  model:[["Befund beschreiben","Das Liniendiagramm zeigt auf der x-Achse die Zeit seit Versuchsbeginn in Tagen und auf der y-Achse die mittlere morgendliche Sauerstoffkonzentration in mg/L. An Tag 0 und 2 liegen die Becken mit Nitratgabe (A) und ohne Nitratgabe (B) bei 9 mg/L."],["Befunde in Beziehung setzen","Bis Tag 6 sinkt der Mittelwert in A auf 4 mg/L und in B auf 8 mg/L. Der Rückgang ist in A also um 4 mg/L größer als in B. Bis Tag 8 steigt der Wert in beiden Gruppen wieder an. B erreicht wieder den Ausgangswert von 9 mg/L. A liegt mit 6 mg/L noch 3 mg/L darunter."],["Fachlichen Schluss ziehen","Weil die unbehandelten Becken unter vergleichbaren Bedingungen nur einen kleinen Rückgang zeigen, spricht der Vergleich dafür, dass die Nitratgabe in diesem Versuch den morgendlichen Sauerstoffgehalt zeitverzögert vermindert hat. Der Unterschied ist an Tag 8 noch erkennbar."],["Reichweite benennen","Die Morgenmessungen zeigen, wie viel Sauerstoff jeweils im Wasser vorhanden war. Wie viel davon etwa beim Abbau abgestorbener Algen verbraucht wurde, wurde nicht gemessen. Dieser Abbau ist eine mögliche Erklärung."]],
  short:"„In A sinkt der Wert stärker als in B.“ Das beschreibt einen Unterschied. Für die Auswertung fehlt, was gerade der Vergleich mit den unbehandelten Becken über den Einfluss der Nitratgabe aussagt.",
  enough:"Die gemeinsame Ausgangslage und der Verlauf der Kontrollgruppe geben dem Rückgang in A einen Maßstab. Damit ist eine begründete Aussage über den Einfluss der Behandlung in diesen Becken möglich. Die letzte Passage grenzt diese Aussage auf das tatsächlich Gemessene ein.",
  limit:"„Die zusätzlichen Algen sind abgestorben, und ihre Zersetzung hat den Rückgang verursacht“ wäre mit diesem Diagramm allein zu bestimmt. Dafür wären beispielsweise Messungen der abgestorbenen Biomasse und des Sauerstoffverbrauchs beim Abbau nötig.",
 },
 {
  id:"ableiten",title:"Einen fachlichen Rückschluss ziehen",subject:"Wie viel trägt ein Messbefund?",material:oxygenExperiment,
  nrw:"Beim Ableiten ziehst du aus einem Befund oder aus gesichertem Wissen einen sachlich tragfähigen Schluss.",
  expectation:"Lege für „vollständig erholt“ einen Vergleichsmaßstab fest. Nutze die Werte vor dem Rückgang, am Tiefpunkt und am Ende, um deine Aussage zu begründen. Prüfe anschließend, für welche Größe sie gilt.",
  ask:"Leiten Sie aus den Messwerten ab, ob sich Gruppe A nach Tag 6 bis zum Versuchsende vollständig erholt hat. Entscheiden Sie außerdem, ob Sie denselben Schluss über den Zustand des gesamten Ökosystems ziehen können.",
  model:"Zwischen Tag 6 und 8 steigt der Morgenwert in A von 4 auf 6 mg/L. Setzt man den Ausgangswert von 9 mg/L als Maßstab für eine vollständige Erholung an, fehlen am Ende noch 3 mg/L. Die morgendliche Sauerstoffkonzentration hat sich bis Tag 8 also teilweise erholt. Über die Erholung des gesamten Ökosystems lässt sich daraus kein Urteil ableiten, denn beispielsweise der Zustand der Organismen wurde nicht erfasst.",
  short:"„Das Becken hat sich erholt.“ Es fehlen Bezugsgröße und Maßstab. Der Wert kann seit Tag 6 gestiegen sein und trotzdem unter dem Ausgangsniveau liegen.",
  enough:"Der Anstieg belegt die Richtung. Der Vergleich mit Tag 0 bestimmt das Ausmaß. Die Aussage benennt ausdrücklich die gemessene Größe und trennt sie vom Zustand des gesamten Beckens.",
  limit:"„Die Tiere sind jetzt wieder gesund“ oder „Die Tiere bleiben dauerhaft geschädigt“ geht jeweils zu weit. Weder Tiergesundheit noch die Zeit nach Tag 8 wurden untersucht."
 },
 {
  id:"erklaeren",title:"Einen Verlauf erklären",subject:"Vom Nährstoffeintrag zum Sauerstoffverbrauch",material:oxygenExperiment,
  extra:"An Tag 3 war in Gruppe A mehr Algenbiomasse vorhanden als in B. An Tag 5 fanden sich in A vermehrt abgestorbene Algen. Die Sauerstoffaufnahme einzelner Organismengruppen wurde nicht gemessen.",
  nrw:"Beim Erklären führst du einen Befund auf ein fachliches Prinzip zurück und zeigst, wie es unter den gegebenen Bedingungen wirkt.",
  expectation:"Verbinde zwei biologische Zusammenhänge: Wie wirkt ein begrenzender Nährstoff auf das Wachstum? Unter welchen Bedingungen verbrauchen Zersetzer Sauerstoff? Wende beides auf die zeitliche Reihenfolge der Zusatzbeobachtungen an.",
  ask:"Erklären Sie mithilfe der Zusatzbeobachtungen, warum die morgendliche Sauerstoffkonzentration in Gruppe A erst einige Tage nach der Nitratgabe deutlich sinken kann.",
  model:"Stickstoff begrenzt hier zunächst das Algenwachstum. Die Nitratgabe stellt den Algen zusätzlichen Stickstoff zum Aufbau neuer Biomasse bereit. Dazu passt die größere Algenbiomasse an Tag 3. Die an Tag 5 beobachteten abgestorbenen Algen liefern Zersetzern organisches Material. Beim aeroben Abbau verbrauchen die Zersetzer durch Zellatmung Sauerstoff. Wenn der Verbrauch die Sauerstoffzufuhr und die Neubildung durch Fotosynthese übersteigt, sinkt die Konzentration im Wasser. Da erst Biomasse aufgebaut wird und später mehr abgestorbenes Material vorliegt, kann der deutliche Rückgang zeitversetzt auftreten.",
  short:"„Durch den Dünger wird der Sauerstoff weniger.“ Zwischen Nährstoffeintrag und Sauerstoffverbrauch fehlt der biologische Vorgang.",
  enough:"Die Kette verbindet den begrenzenden Nährstoff mit den beiden Zusatzbeobachtungen. Zellatmung erklärt den Verbrauch, die Abfolge von Wachstum und Abbau erklärt die Verzögerung.",
  limit:"„Die Zersetzer haben den gesamten Verlust verursacht“ wäre unbelegt. Die Messung erfasst weder ihren Anteil noch den anderer atmender Organismen. Eine Darstellung des gesamten Stickstoffkreislaufs würde die Erklärung nicht vervollständigen."
 },
 {
  id:"erlaeutern",title:"Einen Zusammenhang erläutern",subject:"Was eine positive Kohlenstoffbilanz bedeutet",
  material:{title:"Zwei Waldflächen in einem Modelljahr",intro:"Für zwei gleich große Flächen wurden alle im Modell berücksichtigten jährlichen Kohlenstoffflüsse erfasst. Aufnahme und Abgabe sind jeweils in Tonnen Kohlenstoff pro Hektar und Jahr angegeben. Der Anfangsbestand ist unbekannt. Alle Werte sind Modellwerte.",data:table(["Fläche","Aufnahme durch Fotosynthese","Abgabe durch Zellatmung"],[["Nord","12","9"],["Süd","15","17"]])},
  nrw:"Beim Erläutern machst du einen Zusammenhang anschaulich, indem du ihn durch passende Zusatzinformationen verständlich machst.",
  expectation:"Mache einen fachlichen Zusammenhang an einem konkreten Beispiel verständlich. Ordne die Angaben aus dem Material dem Prinzip zu und zeige, was das Ergebnis im Beispiel bedeutet.",
  ask:"Erläutern Sie anhand beider Waldflächen, warum eine hohe Kohlenstoffaufnahme allein noch keine Kohlenstoffsenke kennzeichnet.",
  model:"Eine Kohlenstoffsenke nimmt über den betrachteten Zeitraum mehr Kohlenstoff auf, als sie abgibt. Fotosynthese bindet Kohlenstoff aus der Luft. Durch die Zellatmung von Pflanzen, Tieren und Zersetzern gelangt ein Teil des im Wald vorhandenen Kohlenstoffs als CO₂ zurück in die Luft. Im Modell bleiben auf der Nordfläche von 12 t aufgenommenem Kohlenstoff nach Abzug der Abgabe von 9 t netto 3 t C pro Hektar im Jahr zusätzlich gespeichert. Süd nimmt mit 15 t C pro Hektar sogar mehr auf. Weil dort aber 17 t C pro Hektar abgegeben werden, verliert der Speicher im selben Jahr netto 2 t C pro Hektar. Gerade Süd zeigt, weshalb eine hohe Fotosyntheseleistung allein noch keine Senke ausmacht.",
  short:"„Eine Senke nimmt netto Kohlenstoff auf.“ Das nennt die Regel, zeigt aber noch nicht, warum die Fläche mit der höheren Aufnahme hier eine Quelle ist.",
  enough:"Die Information über Fotosynthese und Zellatmung macht die beiden Bilanzposten biologisch verständlich. Nord veranschaulicht eine Senke. An Süd wird sichtbar, wie trotz höherer Aufnahme ein Verlust zustande kommt.",
  limit:"„Nord enthält insgesamt mehr Kohlenstoff als Süd“ folgt daraus nicht. Die Jahresflüsse zeigen Änderungen. Die ursprüngliche Größe der Speicher ist unbekannt."
 },
 {
  id:"beurteilen",title:"Eine Aussage beurteilen",subject:"Reicht eine Teilfläche für ein Gesamturteil?",
  material:{title:"Kohlenstoffbilanz nach Wiedervernässung",intro:"Ein Moorgebiet besteht aus einer Senke und einem höher gelegenen Rand. Für beide Teilflächen wurde der Nettofluss von CO₂-Kohlenstoff für dasselbe Jahr bestimmt. Positive Werte bedeuten Aufnahme, negative Werte Abgabe. Flächengrößen sind nicht angegeben. Die Zahlen sind Modellwerte.",data:table(["Teilfläche","Jährliche CO₂-Kohlenstoffbilanz pro Hektar"],[["Senke","+3 t C/ha"],["Rand","−2 t C/ha"]])},
  nrw:"Beim Beurteilen triffst du ein fachliches Sachurteil. Du nennst das dafür maßgebliche Kriterium und begründest dein Urteil an den Befunden.",
  expectation:"Prüfe, ob die Daten der Teilfläche das Urteil über das ganze Gebiet tragen. Nenne das fachliche Kriterium, wende es auf die Werte beider Flächen an und entscheide, ob die Behauptung belegt ist.",
  ask:"Beurteilen Sie die Aussage: „Die positive CO₂-Bilanz der Senke belegt, dass das gesamte Moorgebiet in diesem Jahr netto CO₂ aufgenommen hat.“",
  model:"Als Beleg für die gesamte Moorfläche reicht die Messung in der Senke nicht aus. Maßgeblich ist die flächengewichtete Jahresbilanz. Pro Hektar nimmt die Senke 3 t C als CO₂ auf, der Rand gibt 2 t C als CO₂ ab. Bei je einem Hektar ergäbe sich eine Nettoaufnahme von 1 t C. Bei einem Hektar Senke und zwei Hektar Rand ergäbe sich dagegen eine Nettoabgabe von 1 t C. Beide Flächenverhältnisse wären mit den Angaben vereinbar. Für das tatsächliche Gebiet bleibt das Vorzeichen der Bilanz daher offen.",
  short:"„Nein, eine Messung reicht nicht.“ Hier fehlt, weshalb gerade der Rand das Urteil ändern kann.",
  enough:"Das Urteil prüft die Beweiskraft der Messung anhand der flächengewichteten Bilanz. Die zwei ausdrücklich angenommenen Flächenverhältnisse zeigen, weshalb das Vorzeichen wechseln kann. Eine schlüssige Begründung desselben Zusammenhangs in Worten erfüllt den Auftrag ebenfalls.",
  limit:"„Das Moor ist insgesamt eine Quelle“ ist ebenso wenig gesichert. Eine unbekannte Flächenverteilung durch eine beliebige zu ersetzen, liefert ein mögliches Szenario, kein Ergebnis für dieses Gebiet."
 },{
  id:"balken-beschreiben", title:"Ein Balkendiagramm beschreiben", subject:"Temperatur und Belüftung von Bodenproben", material:soilExperiment,
  nrw:"Beschreiben heißt, das Beobachtbare geordnet und mit passenden Fachbegriffen wiederzugeben.",
  expectation:"Benenne zuerst die Diagrammart und das Thema. Lies an den Achsen ab, welche Größe gemessen und welche Kategorien verglichen werden. Nenne die Einheit der Messgröße und erkläre die Legende. Beschreibe dann Gemeinsamkeiten und Unterschiede anhand der Balkenlängen.",
  ask:"Beschreiben Sie das Diagramm zur Kohlenstofffreisetzung. Stellen Sie die Darstellung vor und vergleichen Sie die Werte innerhalb der beiden Bodenbedingungen.",
  model:"Das gruppierte Balkendiagramm zeigt, wie viel Kohlenstoff aufgetaute Bodenproben unter verschiedenen Versuchsbedingungen als CO₂ abgeben. Die waagerechte x-Achse gibt die abgegebene Menge in Milligramm Kohlenstoff je Probe in sieben Tagen an. Auf der senkrechten y-Achse stehen die beiden Bodenbedingungen: gut belüftet und sauerstoffarm. Je ein Balken steht für 5 °C und einer für 15 °C. Bei guter Belüftung beträgt die mittlere Abgabe 4 mg C bei 5 °C und 12 mg C bei 15 °C. Bei Sauerstoffarmut liegen die Werte bei 2 und 4 mg C. In beiden Gruppen ist der Balken für 15 °C länger. Der Abstand ist bei guter Belüftung größer.",
  short:"„Bei 15 °C sind es 12 mg.“ Hier fehlen Diagrammart, Messgröße und Bodenbedingung. Die zweite Balkengruppe bleibt offen.",
  enough:"Der Einstieg macht Diagrammart, Achsen und Legende verständlich. Danach ordnet die Antwort die Werte beiden Balkenpaaren zu und benennt das gemeinsame Muster.",
  limit:"Die Balken stehen für verschiedene Proben. „Der Wert stieg während der Woche von 4 auf 12 mg C“ würde einen zeitlichen Verlauf behaupten. Gemessen wurde jeweils die Gesamtmenge über dieselben sieben Tage."
 },{
  id:"balken-auswerten",title:"Ein Balkendiagramm auswerten",subject:"Temperaturunterschiede unter zwei Bodenbedingungen",material:soilExperiment,
  nrw:"Beim Auswerten verknüpfst du einzelne Befunde und gewinnst daraus eine Antwort auf die Untersuchungsfrage.",
  expectation:"Vergleiche zuerst die beiden Temperaturen bei gleicher Belüftung. Vergleiche dann die beiden Differenzen. Leite daraus ab, unter welcher Bodenbedingung die höhere Temperatur mit dem größeren zusätzlichen CO₂-Kohlenstoffverlust verbunden ist.",
  ask:"Werten Sie aus, ob der Unterschied in der CO₂-Kohlenstoffabgabe zwischen 5 °C und 15 °C unter beiden Bodenbedingungen gleich groß ist. Beziehen Sie sich auf die absoluten Mengen.",
  model:[
   ["Befund beschreiben","Das Balkendiagramm vergleicht die mittlere Kohlenstoffabgabe als CO₂ je Probe in sieben Tagen. Bei guter Belüftung liegen die Werte für 5 und 15 °C bei 4 und 12 mg C, bei Sauerstoffarmut bei 2 und 4 mg C."],
   ["Gleiches mit Gleichem vergleichen","Für gut belüftete Proben ergibt sich ein Temperaturunterschied in der Abgabemenge von 12 − 4 = 8 mg C, für sauerstoffarme Proben von 4 − 2 = 2 mg C."],
   ["Fachlichen Schluss ziehen","Die wärmeren Proben geben unter beiden Bedingungen mehr Kohlenstoff als CO₂ ab. Bei guter Belüftung fällt diese zusätzliche Abgabe im Versuch mit 8 mg C viermal so groß aus wie bei Sauerstoffarmut mit 2 mg C."],
   ["Grenze benennen","Der Vergleich erfasst den CO₂-Verlust bei genau diesen Temperaturen über sieben Tage. Wie sich die Abgabe bei weiterer Erwärmung entwickeln würde, zeigen die Balken nicht."]
  ],
  short:"„Gut belüftet bei 15 °C ist der Balken am längsten.“ Der Höchstwert allein beantwortet die Frage nach dem Temperaturunterschied unter beiden Bedingungen noch nicht.",
  enough:"Innerhalb jedes Paars ändert sich nur die Temperatur. Der Vergleich der beiden Differenzen beantwortet deshalb genau die Frage nach der Größe des zusätzlichen CO₂-Verlusts.",
  limit:"„Gut belüfteter Boden gibt bei 15 °C viermal so viel ab wie sauerstoffarmer Boden“ verwechselt Differenzen und Endwerte. Bei 15 °C liegen die Mengen bei 12 und 4 mg C. Der Faktor vier gilt für die zusätzlichen Mengen."
 },{
  id:"balken-ableiten",title:"Aus Balken einen Rückschluss ziehen",subject:"Was der CO₂-Vergleich über die Kohlenstoffbilanz aussagt",material:soilExperiment,
  nrw:"Beim Ableiten ziehst du aus einem Befund oder aus gesichertem Wissen einen sachlich tragfähigen Schluss.",
  expectation:"Wähle die beiden Balken, die zur Frage passen. Formuliere den Schluss für den gemessenen Kohlenstofffluss. Prüfe, welche zusätzliche Größe du für eine Aussage über den gesamten Speicher bräuchtest.",
  ask:"Leiten Sie für 15 °C ab, welche Bodenproben über den CO₂-Weg mehr Kohlenstoff verloren haben. Wie weit trägt dieser Befund für die Behauptung, ihr gesamter Kohlenstoffvorrat sei am Ende kleiner?",
  model:"Bei 15 °C geben die gut belüfteten Proben im Mittel 12 mg C als CO₂ ab, die sauerstoffarmen 4 mg C. Über diesen Weg verlieren die gut belüfteten Proben in sieben Tagen also 8 mg C mehr je Probe. Ob sie am Ende insgesamt weniger Kohlenstoff enthalten, bleibt offen. Dafür müsste man den verbleibenden Kohlenstoff direkt messen oder die Anfangsvorräte und alle Zu- und Abflüsse kennen.",
  short:"„Die gut belüfteten Proben verlieren mehr.“ Erst der Bezug auf 15 °C, den Messzeitraum und CO₂ macht deutlich, welche Aussage die Balken tragen.",
  enough:"Die Antwort belegt den Unterschied am passenden Balkenpaar. Sie trennt den über sieben Tage gemessenen Abfluss vom gesamten Vorrat am Ende.",
  limit:"8 mg C mehr als CO₂ abgegeben bedeutet nicht automatisch 8 mg C weniger im gesamten Bodenvorrat. Andere Abflüsse, etwa Kohlenstoff in Form von Methan, wurden hier nicht gemessen."
 },{
  id:"teich-dreischritt", title:"Ein Diagramm, drei Schritte", subject:"Algen, Wasserflöhe und Fische im Teichmodell", material:pondExperiment,
  nrw:"Beschreibe zuerst die Befunde, werte sie mit passenden Vergleichen aus und leite daraus eine fachlich begrenzte Aussage ab.",
  expectation:"Nutze für alle drei Schritte dieselbe Abbildung. Achte auf die zwei verschiedenen Messgrößen. Für den Einfluss der Nitratgabe brauchst du für jede Fischbedingung ihren eigenen Ansatz ohne Nitratgabe.",
  steps:[
   {label:"Beschreiben",ask:"Beschreiben Sie das Diagramm. Stellen Sie Diagrammart, Achsen mit Einheiten und Legende vor. Beschreiben Sie für beide Fischbedingungen, wie sich die Endwerte bei den drei Nitratgaben unterscheiden."},
   {label:"Auswerten",ask:"Werten Sie aus, ob eine höhere Nitratgabe in Becken mit und ohne Fische in gleicher Weise mit der Algenbiomasse zusammenhängt. Vergleichen Sie innerhalb jeder Fischbedingung mit ihrem Ansatz ohne Zugabe und beziehen Sie die Befunde zu den Wasserflöhen ein."},
   {label:"Rückschluss ziehen",ask:"Leiten Sie aus den Ergebnissen und den Nahrungsbeziehungen ab, wie der Fischbesatz den Zusammenhang zwischen Nitratgabe und Algenbiomasse beeinflusst haben könnte. Geben Sie an, welcher Schritt Ihrer Deutung durch die Messungen offenbleibt."}
  ],
  model:[
   ["1 · Beschreiben","Das gruppierte Säulendiagramm zeigt in zwei Teilbildern die mittleren Endwerte am Tag 14. Auf beiden x-Achsen steht die zugegebene Nitratmenge in mg/L. Die y-Achse zeigt oben die Algenbiomasse in mg Trockenmasse/L und unten die Wasserflohdichte in Tieren/L. Links in jedem Säulenpaar stehen die Becken ohne, rechts die Becken mit Fischen. Bei den Zugaben von 0, 2 und 6 mg/L liegen die Algenwerte ohne Fische bei 8, 6 und 4, mit Fischen bei 8, 10 und 14 mg Trockenmasse/L. Die Wasserflohdichte liegt ohne Fische bei 15, 28 und 40 Tieren/L. Mit Fischen liegen die Werte dicht beieinander und mit zunehmender Nitratgabe etwas niedriger (13, 12 und 10 Tiere/L)."],
   ["2 · Auswerten","Der Unterschied zwischen hoher Zugabe und dem jeweiligen Ansatz ohne Zugabe hat für die Algen entgegengesetzte Vorzeichen. Ohne Fische sind es 4 − 8 = −4 mg Trockenmasse/L, mit Fischen 14 − 8 = +6 mg Trockenmasse/L. Die mittlere Dosis liegt in beiden Reihen dazwischen. Die höhere Nitratgabe geht also nur bei Fischbesatz mit mehr Algenbiomasse am Endtag einher. Zum geringeren Algenbestand ohne Fische passt dort die höhere Wasserflohdichte (40 gegenüber 15 Tieren/L). Mit Fischen bleibt die Dichte bei hoher Zugabe dagegen niedrig (10 gegenüber 13 Tieren/L ohne Zugabe)."],
   ["3 · Rückschluss ziehen","Die Daten stützen eine mögliche indirekte Wirkung der Fische auf die Algen. Bei hoher Nitratgabe leben in den Becken mit Fischen weniger Wasserflöhe und es bleibt mehr Algenbiomasse übrig als in den fischfreien Becken. Wenn die Fische Wasserflöhe gefressen haben, könnten insgesamt weniger Algen abgeweidet worden sein. Das würde erklären, warum sich das zusätzliche Nährstoffangebot bei Fischbesatz in einem größeren Algenbestand zeigen kann. Gemessen wurden Bestände am Endtag. Wie viel Algenmasse tatsächlich gefressen oder neu gebildet wurde, lässt sich daraus nicht bestimmen."]
  ],
  short:"„Bei hoher Nitratgabe gibt es mehr Algen.“ Das trifft nur auf die Reihe mit Fischen zu. Wer allein die beiden höchsten Säulen auswählt, übersieht die gegenläufige Beziehung in den fischfreien Becken.",
  enough:"Die Beschreibung ordnet jede Messreihe richtig zu. Die Auswertung nutzt für beide Fischbedingungen den passenden Ausgangsvergleich und verbindet die beiden Teilbilder. Der Rückschluss nutzt die bekannten Fraßbeziehungen, um das Muster fachlich zu deuten.",
  limit:"Die Differenz von 10 mg Algen-Trockenmasse/L zwischen den beiden Fischbedingungen bei hoher Zugabe ist ein Unterschied im Endbestand. Sie ist kein Messwert für die von Wasserflöhen gefressene Algenmenge. Dafür müsste man den Fraß gesondert untersuchen."
 }
];


function operatorCards(){
 return '<section aria-labelledby="operatortitel"><div class="section-head"><h2 id="operatortitel">Operatorentraining</h2></div><p class="lede">Schreibe zuerst deine Antwort. Vergleiche anschließend, welcher Beleg sie trägt und wo die Aussagekraft des Materials endet.</p><div class="cards">'+operatorTasks.map(q=>{
  const a=state.work["operator/"+q.id];
  const started=a?.value||Object.values(a?.drafts||{}).some(v=>v.trim());
  return '<a class="card" href="#operator/'+q.id+'"><h3>'+esc(q.title)+'</h3><p>'+esc(q.subject)+'</p><span class="end">'+(a?.revealed?'Antwort vergleichen':started?'Entwurf fortsetzen':'Aufgabe öffnen')+' →</span></a>';
 }).join("")+'</div></section>';
}
function operatorTable(data){
 return '<div class="scroll"><table><caption>Materialdaten</caption><thead><tr>'+data.heads.map(h=>'<th scope="col">'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+data.rows.map(row=>'<tr><th scope="row">'+esc(row[0])+'</th>'+row.slice(1).map(v=>'<td>'+esc(v)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
}
function oxygenChart(m){
 const x=day=>50+day*42, y=value=>207-value*18;
 const grid=[0,2,4,6,8,10].map(v=>'<line x1="50" x2="397" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#c3d4ca"/><text x="40" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>').join("");
 const days=m.days.map(d=>'<text x="'+x(d)+'" y="226" text-anchor="middle">'+d+'</text>').join("");
 const curves=m.series.map((s,k)=>{
  const pts=s.values.map((v,i)=>x(m.days[i])+','+y(v)).join(" ");
  const marks=s.values.map((v,i)=>k?'<rect x="'+(x(m.days[i])-3)+'" y="'+(y(v)-3)+'" width="6" height="6" fill="white" stroke="'+s.color+'" stroke-width="2"/>':'<circle cx="'+x(m.days[i])+'" cy="'+y(v)+'" r="5" fill="'+s.color+'"/>').join("");
  return '<polyline points="'+pts+'" fill="none" stroke="'+s.color+'" stroke-width="'+(k?2:4)+'" '+(k?'stroke-dasharray="7 5"':'')+'/>'+marks;
 }).join("");
 const tab=table(["Tag",...m.series.map(s=>s.label+" (mg/L)")],m.days.map((d,i)=>[d,...m.series.map(s=>s.values[i])]));
 return '<figure class="operator-chart"><figcaption>Morgendliche Sauerstoffkonzentration in den Versuchsbecken</figcaption><div class="operator-key"><span>● ━ A · mit Nitratgabe</span><span>□ ┄ B · ohne Nitratgabe</span></div><svg viewBox="0 0 425 250" role="img" aria-label="Liniendiagramm mit zwei Versuchsgruppen. Alle Messpunkte stehen auch in der folgenden Wertetabelle."><text x="8" y="15">O₂ (mg/L)</text>'+grid+'<path d="M50 23V207H397" fill="none" stroke="#354d49"/>'+days+curves+'<text x="212" y="245" text-anchor="middle">Zeit (Tage)</text></svg></figure><details><summary>Messwerte als Tabelle lesen</summary>'+operatorTable(tab)+'</details>';
}
function soilCarbonChart(m){
 const x0=103, scale=19;
 const ticks=[0,2,4,6,8,10,12].map(value=>{
  const x=x0+value*scale;
  return '<line x1="'+x+'" x2="'+x+'" y1="27" y2="168" stroke="#cfdbd6"/><text x="'+x+'" y="185" text-anchor="middle">'+value+'</text>';
 }).join("");
 const groups=m.data.rows.map(([label,cold,warm],index)=>{
  const y=38+index*68;
  const bars=[cold,warm].map((value,k)=>{
   const top=y+23*k;
   return '<rect x="'+x0+'" y="'+top+'" width="'+value*scale+'" height="17" fill="'+(k?'#80440f':'#005d51')+'"/><text x="'+(x0+value*scale+5)+'" y="'+(top+14)+'">'+value+'</text>';
  }).join("");
  return '<text x="95" y="'+(y+24)+'" text-anchor="end">'+esc(label)+'</text>'+bars;
 }).join("");
 return '<figure class="operator-chart"><figcaption>Mittlere Abgabe von Kohlenstoff als CO₂</figcaption><div class="operator-key"><span>■ 5 °C · oberer Balken</span><span>■ 15 °C · unterer Balken</span></div><svg viewBox="0 0 360 228" role="img" aria-label="Gruppiertes horizontales Balkendiagramm. Die Werte für beide Temperaturen sind auch in der Tabelle verfügbar."><text x="4" y="18">Bodenbedingung</text>'+ticks+groups+'<path d="M103 27V168H337" fill="none" stroke="#354d49"/><text x="213" y="207" text-anchor="middle">Als CO₂ abgegebener Kohlenstoff</text><text x="213" y="224" text-anchor="middle">(mg C je Probe in 7 Tagen)</text></svg></figure><details><summary>Messwerte als Tabelle lesen</summary>'+operatorTable(m.data)+'</details>';
}
function pondChart(m){
 const colors=["#005d51","#80440f"];
 const parts=m.panels.map(panel=>{
  const y=v=>140-100*v/panel.max;
  const grid=[0,1,2,3,4].map(i=>{
   const value=i*panel.max/4, row=y(value);
   return '<path d="M37 '+row+'H335" stroke="#cfdbd6"/><text x="30" y="'+(row+4)+'" text-anchor="end">'+value+'</text>';
  }).join("");
  const groups=m.doses.map((dose,i)=>{
   const center=85+100*i;
   const bars=[panel.without[i],panel.withFish[i]].map((v,k)=>{
    const left=center-30+32*k;
    return '<rect x="'+left+'" y="'+y(v)+'" width="27" height="'+(140-y(v))+'" fill="'+colors[k]+'"/><text x="'+(left+13.5)+'" y="'+(y(v)-4)+'" text-anchor="middle">'+v+'</text>';
   }).join("");
   return bars+'<text x="'+center+'" y="158" text-anchor="middle">'+dose+'</text>';
  }).join("");
  return '<svg viewBox="0 0 360 184" role="img" aria-label="'+esc(panel.label+' am Tag 14, in '+panel.unit+'. Werte siehe Tabelle.')+'"><text x="4" y="16">'+esc(panel.label+' ('+panel.unit+')')+'</text>'+grid+groups+'<path d="M37 39V140H335" fill="none" stroke="#354d49"/><text x="182" y="179" text-anchor="middle">Nitratgabe (mg/L)</text></svg>';
 }).join("");
 const tables=m.panels.map(panel=>'<h4>'+esc(panel.label+' ('+panel.unit+')')+'</h4>'+operatorTable(table(["Nitratgabe (mg/L)","Ohne Fische","Mit Fischen"],m.doses.map((v,i)=>[v,panel.without[i],panel.withFish[i]])))).join("");
 return '<figure class="operator-chart"><figcaption>Algen und Wasserflöhe am Tag 14</figcaption><div class="operator-key"><span>■ Links · ohne Fische</span><span>■ Rechts · mit Fischen</span></div>'+parts+'</figure><details><summary>Messwerte als Tabellen lesen</summary>'+tables+'</details>';
}
function drawOperator(q){
 const a=state.work["operator/"+q.id]||={};
 const material=q.material;
 const pos=operatorTasks.indexOf(q),nextTask=operatorTasks[pos+1];
 const canCompare=a.revealed;
 const example=Array.isArray(q.model)
  ? q.model.map(([step,answer])=>'<h4>'+esc(step)+'</h4><p>'+esc(answer)+'</p>').join("")
  : '<p>'+esc(q.model)+'</p>';
 const prompts=q.steps||[{label:"Deine Antwort",ask:q.ask}];
 const inputs=prompts.map((step,i)=>{
  const firstSpace=step.ask.indexOf(" ");
  const heading=q.steps?'<h3>'+esc((i+1)+' · '+step.label)+'</h3>':'';
  const label=q.steps?'Deine Antwort für Schritt '+(i+1):step.label;
  const id=q.steps?'operator-answer-'+i:'operator-answer';
  return heading+'<p><strong>'+esc(step.ask.slice(0,firstSpace))+'</strong>'+esc(step.ask.slice(firstSpace))+'</p><label class="input-row">'+esc(label)+text(id,(q.steps?a.drafts?.[i]:a.value)||"")+'</label>';
 }).join("");
 main.innerHTML=link("klausur","← Klausurtraining","toplink")+'<p class="eyebrow">Operatorentraining · '+(pos+1)+' von '+operatorTasks.length+'</p><h1>'+esc(q.title)+'</h1><section class="panel"><h2>Was wird erwartet?</h2><p>'+esc(q.nrw)+'</p><p>'+esc(q.expectation)+'</p><p><a href="https://www.standardsicherung.schulministerium.nrw.de/system/files/media/document/file/bi_operatoren_ab_abitur2025.pdf" target="_blank" rel="noopener noreferrer">Operatorenübersicht Biologie NRW · ab Abitur 2025 (PDF)</a></p></section>'+
 '<section class="panel"><h2>'+esc(material.title)+'</h2><p>'+esc(material.intro)+'</p>'+(material.chart?material.chart(material):operatorTable(material.data))+(q.extra?'<h3>Zusatzbeobachtungen</h3><p>'+esc(q.extra)+'</p>':'')+'</section>'+
 '<section class="panel"><h2>Schreibauftrag</h2>'+inputs+
 '<div class="actions">'+btn("operator-compare","Mit Musterlösung vergleichen",true)+'</div><p id="operator-notice" role="status"></p>'+
 '<details class="feedback" id="operator-solution" '+(canCompare?'':'hidden')+'><summary>Musterlösung und Begründung</summary><h3>Musterlösung</h3>'+example+'<h3>Was wäre zu knapp?</h3><p>'+esc(q.short)+'</p><h3>Warum reicht die Musterlösung?</h3><p>'+esc(q.enough)+'</p><h3>Wo endet die Aussagekraft?</h3><p>'+esc(q.limit)+'</p></details></section>'+
 '<div class="actions">'+(nextTask?link("operator/"+nextTask.id,"Weiter: "+nextTask.title):link("klausur","Zurück zum Klausurtraining"))+'</div>';
 const fields=prompts.map((_,i)=>el(q.steps?'operator-answer-'+i:'operator-answer'));
 const solution=el("operator-solution"),notice=el("operator-notice");
 fields.forEach((field,i)=>field.oninput=()=>{
  if(q.steps)(a.drafts||={})[i]=field.value;else a.value=field.value;
  notice.textContent="";
  if(!field.value.trim()){a.revealed=false;solution.hidden=true;solution.open=false;}
  save();
 });
 bind("operator-compare",()=>{
  const missing=fields.findIndex(field=>!field.value.trim());
  if(missing>=0){notice.textContent=q.steps?'Ergänze zuerst deinen Antwortversuch für Schritt '+(missing+1)+'.':"Schreibe zuerst einen eigenen Antwortversuch.";fields[missing].focus();return;}
  a.revealed=true;save();solution.hidden=false;solution.open=true;solution.querySelector("summary").focus();
 });
}
