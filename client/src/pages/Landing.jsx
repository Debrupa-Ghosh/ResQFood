import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Utensils, 
  Building, 
  Store, 
  Truck, 
  Sparkles, 
  Bell, 
  CheckCircle, 
  Heart, 
  Brain, 
  Radio, 
  QrCode, 
  Calendar, 
  Clock, 
  BarChart3,
  Quote
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button'; // Assuming fallback if missing

// CountUp Hook
const useCountUp = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);

  const startCount = () => {
    if (hasTriggered) return;
    setHasTriggered(true);
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    window.requestAnimationFrame(step);
  };

  return { count, startCount };
};

const StatCard = ({ icon: Icon, end, label, duration = 2000 }) => {
  const { count, startCount } = useCountUp(end, duration);
  
  return (
    <motion.div 
      whileInView={() => { startCount(); return {}; }}
      viewport={{ once: true }}
      className="bg-white/90 backdrop-blur-md p-8 rounded-3xl flex flex-col items-center justify-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:-translate-y-1 transition-transform duration-300"
      id={`stat-${label.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 flex items-center justify-center mb-5 shadow-sm border border-emerald-50">
        <Icon className="w-7 h-7 text-emerald-600" />
      </div>
      <h3 className="text-4xl font-black text-slate-800 mb-2 tracking-tight">{count.toLocaleString()}+</h3>
      <p className="text-slate-500 font-semibold tracking-wide uppercase text-xs">{label}</p>
    </motion.div>
  );
};

export default function Landing() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      {/* Assuming Navbar is rendered globally or you can include it here */}
      
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 gradient-mesh overflow-hidden">
        {/* Background Orbs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl -z-10"
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-orange-400/20 rounded-full blur-3xl -z-10"
        />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left z-10"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Reducing Food Waste Through <br className="hidden lg:block"/><span className="text-gradient-primary">Smart Technology</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Join the intelligent platform connecting surplus food with those who need it most. 
              Seamless matching, real-time tracking, zero waste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/register" id="hero-btn-donate" className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2 text-lg hover:-translate-y-1">
                  Donate Food <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/register" id="hero-btn-ngo" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 text-lg hover:-translate-y-1">
                  Join as NGO
              </Link>
            </div>
          </motion.div>

          {/* Hero Illustration */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[450px] sm:h-[550px] w-full hidden lg:flex items-center justify-center z-10"
          >
            <div className="relative w-full max-w-md">
              {/* Main Dashboard Card Mockup */}
              <div className="bg-white/90 backdrop-blur-xl border border-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] p-6 absolute top-0 left-0 w-full z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center shadow-inner">
                      <Utensils className="text-emerald-600 w-6 h-6"/>
                    </div>
                    <div>
                      <div className="text-base font-bold text-slate-800">Fresh Bakery Surplus</div>
                      <div className="text-sm text-slate-500 font-medium">15 kg • Expiring in 4h</div>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-extrabold rounded-full tracking-wide uppercase">New Match</div>
                </div>
                
                <div className="space-y-4 bg-slate-50 p-4 rounded-2xl mb-4 border border-slate-100">
                  <div>
                    <div className="flex justify-between text-xs text-slate-600 font-semibold mb-2">
                      <span>AI Match Confidence</span>
                      <span className="text-emerald-600 font-bold">98%</span>
                    </div>
                    <div className="h-2.5 bg-slate-200 rounded-full w-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "98%" }}
                        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-2">
                  <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold py-3 rounded-xl shadow-md transition-all">Accept Donation</button>
                  <button className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold py-3 rounded-xl transition-all">View Details</button>
                </div>
              </div>

              {/* Floating Notification Card */}
              <motion.div 
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="bg-white border border-slate-100 rounded-2xl shadow-xl p-4 absolute -right-16 top-52 w-64 z-20 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100">
                  <Truck className="text-orange-500 w-5 h-5"/>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800 mb-0.5">Driver Assigned</div>
                  <div className="text-xs text-slate-500 leading-relaxed">Pickup confirmed in 15 mins by John D.</div>
                </div>
              </motion.div>

              {/* Floating Impact Card */}
              <motion.div 
                animate={{ y: [8, -8, 8] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-5 absolute -left-12 bottom-12 w-56 z-20 text-white"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-slate-800 rounded-lg">
                    <Heart className="text-red-500 w-4 h-4 fill-red-500"/>
                  </div>
                  <span className="font-semibold text-xs tracking-wide text-slate-300 uppercase">Impact Updated</span>
                </div>
                <div className="text-4xl font-black text-emerald-400 tracking-tight mb-1">1,204</div>
                <div className="text-xs text-slate-400 font-medium">Meals rescued this week</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="relative z-20 -mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <StatCard icon={Utensils} end={50000} label="Meals Saved" />
          <StatCard icon={Building} end={120} label="Active NGOs" />
          <StatCard icon={Store} end={350} label="Restaurants" />
          <StatCard icon={Truck} end={8500} label="Deliveries" />
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">How ResQFood Works</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">From kitchen to community in six seamless steps.</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-center justify-between relative"
          >
            {/* Connecting Line Desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-emerald-100 -translate-y-1/2 z-0" />
            
            {[
              { icon: Store, title: "Post Food", desc: "Restaurant lists surplus" },
              { icon: Sparkles, title: "AI Match", desc: "System finds best NGO" },
              { icon: Bell, title: "Notify", desc: "NGO gets instant alert" },
              { icon: CheckCircle, title: "Accept", desc: "NGO confirms pickup" },
              { icon: Truck, title: "Delivery", desc: "Logistics handled" },
              { icon: Heart, title: "Impact", desc: "Food reaches needy" },
            ].map((step, idx) => (
              <motion.div key={idx} variants={itemVariant} className="relative z-10 flex flex-col items-center mb-10 lg:mb-0">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-emerald-100 flex items-center justify-center shadow-md mb-4 text-emerald-600 font-bold relative">
                  <step.icon className="w-6 h-6 text-emerald-600" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                </div>
                <h4 className="font-bold text-slate-800 text-lg mb-1">{step.title}</h4>
                <p className="text-sm text-slate-500 text-center w-32">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Powered by Intelligence</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">Advanced tools designed for scale and simplicity.</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: Brain, title: "Smart ML Matching", desc: "AI recommends the perfect NGO based on distance, capacity, and food type." },
              { icon: Radio, title: "Real-Time Tracking", desc: "Track every donation from kitchen to beneficiary in real-time." },
              { icon: QrCode, title: "QR Verification", desc: "Secure pickup and delivery verification with QR codes." },
              { icon: Calendar, title: "Scheduled Donations", desc: "Set up recurring donations to automate your social impact." },
              { icon: Clock, title: "Expiry Priority", desc: "Smart prioritization ensures urgent food reaches NGOs first." },
              { icon: BarChart3, title: "Analytics Dashboard", desc: "Rich analytics and insights to measure your impact." },
            ].map((feature, idx) => (
              <motion.div key={idx} variants={itemVariant} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 card-hover">
                <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* IMPACT SECTION */}
      <section className="py-24 bg-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white mb-16">
            <motion.h2 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-extrabold mb-4"
            >
              50,000+
            </motion.h2>
            <p className="text-2xl md:text-3xl font-medium text-emerald-100">Meals Rescued and Counting</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-6">
              <div className="text-4xl font-bold mb-2">15,000 kg</div>
              <div className="text-emerald-200">CO₂ Emissions Prevented</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-6 border-y md:border-y-0 md:border-x border-emerald-500">
              <div className="text-4xl font-bold mb-2">35 Tons</div>
              <div className="text-emerald-200">Food Waste Reduced</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="p-6">
              <div className="text-4xl font-bold mb-2">48,000</div>
              <div className="text-emerald-200">People Fed</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Trusted by Changemakers</h2>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                quote: "ResQFood made it incredibly easy for our restaurant to donate surplus food. The AI matching saves us hours of coordination.",
                name: "Rajesh Sharma",
                role: "Owner, Spice Garden Mumbai",
                initials: "RS"
              },
              {
                quote: "We receive perfectly matched donations every day. The platform has tripled our food rescue capacity.",
                name: "Priya Malhotra",
                role: "Director, Feeding Hope Delhi",
                initials: "PM"
              },
              {
                quote: "Our cafeteria's food waste dropped 60% since joining ResQFood. The scheduled donations feature is a game-changer.",
                name: "Amit Patel",
                role: "CSR Head, TechCorp Bangalore",
                initials: "AP"
              }
            ].map((t, idx) => (
              <motion.div key={idx} variants={itemVariant} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                <div>
                  <Quote className="w-10 h-10 text-emerald-200 mb-4" />
                  <p className="text-slate-700 italic mb-6">"{t.quote}"</p>
                  <div className="flex text-orange-400 mb-6">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl w-full bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-12 md:p-16 text-center relative shadow-2xl"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 rounded-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to Make an Impact?</h2>
            <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto">
              Join thousands of restaurants and NGOs already reducing food waste and feeding communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" id="cta-btn-start" className="w-full sm:w-auto px-8 py-4 bg-white text-emerald-700 font-bold rounded-xl hover:bg-slate-50 transition-all shadow-lg text-lg flex items-center justify-center">
                  Start Donating
              </Link>
              <Link to="/register" id="cta-btn-ngo" className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all text-lg flex items-center justify-center">
                  Register NGO
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);
