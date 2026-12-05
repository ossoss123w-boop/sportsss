import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "kooralive",
  nombre: "Koora Live",
  deportes: ["Futbol"],
  origen: "https://kooralive.info",
  idiomaDefault: "AR",
  buildSearchHurl(q) {
    return `https://kooralive.info/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
