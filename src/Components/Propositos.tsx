import { useState, useEffect, type FormEvent } from "react"



interface Proposito {
  id: number;
  texto: string;
  completado: boolean;
}

export default function Propositos() {
    const [visible, setVisible]= useState(false)
      const [nuevoProposito, setNuevoProposito] = useState("");
  const [propositos, setPropositos] = useState<Proposito[]>(() => {
    const guardados = localStorage.getItem("propositos_anio_nuevo");
    return guardados ? JSON.parse(guardados) : [];
  });


    useEffect(() => {
        const animTimer = setTimeout(() => setVisible(true), 100);
        const intervalo = setInterval(() => {
        }, 1000);
        return () => {
          clearTimeout(animTimer);
          clearInterval(intervalo);
        };
      }, []);


        useEffect(() => {
    localStorage.setItem("propositos_anio_nuevo", JSON.stringify(propositos));
  }, [propositos]);


   const agregarProposito = (e: FormEvent) => {
    e.preventDefault();
    if (!nuevoProposito.trim()) return;
    const item: Proposito = {
      id: Date.now(),
      texto: nuevoProposito.trim(),
      completado: false,
    };

    setPropositos([...propositos, item]);
    setNuevoProposito("");
  };

    const eliminarProposito = (id: number) => {
    setPropositos(propositos.filter((p) => p.id !== id));
  };


   const alternarCompletado = (id: number) => {
    setPropositos(
      propositos.map((p) =>
        p.id === id ? { ...p, completado: !p.completado } : p
      )
    );
  };

  return (
      <div
        className={`w-full max-w-xl m-6 bg-white/5 backdrop-blur-md border border-orange-400/30 rounded-2xl p-6 transition-all duration-1000 delay-700 ease-out transform ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <h2 className="text-2xl text-orange-400 metal-mania-regular uppercase mb-4">
          Mis propósitos para el 2027
        </h2>
          <form onSubmit={agregarProposito} className="flex sm: flex-col md:flex-row gap-2 mb-5">
          <input
            type="text"
            value={nuevoProposito}
            onChange={(e) => setNuevoProposito(e.target.value)}
            placeholder="Escribe tu propósito para 2027..."
            className="flex-1 bg-black/40 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder-gray-400 montserrat-regular text-sm focus:outline-none focus:border-orange-400"
          />
          <div className="flex flex-col gap-y-4">
            {propositos.length >0 &&(
                <p className="text-white uppercase font-bold">{propositos.length} pRoposito(s)</p>
            )}
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-400 text-black font-bold px-5 py-2.5 rounded-xl uppercase montserrat-regular text-sm transition cursor-pointer"
          >
            Añadir
          </button>
          </div>
        </form>

         {propositos.length === 0 ? (
          <p className="text-gray-400 text-sm montserrat-regular italic">
            Aún no has agregado ningún propósito. ¡Escribe el primero arriba!
          </p>
        ) : (
          <ul className="space-y-2.5 text-left max-h-60 overflow-y-auto pr-1">
                <p className="text-white">Marca tus objeivos ya alcanzados</p>
            {propositos.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between bg-black/30 border border-white/10 rounded-xl px-4 py-3 gap-3">
                <div
                  onClick={() => alternarCompletado(item.id)}
                  className="flex items-center gap-3 cursor-pointer flex-1">
                  <input
                    type="checkbox"
                    checked={item.completado}
                    onChange={() => {}}
                    className="appearance-none w-4 h-4 rounded-full border border-gray-400 checked:bg-orange-400 checked:border-orange-400  cursor-pointer"
                  />
                  <span
                    className={`montserrat-regular  text-sm md:text-base transition ${
                      item.completado
                        ? "line-through text-gray-500"
                        : "text-white"
                    }`}
                  >
                    {item.texto}
                  </span>
                </div>
                <button
                  onClick={() => eliminarProposito(item.id)}
                  className="text-gray-400 hover:text-red-400 text-sm font-bold px-2 cursor-pointer transition"
                  title="Eliminar propósito"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
  )
}
