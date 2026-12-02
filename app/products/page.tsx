"use client";

import React, { useState, useMemo, useLayoutEffect, useRef } from "react";
import {
  Layers,
  Search,
  SlidersHorizontal,
  RotateCcw,
  ShieldCheck,
  Check,
} from "lucide-react";
import {
  INITIAL_PRODUCTS,
  SIMPLE_STONE_COLORS,
  MATERIAL_OPTIONS,
  FINISH_OPTIONS,
  DIMENSION_OPTIONS,
  calculatePiecesPerSqm,
  Product,
} from "@/data/productsData";
import "./Products.css";

export default function ProductsPage() {
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ---------------------------------------------------------------------------
  // STATE MANAGEMENT
  // ---------------------------------------------------------------------------
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("All");
  const [selectedFinish, setSelectedFinish] = useState("All");
  const [selectedDimension, setSelectedDimension] = useState("All");
  const [selectedColor, setSelectedColor] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const mobileFilterButton = useRef<HTMLButtonElement>(null);

  // Active filter count calculation
  const activeFilterCount =
    (selectedMaterial !== "All" ? 1 : 0) +
    (selectedFinish !== "All" ? 1 : 0) +
    (selectedDimension !== "All" ? 1 : 0) +
    (selectedColor ? 1 : 0) +
    (searchQuery ? 1 : 0);

  const handleClearAll = () => {
    setSelectedMaterial("All");
    setSelectedFinish("All");
    setSelectedDimension("All");
    setSelectedColor("");
    setSearchQuery("");
  };

  // ---------------------------------------------------------------------------
  // FILTERING LOGIC
  // ---------------------------------------------------------------------------
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const materialQuery = selectedMaterial.trim().toLowerCase();
    const finishQuery = selectedFinish.toLowerCase();
    const colorQuery = selectedColor.toLowerCase();

    return products.filter((item) => {
      // 1. Text Search Query
      if (query) {
        const matchesQuery =
          item.name.toLowerCase().includes(query) ||
          item.material.toLowerCase().includes(query) ||
          item.finish.toLowerCase().includes(query) ||
          item.colorName.toLowerCase().includes(query) ||
          item.origin.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      // 2. Material
      if (selectedMaterial !== "All" && item.material.trim().toLowerCase() !== materialQuery) {
        return false;
      }

      // 3. Finish
      if (selectedFinish !== "All" && item.finish.toLowerCase() !== finishQuery) {
        return false;
      }

      // 4. Dimensions
      if (selectedDimension !== "All" && item.dimensions !== selectedDimension) {
        return false;
      }

      // 5. Color Palette
      if (colorQuery && item.colorName.toLowerCase() !== colorQuery) {
        return false;
      }

      return true;
    });
  }, [products, searchQuery, selectedMaterial, selectedFinish, selectedDimension, selectedColor]);

  // ---------------------------------------------------------------------------
  // SORTING LOGIC
  // ---------------------------------------------------------------------------
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === "priceAsc") {
      return list.sort((a, b) => a.price - b.price);
    }
    if (sortBy === "priceDesc") {
      return list.sort((a, b) => b.price - a.price);
    }
    if (sortBy === "nameAsc") {
      return list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list; // 'featured' order
  }, [filteredProducts, sortBy]);

  return (
    <div className="products-page">
      {/* =======================================================================
          HERO BANNER (DARK THEME)
          ======================================================================= */}
     

      {/* =======================================================================
          MAIN CATALOG CONTAINER
          ======================================================================= */}
      <div className="products-container">
        <div className="products-split">
          <div
            className={`product-filter-controls ${mobileFiltersOpen ? "is-open" : ""}`}
            onKeyDown={(event) => {
              if (event.key === "Escape" && mobileFiltersOpen) {
                setMobileFiltersOpen(false);
                mobileFilterButton.current?.focus();
              }
            }}
          >
            <button
              ref={mobileFilterButton}
              type="button"
              className="mobile-filter-btn"
              aria-expanded={mobileFiltersOpen}
              aria-controls="product-filter-panel"
              onClick={() => setMobileFiltersOpen((open) => !open)}
            >
              {mobileFiltersOpen ? <Check size={17} aria-hidden="true" /> : <SlidersHorizontal size={17} aria-hidden="true" />}
              <span>{mobileFiltersOpen ? `Show ${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"}` : "Filters"}</span>
              {!mobileFiltersOpen && activeFilterCount > 0 && (
                <span className="active-filter-badge" aria-label={`${activeFilterCount} active`}>{activeFilterCount}</span>
              )}
            </button>

            <aside id="product-filter-panel" className="products-sidebar" aria-labelledby="product-filter-title">
              <div className="sidebar-header">
                <span id="product-filter-title" className="sidebar-title">Filter Selection</span>
                {activeFilterCount > 0 && (
                  <button type="button" onClick={handleClearAll} className="clear-btn">
                    <RotateCcw size={11} /> Reset
                  </button>
                )}
              </div>

              {/* Material */}
              <div className="filter-group">
                <label className="filter-label" htmlFor="product-filter-material">Stone Type</label>
                <select
                  id="product-filter-material"
                  className="filter-select"
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                >
                  {MATERIAL_OPTIONS.map((mat) => (
                    <option key={mat} value={mat}>
                      {mat === "All" ? "All Stone Types" : mat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Finish */}
              <div className="filter-group">
                <label className="filter-label" htmlFor="product-filter-finish">Surface Finish</label>
                <select
                  id="product-filter-finish"
                  className="filter-select"
                  value={selectedFinish}
                  onChange={(e) => setSelectedFinish(e.target.value)}
                >
                  {FINISH_OPTIONS.map((fin) => (
                    <option key={fin} value={fin}>
                      {fin === "All" ? "All Finishes" : fin}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dimensions */}
              <div className="filter-group">
                <label className="filter-label" htmlFor="product-filter-dimension">Slab Dimensions</label>
                <select
                  id="product-filter-dimension"
                  className="filter-select"
                  value={selectedDimension}
                  onChange={(e) => setSelectedDimension(e.target.value)}
                >
                  {DIMENSION_OPTIONS.map((dim) => (
                    <option key={dim} value={dim}>
                      {dim === "All" ? "All Dimensions" : `${dim} cm`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Swatches */}
              <div className="filter-group">
                <div className="flex items-center justify-between mb-2">
                  <label className="filter-label !mb-0">Color Tone</label>
                  {selectedColor && (
                    <button
                      type="button"
                      onClick={() => setSelectedColor("")}
                      className="text-[10px] text-zinc-400 hover:text-[#d4af37]"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="color-swatch-grid">
                  {SIMPLE_STONE_COLORS.map((col) => {
                    const isActive = selectedColor.toLowerCase() === col.name.toLowerCase();
                    return (
                      <button
                        key={col.id}
                        type="button"
                        className={`swatch-btn ${isActive ? "is-active" : ""}`}
                        style={{
                          backgroundColor: col.hex,
                          border: `1.5px solid ${col.border}`,
                        }}
                        onClick={() =>
                          setSelectedColor(isActive ? "" : col.name)
                        }
                        title={col.name}
                        aria-label={`Filter by ${col.name}`}
                        aria-pressed={isActive}
                      >
                        {isActive && <Check size={12} className="swatch-check" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>

          {/* -------------------------------------------------------------------
              MAIN CATALOG FEED
              ------------------------------------------------------------------- */}
          <main className="products-main">
            {/* Feed Header with Search & Sort */}
            <div className="feed-header">
              <div className="search-box">
                <Search size={15} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search slabs, origins, marble..."
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="sort-box">
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="featured">Featured Collection</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                  <option value="nameAsc">Alphabetical (A-Z)</option>
                </select>
              </div>
            </div>

            {/* Product Cards Grid: Professional, Compact, and Rounded */}
            {sortedProducts.length === 0 ? (
              <div className="empty-catalog">
                <h3>No Slabs Found</h3>
                <p>No natural stones match your active filter criteria.</p>
                <button type="button" onClick={handleClearAll}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {sortedProducts.map((product) => {
                  const piecesPerSqm = calculatePiecesPerSqm(product.dimensions);
                  const isLowStock =
                    product.stockQuantity > 0 &&
                    product.stockQuantity <= product.lowStockThreshold;

                  return (
                    <div key={product.id} className="product-card group">
                      {/* Media Wrapper */}
                      <div className="product-card-media">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="product-card-img"
                          loading="lazy"
                        />

                        {/* Top Material Badge */}
                        <div className="card-material-badge">
                          {product.material}
                        </div>

                        {/* Bottom Stock Badge */}
                        <div
                          className={`card-stock-badge ${
                            isLowStock ? "low-stock" : "in-stock"
                          }`}
                        >
                          {isLowStock
                            ? `Only ${product.stockQuantity} sqm`
                            : `${product.stockQuantity} sqm available`}
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="product-card-body">
                        {/* Meta origin & finish */}
                        <div className="product-card-meta">
                          <span>{product.origin}</span>
                          <span>•</span>
                          <span>{product.finish}</span>
                        </div>

                        {/* Product Title */}
                        <h3 className="product-card-title">{product.name}</h3>

                        {/* Dimensions & Coverage */}
                        <div className="product-card-specs">
                          <span>{product.dimensions} cm</span>
                          <span className="coverage-pill">
                            {piecesPerSqm} pcs/m²
                          </span>
                        </div>

                        <div className="product-card-price">
                          <span className="price-unit">Per Sqm</span>
                          <span className="price-val">
                            ₦{product.price.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
