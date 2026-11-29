import ProductCard from "./ProductCard";

function ProductShowcase({ productShow, fourColumns = false, compactMobile = false }) {
  return (
    <div>
      <div className={`container pb-5${compactMobile ? " px-0" : ""}`}>

        <div className={`row row-cols-1 row-cols-sm-2 row-cols-md-3 ${fourColumns ? "row-cols-lg-4" : "row-cols-xxl-4"} g-4 mt-1${compactMobile ? " product-showcase--compact" : ""}`}>
          {productShow.map((product) => (
            <div className="col" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductShowcase
