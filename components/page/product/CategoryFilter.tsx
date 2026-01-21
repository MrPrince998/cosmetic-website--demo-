import { ProductCategory } from "@/components/data/products";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  categories: { id: ProductCategory | "all"; name: string }[];
  activeCategory: ProductCategory | "all";
  onCategoryChange: (category: ProductCategory | "all") => void;
  className?: string;
}

export const CategoryFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
  className,
}: CategoryFilterProps) => {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={cn(
            "rounded-full px-5 py-2 font-sans text-sm font-medium transition-all duration-200",
            activeCategory === category.id
              ? "bg-primary text-primary-foreground shadow-luxury"
              : "border border-border bg-card text-muted-foreground hover:border-primary hover:text-primary",
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};
