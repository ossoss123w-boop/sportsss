import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "tarjetarojatv",
  nombre: "Tarjeta Roja TV",
  deportes: ["Futbol"],
  origen: "https://tarjetarojatv.fr",
  idiomaDefault: "ES",
  buildSearchHurl(q) {
    return `https://tarjetarojatv.fr/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.origen, this.buildSearchHurl(q)]);
  },
};

export default provider;
