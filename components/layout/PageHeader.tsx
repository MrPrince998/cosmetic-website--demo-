"use client";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
  className?: string;
  children?: React.ReactNode;
}

export const PageHeader = ({
  title,
  description,
  breadcrumbs,
  className,
  children,
}: PageHeaderProps) => {
  const pathname = usePathname();

  // Auto-generate breadcrumbs from path if not provided
  const defaultBreadcrumbs =
    breadcrumbs ||
    pathname
      .split("/")
      .filter(Boolean)
      .map((segment, index, arr) => ({
        label:
          segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " "),
        href:
          index < arr.length - 1
            ? `/${arr.slice(0, index + 1).join("/")}`
            : undefined,
      }));

  return (
    <section
      className={cn(
        "border-b border-border bg-muted/30 py-8 md:py-12 px-4",
        className,
      )}
    >
      <div className="container">
        {/* Breadcrumbs */}
        {defaultBreadcrumbs.length > 0 && (
          <nav
            className="mb-4 flex items-center gap-2 text-sm text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              className="flex items-center gap-1 transition-colors hover:text-primary"
            >
              <Home className="h-3.5 w-3.5" />
              <span className="sr-only">Home</span>
            </Link>
            {defaultBreadcrumbs.map((crumb, index) => (
              <span key={index} className="flex items-center gap-2">
                <ChevronRight className="h-3.5 w-3.5" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-primary"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-foreground">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Title & Description */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-2 max-w-2xl font-sans text-base text-muted-foreground md:text-lg">
                {description}
              </p>
            )}
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </div>
      </div>
    </section>
  );
};
