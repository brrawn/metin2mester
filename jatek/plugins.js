// PLUGINOK – itt módosítsd vagy bővítsd a játékot.
// Elérhető: g (a játékos adatai), api.log(szöveg), api.save()
window.PLUGINS = [
  {
    name: "Üdvözlés",
    onStart(g, api) { api.log("Üdv a Csillagkő vidéken! Törd a követ. Parancsok: /segitseg"); }
  },
  {
    name: "Ajándék parancs",
    commands: {
      "/ajandek": (g, api) => { g.gold += 500; api.log("Kaptál 500 tallért."); }
    }
  },
  {
    name: "Szintlépés bónusz",
    onLevelUp(g, api) { const b = g.level * 50; g.gold += b; api.log("Szintbónusz: " + b + " tallér."); }
  }
  // Új plugin: tegyél vesszőt az előző } után, és írd ide a sajátodat.
  // Lehetséges események: onStart, onStoneBroken(g, api, ko), onLevelUp, commands
];

// Kövek: név, szükséges szint, életerő, jutalom, a kő ütése, szín
window.STONES = [
  { name: "Mohos kő",     level: 1,  hp: 60,   xp: 30,  gold: 40,  hit: 3,  color: "#5f8a5a" },
  { name: "Parázskő",     level: 4,  hp: 220,  xp: 90,  gold: 120, hit: 8,  color: "#b4552d" },
  { name: "Fagyos kő",    level: 8,  hp: 650,  xp: 240, gold: 320, hit: 17, color: "#3f7fae" },
  { name: "Viharkő",      level: 13, hp: 1600, xp: 600, gold: 800, hit: 32, color: "#6a55a8" },
  { name: "Csillagszív",  level: 20, hp: 4200, xp: 1500,gold: 2200,hit: 60, color: "#b8912c" }
];
