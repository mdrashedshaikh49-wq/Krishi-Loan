
import React from 'react';
import { User } from '../types';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, ArrowRightCircle, CheckCircle2, Clock, HelpCircle, Newspaper, ChevronRight } from 'lucide-react';
import VoiceButton from '../components/VoiceButton';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const navigate = useNavigate();

  const newsItems = [
    {
      id: '1',
      title: 'বর্ষায় ধানের পরিচর্যা পদ্ধতি',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop',
    },
    {
      id: '2',
      title: 'নতুন সরকারি কৃষি ভর্তুকি ২০২৪',
      image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&h=250&fit=crop',
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-full -mr-12 -mt-12 opacity-50"></div>
        <div className="relative">
          <VoiceButton text={`স্বাগতম, ${user.name || 'কৃষক ভাই'}. আপনার বর্তমান লোন স্ট্যাটাস এখানে দেখুন.`} />
          <h2 className="text-2xl font-bold text-green-800 mt-2">কেমন আছেন, {user.name || 'কৃষক ভাই'}?</h2>
          <p className="text-gray-500 text-sm mt-1">আজকের তারিখ: {new Date().toLocaleDateString('bn-BD')}</p>
        </div>
      </div>

      {/* Loan Status Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
        <div className="bg-green-700 text-white p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Clock size={20} />
            <span className="font-semibold">আপনার বর্তমান ঋণ</span>
          </div>
          <VoiceButton text="আপনার বর্তমান ঋণের অবস্থা এবং পরবর্তী কিস্তির তারিখ জানতে এখানে দেখুন" />
        </div>
        <div className="p-6">
          {!user.activeLoan ? (
            <div className="text-center py-4">
              <p className="text-gray-600 mb-4 font-medium">আপনার কোন চলমান ঋণ নেই।</p>
              <button 
                onClick={() => navigate('/apply')}
                className="bg-green-600 text-white px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2 w-full shadow-md active:bg-green-700"
              >
                <PlusCircle size={20} />
                নতুন ঋণের জন্য আবেদন করুন
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-end border-b pb-4">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">ঋণের পরিমাণ</p>
                  <p className="text-3xl font-bold text-green-700">৳{user.activeLoan.amount.toLocaleString('bn-BD')}</p>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${
                    user.activeLoan.status === 'Approved' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {user.activeLoan.status === 'Approved' ? 'অনুমোদিত' : 'প্রদান করা হয়েছে'}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 p-3 rounded-xl border border-green-100">
                  <p className="text-[10px] text-gray-500">মাসিক কিস্তি</p>
                  <p className="text-lg font-bold text-green-800">৳{user.activeLoan.monthlyInstallment.toLocaleString('bn-BD')}</p>
                </div>
                <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                  <p className="text-[10px] text-red-500">পরবর্তী তারিখ</p>
                  <p className="text-lg font-bold text-red-800">{user.activeLoan.nextPaymentDate}</p>
                </div>
              </div>

              <button 
                onClick={() => navigate('/repay')}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-sm"
              >
                কিস্তি পরিশোধ করুন
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Latest Published News (Wordpress style) */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-green-800 flex items-center gap-2">
            <Newspaper size={20} />
            সাম্প্রতিক কৃষি বার্তা
          </h3>
          <button onClick={() => navigate('/news')} className="text-xs text-green-600 font-bold flex items-center">
            সব দেখুন <ChevronRight size={14} />
          </button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {newsItems.map(item => (
            <div 
              key={item.id} 
              onClick={() => navigate('/news')}
              className="min-w-[200px] bg-white rounded-xl shadow-sm border border-green-50 overflow-hidden flex-shrink-0"
            >
              <img src={item.image} alt={item.title} className="w-full h-24 object-cover" />
              <div className="p-3">
                <p className="text-sm font-bold text-gray-800 line-clamp-2 mb-2">{item.title}</p>
                <VoiceButton text={item.title} className="justify-end" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KYC Status Reminder */}
      {!user.isKycVerified && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-4">
          <div className="p-3 bg-amber-100 text-amber-700 rounded-full">
            <CheckCircle2 size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-amber-900 text-sm">ভেরিফিকেশন বাকি</h4>
            <p className="text-amber-800 text-xs">দ্রুত ঋণের জন্য আপনার এনআইডি কার্ড জমা দিন।</p>
          </div>
          <button 
            onClick={() => navigate('/kyc')}
            className="p-2 text-amber-700"
          >
            <ArrowRightCircle size={24} />
          </button>
        </div>
      )}

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => navigate('/apply')} className="bg-white p-4 rounded-2xl shadow-sm border border-green-50 flex flex-col items-center gap-2 active:bg-green-50">
          <div className="p-3 bg-green-100 text-green-700 rounded-2xl">
            <PlusCircle size={28} />
          </div>
          <span className="text-sm font-bold text-gray-700">ঋণ আবেদন</span>
        </button>
        <button onClick={() => navigate('/support')} className="bg-white p-4 rounded-2xl shadow-sm border border-green-50 flex flex-col items-center gap-2 active:bg-green-50">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-2xl">
            <HelpCircle size={28} />
          </div>
          <span className="text-sm font-bold text-gray-700">সাহায্য নিন</span>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
