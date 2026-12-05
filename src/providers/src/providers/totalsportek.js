import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "totalsportek",
  nombre: "TotalSportek",
  deportes: ["Tenis", "Cricket", "Motor", "Futbol"],
  origen: "https://totalsportek.pro",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://totalsportek.pro/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
