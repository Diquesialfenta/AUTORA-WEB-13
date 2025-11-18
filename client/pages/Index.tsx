import { useState } from "react";

const LOGO_URL =
  "https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F63f8cfeca53e415eb1312c14b7bfa7b1?format=webp&width=800";
const PORTRAIT_URL =
  "https://cdn.builder.io/api/v1/image/assets%2F1e07f7a007ce46debac007bf01d7c40c%2F489a43f32b184d4fba13aa95b401a496?format=webp&width=1200";

export default function Index() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_70%_30%,hsl(var(--primary)/0.20),transparent)]" />
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/25 blur-3xl animate-float-slow" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl animate-float-slow" />
        </div>
        <div className="container grid gap-10 py-16 md:grid-cols-2 md:py-24 items-center">
          <div className="order-2 md:order-1">
            <div className="group relative mb-4 inline-flex items-center overflow-hidden rounded-full border border-white/40 bg-[linear-gradient(120deg,#fdebf2,#f8cfdd,#f3b3cb)] px-5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-rose-900 shadow-[0_15px_35px_rgba(243,179,203,0.35)] transition-transform hover:scale-[1.03]">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-[-30%] w-2/3 rounded-full bg-white/45 blur-2xl transition-all duration-700 ease-out group-hover:left-[55%]"
              />
              <span className="relative flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/60 text-rose-500 shadow-[0_0_12px_rgba(248,207,221,0.45)]">
                  ♡
                </span>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  Bienvenida
                  <span className="hidden text-[10px] tracking-[0.28em] text-rose-500/80 sm:inline">
                    a la casa de Kaida
                  </span>
                </span>
              </span>
            </div>
            <h1 className="font-brand text-5xl leading-tight sm:text-6xl">
              <span className="tracking-wide">KAIDA</span>{" "}
              <span className="text-accent">STERLING</span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-prose">
              Bienvenidos al rincón donde las palabras no se quedan quietas. Yo soy <strong>Kaida Sterling</strong>, y aquí no prometo verdades absolutas, pero sí emociones que tal vez os sacudan más de lo previsto. Pasad, poneos cómodos… y cuidado: en cualquier página podéis perder el corazón.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#obras"
                className="inline-flex items-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow-pink hover:scale-[1.02] active:scale-[0.98] transition"
              >
                Explorar obras
              </a>
              <a
                href="#biografia"
                className="inline-flex items-center rounded-full px-5 py-3 text-sm font-medium ring-1 ring-inset ring-border hover:bg-secondary transition"
              >
                Conocer más
              </a>
            </div>
          </div>

          <div className="relative order-1 md:order-2 flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-1 rounded-[34px] bg-gradient-to-br from-primary/30 via-transparent to-accent/30 blur-xl" />
              <img
                src={PORTRAIT_URL}
                alt="Retrato de Kaida Sterling"
                className="relative h-[420px] w-[420px] object-cover rounded-[28px] ring-2 ring-primary/40 shadow-glow-pink md:h-[520px] md:w-[520px] animate-float-slow"
              />
              <img
                src={LOGO_URL}
                alt="Logo Kaida Sterling"
                className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full ring-2 ring-background shadow-xl bg-black/90 p-1"
              />
            </div>
          </div>
        </div>
      </section>


      {/* BIOGRAFÍA */}
      <section id="biografia" className="container py-14 md:py-24">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-brand text-3xl sm:text-4xl">Biografía</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Un viaje entre imaginación, lealtad y destinos que cambian.
            </p>
            <div className="mt-6 rounded-2xl bg-secondary p-6 ring-1 ring-inset ring-border">
              <p className="text-sm text-muted-foreground">
                Desde niña descubrí que mi imaginación tenía más fuerza que la realidad que me rodeaba. Cuando el entorno me resultaba áspero o distante, buscaba consuelo en universos inventados. Durante años pensé que aquello era una carga, que me apartaba de lo que se esperaba de mí, pero con el tiempo comprendí que era un don. Hoy convivo en paz con esa parte de mí y la abrazo como lo que realmente es: mi manera de estar en el mundo.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                Nunca planifiqué dedicarme a la escritura. No hubo un día en el que decidiera convertirme en autora. Simplemente escribía porque me hacía feliz, porque me daba libertad, porque me sostenía. Fue una amiga quien me animó a mostrar mis textos y, hasta hoy, sigue siendo mi lectora más exigente y la primera en señalar lo que debo mejorar.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                No sé qué me diferencia de otras escritoras, y en realidad no lo busco. Nunca me comparo. Solo deseo que quien me lea descubra algo irrepetible, porque cada obra es distinta a la anterior. Me gusta imaginar que quien se adentra en mis páginas nunca sabe adónde le llevará el viaje: puede encontrarse con una ciudad iluminada por neones, con un salón de 1834 o con un amor imposible que cambia destinos.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                La creación de esta página web se debe a mi publicista, Evelyn. Yo no soy amiga de las redes sociales y mantengo TikTok casi por obligación; muchas veces solo lo utilizo para ver fragmentos de series. Sin embargo, sé que mis lectores merecen un espacio propio, un lugar donde encontrarme y donde mi trabajo esté a su alcance sin depender de algoritmos.
              </p>
            </div>
          </div>

          <div className="md:col-span-7 md:pl-10">
            <figure className="rounded-3xl bg-card p-6 ring-1 ring-inset ring-border shadow-sm">
              <blockquote className="text-xl leading-relaxed md:text-2xl font-brand">
                “Yo soy Kaida Sterling, y aquí no prometo verdades absolutas, pero sí emociones que tal vez os sacudan más de lo previsto.”
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                Mensaje de bienvenida
              </figcaption>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {[
                  "Kaida Sterling no solo escribe historias de amor, crea mundos donde el lector se rinde sin condiciones.",
                  "Su pluma es delicada y feroz al mismo tiempo; cada frase suya es un golpe directo al corazón.",
                  "Leer a Kaida Sterling es recordar que la lealtad y la pasión pueden cambiar el destino.",
                  "En cada novela logra algo casi imposible: hacer que el lector se sienta parte del secreto más íntimo de sus personajes.",
                  "Sus historias tienen la fuerza de un juramento y la fragilidad de una caricia. Son inolvidables.",
                ].map((q, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-secondary p-5 ring-1 ring-inset ring-border"
                  >
                    <p className="text-sm leading-relaxed">✨ {q}</p>
                  </div>
                ))}
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* OPINIONES (anchor) */}
      <div id="opiniones" className="sr-only" aria-hidden="true" />

      {/* CONTACTO / NEWSLETTER */}
      <section id="contacto" className="relative py-16 md:py-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="container grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h3 className="font-brand text-3xl">Recibe noticias y nuevos lanzamientos</h3>
            <p className="mt-3 text-muted-foreground">
              Suscríbete para recibir avances, relatos inéditos y fechas de firma.
            </p>
          </div>
          <form onSubmit={onSubmit} className="flex w-full max-w-xl gap-2">
            {submitted ? (
              <div className="rounded-xl bg-secondary px-4 py-3 text-sm text-foreground ring-1 ring-inset ring-border">
                ¡Gracias por suscribirte! Pronto recibirás noticias.
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu correo electrónico"
                  className="w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none ring-1 ring-inset ring-border focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-md hover:opacity-90 transition"
                >
                  Suscribirme
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
