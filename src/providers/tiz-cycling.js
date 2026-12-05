import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "sportlemon",
  nombre: "SportLemon",
  deportes: ["Tenis", "Cricket", "Motor", "Futbol"],
  origen: "https://sportlemon.net",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://sportlemon.net/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
