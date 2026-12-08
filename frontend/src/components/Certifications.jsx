import { Award } from "lucide-react";
export default function Certifications() {
  return (
    <section className="py-16 px-4 sm:px-6" id="certifications">
      <div className="max-w-4xl mx-auto">
        <p className="eyebrow">KEEP LEARNING. KEEP BUILDING.</p>
        <h2 className="section-title">Certifications</h2>
        <div className="grid sm:grid-cols-2 gap-5 mt-8">
          {[
            [
              "Google",
              "Introduction to Git and GitHub",
              "Git workflows, branching, commits, pull requests, and version control best practices.",
            ],
            [
              "IBM",
              "Introduction to Software Engineering",
              "SDLC, Agile, requirement analysis, testing, and core software engineering concepts.",
            ],
          ].map(([issuer, title, description]) => (
            <div key={issuer} className="glass rounded-2xl p-6">
              <Award className="text-accent mb-5" size={26} />
              <p className="eyebrow">{issuer} · Coursera</p>
              <h3 className="font-semibold text-lg mb-3">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
