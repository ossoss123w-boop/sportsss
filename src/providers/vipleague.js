import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "vipleague",
  nombre: "VIPLeague",
  deportes: ["Baloncesto", "NFL", "Tenis", "Cricket", "Rugby", "Ciclismo", "Golf", "MMA"],
  origen: "https://vipleague.im",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://vipleague.im/search?q=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
