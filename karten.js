// ============================================================
//  EREIGNISKARTEN – Last Oskar Ultra
//  Hier kannst du die Karten ändern, löschen oder neue anhängen.
//
//  Jede Karte hat 5 Felder:
//    symbol  – große Zahl/Zeichen oben auf der Karte (z. B. "+5", "−2", "★")
//    titel   – Überschrift
//    text    – kurze Geschichte
//    aktion  – was der Spieler tun muss
//    hinweis – optionaler Zusatz in klein ("" = keiner)
//    glueck  – true = "Glück gehabt", false = "Pech gehabt"
//
//  Wichtig: Text immer in "Anführungszeichen", nach jeder Karte ein Komma.
// ============================================================

const KARTEN = [
  { symbol: "−1", titel: "Schnürsenkel offen", text: "Mitten auf dem Weg am Schwabinger Bach. Doppelknoten wäre klüger gewesen.", aktion: "1 Runde aussetzen", hinweis: "Du würfelst in der nächsten Runde nicht.", glueck: false },
  { symbol: "+20", titel: "Runner's High", text: "Plötzlich fühlt sich alles leicht an. Du fliegst.", aktion: "1 Kilometer vor", hinweis: "Zieh 20 Felder nach vorn.", glueck: true },
  { symbol: "−1", titel: "Spontanes Bier am Chinesischen Turm", text: "Der Biergarten ruft. Eine Maß ist schnell bestellt, aber nicht schnell getrunken.", aktion: "1 Runde aussetzen", hinweis: "Du würfelst in der nächsten Runde nicht.", glueck: false },
  { symbol: "+5", titel: "Du hast deinen Crush gesehen", text: "Rücken gerade, Schritt länger, Lächeln an.", aktion: "5 Felder vor", hinweis: "", glueck: true },
  { symbol: "+2", titel: "Abkürzung durchs Gebüsch", text: "Niemand hat's gesehen. Hoffentlich.", aktion: "2 Felder vor", hinweis: "", glueck: true },
  { symbol: "↺", titel: "Strava vergessen", text: "Die Uhr lief nicht mit. Ohne Aufzeichnung ist es nicht passiert.", aktion: "Zurück zum letzten roten Kilometerfeld", hinweis: "", glueck: false },
  { symbol: "−3", titel: "Surfer an der Eisbachwelle", text: "Du bleibst stehen und schaust zu. Nur eine Welle. Na gut, drei.", aktion: "3 Felder zurück", hinweis: "", glueck: false },
  { symbol: "↺", titel: "Falsch abgebogen am Monopteros", text: "Der Hügel sah nach einer guten Idee aus.", aktion: "Zurück zum Monopteros", hinweis: "Steht der Monopteros hinter dir: 4 Felder zurück.", glueck: false },
  { symbol: "−2", titel: "Ente blockiert den Weg", text: "Am Kleinhesseloher See gilt Vorfahrt für Federvieh.", aktion: "2 Felder zurück", hinweis: "", glueck: false },
  { symbol: "+4", titel: "Rückenwind", text: "Der Föhn schiebt von hinten an.", aktion: "4 Felder vor", hinweis: "", glueck: true },
  { symbol: "+2", titel: "Banane von der Crew", text: "Frischer Zucker, frischer Mut.", aktion: "Nächster Wurf +2", hinweis: "", glueck: true },
  { symbol: "−1", titel: "Blase am Fuß", text: "Jeder Schritt erinnert dich daran.", aktion: "Nächste 2 Würfe je −1", hinweis: "", glueck: false },
  { symbol: "−2", titel: "Radfahrer klingelt dich vom Weg", text: "Kurzer Ausflug ins Gras.", aktion: "2 Felder zurück", hinweis: "", glueck: false },
  { symbol: "+6", titel: "Zweiter Frühling um 4 Uhr nachts", text: "Alle anderen werden müde. Du wirst wach.", aktion: "6 Felder vor", hinweis: "", glueck: true },
  { symbol: "−3", titel: "Kopfhörer-Akku leer", text: "Ohne Musik zieht sich die Runde.", aktion: "3 Felder zurück", hinweis: "", glueck: false },
  { symbol: "⇢", titel: "Windschatten", text: "Du hängst dich an die Figur vor dir.", aktion: "Zieh mit der nächsten Figur vor dir gleich", hinweis: "Ist keine vor dir: 3 Felder vor.", glueck: true },
  { symbol: "−1", titel: "Glocke verpasst", text: "Zu spät im Startbereich. Die Runde ist ohne dich gestartet.", aktion: "1 Runde aussetzen", hinweis: "", glueck: false },
  { symbol: "−1", titel: "Fotograf am Wegrand", text: "Du posierst. Das Foto wird legendär, die Zeit leider nicht.", aktion: "1 Feld zurück", hinweis: "", glueck: false },
  { symbol: "↻", titel: "Gel eingeworfen", text: "Koffein und Zucker in einem Päckchen.", aktion: "Sofort nochmal würfeln", hinweis: "", glueck: true },
  { symbol: "★", titel: "Joker", text: "Behalte diese Karte im Kopf.", aktion: "Einmal Aussetzen ignorieren", hinweis: "Gilt bis zum Spielende.", glueck: true },
];
