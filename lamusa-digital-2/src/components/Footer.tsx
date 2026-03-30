import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 pt-16 pb-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded flex items-center justify-center text-black shadow-[0_0_15px_rgba(16,185,129,0.5)] font-display font-black">
              L
            </div>
            <span className="text-xl font-display font-black tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)]">Lamusa Digital</span>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Empowering small businesses, students, and single parents with low-interest loans and cooperative thrift programs. Our mission is financial inclusion for all.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-zinc-400 hover:text-emerald-400 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-400 hover:text-emerald-400 transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-400 hover:text-emerald-400 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-400 hover:text-emerald-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#loans" className="hover:text-white transition-colors">Loan Programs</a></li>
            <li><a href="#thrift" className="hover:text-white transition-colors">Cooperative Thrift</a></li>
            <li><a href="#impact" className="hover:text-white transition-colors">Our Impact</a></li>
            <li><a href="/login" className="hover:text-white transition-colors">Client Portal</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Loan Agreement</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>1, alhaji Arafat street, ognombo, ahah, lekki-Eti Osa, Lagos, Nigeria</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>07047590475</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>lamusathrift@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center text-zinc-500 text-xs text-center md:text-left">
        <p>© {new Date().getFullYear()} Lamusa Digital Cooperative. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Licensed by the Cooperative Societies of Nigeria.</p>
      </div>
    </footer>
  );
}
