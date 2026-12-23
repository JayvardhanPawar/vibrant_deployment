import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/home/HeroSection";
import BenefitsBar from "../components/home/BenefitsBar";
import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import ProductCatalog from "../components/home/ProductCatalog";
import BottomBanner from "../components/home/BottomBanner";
import CategoryTicker from "../components/home/CategoryTicker";
import PrinterFinder from "../components/home/PrinterFinder";
import {
  Offers,
  BestDeals,
  NewArrivals,
  BudgetPicks,
  Brands,
  Highlights,
} from "../components/home/DealSections";
import { getBestOffers, getNewArrivals } from "../components/home/productGroups";
import { scrollToCatalog } from "../components/home/homeData";
import useProducts from "../hooks/useProducts";
import "./Home.css";
import Footer from "../components/Footer";
export default function Home() {
  const { products, loading, refreshing, error, loadProducts } = useProducts();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    // Map Home page groups to the category values saved in Admin Dashboard.
    const categoryMap = {
      Printers: ["Printers"],
      "Ink & Toner": ["Ink Cartridges", "Toner Cartridges"],
      "Cartridges & Drums": [
        "Ink Cartridges",
        "Toner Cartridges",
        "Drum Units",
      ],
      Accessories: [
        "Printer Parts",
        "Printer Accessories",
        "Labels & Ribbons",
      ],
    };

    const selectedCategories = categoryMap[activeCategory];

    // These two groups come from product ticks, not from the category field.
    const groups = { "New Arrivals": getNewArrivals, "Best Offers": getBestOffers };
    const list = groups[activeCategory]?.(products) ?? products;

    return list.filter((product) => {
      const searchableText = [
        product.name,
        product.description,
        product.brand,
        product.model,
        product.category,
        JSON.stringify(product.specifications || ""),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);

      const productCategory = String(product.category || "")
        .trim()
        .toLowerCase();

      const matchesCategory =
        activeCategory === "All" ||
        !selectedCategories ||
        selectedCategories.some(
          (category) => category.toLowerCase() === productCategory
        );

      return matchesSearch && matchesCategory;
    });
  }, [products, search, activeCategory]);

  const featuredProducts = products.slice(0, 4);

  function chooseCategory(name) {
    setActiveCategory(name);
    setSearch("");
    scrollToCatalog();
  }

  function handleSearchChange(value) {
    setSearch(value);
    if (value && activeCategory !== "All") setActiveCategory("All");
  }

  function searchCatalog(query) {
    handleSearchChange(query);
    scrollToCatalog();
  }

  function clearFilters() {
    setSearch("");
    setActiveCategory("All");
  }

  const showFeatured = !search && activeCategory === "All";

  return (
    <div className="store-home">
      <Navbar />
      <main>
        <HeroSection onChooseCategory={chooseCategory} />
        <CategoryTicker />
        <BenefitsBar />
        <BestDeals products={products} />
        <Offers onSearch={searchCatalog} />
        
        <CategorySection activeCategory={activeCategory} onChooseCategory={chooseCategory} />
        <NewArrivals products={products} />
        <BudgetPicks products={products} />
        {/* {showFeatured && <FeaturedProducts products={featuredProducts} />} */}
        <ProductCatalog
          products={products}
          filteredProducts={filteredProducts}
          loading={loading}
          refreshing={refreshing}
          error={error}
          search={search}
          activeCategory={activeCategory}
          onSearchChange={handleSearchChange}
          onCategoryChange={setActiveCategory}
          onClearFilters={clearFilters}
          onRefresh={() => loadProducts(true)}
          onRetry={() => loadProducts()}
        />
        <Brands products={products} onSearch={searchCatalog} />
        <PrinterFinder onFind={searchCatalog} />
        <Highlights />
        <BottomBanner />
      </main>
      <Footer />
    </div>
  );
}