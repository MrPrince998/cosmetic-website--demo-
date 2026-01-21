"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import React, { useRef, useState } from "react";
import MagicCoat from "@/public/productImage/596ad2_04e087ef2d684e10b97ea13d2e15c086~mv2.avif";
import AntiHumidity from "@/public/productImage/596ad2_d7716508c0b7499a896e9bd3e999c1b8~mv2.avif";
import ThermoActivated from "@/public/productImage/596ad2_e0ea83e1c4534cdaa9b8657d27f71845~mv2.avif";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import {
  Sparkles,
  Star,
  ShoppingCart,
  Heart,
  Zap,
  Shield,
  Leaf,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconCard } from "@/components/ui/IconCard";
import { ProductGrid } from "../product";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  getBestsellers,
  getFeaturedProducts,
} from "@/components/data/products";

const brandHighlights = [
  {
    icon: Sparkles,
    title: "Luxury Formulas",
    description:
      "Crafted with the finest ingredients from around the world for unmatched quality.",
  },
  {
    icon: Leaf,
    title: "Clean Beauty",
    description:
      "Free from parabens, sulfates, and harmful chemicals. Good for you and the planet.",
  },
  {
    icon: Heart,
    title: "Cruelty-Free",
    description:
      "Never tested on animals. Certified cruelty-free and vegan-friendly options.",
  },
  {
    icon: Shield,
    title: "Dermatologist Tested",
    description:
      "Rigorously tested for safety and efficacy by leading dermatologists.",
  },
];
const headerData = [
  {
    image: MagicCoat,
    title: "HAIR SHIELDING",
    productName: "Magic Coat",
    description:
      "ANTI-HUMIDITY PROTECTION. FRIZZ-FREE FOR LONGER. MIRROR SHINE. COLOR PROTECTION, PREVENTING FADING.",
    children: [
      {
        image: AntiHumidity,
        title: "ANTI-HUMIDITY HAIR FLUID",
      },
      {
        image: ThermoActivated,
        title: "THERMO-ACTIVATED",
      },
    ],
  },
  {
    image: MagicCoat,
    title: "HAIR S2HIELDING",
    productName: "Magic Coat",
    description:
      "ANTI-HUMIDITY PROTECTION. FRIZZ-FREE FOR LONGER. MIRROR SHINE. COLOR PROTECTION, PREVENTING FADING.",
    children: [
      {
        image: AntiHumidity,
        title: "ANTI-HUMIDITY HAIR FLUID",
      },
      {
        image: ThermoActivated,
        title: "THERMO-ACTIVATED",
      },
    ],
  },
  {
    image: MagicCoat,
    title: "HAIR 3SHIELDING",
    productName: "Magic Coat",
    description:
      "ANTI-HUMIDITY PROTECTION. FRIZZ-FREE FOR LONGER. MIRROR SHINE. COLOR PROTECTION, PREVENTING FADING.",
    children: [
      {
        image: AntiHumidity,
        title: "ANTI-HUMIDITY HAIR FLUID",
      },
      {
        image: ThermoActivated,
        title: "THERMO-ACTIVATED",
      },
    ],
  },
];

const childrenContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.5,
    },
  },
};

const childItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

const HomePage = () => {
  const plugin = useRef(Autoplay({ delay: 5000 }));

  const featuredProducts = getFeaturedProducts();
  const bestsellers = getBestsellers();
  return (
    <>
      {/* Full-width Header */}
      <header className="w-full h-[calc(100vh-56px)] md:h-[calc(100vh-64px)]">
        <Carousel
          className="h-full"
          plugins={[plugin.current]}
          opts={{
            loop: true,
          }}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {headerData.map((item, index) => (
              <CarouselItem key={item.title}>
                <div className="relative w-full h-[calc(100vh-56px)] md:h-[calc(100vh-64px)] bg-[url(https://static.wixstatic.com/media/596ad2_04e087ef2d684e10b97ea13d2e15c086~mv2.jpg/v1/fill/w_1880,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/596ad2_04e087ef2d684e10b97ea13d2e15c086~mv2.jpg)] bg-no-repeat bg-right md:bg-top bg-cover">
                  <div className="absolute inset-0 bg-black/30 md:bg-transparent" />

                  <motion.div
                    className="relative z-10 w-full max-w-6xl mx-auto h-full flex flex-col md:flex-row justify-between items-center px-4 md:px-6 py-8 md:py-0"
                    //   variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    key={`container-${index}`}
                  >
                    <motion.div
                      className="w-full md:w-auto flex flex-col items-center md:items-start text-center md:text-left mb-8 md:mb-0"
                      variants={{
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: {
                            duration: 0.8,
                            ease: "easeOut" as const,
                            staggerChildren: 0.1, // Added stagger for content
                          },
                        },
                      }}
                    >
                      {/* Product Name - Vertical on desktop, horizontal on mobile */}
                      <motion.h1
                        className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-white md:text-black [writing-mode:vertical-lr] md:transform md:rotate-180"
                        initial={{
                          y: 100,
                          opacity: 0,
                        }}
                        whileInView={{
                          y: 0,
                          opacity: 1,
                        }}
                        transition={{
                          duration: 0.3,
                          delay: 0.5,
                          ease: "easeOut",
                        }}
                      >
                        {item.productName}
                      </motion.h1>

                      {/* Main Content */}
                      <div className="w-full md:w-80 lg:w-96 flex flex-col gap-4 md:gap-6">
                        <motion.h2
                          className="text-2xl md:text-3xl lg:text-4xl font-bold text-white md:text-black"
                          initial={{
                            x: 100,
                            opacity: 0,
                          }}
                          whileInView={{
                            x: 0,
                            opacity: 1,
                          }}
                          transition={{
                            duration: 0.3,
                            delay: 0.5,
                            ease: "easeOut",
                          }}
                        >
                          {item.title}
                        </motion.h2>

                        <motion.p
                          className="text-sm md:text-base lg:text-lg leading-relaxed text-white md:text-gray-700"
                          initial={{
                            y: 100,
                            opacity: 0,
                          }}
                          whileInView={{
                            y: 0,
                            opacity: 1,
                          }}
                          transition={{
                            duration: 0.3,
                            delay: 0.5,
                            ease: "easeOut",
                          }}
                        >
                          {item.description}
                        </motion.p>
                        <div className="overflow-hidden">
                          <motion.button
                            className="bg-transparent border-2 border-white md:border-black text-white md:text-black px-6 py-3 rounded-sm w-full md:w-auto max-w-xs md:max-w-40 font-medium transition-all duration-300 hover:bg-white hover:text-black md:hover:bg-black md:hover:text-white"
                            initial={{
                              y: 30,
                              opacity: 0,
                              transitionDelay: 0.5,
                            }}
                            whileInView={{
                              y: 0,
                              opacity: 1,
                              transitionDuration: 0.3,
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{
                              duration: 0.5,
                              delay: 0.3,
                              ease: "easeOut",
                            }}
                          >
                            <span>Shop Now</span>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex flex-row md:flex-col gap-4 md:gap-6 items-center justify-center"
                      variants={childrenContainerVariants}
                    >
                      {item.children.map((child, i) => (
                        <motion.div
                          key={child.title}
                          className="flex flex-col items-center gap-2 group"
                          variants={childItemVariants}
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <motion.div
                            className="relative overflow-hidden rounded-lg shadow-lg"
                            initial={{
                              opacity: 0,
                              x: 100,
                            }}
                            whileInView={{
                              opacity: 1,
                              x: 0,
                            }}
                            transition={{
                              delay: 0.8 * (i + 1.5),
                              duration: 0.3,
                              ease: "easeOut",
                            }}
                          >
                            <Image
                              src={child.image.src}
                              alt={child.title}
                              width={120}
                              height={120}
                              className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </motion.div>
                          <motion.h3
                            className="text-xs md:text-sm font-medium text-center max-w-25 md:max-w-30 text-white md:text-black"
                            initial={{
                              opacity: 0,
                              x: 100,
                            }}
                            whileInView={{
                              opacity: 1,
                              x: 0,
                            }}
                            transition={{
                              delay: 0.8 * (i + 2),
                              duration: 0.3,
                              ease: "easeOut",
                            }}
                          >
                            {child.title}
                          </motion.h3>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </header>

      {/* Container for rest of content */}
      <div className="container mx-auto max-w-7xl space-y-8">
        <section className="border-b border-border py-16 md:py-20">
          <div className="container">
            <SectionHeading
              title="The LUXORA Difference"
              subtitle="Experience beauty without compromise"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {brandHighlights.map((highlight, index) => (
                <IconCard
                  key={index}
                  icon={highlight.icon}
                  title={highlight.title}
                  description={highlight.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 md:py-20">
          <div className="container">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <SectionHeading
                title="Featured Products"
                subtitle="Our most-loved formulas, curated for you"
                align="left"
              />
              <Button asChild variant="ghost" className="group text-primary">
                <Link href="/products">
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
            <div className="mt-10">
              <ProductGrid products={featuredProducts} columns={3} />
            </div>
          </div>
        </section>

        {/* Banner Section */}
        <section className="relative overflow-hidden bg-muted py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Timeless Elegance, <br />
                <span className="text-gradient-gold">Modern Beauty</span>
              </h2>
              <p className="mt-4 font-sans text-muted-foreground">
                Join our community and be the first to discover new arrivals,
                exclusive offers, and beauty tips from our experts.
              </p>
              <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-lg border border-border bg-card px-4 py-3 font-sans text-sm placeholder:text-muted-foreground focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                />
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Subscribe
                </Button>
              </form>
              <p className="mt-3 font-sans text-xs text-muted-foreground">
                By subscribing, you agree to our Privacy Policy.
              </p>
            </div>
          </div>
        </section>

        {/* Bestsellers */}
        <section className="py-16 md:py-20">
          <div className="container">
            <SectionHeading
              title="Bestsellers"
              subtitle="Discover what everyone's talking about"
            />
            <div className="mt-10">
              <ProductGrid products={bestsellers.slice(0, 4)} columns={4} />
            </div>
            <div className="mt-10 text-center">
              <Button asChild variant="outline" size="lg">
                <Link href="/products">
                  Explore All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
