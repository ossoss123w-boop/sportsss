import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "buffstreams",
  nombre: "BuffStreams",
  deportes: ["Baloncesto", "NFL", "Ciclismo", "Golf"],
  origen: "https://buffstreams.app",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `https://buffstreams.app/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
