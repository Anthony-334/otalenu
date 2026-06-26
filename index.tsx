import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import heroFeast from "@/assets/hero-feast.jpg";
import dishAmala from "@/assets/dish-amala.jpg";
import dishEgusi from "@/assets/dish-egusi.jpg";
import dishJollof from "@/assets/dish-jollof.jpg";
import dishAsun from "@/assets/dish-asun.jpg";
import dishZobo from "@/assets/dish-zobo.jpg";
import dishOkra from "@/assets/dish-okra.jpg";
import interior from "@/assets/interior.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OTALENU LAGOS | Best Nigerian Restaurant in Victoria Island" },
      {
        name: "description",
        content:
          "Otalenu Lagos serves authentic, home-cooked Nigerian delicacies with mama touch — Amala, Egusi, Jollof and more in Victoria Island, Lagos. Dine-in, takeaway & catering.",
      },
      { property: "og:title", content: "OTALENU LAGOS — Home Food with Mama Touch" },
      {
        property: "og:description",
        content:
          "Authentic Nigerian delicacies in Victoria Island, Lagos. Amala, Egusi, Jollof, Asun and more.",
      },
      { property: "og:type", content: "restaurant" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/og-cover.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "Otalenu Lagos",
          servesCuisine: "Nigerian",
          priceRange: "₦₦",
          telephone: "+234 814 082 6010",
          address: {
            "@type": "PostalAddress",
            streetAddress: "255 Muri Okunola Street",
            addressLocality: "Victoria Island",
            addressRegion: "Lagos",
            postalCode: "106104",
            addressCountry: "NG",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.6",
            reviewCount: "7",
          },
        }),
      },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const MENU = [
  {
    category: "Amala & Swallows",
    image: dishAmala,
    items: [
      { name: "Amala + Ewedu + Gbegiri", price: "₦3,500", note: "with assorted meat" },
      { name: "Pounded Yam + Egusi", price: "₦4,000" },
      { name: "Eba + Okra Soup", price: "₦3,200" },
      { name: "Semo + Vegetable Soup", price: "₦3,200" },
    ],
  },
  {
    category: "Signature Soups",
    image: dishEgusi,
    items: [
      { name: "Egusi Soup (assorted)", price: "₦4,500" },
      { name: "Ogbono Soup", price: "₦4,000" },
      { name: "Banga Soup", price: "₦4,800" },
      { name: "Afang Soup", price: "₦5,000" },
    ],
  },
  {
    category: "Rice Specials",
    image: dishJollof,
    items: [
      { name: "Smoky Party Jollof", price: "₦3,800", note: "with grilled chicken" },
      { name: "Coconut Fried Rice", price: "₦3,800" },
      { name: "Ofada Rice + Ayamase", price: "₦4,500" },
      { name: "Native Rice (Palm Oil)", price: "₦4,000" },
    ],
  },
  {
    category: "Grills & Asun",
    image: dishAsun,
    items: [
      { name: "Peppered Asun", price: "₦5,500" },
      { name: "Suya Platter", price: "₦4,500" },
      { name: "Grilled Tilapia", price: "₦7,000" },
      { name: "Peppered Snail", price: "₦6,000" },
    ],
  },
  {
    category: "Sides & Extras",
    image: dishOkra,
    items: [
      { name: "Dodo (Fried Plantain)", price: "₦1,500" },
      { name: "Moi Moi", price: "₦1,200" },
      { name: "Boiled / Fried Yam", price: "₦1,800" },
      { name: "Coleslaw", price: "₦1,500" },
    ],
  },
  {
    category: "Drinks",
    image: dishZobo,
    items: [
      { name: "Chilled Zobo", price: "₦1,200" },
      { name: "Kunu", price: "₦1,200" },
      { name: "House Chapman", price: "₦2,000" },
      { name: "Tigernut Drink", price: "₦1,500" },
    ],
  },
];

const REVIEWS = [
  {
    name: "Edna Egharevba",
    stars: 5,
    text:
      "I tasted Otalenu Lagos at an international booking in the United Kingdom. The food was 10/10. If she ever opens a restaurant in the UK I will be there everyday.",
  },
  {
    name: "Yetunde Adegoroye",
    stars: 5,
    text:
      "Good food, good service, and clean environment. Amala was hot and affordable with a wide variety of stew. I will definitely come back.",
  },
  {
    name: "Taiwo Johnson",
    stars: 5,
    text:
      "Lovely food, good service, good location. Their food is home food with mama touch — exactly what I needed.",
  },
];

const GALLERY = [dishAmala, interior, dishJollof, dishAsun, dishEgusi, dishZobo];

function Stars({ count = 5, size = "text-base" }: { count?: number; size?: string }) {
  return (
    <span className={`${size} text-[color:var(--brand-gold)] tracking-tight`} aria-label={`${count} stars`}>
      {"★".repeat(count)}
      {"☆".repeat(5 - count)}
    </span>
  );
}

function Index() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Toaster />
      <Nav />
      <Hero />
      <About />
      <Menu />
      <WhyUs />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[color:var(--background)]/80 border-b border-[color:var(--border)]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 min-w-0">
          <span className="inline-grid place-items-center h-9 w-9 rounded-full bg-[color:var(--brand-green-deep)] text-[color:var(--brand-gold)] font-display font-bold shrink-0">O</span>
          <span className="font-display text-lg font-bold tracking-tight truncate">
            OTALENU <span className="text-[color:var(--primary)]">LAGOS</span>
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-[color:var(--primary)] transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="https://glovoapp.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold bg-[color:var(--primary)] text-[color:var(--primary-foreground)] hover:brightness-105 shadow-sm"
          >
            Order on Glovo
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-grid place-items-center h-10 w-10 rounded-full border border-[color:var(--border)]"
            aria-label="Toggle menu"
          >
            <span className="text-lg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-[color:var(--border)] bg-[color:var(--background)]">
          <div className="px-5 py-3 flex flex-col">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium border-b border-[color:var(--border)] last:border-0"
              >
                {n.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative pt-16 min-h-[100svh] flex items-center overflow-hidden">
      <img
        src={heroFeast}
        alt="Nigerian feast featuring Amala, Egusi, Jollof rice and Asun"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--brand-green-deep)]/85 via-[color:var(--brand-green-deep)]/55 to-[color:var(--brand-green-deep)]/90" />
      <div className="absolute inset-0 adire-pattern opacity-30 mix-blend-overlay" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 py-24 lg:py-32 text-[color:var(--background)]">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--background)]/10 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] border border-white/20">
            Victoria Island, Lagos
          </span>
          <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-6xl lg:text-8xl leading-[0.95] text-balance">
            OTALENU <span className="text-[color:var(--brand-gold)]">LAGOS</span>
          </h1>
          <p className="mt-6 text-xl lg:text-2xl font-display italic text-[color:var(--brand-gold)]">
            "Home Food with Mama Touch"
          </p>
          <p className="mt-3 text-base lg:text-lg text-white/85 max-w-xl">
            Authentic Nigerian delicacies — slow-cooked the way mama makes it. Amala, assorted soups, smoky jollof and asun in the heart of Lagos.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Stars count={5} size="text-xl" />
            <span className="text-sm text-white/80">
              <strong className="text-white">4.6</strong> · 7 Google reviews
            </span>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="inline-flex h-12 items-center rounded-full bg-[color:var(--primary)] text-[color:var(--primary-foreground)] px-6 font-semibold shadow-lg hover:translate-y-[-1px] transition"
            >
              View Menu
            </a>
            <a
              href="https://glovoapp.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-[#FFC244] text-[#1a1a1a] px-6 font-semibold shadow-lg hover:translate-y-[-1px] transition"
            >
              Order on Glovo
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-white/30 text-white px-6 font-semibold hover:bg-white/10 transition"
            >
              Reserve a Table
            </a>
            <a
              href="https://maps.google.com/?q=255+Muri+Okunola+Street+Victoria+Island+Lagos"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-full border border-white/30 text-white px-6 font-semibold hover:bg-white/10 transition"
            >
              Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-[color:var(--brand-green)]/10 -rotate-2" />
          <img
            src={interior}
            alt="Otalenu Lagos warm dining interior"
            loading="lazy"
            width={1280}
            height={1024}
            className="relative rounded-2xl shadow-xl object-cover w-full aspect-[5/4]"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--primary)]">Our Story</p>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-balance">
            Where the pot never stops singing.
          </h2>
          <p className="mt-6 text-lg text-[color:var(--muted-foreground)] leading-relaxed">
            Otalenu Lagos is a love letter to Nigerian home cooking. From the steaming wraps of Amala to a deeply layered Egusi and our smoky party Jollof, every plate carries the kind of warmth you only get from a kitchen ruled by mama.
          </p>
          <p className="mt-4 text-lg text-[color:var(--muted-foreground)] leading-relaxed">
            We serve dine-in and takeaway daily, and bring the same authentic flavour to weddings, corporate gatherings and private events across Lagos.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: "4.6★", v: "Customer rating" },
              { k: "20+", v: "Signature dishes" },
              { k: "Daily", v: "Open till 9PM" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-4">
                <div className="font-display text-2xl font-bold text-[color:var(--brand-green)]">{s.k}</div>
                <div className="text-xs text-[color:var(--muted-foreground)] mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="py-24 lg:py-32 bg-[color:var(--brand-green-deep)] text-[color:var(--background)] relative overflow-hidden">
      <div className="absolute inset-0 adire-pattern opacity-20" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--brand-gold)]">Our Menu</p>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-balance">
            A taste of every region, on one table.
          </h2>
          <p className="mt-4 text-white/75 text-lg">
            Slow-cooked stews, freshly pounded swallows and pepper-kissed grills. Prices in Nigerian Naira (₦).
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENU.map((cat) => (
            <article
              key={cat.category}
              className="group rounded-3xl overflow-hidden bg-[color:var(--background)] text-foreground shadow-xl hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.category}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-3 left-4 font-display text-2xl font-bold text-white">
                  {cat.category}
                </h3>
              </div>
              <ul className="p-6 space-y-3">
                {cat.items.map((it) => (
                  <li key={it.name} className="flex items-baseline gap-3 text-sm">
                    <span className="flex-1 min-w-0">
                      <span className="font-semibold">{it.name}</span>
                      {it.note && (
                        <span className="block text-xs text-[color:var(--muted-foreground)]">{it.note}</span>
                      )}
                    </span>
                    <span className="border-b border-dashed border-[color:var(--border)] flex-1 translate-y-[-3px]" />
                    <span className="font-display font-bold text-[color:var(--primary)] shrink-0">{it.price}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://glovoapp.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center rounded-full bg-[color:var(--primary)] text-[color:var(--primary-foreground)] px-7 font-semibold shadow-lg"
          >
            Order Now on Glovo →
          </a>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: "🍲", title: "Authentic Home Taste", text: "Recipes passed down through generations, cooked low and slow." },
    { icon: "✨", title: "Spotless Environment", text: "A clean, welcoming dining room you'll feel proud to host in." },
    { icon: "🤝", title: "Courteous Staff", text: "Warm, neat and attentive — service with genuine Naija hospitality." },
    { icon: "💰", title: "Affordable Quality", text: "Generous portions of premium delicacies at fair, honest prices." },
  ];
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--primary)]">Why Otalenu</p>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-balance">
            Built on the four pillars of a great Nigerian table.
          </h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--card)] p-7 hover:border-[color:var(--primary)] hover:shadow-lg transition"
            >
              <div className="text-3xl">{it.icon}</div>
              <h3 className="mt-4 font-display text-xl font-bold">{it.title}</h3>
              <p className="mt-2 text-sm text-[color:var(--muted-foreground)] leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-[color:var(--muted)]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--primary)]">Reviews</p>
            <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-balance">
              Loved by diners, missed across borders.
            </h2>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-[color:var(--background)] border border-[color:var(--border)] px-5 py-4">
            <div className="font-display text-4xl font-extrabold text-[color:var(--primary)]">4.6</div>
            <div>
              <Stars count={5} />
              <div className="text-xs text-[color:var(--muted-foreground)] mt-0.5">Based on 7 Google reviews</div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <figure
              key={r.name}
              className="rounded-3xl bg-[color:var(--background)] border border-[color:var(--border)] p-7 shadow-sm flex flex-col"
            >
              <Stars count={r.stars} />
              <blockquote className="mt-4 text-[color:var(--foreground)] leading-relaxed flex-1">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="inline-grid place-items-center h-10 w-10 rounded-full bg-[color:var(--brand-green)] text-white font-semibold">
                  {r.name.charAt(0)}
                </span>
                <span>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-xs text-[color:var(--muted-foreground)]">Verified diner</div>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.google.com/maps/search/Otalenu+Lagos"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center rounded-full bg-[color:var(--brand-green)] text-white px-6 font-semibold hover:brightness-110"
          >
            Write a Review on Google
          </a>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--primary)]">Gallery</p>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-balance">
            A little taste of the experience.
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {GALLERY.map((src, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-2xl ${i === 0 ? "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto" : "aspect-square"}`}
            >
              <img
                src={src}
                alt={`Otalenu Lagos gallery ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-[color:var(--brand-green-deep)] text-white relative overflow-hidden">
      <div className="absolute inset-0 adire-pattern opacity-15" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--brand-gold)]">Visit Us</p>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-balance">
            Come share a meal with us.
          </h2>
          <div className="mt-8 space-y-5 text-white/90">
            <InfoRow label="Address" value="255 Muri Okunola Street, Victoria Island, Lagos 106104" />
            <InfoRow label="Phone" value="0814 082 6010" href="tel:+2348140826010" />
            <InfoRow label="Hours" value="Open daily · until 9:00 PM" />
            <InfoRow label="Services" value="Dine-in · Takeaway · Catering" />
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/15">
            <iframe
              title="Otalenu Lagos location"
              src="https://www.google.com/maps?q=255+Muri+Okunola+Street+Victoria+Island+Lagos&output=embed"
              width="100%"
              height="260"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block"
            />
          </div>
        </div>

        <ReservationForm />
      </div>
    </section>
  );
}

function InfoRow({ label, value, href }: { label: string; value: string; href?: string }) {
  const content = (
    <div>
      <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--brand-gold)]">{label}</div>
      <div className="mt-1 text-lg">{value}</div>
    </div>
  );
  return href ? (
    <a href={href} className="block hover:text-[color:var(--brand-gold)] transition">
      {content}
    </a>
  ) : (
    content
  );
}

function ReservationForm() {
  const [form, setForm] = useState({ name: "", date: "", time: "", guests: "2", phone: "" });

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.date || !form.time || !form.phone) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success(`Thank you, ${form.name}! We'll confirm your booking shortly.`);
    setForm({ name: "", date: "", time: "", guests: "2", phone: "" });
  }

  const input =
    "w-full h-12 rounded-xl bg-white/10 border border-white/20 px-4 text-white placeholder-white/50 focus:outline-none focus:border-[color:var(--brand-gold)] focus:bg-white/15 transition";

  return (
    <form
      onSubmit={submit}
      className="rounded-3xl bg-white/5 backdrop-blur-sm border border-white/15 p-7 lg:p-9 h-fit"
    >
      <h3 className="font-display text-2xl font-bold">Reserve a Table</h3>
      <p className="mt-1 text-sm text-white/70">We'll confirm by phone within the hour.</p>

      <div className="mt-6 space-y-4">
        <input
          className={input}
          placeholder="Full name"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            type="date"
            className={input}
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
          />
          <input
            type="time"
            className={input}
            value={form.time}
            onChange={(e) => update("time", e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <select
            className={input}
            value={form.guests}
            onChange={(e) => update("guests", e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
              <option key={n} value={n} className="text-foreground">
                {n} guest{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
          <input
            type="tel"
            className={input}
            placeholder="Phone number"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full h-12 rounded-full bg-[color:var(--primary)] text-[color:var(--primary-foreground)] font-semibold shadow-lg hover:brightness-105"
      >
        Request Reservation
      </button>
    </form>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d1a13] text-white/80">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="inline-grid place-items-center h-10 w-10 rounded-full bg-[color:var(--brand-green-deep)] text-[color:var(--brand-gold)] font-display font-bold">O</span>
            <span className="font-display text-xl font-bold text-white">
              OTALENU <span className="text-[color:var(--primary)]">LAGOS</span>
            </span>
          </div>
          <p className="mt-4 text-sm max-w-sm">
            Authentic Nigerian delicacies served with mama touch, in the heart of Victoria Island, Lagos.
          </p>
          <div className="mt-5 flex gap-3">
            {["Instagram", "Facebook", "TikTok", "X"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="inline-grid place-items-center h-10 w-10 rounded-full border border-white/20 hover:bg-[color:var(--primary)] hover:border-[color:var(--primary)] transition"
              >
                <span className="text-xs font-semibold">{s.charAt(0)}</span>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-white text-base font-bold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}><a className="hover:text-[color:var(--brand-gold)]" href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-white text-base font-bold">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>255 Muri Okunola Street</li>
            <li>Victoria Island, Lagos 106104</li>
            <li><a href="tel:+2348140826010" className="hover:text-[color:var(--brand-gold)]">0814 082 6010</a></li>
            <li>Open daily until 9:00 PM</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Otalenu Lagos. All rights reserved.
      </div>
    </footer>
  );
}
