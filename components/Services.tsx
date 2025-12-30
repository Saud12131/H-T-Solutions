import { Stethoscope, Megaphone, Activity, Laptop } from 'lucide-react';

const services = [
  {
    title: "Doctor Marketing",
    desc: "Personal branding, Instagram management, and Google presence tailored for medical professionals.",
    icon: <Stethoscope className="w-6 h-6" />,
  },
  {
    title: "High-Intent Paid Ads",
    desc: "Precision-targeted Meta and Google campaigns designed to convert searches into patient appointments.",
    icon: <Megaphone className="w-6 h-6" />,
  },
  {
    title: "Health Campaigns",
    desc: "Strategic offline and online medical camps, community awareness, and patient outreach programs.",
    icon: <Activity className="w-6 h-6" />,
  },
  {
    title: "Health Tech Solutions",
    desc: "High-performance medical websites, digital health records, and custom software for modern clinics.",
    icon: <Laptop className="w-6 h-6" />,
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-white relative" id="services">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold tracking-widest uppercase text-sm">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-3">
            Specialized Healthcare Services
          </h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 ">
          {services.map((s, i) => (
            <div
              key={i}
              className="group relative p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {s.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                {s.title}
              </h3>
              <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                {s.desc}
              </p>

              {/* Subtle Decorative Element */}
              <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}