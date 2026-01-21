
import React from 'react';
import { BarChart3, Users, FileCheck, AlertTriangle, TrendingUp, Download } from 'lucide-react';
import VoiceButton from '../components/VoiceButton';

const Admin: React.FC = () => {
  const stats = [
    { label: 'মোট লোন আবেদন', value: '১,৪৫০', icon: <FileCheck />, color: 'bg-blue-50 text-blue-600' },
    { label: 'সক্রিয় ইউজার', value: '৮২০', icon: <Users />, color: 'bg-green-50 text-green-600' },
    { label: 'খেলাপি গ্রাহক', value: '১২', icon: <AlertTriangle />, color: 'bg-red-50 text-red-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-800">অ্যাডমিন ড্যাশবোর্ড</h2>
        <VoiceButton text="অ্যাডমিন প্যানেলে স্বাগতম। এখানে আপনি ঋণের পরিসংখ্যান এবং রিপোর্ট দেখতে পারবেন।" />
      </div>

      {/* Reports Overview */}
      <div className="grid grid-cols-1 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl shadow-sm flex items-center gap-4 border border-gray-100">
            <div className={`p-4 rounded-2xl ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase">{stat.label}</p>
              <p className="text-2xl font-black text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Transaction Report (Simulated Graph) */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <TrendingUp size={20} className="text-green-600" />
            লেনদেন রিপোর্ট
          </h3>
          <button className="p-2 bg-gray-50 text-gray-400 rounded-lg hover:text-green-600">
            <Download size={18} />
          </button>
        </div>
        
        <div className="flex items-end justify-between h-32 gap-2 px-2">
          {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
            <div key={i} className="flex-1 bg-green-100 rounded-t-lg relative group transition-all hover:bg-green-500" style={{ height: `${h}%` }}>
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-400 opacity-0 group-hover:opacity-100">৳{h}K</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-gray-400 mt-2 px-1">
          <span>শনি</span><span>রবি</span><span>সোম</span><span>মঙ্গল</span><span>বুধ</span><span>বৃহ</span><span>শুক্র</span>
        </div>
      </div>

      {/* Defaulters / Pending Reviews */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4">নতুন আবেদন পর্যালোচনা</h3>
        <div className="space-y-4">
          {[
            { name: 'আব্দুল হক', amount: '৳২৫,০০০', date: '২ ঘণ্টা আগে' },
            { name: 'রমজান আলী', amount: '৳১০,০০০', date: '৫ ঘণ্টা আগে' },
            { name: 'সফুর মিয়া', amount: '৳১৫,০০০', date: '১ দিন আগে' }
          ].map((app, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
              <div>
                <p className="text-sm font-bold text-gray-800">{app.name}</p>
                <p className="text-[10px] text-gray-400">{app.date}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-green-700">{app.amount}</p>
                <button className="text-[10px] font-bold text-blue-600">রিভিউ করুন</button>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-6 py-3 text-sm font-bold text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl">
          পুরো তালিকা দেখুন
        </button>
      </div>
    </div>
  );
};

export default Admin;
