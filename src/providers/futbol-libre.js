import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "futbol-libre",
  nombre: "Fútbol Libre",
  deportes: ["Futbol"],
  origen: "https://futbol-libre.org",
  idiomaDefault: "ES",
  buildSearchHurl(q) {
    return `https://futbol-libre.org/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    return resolverFuente(evento, this, [this.buildSearchHurl(q), this.origen]);
  },
};

export default provider;
