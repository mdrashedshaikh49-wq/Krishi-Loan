
import React, { useState } from 'react';
import { User } from '../types';
import { useNavigate } from 'react-router-dom';
import VoiceButton from '../components/VoiceButton';
import { Smartphone, CheckCircle, ShieldCheck } from 'lucide-react';

interface SignupProps {
  onSignup: (user: User) => void;
}

const Signup: React.FC<SignupProps> = ({ onSignup }) => {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const navigate = useNavigate();

  const handleNext = () => {
    if (step === 1 && phone.length === 11) setStep(2);
    else if (step === 2 && otp.length === 4) setStep(3);
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && pin.length >= 4) {
      onSignup({ phone, name, isKycVerified: false });
      navigate('/kyc');
    }
  };

  return (
    <div className="flex-1 flex flex-col p-6 bg-green-50">
      <div className="mb-8">
        <button onClick={() => navigate('/login')} className="text-green-700 font-bold">← ফিরে যান</button>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl flex-1 border border-green-100">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-black text-green-800">অ্যাকাউন্ট তৈরি</h2>
            <p className="text-gray-500 text-sm">ধাপে ধাপে তথ্য পূরণ করুন</p>
          </div>
          <VoiceButton text={step === 1 ? "আপনার সচল মোবাইল নম্বরটি দিন।" : step === 2 ? "আপনার ফোনে পাঠানো চার ডিজিটের কোডটি দিন।" : "আপনার নাম এবং একটি চার ডিজিটের পিন সেট করুন।"} />
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-2 flex-1 rounded-full ${s <= step ? 'bg-green-600' : 'bg-gray-200'}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">মোবাইল নম্বর</label>
              <div className="relative">
                <Smartphone size={20} className="absolute left-3 top-3.5 text-gray-400" />
                <input 
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="০১xxxxxxxxx"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                  maxLength={11}
                />
              </div>
            </div>
            <button 
              onClick={handleNext}
              disabled={phone.length < 11}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold disabled:bg-gray-300 shadow-md"
            >
              ওটিপি (OTP) পাঠান
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-4">{phone} নম্বরে পাঠানো কোডটি লিখুন</p>
              <input 
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="xxxx"
                className="w-full text-center text-2xl tracking-[1rem] py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 font-black"
                maxLength={4}
              />
            </div>
            <button 
              onClick={handleNext}
              disabled={otp.length < 4}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold disabled:bg-gray-300 shadow-md"
            >
              যাচাই করুন
            </button>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleFinish} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">আপনার পুরো নাম</label>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="নাম লিখুন"
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">নতুন পিন সেট করুন</label>
              <div className="relative">
                <ShieldCheck size={20} className="absolute left-3 top-3.5 text-gray-400" />
                <input 
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="xxxx"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                  maxLength={6}
                />
              </div>
            </div>
            <button 
              type="submit"
              disabled={!name || pin.length < 4}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold disabled:bg-gray-300 shadow-md flex items-center justify-center gap-2"
            >
              <CheckCircle size={20} />
              অ্যাকাউন্ট সম্পন্ন করুন
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Signup;
