import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "fawanews",
  nombre: "FawaNews",
  deportes: ["Futbol"],
  origen: "http://www.fawanews.sc",
  idiomaDefault: "EN",
  buildSearchHurl(q) {
    return `http://www.fawanews.sc/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.origen, this.buildSearchHurl(q)]);
  },
};

export default provider;
