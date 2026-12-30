import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/home/HeroSection";
import BenefitsBar from "../components/home/BenefitsBar";
import CategorySection from "../components/home/CategorySection";
import ProductCatalog from "../components/home/ProductCatalog";
import BottomBanner from "../components/home/BottomBanner";
import CategoryTicker from "../components/home/CategoryTicker";
import PromotionPopup from "../components/home/PromotionPopup";
import PrinterFinder from "../components/home/PrinterFinder";
import {
  Offers,
  BestDeals,
  NewArrivals,
  BudgetPicks,
  Brands,
  Highlights,
} from "../components/home/DealSections";
import {
  getBestOffers,
  getNewArrivals,
} from "../components/home/productGroups";
import { scrollToCatalog } from "../components/home/homeData";
import useProducts from "../hooks/useProducts";
import Footer from "../components/Footer";
import "./Home.css";

export default function Home() {
  const { products, loading, refreshing, error, loadProducts } =
    useProducts();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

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

    const groups = {
      "New Arrivals": getNewArrivals,
      "Best Offers": getBestOffers,
    };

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

      const matchesSearch =
        !query || searchableText.includes(query);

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

  function chooseCategory(name) {
    setActiveCategory(name);
    setSearch("");
    scrollToCatalog();
  }

  function handleSearchChange(value) {
    setSearch(value);

    if (value && activeCategory !== "All") {
      setActiveCategory("All");
    }
  }

  function searchCatalog(query) {
    handleSearchChange(query);
    scrollToCatalog();
  }

  function clearFilters() {
    setSearch("");
    setActiveCategory("All");
  }

  return (
    <div className="store-home">
      {/* Advertisement Popup */}
      <PromotionPopup />

      <Navbar />

      <main>
        <HeroSection onChooseCategory={chooseCategory} />

        <CategoryTicker />

        <BenefitsBar />

        <BestDeals products={products} />

        <Offers onSearch={searchCatalog} />

        <CategorySection
          activeCategory={activeCategory}
          onChooseCategory={chooseCategory}
        />

        <NewArrivals products={products} />

        <BudgetPicks products={products} />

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

        <Brands
          products={products}
          onSearch={searchCatalog}
        />

        <PrinterFinder onFind={searchCatalog} />

        <Highlights />

        <BottomBanner />
      </main>

      <Footer />
    </div>
  );
}