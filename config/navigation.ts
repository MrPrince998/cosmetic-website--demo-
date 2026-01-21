export interface NavChild {
  title: string;
  href: string;
  description?: string;
}

export interface NavItem {
  title: string;
  href?: string;
  children?: NavChild[];
}

export const navigationData: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Products",
    children: [
      {
        title: "Skincare",
        href: "/products/skincare",
        description: "Skincare products",
      },
      {
        title: "Makeup",
        href: "/products/makeup",
        description: "Makeup products",
      },
    ],
  },
  {
    title: "Services",
    href: "/services",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];
