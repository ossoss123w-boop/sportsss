import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "methstreams",
  nombre: "MethStreams",
  deportes: ["Futbol", "MMA", "Baloncesto", "NFL", "Tenis", "Cricket", "Rugby", "Ciclismo", "Golf"],
  origen: "https://methstreams.com",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://methstreams.com/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
