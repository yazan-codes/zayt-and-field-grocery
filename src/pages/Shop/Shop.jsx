import { useCallback, useContext, useEffect, useState } from "react";
import { Category_Product_Context } from "../../context/Context";
import ShopToolbar from "../../Components/ShopToolbar/ShopToolbar";
import ShopFilters from "../../Components/ShopFilters/ShopFilters";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb";
import useDesktopLayout from "../../hooks/useDesktopLayout";
import {
  mockShopFiltersData,
  mockShopToolbarData,
} from "../../data/mockShopFilters";
import ProductShowcase from "../../Components/ProductShowcase/ProductShowcase";
import { getCartUnitPrice } from "../../data/orderPricing";
import "./Shop.css";
import { Link, useSearchParams } from "react-router";

function Shop() {


  let { products, loading, error } = useContext(Category_Product_Context);
  // console.log(products);

  let [params, setParams] = useSearchParams();

  // console.log(params.getAll("rating"));



  let reviewRating = mockShopFiltersData.ratings
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [showDesktopFilters, setShowDesktopFilters] = useState(true);
  const desktopLayout = useDesktopLayout();
  const mobileFiltersOpen = !desktopLayout && isFiltersOpen;
  const closeFilters = useCallback(() => setIsFiltersOpen(false), []);
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const query = window.matchMedia("(min-width: 992px)");
    query.addEventListener("change", closeFilters);
    return () => query.removeEventListener("change", closeFilters);
  }, [mobileFiltersOpen, closeFilters]);


  function openFilters() {
    if (desktopLayout) {
      setShowDesktopFilters((open) => !open);
    } else {
      setIsFiltersOpen(true);
    }
  }



  const category = params.get("category");
  const ratings = params.getAll("rating");
  const query = params.get("q")?.trim() ?? "";
  const searchTerm = query.toLowerCase();
  const sort = mockShopToolbarData.sortOptions.some((option) => option.value === params.get("sort"))
    ? params.get("sort") : mockShopToolbarData.defaultSort;
  const priceLimit = Math.max(1, Math.ceil(Math.max(0, ...products.map(getCartUnitPrice))));

  function readPrice(key, fallback) {
    const value = params.get(key);
    const price = Number(value);
    return value?.trim() && Number.isFinite(price) ? Math.max(0, price) : fallback;
  }

  const minimumPrice = Math.min(readPrice("minPrice", 0), priceLimit);
  const maximumPrice = Math.min(priceLimit, Math.max(minimumPrice, readPrice("maxPrice", priceLimit)));
  const hasPriceFilter = params.has("minPrice") || params.has("maxPrice");
  const hasFilters = Boolean(category) || ratings.length > 0 || hasPriceFilter;

  const filtersProducts = products.filter((prod) => {
    const matchesSearch = !searchTerm || prod.title.toLowerCase().includes(searchTerm);
    const matchesCategory = !category || prod.category === category;
    const matchesRating = ratings.length === 0 ||
      ratings.some((rating) => prod.rating >= Number(rating));
    const price = getCartUnitPrice(prod);

    return matchesSearch && matchesCategory && matchesRating && price >= minimumPrice && price <= maximumPrice;
  });

  if (sort === "latest") filtersProducts.reverse();
  filtersProducts.sort((first, second) => {
    if (sort === "price-low") return getCartUnitPrice(first) - getCartUnitPrice(second);
    if (sort === "rating-high") return second.rating - first.rating;
    return (Date.parse(second.meta?.createdAt) || 0) - (Date.parse(first.meta?.createdAt) || 0);
  });

  const paramsWithoutSearch = new URLSearchParams(params);
  paramsWithoutSearch.delete("q");
  const paramsWithoutFilters = new URLSearchParams(params);
  ["category", "rating", "minPrice", "maxPrice"].forEach((key) => paramsWithoutFilters.delete(key));

  let productsMessage = "";
  if (loading) productsMessage = "Loading products...";
  else if (error) productsMessage = "Could not load products. Refresh the page to try again.";
  else if (filtersProducts.length === 0) {
    productsMessage = query ? "No products match your search." : "No products found.";
  }



//  console.log(filtersProducts);


  return (
    <main>
      <Breadcrumb items={[{ label: "Shop" }]} />
      <div className="container shop-page__content">
        <ShopToolbar
          {...mockShopToolbarData}
          onFilterClick={openFilters}
          sortValue={sort}
          onSortChange={(event) => {
            const next = new URLSearchParams(params);
            next.set("sort", event.target.value);
            setParams(next);
          }}
          NumberResults={loading || error ? null : filtersProducts.length}
        />

        <div className="row gx-2 mt-4">
          <div className={`col-12 col-md-6 col-lg-3${showDesktopFilters ? "" : " d-lg-none"}`}>
            <div
              id="shop-filters-panel"
              className={`shop-filters-panel offcanvas-lg offcanvas-start${
                mobileFiltersOpen ? " show" : ""
              }`}
              data-scroll-lock={mobileFiltersOpen ? "true" : undefined}
            >
              <div className="offcanvas-header d-lg-none">
                <h2
                  id="shop-filters-panel-title"
                  className="shop-filters-panel__title"
                >
                  Filters 
                </h2>
                <button
                  className="btn-close"
                  type="button"
                  onClick={closeFilters}
                />
              </div>

              <div className="offcanvas-body">
                <ShopFilters
                  reviewRating={reviewRating}
                  {...mockShopFiltersData}
                  minimumPrice={minimumPrice}
                  maximumPrice={maximumPrice}
                  priceLimit={priceLimit}
                />
              </div>
            </div>
          </div>

          <div className={`col-12 ${showDesktopFilters ? "col-lg-9" : "col-lg-12"}`}>
            {(query || hasFilters) && (
              <div className=" shop-page__active-filter d-flex flex-wrap justify-content-between gap-2">
                <div className="d-flex flex-wrap gap-2">
                  {query && (
                    <span className="border rounded-pill px-3 py-1 text-break">
                      Search: {query}
                    </span>
                  )}
                  {category && (
                    <span className="border rounded-pill px-3 py-1">
                      {category}
                    </span>
                  )}

                  {ratings.map((rating) => (
                    <span
                      key={rating}
                      className="border rounded-pill px-3 py-1"
                    >
                      rating: {rating}/5
                    </span>
                  ))}
                  {hasPriceFilter && (
                    <span className="border rounded-pill px-3 py-1">
                      ${minimumPrice.toFixed(2)} – ${maximumPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <div className="d-flex flex-wrap gap-3">
                  {query && <Link to={{ search: paramsWithoutSearch.toString() }}>Clear search</Link>}
                  {hasFilters && <Link to={{ search: paramsWithoutFilters.toString() }}>Clear filters</Link>}
                </div>
              </div>
            )}

            {productsMessage ? (
              <p className="text-center py-5">{productsMessage}</p>
            ) : (
              <ProductShowcase productShow={filtersProducts} compactMobile />
            )}
          </div>
        </div>
      </div>

      <div
        className={`shop-filters-backdrop offcanvas-backdrop fade d-lg-none${mobileFiltersOpen ? " show" : ""}`}
        onClick={closeFilters}
      />
    </main>
  );
}

export default Shop;
