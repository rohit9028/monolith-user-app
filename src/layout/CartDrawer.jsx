import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FiTrash2, FiShoppingBag } from "react-icons/fi";
import Drawer from "../components/ui/Drawer";
import EmptyState from "../components/common/EmptyState";
import { closeCartDrawer } from "../redux/slices/uiSlice";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../utils/formatters";

const CartDrawer = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.isCartDrawerOpen);
  const { items, subtotal, remove, setQuantity, actionLoading } = useCart();
  const onClose = () => dispatch(closeCartDrawer());

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={`Your Cart (${items.length})`}>
      {items.length === 0 ? (
        <EmptyState
          icon={FiShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet."
          actionLabel="Start Shopping"
          actionTo="/products"
        />
      ) : (
        <div className="flex flex-col h-full min-h-0">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.map((item) => {
              const itemKey = item._id || `${item.productId}-${item.selectedVariant || item.variant}`;
              const itemId = item._id || itemKey;
              const price = item.discountPrice > 0 ? item.discountPrice : item.price;

              return (
                <div
                  key={itemKey}
                  className="flex gap-4 p-3.5 rounded-xl transition-all"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <img
                    src={item.image || "/placeholder-product.svg"}
                    alt={item.name}
                    className="h-20 w-20 object-cover shrink-0 rounded-lg"
                    style={{
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(255,255,255,0.04)",
                    }}
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="text-sm font-semibold line-clamp-1" style={{ color: "#f1f5f9" }}>{item.name}</p>
                      <p className="text-sm font-bold mt-0.5" style={{ color: "#a78bfa" }}>{formatCurrency(price)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div
                        className="flex items-center overflow-hidden"
                        style={{
                          border: "1px solid rgba(255,255,255,0.15)",
                          borderRadius: "8px",
                          background: "rgba(0,0,0,0.2)",
                        }}
                      >
                        <button
                          className="px-2.5 py-1 text-sm transition-colors disabled:opacity-40"
                          style={{ color: "rgba(255,255,255,0.7)" }}
                          onClick={() => setQuantity(itemId, item.quantity - 1)}
                          disabled={item.quantity <= 1 || actionLoading}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.2)"; e.currentTarget.style.color = "#a78bfa"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
                        >
                          −
                        </button>
                        <span className="px-2.5 text-xs font-bold" style={{ color: "#f1f5f9" }}>{item.quantity}</span>
                        <button
                          className="px-2.5 py-1 text-sm transition-colors disabled:opacity-40"
                          style={{ color: "rgba(255,255,255,0.7)" }}
                          onClick={() => setQuantity(itemId, item.quantity + 1)}
                          disabled={item.quantity >= (item.stock || 10) || actionLoading}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.2)"; e.currentTarget.style.color = "#a78bfa"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => remove(itemId)}
                        aria-label="Remove item"
                        disabled={actionLoading}
                        className="p-1.5 rounded-lg transition-colors disabled:opacity-40"
                        style={{ color: "rgba(255,255,255,0.35)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239,68,68,0.15)"; e.currentTarget.style.color = "#f87171"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pinned Bottom Summary & Action Buttons */}
          <div className="p-5 shrink-0 space-y-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", background: "rgba(15, 15, 26, 0.95)" }}>
            <div className="flex items-center justify-between text-sm font-semibold">
              <span style={{ color: "rgba(255,255,255,0.55)" }}>Subtotal</span>
              <span className="text-base font-bold" style={{ color: "#f1f5f9" }}>{formatCurrency(subtotal)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <Link
                to="/cart"
                onClick={onClose}
                className="btn-outline text-center block text-xs py-3"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={onClose}
                className="btn-primary text-center block text-xs py-3"
              >
                Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </Drawer>
  );
};

export default CartDrawer;
