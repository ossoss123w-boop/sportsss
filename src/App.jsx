import { useEffect, useMemo, useState } from "react";
import { CATEGORIAS_DEPORTES, porDeporte, buscarFuentesEvento } from "./providers/index.js";
import { cargarEventosDeportivos } from "./services/sportsData.js";
import StreamModal from "./components/StreamModal.jsx";

function formatearHoraLocal(isoUtc) {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoUtc));
  } catch {
    return isoUtc;
  }
}

export default function App() {
  const [eventos, setEventos] = useState([]);
  const [cargandoEventos, setCargandoEventos] = useState(true);
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");

  const [eventoModal, setEventoModal] = useState(null);
  const [fuentesModal, setFuentesModal] = useState([]);
  const [extrayendoFuentes, setExtrayendoFuentes] = useState(false);

  useEffect(() => {
    let cancelado = false;
    cargarEventosDeportivos()
      .then((lista) => {
        if (!cancelado) setEventos(lista);
      })
      .finally(() => {
        if (!cancelado) setCargandoEventos(false);
      });
    return () => {
      cancelado = true;
    };
  }, []);

  const eventosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return eventos.filter((ev) => {
      if (categoriaActiva !== "Todos" && ev.deporte !== categoriaActiva) return false;
      if (!q) return true;
      const texto = `${ev.deporte} ${ev.liga} ${ev.local} ${ev.visitante}`.toLowerCase();
      return texto.includes(q);
    });
  }, [eventos, categoriaActiva, busqueda]);

  const abrirReproductor = async (evento) => {
    setEventoModal(evento);
    setFuentesModal(evento.fuentes || []);
    setExtrayendoFuentes(true);

    try {
      const fuentes = await buscarFuentesEvento(evento);
      setFuentesModal(fuentes);
      setEventos((prev) =>
        prev.map((item) => (item.id === evento.id ? { ...item, fuentes } : item))
      );
    } finally {
      setExtrayendoFuentes(false);
    }
  };

  const proveedoresManuales = useMemo(() => {
    return porDeporte(categoriaActiva).slice(0, 3);
  }, [categoriaActiva]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white">
              BY<span className="text-amber-500">MONTANA</span>
            </h1>
            <p className="text-xs text-zinc-400">
              Agregador deportivo en directo · 10 categorías · Cloudflare Workers
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar equipo, liga o evento..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        <nav
          aria-label="Categorías deportivas"
          className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3"
        >
          {["Todos", ...CATEGORIAS_DEPORTES].map((cat) => {
            const activa = categoriaActiva === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaActiva(cat)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  activa
                    ? "bg-amber-500 text-zinc-950"
                    : "border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-zinc-700 hover:text-white"
                }`}
              >
                {cat === "Futbol" ? "Fútbol" : cat}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {cargandoEventos ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/60"
              />
            ))}
          </div>
        ) : eventosFiltrados.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
            <p className="text-lg font-bold text-white">No hay eventos que coincidan con tu filtro</p>
            <p className="mt-1 text-sm text-zinc-400">
              Buscar manualmente en 3 proveedores:
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {proveedoresManuales.map((prov) => {
                const href = busqueda.trim()
                  ? prov.buildSearchHurl(busqueda.trim())
                  : prov.origen;
                return (
                  <a
                    key={prov.id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300 transition hover:bg-amber-500/20"
                  >
                    Buscar manualmente en {prov.nombre} ↗
                  </a>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {eventosFiltrados.map((ev) => {
              const enDirecto = ev.estado === "EN DIRECTO";
              const provsCompatibles = porDeporte(ev.deporte);
              const enlacesManuales = provsCompatibles.slice(0, 3);
              const queryEvento = [ev.local, ev.visitante].filter(Boolean).join(" ");

              return (
                <article
                  key={ev.id}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 transition hover:border-zinc-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-zinc-400">
                        {ev.deporte === "Futbol" ? "Fútbol" : ev.deporte} · {ev.liga}
                      </span>

                      {enDirecto ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-0.5 text-[11px] font-bold text-red-400">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                          EN DIRECTO
                        </span>
                      ) : (
                        <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-300">
                          PRÓXIMAMENTE
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 text-base font-bold text-white">
                      {ev.local}
                      {ev.visitante && (
                        <span className="block text-sm font-medium text-zinc-300">
                          vs {ev.visitante}
                        </span>
                      )}
                    </h2>

                    <p className="mt-2 text-xs text-zinc-400">
                      Inicio: {formatearHoraLocal(ev.inicio_utc)} · {provsCompatibles.length}{" "}
                      proveedores compatibles
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2 border-t border-zinc-800/80 pt-3">
                    <button
                      type="button"
                      onClick={() => abrirReproductor(ev)}
                      className="w-full rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
                    >
                      Ver señales ({ev.fuentes?.length ? `${ev.fuentes.length} listas` : "Extraer streams"})
                    </button>

                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500">
                      <span>Buscar manualmente:</span>
                      {enlacesManuales.map((prov) => (
                        <a
                          key={prov.id}
                          href={prov.buildSearchHurl(queryEvento)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-400 underline hover:text-amber-400"
                        >
                          {prov.nombre}
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <StreamModal
        evento={eventoModal}
        fuentes={fuentesModal}
        cargando={extrayendoFuentes}
        onClose={() => setEventoModal(null)}
      />
    </div>
  );
}
