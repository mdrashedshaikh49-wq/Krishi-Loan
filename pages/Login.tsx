
import React, { useState } from 'react';
import { User } from '../types';
import { useNavigate } from 'react-router-dom';
import VoiceButton from '../components/VoiceButton';
import { Smartphone, Lock, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 11 && pin.length >= 4) {
      onLogin({
        phone,
        name: 'মোহাম্মদ করিম',
        isKycVerified: false
      });
      navigate('/');
    } else {
      alert('সঠিক মোবাইল নম্বর এবং পিন দিন');
    }
  };

  return (
    <div className="flex-1 flex flex-col p-6 justify-center bg-green-700 text-white">
      <div className="mb-10 text-center">
        <div className="w-20 h-20 bg-white rounded-3xl mx-auto flex items-center justify-center mb-4 shadow-xl">
          <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center">
            <span className="text-white font-black text-2xl">ঋণ</span>
          </div>
        </div>
        <h1 className="text-3xl font-black mb-1">কৃষি ঋণ</h1>
        <p className="text-green-100 opacity-80">আপনার সমৃদ্ধির অংশীদার</p>
      </div>

      <div className="bg-white text-gray-800 rounded-3xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">লগইন করুন</h2>
          <VoiceButton text="লগইন করতে আপনার মোবাইল নম্বর এবং পিন দিয়ে নিচের সবুজ বাটনটি চাপুন।" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">মোবাইল নম্বর</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Smartphone size={20} />
              </span>
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="০১xxxxxxxxx"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                maxLength={11}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">পিন নম্বর</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock size={20} />
              </span>
              <input 
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="xxxx"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                maxLength={6}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition shadow-lg flex items-center justify-center gap-2 group"
          >
            প্রবেশ করুন
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500 mb-2">আপনার কি কোন অ্যাকাউন্ট নেই?</p>
          <button 
            onClick={() => navigate('/signup')}
            className="text-green-700 font-bold hover:underline"
          >
            নতুন অ্যাকাউন্ট তৈরি করুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
