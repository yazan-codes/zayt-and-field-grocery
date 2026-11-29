import { Link, useSearchParams } from "react-router";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import FilterSection from "./FilterSection";
import "./ShopFilters.css";
import { useContext, useState } from "react";
import {Category_Product_Context} from "../../context/Context"
import ProductSection from "../ProductSection/ProductSection";
const RatingIcon = zaytFieldIcons.ratingStar;
const ArrowIcon = zaytFieldIcons.next;

function ShopFilters({
  promotion,
  reviewRating,
  minimumPrice,
  maximumPrice,
  priceLimit,

}) {

  let [params, setParams] = useSearchParams();

  function handleFilterChange(key, value) {

    let newParams = new URLSearchParams(params);
    if(key === "category"){
      newParams.set(key, value);
    }else if(key === "rating"){
      if(newParams.getAll("rating").includes(value.toString())){
        newParams.delete("rating",value);
      }else{
        newParams.append("rating", value);
      }
    }
    
    setParams(newParams);
  }

  function handlePriceChange(key, value) {
    const next = new URLSearchParams(params);
    if (value === (key === "minPrice" ? 0 : priceLimit)) next.delete(key);
    else next.set(key, String(value));
    setParams(next, { replace: true });
  }



  let { products, categorys } = useContext(Category_Product_Context);
  let SaleProducts = products
    .filter((products) => products.discountPercentage)
    .slice(0, 3);
  // const discountedPrice = price - price * (discountPercentage / 100);

  let [show, setShow] = useState({
    filter1: true,
    filter2: true,
    filter3: true,
  });

  function handelShow(filterId) {
    setShow((showFilter) => {
      return { ...show, [filterId]: !showFilter[filterId] };
    });
  }

  

  return (
    <aside
      id="shop-filters"
      className="shop-filters"
    >
      {/* // Filter Section for Categories */}
      <FilterSection
        id="shop-filter-categories"
        title="All Categories"
        className="shop-filter-section--categories"
        show={show.filter1}
        handelShow={() => handelShow("filter1")}
      >
        <section
          className={`shop-filters__options ${show.filter1 ? "" : "unshow"}`}
        >
          {categorys.map((category) => (
            <div key={category.id}>
                <label
                  htmlFor={`shop-category-${category.id}`}
                  className="shop-filters__category-option d-flex align-items-center"
                >
                  <input
                    id={`shop-category-${category.id}`}
                    type="radio"
                    name="shop-category"
                    checked={params.get("category") === category.name}
                    onChange={() => handleFilterChange("category", category.name)}
                  />
                  <span>
                    {category.name}
                    <span className="shop-filters__count">
                      (
                      {
                        products.filter(
                          (product) => product.category === category.name,
                        ).length
                      }
                      )
                    </span>
                  </span>
                </label>
            </div>
          ))}
        </section>
      </FilterSection>
      {/* // Filter Section for Price */}
      <FilterSection
        id="shop-filter-price"
        title="Price"
        className="shop-filter-section--price"
        show={show.filter2}
        handelShow={() => handelShow("filter2")}
      >
        <section
          className={`shop-filters__options ${show.filter2 ? "" : "unshow"}`}
        >
          <div
            className="shop-filters__price-slider position-relative"
            style={{ "--price-start": `${minimumPrice / priceLimit * 100}%`, "--price-end": `${maximumPrice / priceLimit * 100}%` }}
          >
            <span className="shop-filters__price-track position-absolute" />
            <span className="shop-filters__price-active position-absolute" />
            <input className="shop-filters__price-input" type="range" min="0" max={priceLimit} step="0.01" value={minimumPrice}
              onChange={(event) => handlePriceChange("minPrice", Math.min(Number(event.target.value), maximumPrice))} />
            <input className="shop-filters__price-input" type="range" min="0" max={priceLimit} step="0.01" value={maximumPrice}
              onChange={(event) => handlePriceChange("maxPrice", Math.max(Number(event.target.value), minimumPrice))} />
          </div>
          <p className="shop-filters__price-value">
            Price:
            <strong> ${minimumPrice.toFixed(2)} – ${maximumPrice.toFixed(2)}</strong>
          </p>
        </section>
      </FilterSection>
      {/* // Filter Section for Rating */}
      <FilterSection
        id="shop-filter-rating"
        title="Rating"
        className="shop-filter-section--rating"
        show={show.filter3}
        handelShow={() => handelShow("filter3")}
      >
        <section
          className={`shop-filters__options ${show.filter3 ? "" : "unshow"}`}
        >
          {reviewRating.map((rating) => (
            <div key={rating.value}>
                <label className="shop-filters__rating-option d-flex align-items-center">
                  <input
                    type="checkbox"
                    checked={params
                      .getAll("rating")
                      .includes(rating.value.toString())}
                    onChange={() => handleFilterChange("rating", rating.value)}
                  />
                  <span
                    className="shop-filters__stars d-flex align-items-center"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <RatingIcon
                        key={`${rating.value}-filter-star-${index}`}
                        className={
                          index < rating.value ? "is-filled" : "is-empty"
                        }
                      />
                    ))}
                  </span>
                  <span className="shop-filters__rating-label">
                    {rating.label}
                  </span>
                </label>
            </div>
          ))}
        </section>
      </FilterSection>

      <article className="shop-filters__promotion position-relative overflow-hidden">
        <img
          className="shop-filters__promotion-image position-absolute"
          src={promotion.image}
          alt={promotion.imageAlt}
          loading="lazy"
        />
        <div className="shop-filters__promotion-content position-relative">
          <h2>
            <span>{promotion.discount}</span> {promotion.title}
          </h2>
          <p>{promotion.subtitle}</p>
          <Link
            className="shop-filters__promotion-link d-inline-flex align-items-center"
            to={promotion.to}
          >
            {promotion.cta}
            <ArrowIcon />
          </Link>
        </div>
      </article>

      <section
        className="shop-filters__sale-products"
      >
        <ProductSection title="Sale Products" products={SaleProducts} />
      </section>
    </aside>
  );
}

export default ShopFilters;
