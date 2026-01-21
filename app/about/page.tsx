import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sparkles, Leaf, Globe, Award, Heart, Recycle } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { IconCard } from "@/components/ui/IconCard";

const values = [
  {
    icon: Sparkles,
    title: "Excellence",
    description:
      "We never compromise on quality. Every formula is meticulously crafted to deliver exceptional results.",
  },
  {
    icon: Heart,
    title: "Compassion",
    description:
      "Beauty should never come at the cost of cruelty. All our products are certified cruelty-free.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "We're committed to reducing our environmental footprint through sustainable sourcing and packaging.",
  },
  {
    icon: Globe,
    title: "Inclusivity",
    description:
      "Beauty is universal. Our products are designed to celebrate and enhance every skin tone.",
  },
  {
    icon: Award,
    title: "Innovation",
    description:
      "We blend cutting-edge science with time-tested ingredients for truly transformative formulas.",
  },
  {
    icon: Recycle,
    title: "Responsibility",
    description:
      "From ingredient sourcing to recyclable packaging, we take responsibility for our impact.",
  },
];

const About = () => {
  return (
    <div className="flex min-h-screen flex-col max-w-6xl mx-auto w-full">
      <main className="flex-1">
        <PageHeader
          title="Our Story"
          description="The passion and purpose behind LUXORA"
          breadcrumbs={[{ label: "About" }]}
        />

        {/* Brand Story */}
        <section className="py-14 md:py-20 px-4">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <div className="aspect-video overflow-hidden rounded-lg bg-muted">
                <img
                  src="/placeholder.svg"
                  alt="LUXORA founder"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-10 space-y-6 font-sans leading-relaxed text-muted-foreground">
                <p className="text-lg">
                  LUXORA was born from a simple belief: that luxury and ethics
                  can coexist beautifully. Founded in 2020, our brand emerged
                  from a desire to create cosmetics that make you feel radiant
                  without compromising on values.
                </p>
                <p>
                  Our founder, inspired by generations of beauty traditions
                  passed down through her family, combined time-honored wisdom
                  with modern science to create formulas that truly transform.
                  Every product in our collection is a testament to the belief
                  that beauty should be a source of joy, not guilt.
                </p>
                <p>
                  From our signature Velvet Rouge Lipstick to our Golden
                  Radiance Serum, each product undergoes rigorous testing and
                  refinement. We work with leading dermatologists and chemists
                  to ensure that our formulas not only look beautiful but also
                  nourish and protect your skin.
                </p>
                <p>
                  Today, LUXORA has grown into a community of beauty lovers who
                  share our vision of conscious luxury. We're proud to be
                  cruelty-free, committed to sustainability, and dedicated to
                  making everyone feel like the most radiant version of
                  themselves.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section
          id="values"
          className="border-t border-border bg-muted/30 py-14 md:py-20"
        >
          <div className="container">
            <SectionHeading
              title="Our Values"
              subtitle="The principles that guide everything we do"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value, index) => (
                <IconCard
                  key={index}
                  icon={value.icon}
                  title={value.title}
                  description={value.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Sustainability */}
        <section id="sustainability" className="py-14 md:py-20">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="order-2 lg:order-1">
                <span className="font-sans text-sm font-medium uppercase tracking-wider text-secondary">
                  Our Commitment
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  Beauty That Cares
                </h2>
                <div className="mt-6 space-y-4 font-sans leading-relaxed text-muted-foreground">
                  <p>
                    Sustainability isn't just a buzzword for us—it's woven into
                    every decision we make. From sourcing our ingredients to
                    designing our packaging, we're constantly seeking ways to
                    reduce our environmental impact.
                  </p>
                  <p>Our commitment includes:</p>
                  <ul className="ml-4 list-inside list-disc space-y-2">
                    <li>100% recyclable or biodegradable packaging</li>
                    <li>
                      Sustainably sourced, ethically harvested ingredients
                    </li>
                    <li>Carbon-neutral shipping options</li>
                    <li>Refill programs for select products</li>
                    <li>Partnership with environmental organizations</li>
                  </ul>
                  <p>
                    We believe that every small step counts, and we're
                    constantly evolving our practices to be better stewards of
                    our planet.
                  </p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                  <img
                    src="/placeholder.svg"
                    alt="Sustainable beauty"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-t border-border bg-gradient-luxury py-14 md:py-20">
          <div className="container">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { value: "100%", label: "Cruelty-Free" },
                { value: "50+", label: "Products" },
                { value: "1M+", label: "Happy Customers" },
                { value: "30+", label: "Countries" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <span className="font-serif text-4xl font-bold text-secondary md:text-5xl">
                    {stat.value}
                  </span>
                  <p className="mt-2 font-sans text-primary-foreground/80">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;
