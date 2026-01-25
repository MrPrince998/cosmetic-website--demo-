import {
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";

const footerLinks = {
  shop: [
    { href: "/products?category=lips", label: "Lips" },
    { href: "/products?category=eyes", label: "Eyes" },
    { href: "/products?category=face", label: "Face" },
    { href: "/products?category=skincare", label: "Skincare" },
  ],
  company: [
    { href: "/about", label: "Our Story" },
    { href: "/about#values", label: "Our Values" },
    { href: "/contact", label: "Contact Us" },
    { href: "/about#sustainability", label: "Sustainability" },
  ],
  support: [
    { href: "#", label: "Shipping Info" },
    { href: "#", label: "Returns & Exchanges" },
    { href: "#", label: "FAQs" },
    { href: "#", label: "Size Guide" },
  ],
};

const socialLinks = [
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
];

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      {/* Main Footer */}
      <div className="container mx-auto w-full py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl font-bold tracking-wide text-primary">
                LUXORA
              </span>
            </Link>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
              Radiance Redefined. Discover luxury cosmetics crafted with the
              finest ingredients for timeless beauty and uncompromising quality.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Shop
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span className="font-sans text-sm text-muted-foreground">
                  123 Luxury Lane
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-secondary" />
                <a
                  href="tel:+1234567890"
                  className="font-sans text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-secondary" />
                <a
                  href="mailto:hello@luxora.com"
                  className="font-sans text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  hello@luxora.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border  max-w-6xl mx-auto w-full">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
          <p className="font-sans text-xs text-muted-foreground">
            © {new Date().getFullYear()} LUXORA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="font-sans text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="font-sans text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="font-sans text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
