import { resolverFuente } from "./_extractor.js";

const provider = {
  id: "daddylive",
  nombre: "DaddyLive HD",
  deportes: ["Motor", "Golf", "Ciclismo"],
  origen: "https://daddylive.eu",
  idiomaDefault: "EN",
  preferHls: true,
  buildSearchHurl(q) {
    return `https://daddylive.eu/?s=${encodeURIComponent(q)}`;
  },
  async buscar(evento) {
    const q = [evento.local, evento.visitante].filter(Boolean).join(" ");
    const fuentes = await resolverFuente(evento, this, [
      `${this.origen}/24-7-channels.php`,
      this.buildSearchHurl(q),
      this.origen,
    ]);
    return fuentes.map((f) => ({ ...f, tipo: "hls" }));
  },
};

export default provider;
