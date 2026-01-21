
import React, { useState } from 'react';
import { User } from '../types';
import { useNavigate } from 'react-router-dom';
import { Wallet, Smartphone, ShieldCheck, CheckCircle } from 'lucide-react';
import VoiceButton from '../components/VoiceButton';

interface RepayProps {
  user: User;
  onUpdate: (data: Partial<User>) => void;
}

const Repay: React.FC<RepayProps> = ({ user, onUpdate }) => {
  const [method, setMethod] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handlePay = () => {
    setIsSuccess(true);
    // In a real app, update user state/history here
  };

  if (!user.activeLoan) {
    return (
      <div className="text-center p-12 space-y-6">
        <div className="bg-gray-100 p-6 rounded-full text-gray-400 inline-block">
          <Wallet size={64} />
        </div>
        <h2 className="text-xl font-bold text-gray-600">আপনার কোন চলমান ঋণ নেই</h2>
        <button 
          onClick={() => navigate('/apply')}
          className="bg-green-600 text-white px-8 py-3 rounded-full font-bold shadow-md"
        >
          ঋণ নিতে এখানে যান
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-green-800">কিস্তি পরিশোধ</h2>
        <VoiceButton text="বিকাশ বা নগদের মাধ্যমে আপনার কিস্তি পরিশোধ করতে এখানে তথ্য দিন।" />
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-100">
        {!isSuccess ? (
          <div className="space-y-8">
            <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center">
              <p className="text-xs text-green-600 font-bold uppercase tracking-widest">কিস্তির পরিমাণ</p>
              <h3 className="text-4xl font-black text-green-800 my-1">৳{user.activeLoan.monthlyInstallment.toLocaleString('bn-BD')}</h3>
              <p className="text-xs text-gray-500">পরবর্তী তারিখ: {user.activeLoan.nextPaymentDate}</p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-gray-800">পেমেন্ট মাধ্যম বেছে নিন</h4>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setMethod('bkash')}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                    method === 'bkash' ? 'border-pink-500 bg-pink-50 shadow-md' : 'border-gray-100'
                  }`}
                >
                  <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold text-xs">bkash</div>
                  <span className="text-sm font-bold">বিকাশ</span>
                </button>
                <button 
                  onClick={() => setMethod('nagad')}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                    method === 'nagad' ? 'border-orange-500 bg-orange-50 shadow-md' : 'border-gray-100'
                  }`}
                >
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs">Nagad</div>
                  <span className="text-sm font-bold">নগদ</span>
                </button>
              </div>
            </div>

            {method && (
              <div className="space-y-6 animate-fadeIn">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600">আপনার {method} নম্বর</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input type="tel" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200" placeholder="০১xxxxxxxxx" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600">{method} পিন দিন</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input type="password" underline-none className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200" placeholder="xxxx" />
                  </div>
                </div>
                <button 
                  onClick={handlePay}
                  className="w-full bg-green-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
                >
                  ৳{user.activeLoan.monthlyInstallment.toLocaleString('bn-BD')} প্রদান করুন
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-10 space-y-8">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full mx-auto flex items-center justify-center shadow-inner">
              <CheckCircle size={60} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-green-800">পেমেন্ট সফল!</h3>
              <p className="text-gray-600 mt-2">আপনার কিস্তি সফলভাবে গ্রহণ করা হয়েছে। একটি নিশ্চিতকরণ এসএমএস পাঠানো হয়েছে।</p>
            </div>
            <button 
              onClick={() => navigate('/')}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold shadow-lg"
            >
              ড্যাশবোর্ডে ফিরে যান
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Repay;
