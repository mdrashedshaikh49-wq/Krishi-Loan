
import React from 'react';
import { Newspaper, Calendar, ArrowRight } from 'lucide-react';
import VoiceButton from '../components/VoiceButton';

const News: React.FC = () => {
  const newsList = [
    {
      id: '1',
      title: 'বর্ষায় ধানের পরিচর্যা পদ্ধতি: কৃষকদের জন্য বিশেষ পরামর্শ',
      summary: 'বর্ষা মৌসুমে ধানের জমিতে পানি জমে থাকলে কীভাবে সার প্রয়োগ করবেন এবং রোগবালাই দমন করবেন তা বিস্তারিত জেনে নিন...',
      date: '২৪ জুন, ২০২৪',
      imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop'
    },
    {
      id: '2',
      title: 'নতুন সরকারি কৃষি ভর্তুকি ২০২৪: আবেদন করার নিয়ম',
      summary: 'সরকার কৃষকদের জন্য নতুন সার ও বীজ ভর্তুকি ঘোষণা করেছে। সরাসরি ইউনিয়ন পরিষদের মাধ্যমে আবেদন করা যাবে...',
      date: '২০ জুন, ২০২৪',
      imageUrl: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&h=400&fit=crop'
    },
    {
      id: '3',
      title: 'সেচ প্রকল্পের আধুনিকীকরণ ও বিদ্যুৎ সাশ্রয়ী পাম্প',
      summary: 'বিদ্যুৎ সাশ্রয়ী সেচ পাম্প ব্যবহার করে কীভাবে আপনার চাষের খরচ ৩০% পর্যন্ত কমিয়ে আনা সম্ভব, তা দেখুন...',
      date: '১৫ জুন, ২০২৪',
      imageUrl: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=600&h=400&fit=crop'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-green-800">কৃষি সংবাদ</h2>
        <VoiceButton text="সাম্প্রতিক কৃষি খবর এবং পরামর্শগুলো বিস্তারিত জানতে নিচে দেখুন।" />
      </div>

      <div className="space-y-4">
        {newsList.map(news => (
          <div key={news.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-green-50">
            <img src={news.imageUrl} alt={news.title} className="w-full h-40 object-cover" />
            <div className="p-5">
              <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold mb-2">
                <Calendar size={12} />
                <span>{news.date}</span>
                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full ml-auto">পরামর্শ</span>
              </div>
              <h3 className="font-bold text-gray-800 text-lg leading-tight mb-2">{news.title}</h3>
              <p className="text-gray-500 text-xs mb-4 line-clamp-2">{news.summary}</p>
              
              <div className="flex justify-between items-center">
                <VoiceButton text={news.title + ". " + news.summary} label="শুনুন" />
                <button className="text-green-700 font-bold text-sm flex items-center gap-1">
                  বিস্তারিত <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
