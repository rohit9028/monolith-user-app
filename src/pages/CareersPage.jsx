import { useState } from "react";
import { FiBriefcase, FiMapPin, FiClock, FiCheck, FiSend } from "react-icons/fi";
import toast from "react-hot-toast";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import Button from "../components/ui/Button";

const OPENINGS = [
  {
    id: "fe-dev",
    title: "Senior Full-Stack MERN Developer",
    dept: "Engineering",
    loc: "Mumbai, India (Hybrid)",
    type: "Full-Time",
  },
  {
    id: "ui-ux",
    title: "Lead Product UI/UX Designer",
    dept: "Design",
    loc: "Remote",
    type: "Full-Time",
  },
  {
    id: "supply-mgr",
    title: "Supply Chain & Logistics Operations Manager",
    dept: "Operations",
    loc: "Bengaluru, India",
    type: "Full-Time",
  },
  {
    id: "cust-spec",
    title: "Customer Experience Specialist",
    dept: "Support",
    loc: "Remote",
    type: "Full-Time",
  },
];

const CareersPage = () => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicant, setApplicant] = useState({ name: "", email: "", portfolio: "" });

  const handleApply = (e) => {
    e.preventDefault();
    toast.success(`Application for ${selectedJob.title} submitted successfully! 🚀`);
    setSelectedJob(null);
    setApplicant({ name: "", email: "", portfolio: "" });
  };

  return (
    <div className="container-app py-8 space-y-10 max-w-4xl mx-auto">
      <SEO title="Careers & Open Positions — MONOLITH" description="Join the Monolith team and help build the future of luxury e-commerce." />
      <Breadcrumb items={[{ label: "Company" }, { label: "Careers" }]} />

      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-5xl font-bold font-display">Join the Monolith Team</h1>
        <p className="text-muted text-sm sm:text-base max-w-xl mx-auto">
          We are looking for passionate engineers, designers, and innovators to craft extraordinary commerce experiences.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold font-display border-b border-line pb-2 flex items-center gap-2">
          <FiBriefcase className="text-accent" /> Open Positions ({OPENINGS.length})
        </h2>

        <div className="space-y-3">
          {OPENINGS.map((job) => (
            <div
              key={job.id}
              className="bg-paper border border-line p-5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-ink/40 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base text-ink">{job.title}</span>
                  <span className="text-[10px] font-bold uppercase bg-accent/10 text-accent px-2 py-0.5 rounded">
                    {job.type}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1"><FiBriefcase size={12} /> {job.dept}</span>
                  <span className="flex items-center gap-1"><FiMapPin size={12} /> {job.loc}</span>
                </div>
              </div>

              <Button onClick={() => setSelectedJob(job)} size="sm">
                Apply Now
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white max-w-md w-full p-6 rounded-xl space-y-4 shadow-2xl border border-line">
            <h3 className="font-bold text-lg">Apply for {selectedJob.title}</h3>
            <form onSubmit={handleApply} className="space-y-3 text-sm">
              <div>
                <label className="text-xs font-semibold uppercase text-muted block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={applicant.name}
                  onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                  className="input-field"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-muted block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={applicant.email}
                  onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                  className="input-field"
                  placeholder="name@domain.com"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-muted block mb-1">Resume / Portfolio Link</label>
                <input
                  type="url"
                  required
                  value={applicant.portfolio}
                  onChange={(e) => setApplicant({ ...applicant, portfolio: e.target.value })}
                  className="input-field"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setSelectedJob(null)}>
                  Cancel
                </Button>
                <Button type="submit">Submit Application</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersPage;
