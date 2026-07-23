import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Heart } from 'lucide-react';
import Button from '../ui/Button';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-white">
              <Leaf className="text-emerald-500" size={28} />
              <span className="text-2xl font-bold">ResQFood</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Connecting surplus food with those in need. Our AI-powered platform ensures efficient, safe, and reliable food donations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
              <li><Link to="/#about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link to="/#how-it-works" className="hover:text-emerald-400 transition-colors">How it Works</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Login</Link></li>
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Register</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-6">Resources</h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="#" className="hover:text-emerald-400 transition-colors">Food Safety Guidelines</Link></li>
              <li><Link to="#" className="hover:text-emerald-400 transition-colors">Tax Deduction Info</Link></li>
              <li><Link to="#" className="hover:text-emerald-400 transition-colors">NGO Directory</Link></li>
              <li><Link to="#" className="hover:text-emerald-400 transition-colors">Help Center</Link></li>
              <li><Link to="#" className="hover:text-emerald-400 transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6">Stay Updated</h3>
            <p className="text-sm mb-4 text-slate-400">Subscribe to our newsletter for impact reports and updates.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-slate-800 border border-slate-700 text-white px-4 py-2.5 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                required
              />
              <Button variant="primary" type="submit" className="w-full">Subscribe</Button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} ResQFood. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-sm text-slate-500">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> for social good
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link to="#" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="#" className="hover:text-slate-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
