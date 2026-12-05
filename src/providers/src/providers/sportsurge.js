import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "sportsurge",
  nombre: "Sportsurge",
  deportes: ["Futbol", "MMA", "Baloncesto", "NFL", "Tenis", "Cricket", "Rugby", "Ciclismo", "Golf"],
  origen: "https://sportsurge.net",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://sportsurge.net/#/groups/0?q=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.origen, this.buildSearchHurl(q)]);
  },
};

export default provider;
