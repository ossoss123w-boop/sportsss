import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "rojadirecta",
  nombre: "Roja Directa",
  deportes: ["Futbol"],
  origen: "http://rojadirecta.me",
  idiomaDefault: "ES",
  buildSearchHurl(q) {
    return `http://rojadirecta.me/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.origen, this.buildSearchHurl(q)]);
  },
};

export default provider;
