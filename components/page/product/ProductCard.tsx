import { cn } from "@/lib/utils";
import { Product } from "@/components/data/products";
import { Badge } from "./Badge";
import Link from "next/link";

interface ProductCardProps extends React.HTMLAttributes<HTMLAnchorElement> {
  product: Product;
}

export const ProductCard = ({
  product,
  className,
  ...props
}: ProductCardProps) => {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-secondary hover:shadow-luxury",
        className,
      )}
      {...props}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.isBestseller && (
            <Badge variant="bestseller">Bestseller</Badge>
          )}
          {product.isNew && <Badge variant="new">New</Badge>}
          {product.isLimitedEdition && (
            <Badge variant="limited">Limited Edition</Badge>
          )}
        </div>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-primary/0 opacity-0 transition-all duration-300 group-hover:bg-primary/10 group-hover:opacity-100">
          <span className="translate-y-4 rounded-full bg-card px-6 py-2 font-sans text-sm font-medium text-foreground shadow-lg transition-transform duration-300 group-hover:translate-y-0">
            View Details
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <span className="font-sans text-xs font-medium uppercase tracking-wider text-secondary">
          {product.category}
        </span>
        <h3 className="mt-1 font-serif text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 font-sans text-sm text-muted-foreground">
          {product.shortDescription}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-serif text-lg font-bold text-foreground">
            ${product.price}
          </span>
        </div>
      </div>
    </Link>
  );
};
