import { FiZap, FiPlus, FiEdit2, FiTrash2, FiClock } from "react-icons/fi";

const OffersGrid = ({ offers = [], onAddOffer, onEditOffer, onDeleteOffer }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiZap className="text-ink" /> Promotional Campaigns & Flash Sales
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Manage store-wide Flash Sales, Festival Deals, Happy Hours, and banner discount campaigns.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddOffer}
          className="btn-primary text-xs py-2 px-4 shrink-0"
        >
          <FiPlus size={14} /> Create Offer Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {offers.length === 0 ? (
          <div className="col-span-full py-8 text-center text-muted text-xs">
            No active promotional offer campaigns.
          </div>
        ) : (
          offers.map((offer) => {
            const isExpired = new Date(offer.endDate) < new Date();
            return (
              <div
                key={offer._id}
                className="bg-paper border border-line p-5 space-y-4 flex flex-col justify-between hover:border-ink/50 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold font-mono uppercase bg-white border border-line px-2 py-0.5 text-ink">
                      {offer.offerType.replace("_", " ")}
                    </span>

                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                        offer.isActive && !isExpired
                          ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                          : "bg-rose-50 text-rose-700 border-rose-300"
                      }`}
                    >
                      {offer.isActive && !isExpired ? "Active" : "Expired"}
                    </span>
                  </div>

                  <h4 className="text-base font-bold font-display text-ink">{offer.title}</h4>
                  {offer.subtitle && <p className="text-xs text-muted leading-relaxed">{offer.subtitle}</p>}
                  <p className="text-xl font-bold font-display text-ink">{offer.discountPercentage}% OFF</p>
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-between text-xs">
                  <span className="text-muted font-mono flex items-center gap-1">
                    <FiClock size={12} /> Ends: {new Date(offer.endDate).toLocaleDateString()}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEditOffer(offer)}
                      className="p-1.5 border border-line hover:border-ink transition-colors text-ink bg-white"
                      title="Edit Offer"
                    >
                      <FiEdit2 size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteOffer(offer._id)}
                      className="p-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors bg-white"
                      title="Delete Offer"
                    >
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default OffersGrid;
