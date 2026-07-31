import ProductCard from "./ProductCard";

const ProductRow = ({ title, products = [] }) => {
  if (!products.length) return null;

  return (
    <section className="border-t border-line pt-12 mt-12">
      <h2 className="text-2xl font-bold font-display mb-8">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductRow;
