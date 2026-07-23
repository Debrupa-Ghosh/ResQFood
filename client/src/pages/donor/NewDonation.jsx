import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { UploadCloud, CheckCircle } from 'lucide-react';

const steps = ['Food Details', 'Storage & Expiry', 'Pickup Information', 'Review'];

export default function NewDonation() {
  const [currentStep, setCurrentStep] = useState(0);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data) => {
    if (currentStep < 3) {
      nextStep();
      return;
    }
    console.log('Submitted Data:', data);
    toast.success('Donation Created Successfully!');
    setIsSubmitted(true);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  if (isSubmitted) {
    return (
      <DashboardLayout>
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center justify-center h-[60vh] space-y-4">
          <CheckCircle className="w-24 h-24 text-emerald-500" />
          <h2 className="text-2xl font-bold text-gray-800">Donation Posted Successfully!</h2>
          <Button variant="primary" onClick={() => window.location.href='/donor/dashboard'} id="btn-home">Go to Dashboard</Button>
        </motion.div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto p-4 sm:p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">New Donation</h1>
        
        <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2">
          {steps.map((step, idx) => (
            <div key={idx} className={`flex-1 min-w-[100px] text-center ${idx <= currentStep ? 'text-emerald-600 font-bold' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center mb-2 transition-colors ${idx <= currentStep ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100'}`}>
                {idx + 1}
              </div>
              <span className="text-xs sm:text-sm whitespace-nowrap">{step}</span>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {currentStep === 0 && (
                <motion.div key="step1" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }}>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Food Details</h3>
                  <div className="space-y-4">
                    <Input label="Food Name" id="foodName" {...register('foodName', { required: true })} error={errors.foodName && "Required"} />
                    <Select label="Category" id="category" options={[{label: 'Cooked Meals', value: 'cooked'}, {label: 'Raw Ingredients', value: 'raw'}, {label: 'Bakery', value: 'bakery'}]} {...register('category')} />
                    <Input label="Quantity (kg)" id="quantity" type="number" {...register('quantity')} />
                    <Input label="Number of Meals" id="meals" type="number" {...register('meals')} />
                  </div>
                </motion.div>
              )}
              {currentStep === 1 && (
                <motion.div key="step2" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }}>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Storage & Expiry</h3>
                  <div className="space-y-4">
                    <Input label="Preparation Time" id="prepTime" type="datetime-local" {...register('prepTime')} />
                    <Input label="Expiry Time" id="expiryTime" type="datetime-local" {...register('expiryTime')} />
                    <Select label="Storage Method" id="storageMethod" options={[{label: 'Refrigerated', value: 'refrigerated'}, {label: 'Room Temperature', value: 'room'}, {label: 'Frozen', value: 'frozen'}]} {...register('storageMethod')} />
                  </div>
                </motion.div>
              )}
              {currentStep === 2 && (
                <motion.div key="step3" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }}>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Pickup Information</h3>
                  <div className="space-y-4">
                    <Input label="Pickup Address" id="address" {...register('address', { required: true })} defaultValue="123 Main St, Mumbai" />
                    <Input label="Special Instructions" id="instructions" {...register('instructions')} />
                  </div>
                </motion.div>
              )}
              {currentStep === 3 && (
                <motion.div key="step4" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }}>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Review & Submit</h3>
                  <div className="border-2 border-dashed border-gray-300 p-8 text-center rounded-xl mb-4 cursor-pointer hover:bg-gray-50 transition-colors">
                    <UploadCloud className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 font-medium">Click or drag to upload food image</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2"><strong>Food:</strong> {watch('foodName') || 'N/A'}</p>
                    <p className="text-sm text-gray-600 mb-2"><strong>Quantity:</strong> {watch('quantity') || '0'} kg</p>
                    <p className="text-sm text-gray-600"><strong>Address:</strong> {watch('address') || 'N/A'}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between mt-8 pt-4 border-t border-gray-100">
              {currentStep > 0 ? (
                <Button type="button" variant="secondary" onClick={prevStep} id="btn-prev">Back</Button>
              ) : <div></div>}
              <Button type="submit" variant="primary" id="btn-next">
                {currentStep === 3 ? 'Submit Donation' : 'Next'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
