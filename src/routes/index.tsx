import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  Tent,
  Menu,
  X,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react";

import heroImage from "@/assets/hero-party.jpg";
import aboutBg from "@/assets/about-bg.jpg";
import contactBg from "@/assets/contact-bg.jpg";
import reviewsBg from "@/assets/reviews-bg.jpg";
import logoServices from "@/assets/peters-party-logo-services.png.asset.json";
import logoHeader from "@/assets/logo-header.png.asset.json";
import { BookingSection } from "@/components/BookingSection";
import { navLinks, services, reviews } from "@/lib/home-content";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Peter's Party Fixins | Party Equipment Rentals in Westchester Counties Fairfield NY" },
      {
        name: "description",
        content:
          "Peter's Party Fixins is a trusted party equipment rental service in Westchester Counties Fairfield NY. Rent tents, tables, chairs, linens, and more for weddings, birthdays, and celebrations.",
      },
      {
        property: "og:title",
        content: "Peter's Party Fixins | Party Equipment Rentals in Westchester Counties Fairfield NY",
      },
      {
        property: "og:description",
        content:
          "Quality party rentals for every celebration. Tents, tables, chairs, linens, and more in Westchester Counties Fairfield NY.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});


function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2 text-navy">
            <img
              src={logoHeader.url}
              alt="Peter's Party Fixins"
              className="h-12 w-auto sm:h-14"
            />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:2033593922"
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-foreground/80 transition-colors hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:2033593922"
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Phone className="mr-2 h-4 w-4" />
                (203) 359-3922
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Elegant outdoor tent rental setup with tables, chairs, and string lights"
            className="h-full w-full object-cover"
            width={1536}
            height={1024}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        </div>

        <div className="relative mx-auto flex min-h-[600px] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-1 rounded-full bg-gold/20 px-3 py-1 text-sm font-medium text-navy">
              <Star className="h-4 w-4 fill-gold text-gold" />
              <span>4.3 rating on Google Reviews</span>
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Celebrations Done Beautifully in Westchester Counties Fairfield NY
            </h1>
            <p className="mt-6 text-lg text-foreground/80 sm:text-xl">
              Peter's Party Fixins rents tents, tables, chairs, linens, and more
              for weddings, birthdays, church functions, and every gathering worth
              remembering.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="tel:2033593922"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                <Phone className="mr-2 h-5 w-5" />
                (203) 359-3922
              </a>
              <a
                href="#booking"

                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
              >
                Check Event Date
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-foreground/70">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                66 Berrian Rd, Stamford, CT
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" />
                Open today until 4 PM
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <img
              src={logoServices.url}
              alt="Peter's Party Fixins"
              className="mx-auto mb-8 h-48 w-auto sm:h-56 lg:h-64"
            />
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Everything You Need for the Perfect Party
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From backyard birthdays to elegant receptions, we deliver quality
              equipment and friendly service.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{service.description}</p>
                  <a
                    href={`/gallery?category=${encodeURIComponent(service.galleryCategory)}`}
                    className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    View {service.title.toLowerCase()} gallery →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative overflow-hidden border-y border-border py-20 lg:py-28">
        <div className="absolute inset-0">
          <img
            src={aboutBg}
            alt="Rental team setting up tents and chairs in a Connecticut backyard"
            className="h-full w-full object-cover"
            width={1536}
            height={1024}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Local Rentals, Personal Service
              </h2>
              <p className="mt-6 text-lg text-foreground/80">
                Peter's Party Fixins has been helping Stamford and surrounding
                communities throw better parties for years. We know Connecticut
                weather, Connecticut backyards, and the little details that make
                guests feel at home.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Family-owned party rental service",
                  "Serving Stamford and Fairfield County",
                  "Flexible pickup and delivery options",
                  "Competitive pricing for every budget",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card/90 p-8 shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <CalendarCheck className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Ready to plan?
                  </p>
                  <p className="text-lg font-semibold text-card-foreground">
                    Call us for a free quote
                  </p>
                </div>
              </div>
              <p className="mt-6 text-foreground/80">
                Tell us about your event date, guest count, and the equipment you
                need. We'll recommend the right package and handle delivery and
                setup so you can focus on hosting.
              </p>
              <a
                href="tel:2033593922"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Phone className="mr-2 h-5 w-5" />
                (203) 359-3922
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Availability & rental request */}
      <BookingSection />

      {/* Reviews */}

      <section id="reviews" className="relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0">
          <img
            src={reviewsBg}
            alt="Guests celebrating under an elegant tent at golden hour"
            className="h-full w-full object-cover"
            width={1536}
            height={1024}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              What Customers Are Saying
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Real reviews from Google. We're proud of the celebrations we've
              helped make possible.
            </p>
          </div>

          <div className="mt-14 grid justify-items-center gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        star <= review.rating
                          ? "fill-gold text-gold"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-4 text-lg italic text-card-foreground">
                  "{review.text}"
                </p>
                <p className="mt-4 text-sm font-medium text-muted-foreground">
                  — {review.author}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://www.google.com/search?q=Peter%27s+Party+Fixins+Stamford+CT"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              Read more reviews on Google
              <svg
                className="ml-1 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Contact / Location */}
      <section id="contact" className="relative overflow-hidden border-t border-border py-20 lg:py-28">
        <div className="absolute inset-0">
          <img
            src={contactBg}
            alt="Party rental storefront with chairs, tables, and equipment ready for delivery"
            className="h-full w-full object-cover"
            width={1536}
            height={1024}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Visit or Call Us
              </h2>
              <p className="mt-4 text-lg text-foreground/80">
                Stop by our Stamford location or give us a ring. We're happy to
                walk you through our inventory and help you reserve what you need.
              </p>

              <div className="mt-8 space-y-6">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=66+Berrian+Rd,+Stamford,+CT+06905"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-xl border border-border bg-card/90 p-4 backdrop-blur-sm transition-colors hover:bg-card"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">Address</p>
                    <p className="text-foreground/80">66 Berrian Rd, Stamford, CT 06905</p>
                    <p className="mt-1 text-sm text-primary">Get directions</p>
                  </div>
                </a>

                <a
                  href="tel:2033593922"
                  className="flex items-start gap-4 rounded-xl border border-border bg-card/90 p-4 backdrop-blur-sm transition-colors hover:bg-card"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">Phone</p>
                    <p className="text-foreground/80">(203) 359-3922</p>
                    <p className="mt-1 text-sm text-primary">Tap to call</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-xl border border-border bg-card/90 p-4 backdrop-blur-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">Hours</p>
                    <p className="text-foreground/80">Open now · Closes 4 PM</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Hours may vary by season — call ahead to confirm.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card/90 shadow-sm backdrop-blur-sm">
              <iframe
                title="Peter's Party Fixins location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.1234567890123!2d-73.54312345678901!3d41.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNjYgQmVycmlhbiBSZCwgU3RhbWZvcmQsIENUIDA2OTA1!5e0!3m2!1sen!2sus!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "360px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-navy py-12 text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Tent className="h-5 w-5" />
              </div>
              <span className="text-lg font-semibold">Peter's Party Fixins</span>
            </div>
            <p className="text-sm text-cream/70">
              © {new Date().getFullYear()} Peter's Party Fixins. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-cream/70">
              <a href="#services" className="hover:text-cream">
                Services
              </a>
              <a href="#about" className="hover:text-cream">
                About
              </a>
              <a href="#contact" className="hover:text-cream">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
