const FALLBACK_BRANDS = ["Alto", "Nordwell", "Solace", "Kaimana", "Ferro & Co", "Aurelia"];

const BrandsStrip = ({ brands = [] }) => {
  const list = brands.length > 0 ? brands.slice(0, 6).map((b) => b.name) : FALLBACK_BRANDS;

  return (
    <section
      style={{
        background: "rgba(255,255,255,0.02)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="container-app py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
        {list.map((name) => (
          <div
            key={name}
            className="text-center text-sm sm:text-base font-semibold tracking-wide cursor-default transition-colors"
            style={{ color: "rgba(255,255,255,0.2)" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.7)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.2)"; }}
          >
            {name}
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrandsStrip;
