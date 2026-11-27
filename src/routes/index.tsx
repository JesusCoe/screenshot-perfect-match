import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Menu, Navigation, Phone, Wheat, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import calzoneImg from "@/assets/calzone.jpg";
import chocolatinImg from "@/assets/chocolatin.jpg";
import heroImg from "@/assets/hero.jpg";
import cuceiLogo from "@/assets/logo-cucei.webp.asset.json";
import orejasImg from "@/assets/orejas.jpg";
import panDeCajaImg from "@/assets/pan-de-caja.jpg";
import panDeMuertoImg from "@/assets/pan-de-muerto.jpg";
import trenzaImg from "@/assets/trenza.jpg";
import { BAKERY, buildWhatsAppUrl, orderSchema, prefillFor } from "@/lib/bakery";

const TITLE = "El Horno de José — Panadería artesanal en Zapopan";
const DESCRIPTION =
  "Chocolatines, orejas, trenzas y más pan artesanal recién horneado en Zapopan, Jalisco. Haz tu pedido por WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#panes", label: "Nuestros Panes" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#pedido", label: "Hacer Pedido" },
];

type Product = {
  name: string;
  description: string;
  price: number;
  image: string;
  imageClass?: string;
};

const PRODUCTS: Product[] = [
  {
    name: "Chocolatín",
    description: "Hojaldre de mantequilla relleno de chocolate, con un toque de azúcar glass.",
    price: 28,
    image: chocolatinImg,
  },
  {
    name: "Calzone",
    description: "Hojaldre dorado y crujiente, hecho a mano y espolvoreado con azúcar glass.",
    price: 30,
    image: calzoneImg,
  },
  {
    name: "Orejas de hojaldre",
    description: "Hojaldre de mantequilla caramelizado, crujiente en cada mordida.",
    price: 20,
    image: orejasImg,
  },
  {
    name: "Trenza",
    description: "Masa trenzada a mano con nuez y un glaseado caramelizado.",
    price: 120,
    image: trenzaImg,
  },
  {
    name: "Pan de caja",
    description: "Hogaza artesanal con arándanos y semillas, ideal para rebanar.",
    price: 85,
    image: panDeCajaImg,
  },
  {
    name: "Pan de muerto",
    description: "Pan de temporada con azahar y mantequilla, cubierto de azúcar.",
    price: 45,
    image: panDeMuertoImg,
    imageClass: "object-[center_78%]",
  },
];

const SCHOOL = [
  { label: "Alumno", value: "Jesus Antonio Cordero Estrada" },
  { label: "Materia", value: "Desarrollo de Aplicaciones Web en la Nube y Móviles" },
  { label: "Profesor", value: "Zeus Emmanuel Gutiérrez Cobián" },
  { label: "Calendario", value: "2026B" },
];

const MAPS_QUERY = encodeURIComponent(BAKERY.address);
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-visible={visible} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41Z" />
    </svg>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#inicio" className="flex items-center gap-2 text-foreground">
          <Wheat className="h-6 w-6 text-primary" aria-hidden="true" />
          <span className="font-display text-xl font-bold tracking-tight">{BAKERY.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {NAV.slice(0, 3).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-foreground/80 transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
          <a href="#pedido" className="btn btn-gold px-5 py-2.5 text-sm">
            Hacer Pedido
          </a>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-foreground md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-border px-5 pb-5 pt-2 md:hidden"
          aria-label="Principal móvil"
        >
          <ul className="flex flex-col">
            {NAV.slice(0, 3).map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-semibold text-foreground/90"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#pedido"
            onClick={() => setOpen(false)}
            className="btn btn-gold mt-2 w-full px-5 py-3 text-base"
          >
            Hacer Pedido
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="bg-background lg:px-5 lg:pt-5">
      <div className="relative isolate mx-auto max-w-5xl overflow-hidden bg-espresso lg:rounded-3xl lg:shadow-warm">
        <img
          src={heroImg}
          alt="Pan de hojaldre recién horneado, espolvoreado con azúcar glass"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          className="bg-hero-overlay absolute inset-0 -z-10 backdrop-blur-[1px]"
          aria-hidden="true"
        />
        <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-20 lg:min-h-[34rem] lg:px-10 text-espresso-foreground">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Panadería artesanal · Zapopan
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            El sabor tradicional recién salido del horno
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-espresso-foreground/90">
            Amasamos cada mañana con recetas de familia, mantequilla de verdad y mucha paciencia.
            Pasa por tu pan calientito o pídelo por WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pedido" className="btn btn-gold px-7 py-3.5 text-base">
              Haz tu pedido ahora
            </a>
            <a
              href="#panes"
              className="btn border border-espresso-foreground/50 px-7 py-3.5 text-base text-espresso-foreground hover:bg-espresso-foreground/10"
            >
              Ver nuestros panes
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}

function Catalog({ onOrder }: { onOrder: (productName: string) => void }) {
  return (
    <section id="panes" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Nuestros Panes"
            title="Horneados hoy, como en casa"
            text="Los favoritos de la casa. Elige el tuyo y te lo apartamos."
          />
        </Reveal>
        <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <li key={product.name}>
              <Reveal className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-warm">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${product.imageClass ?? "object-center"}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
                      <p className="shrink-0 font-bold text-accent">
                        ${product.price} <span className="text-xs font-semibold">MXN</span>
                      </p>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOrder(product.name)}
                      className="btn btn-gold mt-5 w-full px-5 py-3 text-sm"
                    >
                      Pedir este pan
                    </button>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AboutAndLocation() {
  return (
    <section id="ubicacion" className="scroll-mt-20 bg-secondary px-5 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Sobre nosotros
          </p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            Pan hecho con manos, tiempo y cariño
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            En El Horno de José encendemos el horno antes de que salga el sol. Cada pieza se amasa a
            mano, se deja reposar sin prisa y se hornea en tandas pequeñas, para que el pan que
            llevas a tu mesa sepa a lo de siempre: a casa.
          </p>

          <dl className="mt-8 space-y-5">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-bold text-foreground">Dirección</dt>
                <dd className="text-muted-foreground">{BAKERY.address}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="font-bold text-foreground">Horarios</dt>
                {BAKERY.hours.map((slot) => (
                  <dd key={slot.days} className="text-muted-foreground">
                    {slot.days}: {slot.time}
                  </dd>
                ))}
              </div>
            </div>
          </dl>

          <a
            href={MAP_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold mt-8 px-6 py-3 text-sm"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Cómo llegar en Google Maps
          </a>
        </Reveal>

        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border shadow-warm">
            <iframe
              title="Mapa de El Horno de José en Zapopan, Jalisco"
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-80 w-full border-0 sm:h-[26rem]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type FieldErrors = { name?: string; message?: string };

function OrderForm({
  message,
  onMessageChange,
  messageRef,
}: {
  message: string;
  onMessageChange: (value: string) => void;
  messageRef: React.RefObject<HTMLTextAreaElement | null>;
}) {
  const [name, setName] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = orderSchema.safeParse({ name, message });
    if (!result.success) {
      const next: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if ((field === "name" || field === "message") && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    window.open(buildWhatsAppUrl(result.data), "_blank", "noopener,noreferrer");
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40";

  return (
    <section id="pedido" className="scroll-mt-20 px-5 py-20">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <SectionHeading
            eyebrow="Hacer Pedido"
            title="Haz tu pedido directo a nuestro horno"
            text="Escríbenos qué se te antoja y lo tendremos listo para ti."
          />
          <form
            noValidate
            onSubmit={handleSubmit}
            className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-warm sm:p-8"
          >
            <div>
              <label htmlFor="order-name" className="text-sm font-bold text-foreground">
                Nombre completo
              </label>
              <input
                id="order-name"
                name="name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ej. María Hernández"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "order-name-error" : undefined}
                className={fieldClass}
              />
              {errors.name && (
                <p
                  id="order-name-error"
                  role="alert"
                  className="mt-2 text-sm font-medium text-destructive"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="order-message" className="text-sm font-bold text-foreground">
                Pedido / Mensaje
              </label>
              <textarea
                id="order-message"
                name="message"
                ref={messageRef}
                required
                rows={5}
                maxLength={1000}
                value={message}
                onChange={(event) => onMessageChange(event.target.value)}
                placeholder="Ej. 6 chocolatines, 4 orejas y 1 pan de caja para las 6:00 PM"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "order-message-error" : undefined}
                className={fieldClass}
              />
              {errors.message && (
                <p
                  id="order-message-error"
                  role="alert"
                  className="mt-2 text-sm font-medium text-destructive"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-whatsapp mt-6 w-full px-6 py-4 text-base">
              <WhatsAppIcon className="h-5 w-5" />
              Enviar pedido por WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-espresso px-5 py-12 text-espresso-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="flex items-center gap-2 font-display text-2xl font-bold">
            <Wheat className="h-6 w-6 text-primary" aria-hidden="true" />
            {BAKERY.name}
          </p>
          <p className="mt-2 text-sm text-espresso-foreground/70">Panadería artesanal mexicana</p>
        </div>
        <address className="space-y-3 text-sm not-italic text-espresso-foreground/85">
          <p className="flex gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            {BAKERY.address}
          </p>
          <p className="flex gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <a href={`tel:+52${BAKERY.whatsappNumber}`} className="hover:text-primary">
              {BAKERY.phoneDisplay}
            </a>
          </p>
        </address>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-6 border-t border-espresso-foreground/15 pt-8 md:flex-row md:items-center md:gap-10">
        <div className="w-fit shrink-0 rounded-xl bg-background px-4 py-3">
          <img
            src={cuceiLogo.url}
            alt="CUCEI — Centro Universitario de Ciencias Exactas e Ingenierías, Universidad de Guadalajara"
            loading="lazy"
            className="h-20 w-auto"
          />
        </div>
        <dl className="grid flex-1 gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          {SCHOOL.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-espresso-foreground/60">
                {item.label}
              </dt>
              <dd className="mt-0.5 text-espresso-foreground/90">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-espresso-foreground/15 pt-6 text-xs text-espresso-foreground/60">
        © {new Date().getFullYear()} {BAKERY.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}

function Index() {
  const [message, setMessage] = useState("");
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function handleOrder(productName: string) {
    setMessage(prefillFor(productName));
    document.getElementById("pedido")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 600);
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Catalog onOrder={handleOrder} />
        <AboutAndLocation />
        <OrderForm message={message} onMessageChange={setMessage} messageRef={messageRef} />
      </main>
      <Footer />
    </div>
  );
}
