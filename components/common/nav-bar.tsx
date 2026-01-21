"use client";

import React, { memo } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import { type NavItem, navigationData } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface NavBarProps {
  navItems?: NavItem[];
  logoSrc?: string;
  logoFallback?: string;
  className?: string;
  showLogo?: boolean;
}

const NavMenuItem = memo(({ item }: { item: NavItem }) => {
  if (!item.children || item.children.length === 0) {
    return (
      <NavigationMenuItem>
        <NavigationMenuLink asChild className={"bg-transparent"}>
          <Link href={item.href || "#"}>{item.title}</Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
    );
  }
  return (
    <NavigationMenuItem className="bg-transparent">
      <NavigationMenuTrigger className="bg-transparent">
        {item.title}
      </NavigationMenuTrigger>
      <NavigationMenuContent className="p-0">
        <ul className="grid w-62.5">
          {item.children.map((child) => (
            <li key={child.href}>
              <NavigationMenuLink asChild className="bg-transparent">
                <Link
                  href={child.href}
                  className={cn(
                    "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                  )}
                >
                  <div className="text-sm font-medium leading-none">
                    {child.title}
                  </div>
                  {child.description && (
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      {child.description}
                    </p>
                  )}
                </Link>
              </NavigationMenuLink>
            </li>
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
});

NavMenuItem.displayName = "NavMenuItem";

const NavBar = ({
  navItems = navigationData,
  //   logoSrc = "https://github.com/shadcn.png",
  //   logoFallback = "CN",
  className,
  showLogo = true,
}: NavBarProps) => {
  return (
    <nav className={cn("py-4 w-full shadow-sm", className)}>
      <div className="flex items-center h-full justify-between max-w-6xl mx-auto">
        {/* {showLogo && (
          <Avatar>
            <AvatarImage src={logoSrc} alt="Logo" />
            <AvatarFallback>{logoFallback}</AvatarFallback>
          </Avatar>
        )} */}
        <div className="w-25">
          <h1 className="text-2xl font-bold">LOGO</h1>
        </div>
        <div className={cn(!showLogo && "w-full flex justify-center")}>
          <NavigationMenu className="bg-transparent">
            <NavigationMenuList className="bg-transparent">
              {navItems.map((item) => (
                <NavMenuItem key={item.title} item={item} />
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </nav>
  );
};

export default memo(NavBar);
