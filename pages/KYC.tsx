
import React, { useState } from 'react';
import { User } from '../types';
import { useNavigate } from 'react-router-dom';
import { Camera, CreditCard, Scan, CheckCircle2 } from 'lucide-react';
import VoiceButton from '../components/VoiceButton';

interface KYCProps {
  user: User;
  onUpdate: (data: Partial<User>) => void;
}

const KYC: React.FC<KYCProps> = ({ user, onUpdate }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpload = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(step + 1);
    }, 2000);
  };

  const handleFinish = () => {
    onUpdate({ isKycVerified: true });
    navigate('/');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-green-800">পরিচয় যাচাই (KYC)</h2>
        <VoiceButton text="আপনার এনআইডি কার্ডের ছবি তুলুন এবং ফেস ভেরিফিকেশন সম্পন্ন করুন।" />
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-100 flex-1">
        {step === 1 && (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 bg-green-100 text-green-700 rounded-full mx-auto flex items-center justify-center">
              <CreditCard size={40} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">NID কার্ডের ছবি দিন</h3>
              <p className="text-gray-500 text-sm mt-1">সামনের ও পেছনের স্পষ্ট ছবি তুলুন</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-4 aspect-video flex flex-col items-center justify-center bg-gray-50">
                <Camera size={24} className="text-gray-400 mb-2" />
                <span className="text-[10px] text-gray-500 font-bold">সামনের দিক</span>
              </div>
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-4 aspect-video flex flex-col items-center justify-center bg-gray-50">
                <Camera size={24} className="text-gray-400 mb-2" />
                <span className="text-[10px] text-gray-500 font-bold">পেছনের দিক</span>
              </div>
            </div>

            <button 
              onClick={handleUpload}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold shadow-md flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? 'প্রসেসিং হচ্ছে...' : 'জমা দিন'}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 text-center">
            <div className="w-48 h-48 rounded-full border-4 border-green-500 mx-auto overflow-hidden bg-gray-100 relative">
              <div className="absolute inset-0 bg-green-400/20 animate-pulse flex items-center justify-center">
                <Scan size={60} className="text-green-600 opacity-50" />
              </div>
              <img src="https://picsum.photos/seed/farmer/200/200" alt="Face" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">লাইভ ফেস ভেরিফিকেশন</h3>
              <p className="text-gray-500 text-sm mt-1">ক্যামেরার দিকে তাকিয়ে চোখ টিপ দিন</p>
            </div>

            <button 
              onClick={handleUpload}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold shadow-md flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? 'শনাক্ত করা হচ্ছে...' : 'স্ক্যান করুন'}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 text-center py-6 animate-fadeIn">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full mx-auto flex items-center justify-center">
              <CheckCircle2 size={60} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-green-800">অভিনন্দন!</h3>
              <p className="text-gray-600 mt-2 px-4">আপনার তথ্য সফলভাবে যাচাই করা হয়েছে। এখন আপনি ঋণের জন্য আবেদন করতে পারবেন।</p>
            </div>
            <button 
              onClick={handleFinish}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold shadow-lg"
            >
              ড্যাশবোর্ডে ফিরে যান
            </button>
          </div>
        )}
      </div>

      <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-start gap-3">
        <div className="bg-blue-600 text-white p-1 rounded-full mt-1">
          <CheckCircle2 size={12} />
        </div>
        <p className="text-xs text-blue-800 leading-relaxed">আপনার তথ্যগুলি এনক্রিপশন প্রযুক্তির মাধ্যমে সুরক্ষিত রাখা হবে।</p>
      </div>
    </div>
  );
};

export default KYC;
