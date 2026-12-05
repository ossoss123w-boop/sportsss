import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "pirlotv",
  nombre: "Pirlo TV",
  deportes: ["Futbol"],
  origen: "https://pirlotv.fr",
  idiomaDefault: "ES",
  buildSearchHurl(q) {
    return `https://pirlotv.fr/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.origen, this.buildSearchHurl(q)]);
  },
};

export default provider;
