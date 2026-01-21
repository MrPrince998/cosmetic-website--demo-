"use client";
import { useState, useMemo } from "react";
import { ProductGrid, CategoryFilter } from "@/components/page/product";
import {
  products,
  categories,
  ProductCategory,
  getProductsByCategory,
} from "@/components/data/products";
import { PageHeader } from "@/components/layout/PageHeader";

const allCategories = [
  { id: "all" as const, name: "All Products" },
  ...categories,
];

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "all">(
    "all",
  );

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") {
      return products;
    }
    return getProductsByCategory(activeCategory);
  }, [activeCategory]);

  const activeCategoryData = categories.find((c) => c.id === activeCategory);

  return (
    <div className="flex min-h-screen flex-col max-w-6xl mx-auto w-full">
      <main className="flex-1">
        <PageHeader
          title="Our Products"
          description={
            activeCategoryData
              ? activeCategoryData.description
              : "Explore our complete collection of luxury cosmetics"
          }
          breadcrumbs={[{ label: "Products" }]}
        />

        <section className="py-10 md:py-14 px-4">
          <div className="container">
            {/* Category Filter */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CategoryFilter
                categories={allCategories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
              <p className="font-sans text-sm text-muted-foreground">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </p>
            </div>

            {/* Products Grid */}
            <ProductGrid products={filteredProducts} columns={3} />
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProductsPage;
