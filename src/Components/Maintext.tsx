import { useEffect, useState } from "react";

interface TimeLeft {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

const MENSAJES_FAMILIA: string[] = [
  "Les desea un feliz año nuevo 2027, que el próximo año esté lleno de bendiciones para cada uno y que se cumplan todos los propósitos que tienen para las próximas 52 semanas.",

  "Les desea que este 2027 venga cargado de mucha salud, éxitos personales, tranquilidad y motivos de sobra para brindar.",

  "Les desea un 2027 lleno de sabiduría para tomar grandes decisiones, fuerza para superar cualquier reto y alegría en cada paso que den.",
  
  "Les desea que cada uno de los 12 meses del 2027 traiga consigo buenas noticias, crecimiento personal y sueños cumplidos.",
  
  "Les desea un feliz año nuevo 2027, donde los esfuerzos del pasado se conviertan en las grandes victorias de este nuevo ciclo.",
  
  "Les desea que este nuevo año sea el comienzo de una etapa increíble, llena de bienestar, claridad mental y proyectos exitosos.",

  "Les desea un 2027 con energía renovada, puertas abiertas a nuevas oportunidades y razones de sobra para sonreír cada día.",

  "Les desea otros 365 días llenos de nuevas oportunidades, prosperidad, buena energía y metas alcanzadas en este 2027.",

  "Les desea un 2027 lleno de abundancia, proyectos hechos realidad y momentos inolvidables. ¡Brindemos por todo lo bueno que está por llegar!",

  "Les desea que en este nuevo año nunca les falten las buenas energías, los nuevos comienzos ni las ganas de celebrar la vida. ¡Feliz Año Nuevo 2027!"

];

export default function Maintext() {
  const [name] = useState("Darwin Alexis Guerrero Baos");
  const [esAnioNuevo, setEsAnioNuevo] = useState<boolean>(false);

  const [indiceMensaje, setIndiceMensaje] = useState<number>(() =>
    Math.floor(Math.random() * MENSAJES_FAMILIA.length)
  );
  const [visible, setVisible] = useState(false);



  const generatemsj=()=>{
    let newindice: number;
    do {
      newindice= Math.floor(Math.random()*MENSAJES_FAMILIA.length)
    } while (newindice== indiceMensaje  && MENSAJES_FAMILIA.length > 1 );{
      setIndiceMensaje(newindice)
    }
  }
  useEffect(()=>{
  generatemsj()
  },[])
 
  const calcularTiempoRestante = (): TimeLeft => {
    const ahora = new Date();
    const proximoAnio = ahora.getFullYear() + 1;
    const fechaObjetivo = new Date(`January 1, ${proximoAnio} 00:00:00`);
    const diferencia = fechaObjetivo.getTime() - ahora.getTime();

    if (diferencia <= 0) {
        setEsAnioNuevo(true)
      return { dias: 0, horas: 0, minutos: 0, segundos: 0 };
    }

    return {
      dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
      horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
      minutos: Math.floor((diferencia / 1000 / 60) % 60),
      segundos: Math.floor((diferencia / 1000) % 60),
    };
  };

  const [tiempoRestante, setTiempoRestante] = useState<TimeLeft>(
    calcularTiempoRestante()
  );

  useEffect(() => {
    const animTimer = setTimeout(() => setVisible(true), 100);
    const intervalo = setInterval(() => {
      setTiempoRestante(calcularTiempoRestante());
    }, 1000);
    return () => {
      clearTimeout(animTimer);
      clearInterval(intervalo);
    };
  }, []);
  const formatear = (num: number) => String(num).padStart(2, "0");

  return (
    <div className=" flex flex-col justify-center items-center mx-12 gap-y-8 text-center">
      <h1
        className={`text-5xl md:text-4xl text-orange-400 metal-mania-regular uppercase transition-all duration-1000 ease-out transform ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {name}
      </h1>
      <p
        className={`max-w-3xl text-white text-lg md:text-2xl uppercase montserrat-regular transition-all duration-1000 delay-300 ease-out transform ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {MENSAJES_FAMILIA[indiceMensaje]}
      </p>

      {esAnioNuevo ? (
        <div className="text-2xl text-center md:text-6xl text-orange-400 metal-mania-regular uppercase animate-bounce">
          🎉 ¡Feliz Año Nuevo 2027! 🥂
        </div>
      ) : (
        <div className="flex flex-col">          
              <p className={`max-w-3xl text-white text-lg md:text-xl uppercase font-bold transition-all duration-1000 delay-300 ease-out transform ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}>Falta:</p>
            <div
              className={`flex gap-4 md:gap-6 mt-4 transition-all duration-1000 delay-500 ease-out transform ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {[
                { etiqueta: "Días", valor: tiempoRestante.dias },
                { etiqueta: "Horas", valor: tiempoRestante.horas },
                { etiqueta: "Minutos", valor: tiempoRestante.minutos },
                { etiqueta: "Segundos", valor: tiempoRestante.segundos },
              ].map((item) => (
                <div
                  key={item.etiqueta}
                  className="flex flex-col items-center bg-white/10 backdrop-blur-sm border border-orange-400/40 rounded-xl px-4 py-3 min-w-[75px] md:min-w-[95px]"
                >
                  <span className="text-3xl md:text-5xl text-orange-400 metal-mania-regular">
                    {formatear(item.valor)}
                  </span>
                  <span className="text-xs md:text-sm text-gray-300 uppercase montserrat-regular mt-1">
                    {item.etiqueta}
                  </span>
                </div>
              ))}
            </div>
              <p  className={`max-w-3xl text-white sm: mt-5 text-lg md:text-xl uppercase font-bold transition-all duration-1000 delay-300 ease-out transform ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}>para el proximo año</p>
        </div>
      )}
    </div>
  );
}
