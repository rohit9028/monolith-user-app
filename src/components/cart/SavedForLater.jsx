import { FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { formatCurrency } from "../../utils/formatters";
import { Link } from "react-router-dom";

const SavedForLater = ({ items = [], onMoveToCart, onRemove, actionLoading }) => {
  if (items.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="w-2 h-5 bg-purple-500 rounded-full" />
        Saved for Later
        <span className="text-sm font-normal text-white/40 ml-1">({items.length})</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const effectivePrice = item.discountPrice > 0 ? item.discountPrice : item.price;
          const isOutOfStock = item.stock === 0;

          return (
            <div
              key={item._id}
              className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-3 hover:border-purple-500/30 transition-all"
            >
              <Link to={`/products/${item.product}`} className="shrink-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-white/5">
                  <img
                    src={item.image || "/placeholder-product.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <p className="text-xs text-purple-400 font-semibold uppercase truncate">{item.brand}</p>
                <p className="text-sm text-white font-medium line-clamp-2 leading-snug mt-0.5">{item.name}</p>
                <p className="text-sm font-bold text-white mt-1">{formatCurrency(effectivePrice)}</p>
                {isOutOfStock && (
                  <p className="text-xs text-red-400 mt-0.5">Out of stock</p>
                )}

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => onMoveToCart(item._id)}
                    disabled={actionLoading || isOutOfStock}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-purple-600/80 hover:bg-purple-600 text-white text-xs font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FiShoppingCart size={11} />
                    {isOutOfStock ? "Out of Stock" : "Move to Cart"}
                  </button>
                  <button
                    onClick={() => onRemove(item._id)}
                    disabled={actionLoading}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-white/50 hover:text-red-400 transition-all disabled:opacity-50"
                  >
                    <FiTrash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavedForLater;
