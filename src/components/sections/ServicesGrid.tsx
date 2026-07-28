import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/lib/icons";
import { services, type Service } from "@/lib/data/services";
import { Container, SectionHeading } from "@/components/ui/Section";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  featured = false,
}: {
  service: Service;
  featured?: boolean;
}) {

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-500 sm:p-7",
        featured
          ? "border-white/10 bg-brand-950 text-white hover:border-brand-500/50"
          : "border-ink-100 bg-white hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-float",
      )}
    >
      {/* Hover wash */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          featured
            ? "bg-linear-to-br from-brand-600/25 to-transparent"
            : "bg-linear-to-br from-brand-50 to-transparent",
        )}
      />

      {/* Live accent rail — sweeps across the top edge on hover */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100",
          featured
            ? "bg-linear-to-r from-brand-400 via-white/70 to-transparent"
            : "bg-linear-to-r from-brand-600 via-brand-400 to-transparent",
        )}
      />

      <div className="relative flex flex-1 flex-col">
        <span
          className={cn(
            "grid size-14 place-items-center rounded-2xl transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110",
            featured
              ? "bg-white/10 text-brand-200 ring-1 ring-white/15 group-hover:bg-brand-500 group-hover:text-white"
              : "bg-linear-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-100 group-hover:from-brand-600 group-hover:to-brand-700 group-hover:text-white group-hover:ring-brand-600",
          )}
        >
          <Icon name={service.icon} aria-hidden className="size-6" />
        </span>

        <h3
          className={cn(
            "mt-6 font-display text-lg font-bold tracking-tight sm:text-xl",
            featured && "text-white",
          )}
        >
          {service.title}
        </h3>

        <p
          className={cn(
            "mt-2.5 flex-1 text-[0.9375rem] leading-relaxed",
            featured ? "text-brand-100/85" : "text-ink-600",
          )}
        >
          {service.short}
        </p>

        <div
          className={cn(
            "mt-6 flex items-center justify-between gap-3 border-t pt-5",
            featured ? "border-white/10" : "border-ink-100",
          )}
        >
          <span
            className={cn(
              "text-[0.8125rem] font-semibold",
              featured ? "text-brand-200" : "text-brand-700",
            )}
          >
            {service.priceFrom}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold transition-colors",
              featured
                ? "text-white/70 group-hover:text-white"
                : "text-ink-500 group-hover:text-brand-700",
            )}
          >
            Details
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ServicesGrid() {
  return (
    <section id="services" className="section-y relative bg-ink-50/60">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-ink opacity-70" />

      <Container className="relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="What we do"
            title={
              <>
                One licensed team for every{" "}
                <span className="text-gradient-brand">circuit, panel and array</span>
              </>
            }
            description="Most contractors do electrical or solar. Doing both means one warranty, one point of contact, and a system that is designed as a whole instead of bolted together."
          />
          <Reveal delay={0.18} className="shrink-0">
            <Button href="/services" variant="ghost" size="md">
              All services
              <ArrowRight aria-hidden className="size-4" />
            </Button>
          </Reveal>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <StaggerItem key={service.slug} className="h-full" lift>
              <Tilt className="h-full" max={5} scale={1.015}>
                <ServiceCard service={service} featured={index === 1} />
              </Tilt>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
