export type ProductCategory = "lips" | "eyes" | "face" | "skincare";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  description: string;
  shortDescription: string;
  ingredients: string[];
  usage: string;
  images: string[];
  isBestseller?: boolean;
  isNew?: boolean;
  isLimitedEdition?: boolean;
}

export const products: Product[] = [
  // LIPS (5 products)
  {
    id: "1",
    name: "Velvet Rouge Lipstick",
    slug: "velvet-rouge-lipstick",
    category: "lips",
    price: 38,
    description:
      "A luxurious matte lipstick that delivers intense color payoff with a weightless, velvety finish. Infused with nourishing oils to keep lips hydrated throughout the day. The rich burgundy shade embodies timeless elegance and sophistication.",
    shortDescription: "Intense matte color with all-day comfort",
    ingredients: [
      "Jojoba Oil",
      "Vitamin E",
      "Shea Butter",
      "Castor Seed Oil",
      "Candelilla Wax",
    ],
    usage:
      "Apply directly to lips starting from the center and blending outward. For a bolder look, use a lip liner first to define edges.",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&auto=format&fit=crop",
    ],
    isBestseller: true,
  },
  {
    id: "2",
    name: "Silk Gloss Elixir",
    slug: "silk-gloss-elixir",
    category: "lips",
    price: 32,
    description:
      "A high-shine lip gloss that combines mirror-like brilliance with deep hydration. The non-sticky formula glides on effortlessly, leaving lips looking plump and luminous. Perfect alone or layered over lipstick.",
    shortDescription: "High-shine gloss with plumping effect",
    ingredients: [
      "Hyaluronic Acid",
      "Coconut Oil",
      "Peptide Complex",
      "Vitamin C",
      "Rose Hip Oil",
    ],
    usage:
      "Apply to clean, dry lips using the doe-foot applicator. Reapply as desired for extra shine.",
    images: [
      "https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=800&auto=format&fit=crop",
    ],
    isNew: true,
  },
  {
    id: "3",
    name: "Matte Luxe Lip Cream",
    slug: "matte-luxe-lip-cream",
    category: "lips",
    price: 35,
    description:
      "A creamy liquid lipstick that sets to a beautiful matte finish. The innovative formula provides 12-hour wear without drying or cracking. Available in a curated palette of sophisticated shades.",
    shortDescription: "Long-wear liquid matte in nude rose",
    ingredients: [
      "Avocado Oil",
      "Beeswax",
      "Squalane",
      "Vitamin E",
      "Chamomile Extract",
    ],
    usage:
      "Apply one coat for a natural look or build for more intensity. Allow to set for 30 seconds before pressing lips together.",
    images: [
      "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "4",
    name: "Crystal Lip Balm",
    slug: "crystal-lip-balm",
    category: "lips",
    price: 28,
    description:
      "A tinted lip balm infused with crushed rose quartz and nourishing botanicals. Provides a sheer wash of color while deeply conditioning lips. The crystal-infused formula promotes positive energy and self-love.",
    shortDescription: "Crystal-infused tinted lip treatment",
    ingredients: [
      "Rose Quartz Powder",
      "Marula Oil",
      "Beeswax",
      "Vitamin E",
      "Pink Tourmaline",
    ],
    usage:
      "Glide across lips whenever moisture or a hint of color is needed. Can be reapplied throughout the day.",
    images: [
      "https://images.unsplash.com/photo-1631214524020-7e18db3a8c2c?w=800&auto=format&fit=crop",
    ],
    isLimitedEdition: true,
  },
  {
    id: "5",
    name: "Precision Lip Liner",
    slug: "precision-lip-liner",
    category: "lips",
    price: 24,
    description:
      "A creamy lip liner that defines and shapes lips with precision. The long-wearing formula prevents feathering and bleeding while enhancing lipstick longevity. Perfectly pairs with our Velvet Rouge Lipstick.",
    shortDescription: "Creamy long-wear lip definition",
    ingredients: [
      "Carnauba Wax",
      "Jojoba Esters",
      "Vitamin E",
      "Tocopherol",
      "Silica",
    ],
    usage:
      "Line lips starting at the cupid's bow, then complete the upper lip. Define the lower lip and fill in lightly for extended lipstick wear.",
    images: [
      "https://images.unsplash.com/photo-1631730487296-ff72e1d70c2e?w=800&auto=format&fit=crop",
    ],
  },

  // EYES (5 products)
  {
    id: "6",
    name: "Midnight Luxe Eyeshadow Palette",
    slug: "midnight-luxe-eyeshadow-palette",
    category: "eyes",
    price: 68,
    description:
      "A curated collection of 12 richly pigmented eyeshadows in matte, shimmer, and metallic finishes. From subtle day looks to dramatic evening glamour, this palette offers endless possibilities. Each shade is formulated for seamless blending and all-day wear.",
    shortDescription: "12-shade palette for day to night looks",
    ingredients: ["Mica", "Talc", "Dimethicone", "Vitamin E", "Jojoba Oil"],
    usage:
      "Use fingers or a brush to apply. Build intensity gradually. Set with setting spray for extended wear.",
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&auto=format&fit=crop",
    ],
    isBestseller: true,
  },
  {
    id: "7",
    name: "Precision Liquid Liner",
    slug: "precision-liquid-liner",
    category: "eyes",
    price: 29,
    description:
      "An ultra-precise liquid eyeliner with a flexible felt tip for effortless application. The intense black formula dries quickly and stays put for up to 24 hours without smudging or fading. Waterproof and sweat-resistant.",
    shortDescription: "24-hour waterproof precision liner",
    ingredients: [
      "Water",
      "Acrylates Copolymer",
      "PVP",
      "Carbon Black",
      "Phenoxyethanol",
    ],
    usage:
      "Starting at the inner corner, draw a thin line along the lash line. For a wing, extend outward and upward from the outer corner.",
    images: [
      "https://images.unsplash.com/photo-1631730489966-fa2ca6cbc7d7?w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "8",
    name: "Volume Luxe Mascara",
    slug: "volume-luxe-mascara",
    category: "eyes",
    price: 34,
    description:
      "A buildable mascara that delivers dramatic volume and length without clumping. The hourglass-shaped brush coats every lash from root to tip. Enriched with conditioning ingredients to nourish lashes over time.",
    shortDescription: "Volumizing mascara with lash care",
    ingredients: ["Beeswax", "Carnauba Wax", "Panthenol", "Biotin", "Keratin"],
    usage:
      "Wiggle the brush at the base of lashes and sweep upward. Apply multiple coats for added drama.",
    images: [
      "https://images.unsplash.com/photo-1631730486229-84b7efe0cbc0?w=800&auto=format&fit=crop",
    ],
    isNew: true,
  },
  {
    id: "9",
    name: "Brow Sculpt Gel",
    slug: "brow-sculpt-gel",
    category: "eyes",
    price: 26,
    description:
      "A tinted brow gel that shapes, fills, and sets brows in one easy step. The micro-fiber formula adds natural-looking fullness while the flexible hold keeps brows in place all day. Available in universally flattering shades.",
    shortDescription: "Tinted gel for natural fullness",
    ingredients: ["Aqua", "PVP", "Cellulose", "Castor Oil", "Panthenol"],
    usage:
      "Brush through brows in upward, outward strokes. Build coverage as desired.",
    images: [
      "https://images.unsplash.com/photo-1629027754048-a5dd0b393569?w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "10",
    name: "Shimmer Eye Drops",
    slug: "shimmer-eye-drops",
    category: "eyes",
    price: 42,
    description:
      "A liquid eyeshadow that delivers stunning metallic shimmer with a single swipe. The lightweight formula glides on smoothly and sets in seconds. Perfect for a quick, glamorous eye look or as a stunning highlight.",
    shortDescription: "Liquid shimmer for instant glamour",
    ingredients: ["Mica", "Silica", "Dimethicone", "Vitamin E", "Gold Pigment"],
    usage:
      "Apply directly to lids using the applicator. Blend edges with fingertip if desired. Layer for more intensity.",
    images: [
      "https://images.unsplash.com/photo-1631730490338-e9cda6827e96?w=800&auto=format&fit=crop",
    ],
    isLimitedEdition: true,
  },

  // FACE (5 products)
  {
    id: "11",
    name: "Radiance Foundation",
    slug: "radiance-foundation",
    category: "face",
    price: 52,
    description:
      "A medium-coverage foundation that creates a luminous, skin-like finish. The breathable formula adapts to your skin tone while providing buildable coverage. Enriched with hyaluronic acid for all-day hydration.",
    shortDescription: "Luminous medium coverage foundation",
    ingredients: [
      "Hyaluronic Acid",
      "Niacinamide",
      "Squalane",
      "Vitamin E",
      "Zinc Oxide",
    ],
    usage:
      "Apply with brush, sponge, or fingertips. Start at the center of the face and blend outward. Build coverage as needed.",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&auto=format&fit=crop",
    ],
    isBestseller: true,
  },
  {
    id: "12",
    name: "Poreless Primer",
    slug: "poreless-primer",
    category: "face",
    price: 44,
    description:
      "A silky primer that blurs pores and fine lines while creating the perfect canvas for makeup. The lightweight formula extends makeup wear and controls oil throughout the day. Suitable for all skin types.",
    shortDescription: "Pore-blurring makeup primer",
    ingredients: [
      "Dimethicone",
      "Silica",
      "Niacinamide",
      "Vitamin E",
      "Grape Seed Extract",
    ],
    usage:
      "After skincare, apply a thin layer to face focusing on pores and fine lines. Allow to set before applying foundation.",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "13",
    name: "Sculpt & Glow Contour Palette",
    slug: "sculpt-glow-contour-palette",
    category: "face",
    price: 58,
    description:
      "A versatile palette featuring perfectly coordinated contour, blush, and highlight shades. The silky powders blend seamlessly for a natural-looking sculpted effect. Suitable for all skin tones.",
    shortDescription: "All-in-one sculpting palette",
    ingredients: ["Mica", "Talc", "Dimethicone", "Vitamin E", "Jojoba Oil"],
    usage:
      "Apply contour to hollows of cheeks, temples, and jawline. Add blush to apples of cheeks. Finish with highlight on high points.",
    images: [
      "https://images.unsplash.com/photo-1583241800698-2d22b3bee2f1?w=800&auto=format&fit=crop",
    ],
    isNew: true,
  },
  {
    id: "14",
    name: "Luminous Setting Powder",
    slug: "luminous-setting-powder",
    category: "face",
    price: 46,
    description:
      "A finely-milled setting powder that locks in makeup while imparting a subtle luminosity. The translucent formula works on all skin tones without leaving a white cast. Keeps skin looking fresh for up to 16 hours.",
    shortDescription: "Light-reflecting setting powder",
    ingredients: ["Silica", "Mica", "Diamond Powder", "Vitamin E", "Kaolin"],
    usage:
      "Using a fluffy brush, dust lightly over foundation. Focus on T-zone for oil control. Can be used for baking under eyes.",
    images: [
      "https://images.unsplash.com/photo-1631730486225-e6e7c89841e9?w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "15",
    name: "Champagne Highlighter",
    slug: "champagne-highlighter",
    category: "face",
    price: 38,
    description:
      "A stunning pressed highlighter that delivers a blinding champagne glow. The ultra-refined formula applies smoothly and reflects light beautifully. Perfect for cheekbones, brow bones, and the inner corners of eyes.",
    shortDescription: "Intense champagne glow highlighter",
    ingredients: ["Mica", "Talc", "Gold Pigment", "Vitamin E", "Jojoba Esters"],
    usage:
      "Apply to high points of face using a fan brush or fingertips. Build intensity as desired.",
    images: [
      "https://images.unsplash.com/photo-1626975617457-b4b4e88f2bb9?w=800&auto=format&fit=crop",
    ],
    isBestseller: true,
  },

  // SKINCARE (5 products)
  {
    id: "16",
    name: "Golden Radiance Serum",
    slug: "golden-radiance-serum",
    category: "skincare",
    price: 85,
    description:
      "A luxurious serum infused with 24K gold particles and potent antioxidants. Brightens, firms, and restores youthful radiance while deeply nourishing the skin. The lightweight formula absorbs quickly without leaving residue.",
    shortDescription: "24K gold-infused brightening serum",
    ingredients: [
      "24K Gold",
      "Vitamin C",
      "Hyaluronic Acid",
      "Niacinamide",
      "Peptide Complex",
    ],
    usage:
      "Apply 2-3 drops to clean face morning and night. Gently press into skin and follow with moisturizer.",
    images: [
      "https://images.unsplash.com/photo-1620916297146-e30a2f36d92c?w=800&auto=format&fit=crop",
    ],
    isBestseller: true,
  },
  {
    id: "17",
    name: "Midnight Recovery Cream",
    slug: "midnight-recovery-cream",
    category: "skincare",
    price: 78,
    description:
      "A rich night cream that works while you sleep to repair and rejuvenate skin. Packed with retinol and botanical extracts, it reduces fine lines and improves skin texture. Wake up to visibly renewed, glowing skin.",
    shortDescription: "Intensive overnight repair cream",
    ingredients: [
      "Retinol",
      "Squalane",
      "Bakuchiol",
      "Vitamin E",
      "Rosehip Oil",
    ],
    usage:
      "Apply generously to face and neck after serum. Use nightly for best results. Follow with SPF in the morning.",
    images: [
      "https://images.unsplash.com/photo-1556228852-80884e68fdec?w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "18",
    name: "Rose Petal Cleansing Oil",
    slug: "rose-petal-cleansing-oil",
    category: "skincare",
    price: 48,
    description:
      "A gentle cleansing oil that dissolves makeup and impurities without stripping the skin. Infused with rose oil and vitamin E, it leaves skin soft, nourished, and delicately scented. Perfect for double cleansing.",
    shortDescription: "Gentle rose-infused makeup remover",
    ingredients: [
      "Rose Hip Oil",
      "Jojoba Oil",
      "Vitamin E",
      "Chamomile Extract",
      "Rose Flower Oil",
    ],
    usage:
      "Massage onto dry skin to dissolve makeup. Add water to emulsify, then rinse thoroughly or follow with water-based cleanser.",
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&auto=format&fit=crop",
    ],
    isNew: true,
  },
  {
    id: "19",
    name: "Hydra-Luxe Face Mist",
    slug: "hydra-luxe-face-mist",
    category: "skincare",
    price: 36,
    description:
      "A refreshing face mist that hydrates and sets makeup while adding a dewy glow. Enriched with rose water and hyaluronic acid, it revives tired skin instantly. Keep in your bag for on-the-go refreshment.",
    shortDescription: "Hydrating mist for dewy skin",
    ingredients: [
      "Rose Water",
      "Hyaluronic Acid",
      "Aloe Vera",
      "Glycerin",
      "Vitamin B5",
    ],
    usage:
      "Spray evenly over face from 8-10 inches away. Use before makeup, to set makeup, or throughout the day to refresh.",
    images: [
      "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "20",
    name: "Luxe Eye Cream",
    slug: "luxe-eye-cream",
    category: "skincare",
    price: 62,
    description:
      "A concentrated eye cream that targets dark circles, puffiness, and fine lines. The rich yet fast-absorbing formula hydrates and firms the delicate eye area. Visible results in as little as two weeks.",
    shortDescription: "Anti-aging eye treatment cream",
    ingredients: [
      "Caffeine",
      "Peptides",
      "Vitamin K",
      "Retinol",
      "Hyaluronic Acid",
    ],
    usage:
      "Gently pat a small amount around the eye area morning and night. Avoid direct contact with eyes.",
    images: [
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&auto=format&fit=crop",
    ],
    isLimitedEdition: true,
  },
];

export const categories: {
  id: ProductCategory;
  name: string;
  description: string;
}[] = [
  {
    id: "lips",
    name: "Lips",
    description: "Luxurious lipsticks, glosses, and lip care",
  },
  {
    id: "eyes",
    name: "Eyes",
    description: "Captivating eyeshadows, liners, and mascaras",
  },
  {
    id: "face",
    name: "Face",
    description: "Flawless foundations, primers, and powders",
  },
  {
    id: "skincare",
    name: "Skincare",
    description: "Premium serums, creams, and treatments",
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};

export const getProductsByCategory = (category: ProductCategory): Product[] => {
  return products.filter((p) => p.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((p) => p.isBestseller || p.isNew).slice(0, 6);
};

export const getBestsellers = (): Product[] => {
  return products.filter((p) => p.isBestseller);
};

export const getNewArrivals = (): Product[] => {
  return products.filter((p) => p.isNew);
};

export const getRelatedProducts = (
  product: Product,
  limit: number = 4,
): Product[] => {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
};
