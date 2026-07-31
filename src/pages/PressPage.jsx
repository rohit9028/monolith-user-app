import { FiFileText, FiDownload, FiExternalLink } from "react-icons/fi";
import toast from "react-hot-toast";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import Button from "../components/ui/Button";

const PRESS_ARTICLES = [
  {
    publisher: "TechCrunch",
    date: "January 15, 2026",
    title: "Monolith Redefines Indian E-Commerce with Real-Time E-Wallet and Instant Refund Infrastructure",
    snippet: "Monolith platform handles 200+ curated products with sub-second page loads and zero-friction checkout.",
  },
  {
    publisher: "Forbes India",
    date: "December 20, 2025",
    title: "The Rise of Artisan Direct-to-Consumer Luxury Storefronts in South Asia",
    snippet: "How Monolith achieved 99.8% customer satisfaction rating through precision engineering and nationwide fast shipping.",
  },
  {
    publisher: "Economic Times",
    date: "November 08, 2025",
    title: "Monolith Crosses 50,000 Milestone Orders Supported by Monolith E-Wallet System",
    snippet: "Innovative checkout features and dynamic currency support establish Monolith as an industry benchmark.",
  },
];

const PressPage = () => {
  const handleDownloadKit = () => {
    toast.success("Press Media Kit (Logos, High-Res Assets) downloaded! 📰");
  };

  return (
    <div className="container-app py-8 space-y-10 max-w-4xl mx-auto">
      <SEO title="Press & News Releases — MONOLITH" description="Official news releases, media coverage, and brand assets of Monolith E-Store." />
      <Breadcrumb items={[{ label: "Company" }, { label: "Press" }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display">Press & Media Newsroom</h1>
          <p className="text-muted text-sm mt-1">Official press releases and news coverage of Monolith.</p>
        </div>

        <Button onClick={handleDownloadKit} variant="outline" size="sm">
          <FiDownload className="mr-2" /> Download Press Kit
        </Button>
      </div>

      <div className="space-y-6">
        {PRESS_ARTICLES.map((art) => (
          <div key={art.title} className="bg-paper border border-line p-6 rounded-xl space-y-2 hover:border-ink/40 transition-colors">
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="font-bold text-accent font-mono uppercase tracking-wider">{art.publisher}</span>
              <span>{art.date}</span>
            </div>
            <h3 className="font-bold text-lg text-ink leading-snug">{art.title}</h3>
            <p className="text-xs text-muted leading-relaxed">{art.snippet}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PressPage;
