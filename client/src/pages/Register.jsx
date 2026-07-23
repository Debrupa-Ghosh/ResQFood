import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Store, Building, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { authApi } from '../api/authApi';

export default function Register() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null); // 'donor' or 'ngo'
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  
  const { register, handleSubmit, watch, trigger, formState: { errors } } = useForm({
    mode: 'onTouched'
  });

  const password = watch("password");

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(['fullName', 'email', 'password', 'confirmPassword']);
    } else if (step === 2) {
      isValid = role !== null;
      if (!isValid) toast.error("Please select a role");
    }
    
    if (isValid) setStep(prev => prev + 1);
  };

  const prevStep = () => setStep(prev => prev - 1);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const payload = { ...data, role };
      await authApi.register(payload);
      toast.success('Account created successfully! Please log in.');
      navigate('/login');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  const slideVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { x: -50, opacity: 0, transition: { duration: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
          </Link>
          <h2 className="text-3xl font-extrabold text-slate-900">
            {step === 1 && "Create Your Account"}
            {step === 2 && "How would you like to contribute?"}
            {step === 3 && (role === 'donor' ? "Donor Profile Details" : "NGO Profile Details")}
          </h2>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 max-w-sm mx-auto">
          <div className="flex justify-between mb-2">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors z-10 ${step >= s ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'}`}
              >
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
            ))}
          </div>
          <div className="relative -mt-6 z-0 h-1 bg-slate-200 rounded">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-emerald-600 rounded"
              initial={{ width: '0%' }}
              animate={{ width: `${((step - 1) / 2) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      <div className="mt-2 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-slate-100 overflow-hidden relative min-h-[400px]">
          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {/* STEP 1: Basic Info */}
              {step === 1 && (
                <motion.div key="step1" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input
                      {...register("fullName", { required: "Full name is required" })}
                      className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white transition-colors"
                      placeholder="John Doe"
                    />
                    {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      {...register("email", { 
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                      })}
                      className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white transition-colors"
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                      <input
                        type="password"
                        {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } })}
                        className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white transition-colors"
                        placeholder="••••••••"
                      />
                      {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
                      <input
                        type="password"
                        {...register("confirmPassword", { 
                          required: "Please confirm password",
                          validate: value => value === password || "Passwords do not match"
                        })}
                        className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white transition-colors"
                        placeholder="••••••••"
                      />
                      {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>}
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end">
                    <button type="button" onClick={nextStep} className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2">
                      Next <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Role Selection */}
              {step === 2 && (
                <motion.div key="step2" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Donor Card */}
                    <div 
                      onClick={() => setRole('donor')}
                      className={`cursor-pointer rounded-2xl p-6 border-2 transition-all relative ${role === 'donor' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-emerald-200 bg-white'}`}
                    >
                      {role === 'donor' && (
                        <div className="absolute top-4 right-4 text-emerald-500"><Check className="w-6 h-6" /></div>
                      )}
                      <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600">
                        <Store className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Food Donor</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">Restaurants, Hotels, Bakeries, Supermarkets, Cafeterias</p>
                    </div>

                    {/* NGO Card */}
                    <div 
                      onClick={() => setRole('ngo')}
                      className={`cursor-pointer rounded-2xl p-6 border-2 transition-all relative ${role === 'ngo' ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-200 bg-white'}`}
                    >
                      {role === 'ngo' && (
                        <div className="absolute top-4 right-4 text-teal-500"><Check className="w-6 h-6" /></div>
                      )}
                      <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mb-4 text-teal-600">
                        <Building className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">NGO / Non-Profit</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">Food banks, shelters, community kitchens, trusts</p>
                    </div>
                  </div>

                  <div className="pt-6 flex justify-between">
                    <button type="button" onClick={prevStep} className="px-6 py-3 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-2">
                      <ChevronLeft className="w-5 h-5" /> Back
                    </button>
                    <button type="button" onClick={nextStep} className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2">
                      Next <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Profile Details */}
              {step === 3 && (
                <motion.div key="step3" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        {role === 'donor' ? 'Business Name' : 'Organization Name'}
                      </label>
                      <input
                        {...register("orgName", { required: "Name is required" })}
                        className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white"
                      />
                      {errors.orgName && <p className="mt-1 text-sm text-red-500">{errors.orgName.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                      <select 
                        {...register("city", { required: "City is required" })}
                        className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white"
                      >
                        <option value="">Select City...</option>
                        {['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai'].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                      <input
                        {...register("phone", { required: "Phone is required" })}
                        className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white"
                      />
                    </div>

                    {role === 'ngo' && (
                      <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Registration No. (Optional)</label>
                          <input {...register("regNo")} className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Daily Capacity (Meals)</label>
                          <input type="number" {...register("capacity")} className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white" />
                        </div>
                      </div>
                    )}

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Full Address</label>
                      <textarea
                        {...register("address", { required: "Address is required" })}
                        rows="2"
                        className="block w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 bg-slate-50 focus:bg-white"
                      ></textarea>
                    </div>
                  </div>

                  <div className="pt-6 flex justify-between">
                    <button type="button" onClick={prevStep} className="px-6 py-3 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-2">
                      <ChevronLeft className="w-5 h-5" /> Back
                    </button>
                    <button type="submit" disabled={isLoading} className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center">
                      {isLoading ? (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      ) : 'Create Account'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        {/* Login Link */}
        <div className="mt-8 text-center">
          <p className="text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-emerald-600 hover:text-emerald-500 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
