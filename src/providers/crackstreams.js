import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "crackstreams",
  nombre: "CrackStreams",
  deportes: ["Futbol", "MMA", "Baloncesto", "NFL", "Tenis", "Cricket", "Rugby", "Ciclismo", "Golf"],
  origen: "https://crackstreams.biz",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://crackstreams.biz/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
