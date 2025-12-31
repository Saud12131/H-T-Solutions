import { Mail, Phone, MapPin } from 'lucide-react'; 
import Link from 'next/link';
export default function CTA() {
  return (
    <section id="cta" className="relative py-24 bg-slate-50 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 transform origin-top" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content */}
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Ready to elevate your <br />
              <span className="text-blue-600">healthcare practice?</span>
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
              Join the growing network of doctors and healthcare brands who trust H&T 
              to scale their digital presence with integrity and precision.
            </p>
            
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-200">
                <Link href="https://wa.me/919270165215?text=Hi, I'm interested in a digital audit for my clinic">
                Book a Consultation
                </Link>
              </button>
            </div>
          </div>

          {/* Right Side: Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Email Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-bold text-slate-900">Email Us</h3>
              <p className="text-blue-600 text-sm mt-1 truncate">geneasework@gmail.com</p>
            </div>

            {/* Location Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-bold text-slate-900">Visit Us</h3>
              <p className="text-slate-500 text-sm mt-1">Pune, Maharashtra</p>
            </div>

            {/* Phone Card - Spans 2 columns on small screens if needed */}
            <div className="sm:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Call Support</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-1 mt-2">
                    <p className="text-slate-600 text-sm font-medium">+91 92701 65215</p>
                    <p className="text-slate-600 text-sm font-medium">+91 93255 79736</p>
                    <p className="text-slate-600 text-sm font-medium">+91 79724 67827</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}