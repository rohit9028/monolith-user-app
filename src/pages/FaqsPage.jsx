import { useState } from "react";
import { FiChevronDown, FiSearch, FiHelpCircle } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";

const FAQ_DATA = [
  {
    category: "Orders & Delivery",
    questions: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping takes 3-5 business days across India. Express shipping delivers within 1-2 days, and Overnight shipping delivers within 24 hours.",
      },
      {
        q: "How can I track my order status?",
        a: "You can track your order anytime from the 'My Orders' section in your account profile, or using the tracking URL sent to your registered email.",
      },
      {
        q: "Is Cash on Delivery (COD) available?",
        a: "Yes, Cash on Delivery is available for most pin codes across India up to ₹50,000 per order.",
      },
    ],
  },
  {
    category: "Payments & E-Wallet",
    questions: [
      {
        q: "How does Monolith E-Wallet balance work?",
        a: "Monolith E-Wallet allows instant order refunds and cashback store credits. You can check 'Use Monolith E-Wallet Balance' during checkout to deduct funds like Flipkart or Amazon Pay.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept Razorpay (Credit/Debit Cards, Net Banking, UPI, Wallets), Monolith E-Wallet balance, and Cash on Delivery.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 7-day hassle-free return window for all unused items in original packaging with tags intact.",
      },
      {
        q: "How fast are refunds processed?",
        a: "Refunds to your Monolith E-Wallet are processed instantly upon pickup verification. Bank account refunds take 3-5 working days.",
      },
    ],
  },
];

const FaqsPage = () => {
  const [search, setSearch] = useState("");
  const [openIdx, setOpenIdx] = useState("0-0");

  const toggleAccordion = (id) => {
    setOpenIdx(openIdx === id ? null : id);
  };

  return (
    <div className="container-app py-8 space-y-10 max-w-4xl mx-auto">
      <SEO title="Frequently Asked Questions (FAQs) — MONOLITH" description="Find answers to common questions about ordering, payments, and returns." />
      <Breadcrumb items={[{ label: "Support" }, { label: "FAQs" }]} />

      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-5xl font-bold font-display">Frequently Asked Questions</h1>
        <p className="text-muted text-sm sm:text-base max-w-lg mx-auto">
          Have a question? Search below or browse through our most common topics.
        </p>

        <div className="relative max-w-md mx-auto">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQs (e.g. shipping, refund, wallet)..."
            className="input-field pl-11 text-sm rounded-full py-3"
          />
        </div>
      </div>

      <div className="space-y-8">
        {FAQ_DATA.map((group, gIdx) => {
          const filteredQ = group.questions.filter(
            (item) =>
              item.q.toLowerCase().includes(search.toLowerCase()) ||
              item.a.toLowerCase().includes(search.toLowerCase())
          );

          if (filteredQ.length === 0) return null;

          return (
            <div key={group.category} className="space-y-4">
              <h2 className="text-lg font-bold font-display border-b border-line pb-2 flex items-center gap-2">
                <FiHelpCircle className="text-accent" /> {group.category}
              </h2>

              <div className="space-y-3">
                {filteredQ.map((item, qIdx) => {
                  const id = `${gIdx}-${qIdx}`;
                  const isOpen = openIdx === id;
                  return (
                    <div key={item.q} className="bg-paper border border-line rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleAccordion(id)}
                        className="w-full p-4 text-left flex items-center justify-between font-semibold text-sm hover:bg-ink/[0.02] transition-colors"
                      >
                        <span>{item.q}</span>
                        <FiChevronDown
                          className={`transition-transform duration-200 shrink-0 text-muted ${
                            isOpen ? "rotate-180 text-accent" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 text-xs text-muted leading-relaxed border-t border-line/50 animate-fade-in">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FaqsPage;
