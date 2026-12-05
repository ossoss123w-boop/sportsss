import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "streameast",
  nombre: "StreamEast",
  deportes: ["Futbol", "MMA", "Baloncesto", "NFL", "Tenis", "Cricket", "Rugby", "Ciclismo", "Golf"],
  origen: "https://streameast.xyz",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://streameast.xyz/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
