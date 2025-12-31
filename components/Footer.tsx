import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xs">
                H&T
              </div>
              <span className="text-xl font-bold text-slate-900">HealthTech</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Empowering healthcare providers with modern technology and ethical marketing strategies to build patient trust.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-slate-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Doctor Marketing</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Health Tech Solutions</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Paid Patient Leads</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Brand Strategy</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="font-bold text-slate-900 mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-slate-600">
                <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                <span>geneasework@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                <div className="flex flex-col gap-1">
                  <span>+91 92701 65215</span>
                  <span>+91 93255 79736</span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
                <span>Pune, Maharashtra, India</span>
              </li>
            </ul>
          </div>

          {/* Commitment Card */}
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h4 className="font-bold text-blue-900 mb-2">Ready to grow?</h4>
            <p className="text-blue-700/70 text-xs leading-relaxed mb-4">
              Schedule a 15-min strategy call. No obligation, just value.
            </p>
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">
             <Link href="https://wa.me/919270165215?text=Hi, I'm interested in a digital audit for my clinic">
             Book Your Audit
             </Link> 
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400 uppercase tracking-widest">
          <p>© {currentYear} H&T Solutions. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}