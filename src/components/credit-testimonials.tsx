import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  { name: "Valeria Mendoza", role: "Directora General, Logística del Bajío", quote: "Buscábamos capital de trabajo y los procesos bancarios nos estaban frenando. Gracias a la asesoría de Abraham Solís entendimos qué opciones encajaban con nuestra operación y avanzamos con mucho mayor orden." },
  { name: "Ricardo Salgado", role: "Persona Física con Actividad Empresarial, Soluciones Industriales", quote: "Como persona física con actividad empresarial muchas veces te dejan a medias. El acompañamiento de Abraham Solís fue clave para ordenar mi expediente y revisar alternativas sin pagos por adelantado." },
  { name: "Alejandra Castellanos", role: "Socia Fundadora, Comercializadora Norte", quote: "Lo que más valoré fue la claridad desde el primer día. Gracias al apoyo de Abraham Solís pudimos evaluar opciones con respaldo de múltiples financieras aliadas sin perder tiempo en trámites confusos." },
  { name: "Eduardo Treviño", role: "Director de Operaciones, Manufactura y Maquinaria", quote: "Necesitábamos liquidez para respaldar un crecimiento operativo y no teníamos claridad de por dónde empezar. Con la guía de Abraham Solís tuvimos un diagnóstico directo y realista." },
  { name: "Mariana Villalobos", role: "Fundadora, Grupo Médico y Diagnóstico", quote: "Tener a Abraham Solís acompañándonos paso a paso hizo toda la diferencia; nos ayudó a revisar requisitos, tiempos y posibilidades de forma transparente y profesional." },
  { name: "Héctor Guzmán", role: "Director Comercial, Distribuidora Pacífico", quote: "Tras una respuesta lenta en banca tradicional, el seguimiento y la orientación de Abraham Solís nos permitieron analizar alternativas de financiamiento acordes a nuestra empresa." },
];

const testimonialBackgrounds = [
  "/images/testimonial-logistics.webp",
  "/images/testimonial-industrial.webp",
  "/images/testimonial-commerce.webp",
  "/images/testimonial-manufacturing.webp",
  "/images/testimonial-healthcare.webp",
  "/images/testimonial-distribution.webp",
];

export function CreditTestimonials() {
  const [paused, setPaused] = useState(false);

  return <div className={`credit-testimonials ${paused ? "is-paused" : ""}`} role="region" aria-label="Testimonios de clientes">
    <div className="testimonial-window" tabIndex={0} aria-label="Testimonios; enfoca para pausar el movimiento" onTouchStart={() => setPaused(true)}>
      <div className="testimonial-track">{[0, 1].map(copy => <div className="testimonial-group" key={copy} aria-hidden={copy === 1 || undefined}>
        {testimonials.map((item, index) => <article className="testimonial-card credit-testimonial-card" key={`${copy}-${item.name}`} style={{ backgroundImage: `linear-gradient(color-mix(in oklab, var(--background) 88%, transparent), color-mix(in oklab, var(--background) 94%, transparent)), url("${testimonialBackgrounds[index]}")` }}>
          <blockquote>“{item.quote}”</blockquote>
          <div className="testimonial-person"><div><strong>{item.name}</strong><small>{item.role}</small></div></div>
        </article>)}
      </div>)}</div>
    </div>
    <div className="carousel-controls"><Button variant="ghost" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? <Play /> : <Pause />}{paused ? "Reanudar testimonios" : "Pausar testimonios"}</Button></div>
  </div>;
}
