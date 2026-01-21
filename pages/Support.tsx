
import React from 'react';
// Added ShieldCheck to the imports
import { Phone, MessageCircle, HelpCircle, FileText, Globe, ShieldCheck } from 'lucide-react';
import VoiceButton from '../components/VoiceButton';

const Support: React.FC = () => {
  const contactOptions = [
    { icon: <Phone size={24} />, label: 'কল করুন (টোল ফ্রি)', value: '১৬২৪৫', color: 'bg-green-100 text-green-700' },
    { icon: <MessageCircle size={24} />, label: 'হোয়াটসঅ্যাপ চ্যাট', value: '০১৭০০০০০০০০', color: 'bg-blue-100 text-blue-700' },
    { icon: <Globe size={24} />, label: 'আমাদের ওয়েবসাইট', value: 'www.krishi-loan.gov.bd', color: 'bg-indigo-100 text-indigo-700' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-green-800">সহায়তা কেন্দ্র</h2>
        <VoiceButton text="আপনার কোন প্রশ্ন বা সমস্যা থাকলে নিচের মাধ্যমে আমাদের সাথে যোগাযোগ করুন।" />
      </div>

      <div className="space-y-4">
        {contactOptions.map((opt, i) => (
          <button key={i} className="w-full bg-white p-5 rounded-3xl shadow-sm border border-green-50 flex items-center gap-4 active:scale-95 transition-transform">
            <div className={`p-4 rounded-2xl ${opt.color}`}>
              {opt.icon}
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-gray-800">{opt.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{opt.value}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-100">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <HelpCircle size={20} className="text-green-600" />
          সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)
        </h3>
        <div className="space-y-4 divide-y divide-gray-100">
          {[
            { q: 'ঋণ নিতে কি জামানত লাগে?', a: 'না, আমাদের এখানে কোন জামানত ছাড়াই ক্ষুদ্র ঋণ প্রদান করা হয়।' },
            { q: 'টাকা পেতে কত সময় লাগে?', a: 'আবেদন অনুমোদনের সর্বোচ্চ ২৪ ঘণ্টার মধ্যে টাকা আপনার ওয়ালেটে চলে যাবে।' },
            { q: 'এক সাথে কয়টি ঋণ নেওয়া যায়?', a: 'একজন কৃষক একই সময়ে একটি মাত্র ঋণের সুবিধা পাবেন।' }
          ].map((faq, i) => (
            <div key={i} className="py-4">
              <p className="font-bold text-sm text-green-800">প্র: {faq.q}</p>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">উ: {faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-4 text-xs font-bold text-gray-400 pb-4">
        <span className="flex items-center gap-1"><FileText size={14} /> নিয়মাবলী</span>
        <span>•</span>
        <span className="flex items-center gap-1"><ShieldCheck size={14} /> নিরাপত্তা নীতি</span>
      </div>
    </div>
  );
};

export default Support;
