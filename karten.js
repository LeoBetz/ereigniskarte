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
//    en_titel, en_text, en_aktion, en_hinweis – dieselbe Karte auf Englisch
//      (leer lassen = es wird der deutsche Text angezeigt)
//
//  Wichtig: Text immer in "Anführungszeichen", nach jeder Karte ein Komma.
// ============================================================

const KARTEN = [
  { symbol: "−1", titel: "Schnürsenkel offen", text: "Mitten auf dem Weg am Schwabinger Bach. Doppelknoten wäre klüger gewesen.", aktion: "1 Runde aussetzen", hinweis: "Du würfelst in der nächsten Runde nicht.", glueck: false,
    en_titel: "Shoelace untied", en_text: "Right in the middle of the path by the Schwabinger Bach. A double knot would have been smarter.", en_aktion: "Miss 1 turn", en_hinweis: "You don't roll the dice next round." },
  { symbol: "+20", titel: "Runner's High", text: "Plötzlich fühlt sich alles leicht an. Du fliegst.", aktion: "1 Kilometer vor", hinweis: "Zieh 20 Felder nach vorn.", glueck: true,
    en_titel: "Runner's high", en_text: "Suddenly everything feels light. You're flying.", en_aktion: "1 kilometre forward", en_hinweis: "Move 20 spaces ahead." },
  { symbol: "−1", titel: "Spontanes Bier am Chinesischen Turm", text: "Der Biergarten ruft. Eine Maß ist schnell bestellt, aber nicht schnell getrunken.", aktion: "1 Runde aussetzen", hinweis: "Du würfelst in der nächsten Runde nicht.", glueck: false,
    en_titel: "Spontaneous beer at the Chinese Tower", en_text: "The beer garden is calling. A Maß is quickly ordered, but not quickly finished.", en_aktion: "Miss 1 turn", en_hinweis: "You don't roll the dice next round." },
  { symbol: "+5", titel: "Du hast deinen Crush gesehen", text: "Rücken gerade, Schritt länger, Lächeln an.", aktion: "5 Felder vor", hinweis: "", glueck: true,
    en_titel: "You spotted your crush", en_text: "Back straight, longer stride, smile on.", en_aktion: "5 spaces forward", en_hinweis: "" },
  { symbol: "+2", titel: "Abkürzung durchs Gebüsch", text: "Niemand hat's gesehen. Hoffentlich.", aktion: "2 Felder vor", hinweis: "", glueck: true,
    en_titel: "Shortcut through the bushes", en_text: "Nobody saw it. Hopefully.", en_aktion: "2 spaces forward", en_hinweis: "" },
  { symbol: "↺", titel: "Strava vergessen", text: "Die Uhr lief nicht mit. Ohne Aufzeichnung ist es nicht passiert.", aktion: "Zurück zum letzten roten Kilometerfeld", hinweis: "", glueck: false,
    en_titel: "Forgot to start Strava", en_text: "Your watch wasn't recording. If it's not on Strava, it didn't happen.", en_aktion: "Back to the last red kilometre space", en_hinweis: "" },
  { symbol: "−3", titel: "Surfer an der Eisbachwelle", text: "Du bleibst stehen und schaust zu. Nur eine Welle. Na gut, drei.", aktion: "3 Felder zurück", hinweis: "", glueck: false,
    en_titel: "Surfers at the Eisbach wave", en_text: "You stop and watch. Just one wave. Okay, three.", en_aktion: "3 spaces back", en_hinweis: "" },
  { symbol: "↺", titel: "Falsch abgebogen am Monopteros", text: "Der Hügel sah nach einer guten Idee aus.", aktion: "Zurück zum Monopteros", hinweis: "Steht der Monopteros hinter dir: 4 Felder zurück.", glueck: false,
    en_titel: "Wrong turn at the Monopteros", en_text: "The hill looked like a good idea.", en_aktion: "Back to the Monopteros", en_hinweis: "If the Monopteros is behind you: 4 spaces back." },
  { symbol: "−2", titel: "Ente blockiert den Weg", text: "Am Kleinhesseloher See gilt Vorfahrt für Federvieh.", aktion: "2 Felder zurück", hinweis: "", glueck: false,
    en_titel: "Duck blocking the path", en_text: "At the Kleinhesseloher See, feathered traffic has right of way.", en_aktion: "2 spaces back", en_hinweis: "" },
  { symbol: "+4", titel: "Rückenwind", text: "Der Föhn schiebt von hinten an.", aktion: "4 Felder vor", hinweis: "", glueck: true,
    en_titel: "Tailwind", en_text: "The Föhn pushes you from behind.", en_aktion: "4 spaces forward", en_hinweis: "" },
  { symbol: "+2", titel: "Banane von der Crew", text: "Frischer Zucker, frischer Mut.", aktion: "Nächster Wurf +2", hinweis: "", glueck: true,
    en_titel: "Banana from the crew", en_text: "Fresh sugar, fresh courage.", en_aktion: "Next roll +2", en_hinweis: "" },
  { symbol: "−1", titel: "Blase am Fuß", text: "Jeder Schritt erinnert dich daran.", aktion: "Nächste 2 Würfe je −1", hinweis: "", glueck: false,
    en_titel: "Blister on your foot", en_text: "Every step reminds you of it.", en_aktion: "Next 2 rolls −1 each", en_hinweis: "" },
  { symbol: "−2", titel: "Radfahrer klingelt dich vom Weg", text: "Kurzer Ausflug ins Gras.", aktion: "2 Felder zurück", hinweis: "", glueck: false,
    en_titel: "Cyclist rings you off the path", en_text: "A short detour onto the grass.", en_aktion: "2 spaces back", en_hinweis: "" },
  { symbol: "+6", titel: "Zweiter Frühling um 4 Uhr nachts", text: "Alle anderen werden müde. Du wirst wach.", aktion: "6 Felder vor", hinweis: "", glueck: true,
    en_titel: "Second wind at 4 a.m.", en_text: "Everyone else gets tired. You wake up.", en_aktion: "6 spaces forward", en_hinweis: "" },
  { symbol: "−3", titel: "Kopfhörer-Akku leer", text: "Ohne Musik zieht sich die Runde.", aktion: "3 Felder zurück", hinweis: "", glueck: false,
    en_titel: "Headphones out of battery", en_text: "Without music the lap drags on.", en_aktion: "3 spaces back", en_hinweis: "" },
  { symbol: "⇢", titel: "Windschatten", text: "Du hängst dich an die Figur vor dir.", aktion: "Zieh mit der nächsten Figur vor dir gleich", hinweis: "Ist keine vor dir: 3 Felder vor.", glueck: true,
    en_titel: "Slipstream", en_text: "You tuck in behind the piece in front of you.", en_aktion: "Move up to the next piece ahead of you", en_hinweis: "If nobody is ahead: 3 spaces forward." },
  { symbol: "−1", titel: "Glocke verpasst", text: "Zu spät im Startbereich. Die Runde ist ohne dich gestartet.", aktion: "1 Runde aussetzen", hinweis: "", glueck: false,
    en_titel: "Missed the bell", en_text: "Too late in the start area. The lap started without you.", en_aktion: "Miss 1 turn", en_hinweis: "" },
  { symbol: "−1", titel: "Fotograf am Wegrand", text: "Du posierst. Das Foto wird legendär, die Zeit leider nicht.", aktion: "1 Feld zurück", hinweis: "", glueck: false,
    en_titel: "Photographer by the trail", en_text: "You strike a pose. The photo will be legendary, your time sadly not.", en_aktion: "1 space back", en_hinweis: "" },
  { symbol: "↻", titel: "Gel eingeworfen", text: "Koffein und Zucker in einem Päckchen.", aktion: "Sofort nochmal würfeln", hinweis: "", glueck: true,
    en_titel: "Gel down the hatch", en_text: "Caffeine and sugar in one little pack.", en_aktion: "Roll again right away", en_hinweis: "" },
  { symbol: "★", titel: "Joker", text: "Behalte diese Karte im Kopf.", aktion: "Einmal Aussetzen ignorieren", hinweis: "Gilt bis zum Spielende.", glueck: true,
    en_titel: "Joker", en_text: "Keep this card in mind.", en_aktion: "Ignore one 'miss a turn'", en_hinweis: "Valid until the end of the game." },
];
