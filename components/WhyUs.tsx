import { ShieldCheck, Zap, BarChart3 } from 'lucide-react';

export default function WhyUs() {
  const reasons = [
    {
      title: "Healthcare Focused",
      desc: "We don't do general marketing. We specialize in medical ethics, patient psychology, and doctor-brand positioning.",
      icon: <ShieldCheck className="w-6 h-6" />,
    },
    {
      title: "Tech Driven",
      desc: "From automated appointment booking to data-backed patient insights, we use the latest tech to give you an edge.",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      title: "Results Oriented",
      desc: "We focus on the metrics that matter: patient trust, search visibility, and consistent practice growth.",
      icon: <BarChart3 className="w-6 h-6" />,
    },
  ];

  return (
    <section className="py-24 bg-white relative" id='why-us'>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">
              The H&T Advantage
            </h2>
            <h3 className="text-4xl font-extrabold text-slate-900">
              Why leading healthcare brands choose us
            </h3>
          </div>
          <p className="text-slate-500 max-w-sm text-lg">
            Bridging the gap between medical expertise and digital innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
          {reasons.map((reason, i) => (
            <div 
              key={i} 
              className={`p-10 transition-all duration-300 hover:bg-slate-50 border-slate-100 
                ${i !== reasons.length - 1 ? 'md:border-r' : ''} 
                ${i !== 0 ? 'border-t md:border-t-0' : ''}`}
            >
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                {reason.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">
                {reason.title}
              </h4>
              <p className="text-slate-600 leading-relaxed text-sm">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>

     
      </div>
    </section>
  );
}