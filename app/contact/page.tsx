import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["123 Luxury Lane", "New York, NY 10001", "United States"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+1 (234) 567-890", "Mon-Fri: 9am-6pm EST"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@luxora.com", "support@luxora.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: [
      "Monday - Friday: 9am - 6pm",
      "Saturday: 10am - 4pm",
      "Sunday: Closed",
    ],
  },
];

const socialLinks = [
  {
    icon: Instagram,
    href: "https://instagram.com",
    label: "Instagram",
    handle: "@luxorabeauty",
  },
  {
    icon: Twitter,
    href: "https://twitter.com",
    label: "Twitter",
    handle: "@luxora",
  },
  {
    icon: Facebook,
    href: "https://facebook.com",
    label: "Facebook",
    handle: "LUXORA Beauty",
  },
  {
    icon: Youtube,
    href: "https://youtube.com",
    label: "YouTube",
    handle: "LUXORA",
  },
];

const Contact = () => {
  return (
    <div className="flex min-h-screen flex-col max-w-6xl mx-auto w-full">
      <main className="flex-1">
        <PageHeader
          title="Contact Us"
          description="We'd love to hear from you"
          breadcrumbs={[{ label: "Contact" }]}
        />

        <section className="py-14 md:py-20 px-4">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Contact Form */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Send Us a Message
                </h2>
                <p className="mt-2 font-sans text-muted-foreground">
                  Have a question or feedback? Fill out the form below and we'll
                  get back to you within 24 hours.
                </p>

                <form className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="font-sans text-sm font-medium text-foreground"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        className="mt-2 w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm placeholder:text-muted-foreground focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        placeholder="Jane"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="font-sans text-sm font-medium text-foreground"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        className="mt-2 w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm placeholder:text-muted-foreground focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="font-sans text-sm font-medium text-foreground"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="mt-2 w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm placeholder:text-muted-foreground focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="font-sans text-sm font-medium text-foreground"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      className="mt-2 w-full rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm text-foreground focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    >
                      <option value="">Select a topic</option>
                      <option value="product">Product Inquiry</option>
                      <option value="order">Order Support</option>
                      <option value="press">Press & Media</option>
                      <option value="partnership">
                        Partnership Opportunities
                      </option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="font-sans text-sm font-medium text-foreground"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="mt-2 w-full resize-none rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm placeholder:text-muted-foreground focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
                  >
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  Get in Touch
                </h2>
                <p className="mt-2 font-sans text-muted-foreground">
                  Reach out through any of the channels below.
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {contactInfo.map((info, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-border bg-card p-5 transition-all hover:border-secondary hover:shadow-gold"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                        <info.icon className="h-5 w-5 text-secondary" />
                      </div>
                      <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">
                        {info.title}
                      </h3>
                      <div className="mt-2 space-y-1">
                        {info.lines.map((line, lineIndex) => (
                          <p
                            key={lineIndex}
                            className="font-sans text-sm text-muted-foreground"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="mt-10">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Follow Us
                  </h3>
                  <p className="mt-2 font-sans text-sm text-muted-foreground">
                    Stay connected and be the first to know about new launches
                    and exclusive offers.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 transition-all hover:border-secondary hover:shadow-gold"
                      >
                        <social.icon className="h-5 w-5 text-secondary" />
                        <div>
                          <span className="block font-sans text-sm font-medium text-foreground">
                            {social.label}
                          </span>
                          <span className="block font-sans text-xs text-muted-foreground">
                            {social.handle}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-10">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Our Location
                  </h3>
                  <div className="mt-4 aspect-video overflow-hidden rounded-lg bg-muted">
                    <img
                      src="/placeholder.svg"
                      alt="Store location map"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 font-sans text-sm text-muted-foreground">
                    Visit our flagship store in the heart of New York City.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;
