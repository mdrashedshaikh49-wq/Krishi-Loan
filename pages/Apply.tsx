
import React, { useState } from 'react';
import { User, Loan } from '../types';
import { useNavigate } from 'react-router-dom';
import { Landmark, Sprout, Droplets, Hammer, Smartphone, ChevronRight } from 'lucide-react';
import VoiceButton from '../components/VoiceButton';

interface ApplyProps {
  user: User;
  onUpdate: (data: Partial<User>) => void;
}

const Apply: React.FC<ApplyProps> = ({ user, onUpdate }) => {
  const [amount, setAmount] = useState(10000);
  const [term, setTerm] = useState(6);
  const [purpose, setPurpose] = useState('');
  const [method, setMethod] = useState('');
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const calculateInstallment = () => {
    const interest = 0.08; // 8% service charge
    const total = amount + (amount * interest);
    return Math.round(total / term);
  };

  const handleApply = () => {
    const newLoan: Loan = {
      id: Math.random().toString(36).substr(2, 9),
      amount,
      term,
      purpose,
      status: 'Approved',
      monthlyInstallment: calculateInstallment(),
      nextPaymentDate: '১০ ' + new Intl.DateTimeFormat('bn-BD', { month: 'long' }).format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)),
    };
    onUpdate({ activeLoan: newLoan });
    setStep(4);
  };

  const purposes = [
    { id: 'fertilizer', icon: <Sprout size={24} />, label: 'সার ও বীজ' },
    { id: 'irrigation', icon: <Droplets size={24} />, label: 'সেচ প্রকল্প' },
    { id: 'tools', icon: <Hammer size={24} />, label: 'কৃষি সরঞ্জাম' },
  ];

  const methods = [
    { id: 'bkash', label: 'বিকাশ (bKash)', color: 'bg-pink-600' },
    { id: 'nagad', label: 'নগদ (Nagad)', color: 'bg-orange-500' },
    { id: 'bank', label: 'ব্যাংক অ্যাকাউন্ট', color: 'bg-blue-700' },
  ];

  if (!user.isKycVerified) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 space-y-6">
        <div className="bg-amber-100 p-6 rounded-full text-amber-600">
          <Landmark size={64} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">আগে ভেরিফিকেশন করুন</h2>
        <p className="text-gray-600">ঋণের আবেদন করতে আপনার পরিচয় যাচাই করা বাধ্যতামূলক।</p>
        <button 
          onClick={() => navigate('/kyc')}
          className="bg-green-600 text-white px-8 py-3 rounded-full font-bold shadow-lg"
        >
          যাচাই করতে যান
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-green-800">ঋণ আবেদন</h2>
        <VoiceButton text="ঋণের পরিমাণ এবং মেয়াদ নির্বাচন করে আবেদন সম্পন্ন করুন।" />
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-100">
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold text-gray-600">ঋণের পরিমাণ</span>
                <span className="text-2xl font-black text-green-700">৳{amount.toLocaleString('bn-BD')}</span>
              </div>
              <input 
                type="range"
                min="5000"
                max="50000"
                step="1000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-3 bg-green-100 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-bold">
                <span>৳৫,০০০</span>
                <span>৳৫০,০০০</span>
              </div>
            </div>

            <div>
              <p className="text-sm font-bold text-gray-600 mb-4">ঋণের মেয়াদ (মাস)</p>
              <div className="grid grid-cols-4 gap-2">
                {[3, 6, 9, 12].map(m => (
                  <button 
                    key={m}
                    onClick={() => setTerm(m)}
                    className={`py-3 rounded-xl font-bold transition-all ${
                      term === m ? 'bg-green-600 text-white shadow-md' : 'bg-gray-50 text-gray-500 border border-gray-100'
                    }`}
                  >
                    {m} মাস
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-2xl border border-green-100 flex justify-between items-center">
              <div>
                <p className="text-xs text-green-600 font-bold uppercase">মাসিক কিস্তি</p>
                <p className="text-2xl font-black text-green-800">৳{calculateInstallment().toLocaleString('bn-BD')}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-400">চার্জ সহ</p>
                <p className="text-xs font-bold text-gray-500 italic">মাত্র ৮% সার্ভিস ফি</p>
              </div>
            </div>

            <button 
              onClick={() => setStep(2)}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
            >
              পরবর্তী ধাপ
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h3 className="font-bold text-gray-800">ঋণের উদ্দেশ্য কি?</h3>
            <div className="grid grid-cols-1 gap-4">
              {purposes.map(p => (
                <button 
                  key={p.id}
                  onClick={() => setPurpose(p.label)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                    purpose === p.label ? 'border-green-600 bg-green-50' : 'border-gray-100'
                  }`}
                >
                  <div className={`p-3 rounded-xl ${purpose === p.label ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {p.icon}
                  </div>
                  <span className={`font-bold ${purpose === p.label ? 'text-green-800' : 'text-gray-600'}`}>{p.label}</span>
                </button>
              ))}
            </div>
            <button 
              disabled={!purpose}
              onClick={() => setStep(3)}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold disabled:bg-gray-300 shadow-md"
            >
              এগিয়ে যান
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h3 className="font-bold text-gray-800">পেমেন্ট মেথড নির্বাচন করুন</h3>
            <div className="space-y-3">
              {methods.map(m => (
                <button 
                  key={m.id}
                  onClick={() => setMethod(m.label)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                    method === m.label ? 'border-green-600 bg-green-50' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${m.color}`}></div>
                    <span className="font-bold text-gray-700">{m.label}</span>
                  </div>
                  {method === m.label && <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center text-white"><ChevronRight size={14} /></div>}
                </button>
              ))}
            </div>

            {method && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500">অ্যাকাউন্ট নম্বর</label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input type="tel" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200" placeholder="০১xxxxxxxxx" />
                </div>
              </div>
            )}

            <button 
              disabled={!method}
              onClick={handleApply}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold disabled:bg-gray-300 shadow-lg"
            >
              ঋণ আবেদন সম্পন্ন করুন
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="text-center space-y-8 py-6">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full mx-auto flex items-center justify-center animate-bounce">
              <Landmark size={60} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-green-800">আবেদন সফল!</h3>
              <p className="text-gray-600 mt-2">আপনার আবেদনটি পর্যালোচনা করা হচ্ছে। অনুমোদনের পর টাকা আপনার {method} অ্যাকাউন্টে পাঠিয়ে দেওয়া হবে।</p>
            </div>
            <button 
              onClick={() => navigate('/')}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold shadow-lg"
            >
              হোমে ফিরে যান
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Apply;
