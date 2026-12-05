import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "vipbox",
  nombre: "VIPBox",
  deportes: ["Baloncesto", "NFL", "Tenis", "Cricket", "Rugby", "Ciclismo", "Golf", "MMA"],
  origen: "https://vipbox.live",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://vipbox.live/search?q=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
