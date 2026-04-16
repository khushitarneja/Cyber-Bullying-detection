
import React from 'react';
import { Database, Filter, ExternalLink, MessageSquare, AlertCircle } from 'lucide-react';

const DataInsights: React.FC = () => {
  const samples = [
    { text: "You are truly pathetic and should just disappear.", label: "Hate Speech", lang: "English" },
    { text: "तुम्हारी शक्ल देख कर डर लगता है, भाग यहाँ से।", label: "Insult", lang: "Hindi" },
    { text: "Eres una basura humana, nadie te quiere.", label: "Identity Abuse", lang: "Spanish" },
    { text: "Wait, you actually think you're smart? That's the funniest joke today.", label: "Sarcasm", lang: "English" },
    { text: "I will find you and make you regret ever posting that.", label: "Threat", lang: "English" },
    { text: "Have a great day, hope your project goes well!", label: "Non-Bullying", lang: "English" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <h2 className="text-3xl font-bold text-white mb-2">Dataset Explorer</h2>
        <p className="text-slate-400">Analysis of the combined training corpus (Jigsaw, HASOC, Twitter CB).</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Database size={16} className="text-indigo-400" />
                Training Samples Preview
              </div>
              <button className="text-slate-500 hover:text-white transition-colors">
                <Filter size={18} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="text-slate-500 border-b border-slate-800 uppercase text-[10px] tracking-widest font-bold">
                  <tr>
                    <th className="p-4">Content</th>
                    <th className="p-4">Ground Truth</th>
                    <th className="p-4">Language</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {samples.map((sample, i) => (
                    <tr key={i} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 font-medium text-slate-300 max-w-xs truncate">
                        "{sample.text}"
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          sample.label === 'Non-Bullying' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}>
                          {sample.label}
                        </span>
                      </td>
                      <td className="p-4 text-slate-500">{sample.lang}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-800 text-center">
              <button className="text-indigo-400 text-xs font-semibold hover:underline flex items-center gap-1 mx-auto">
                Load more training data <ExternalLink size={12} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <AlertCircle size={18} className="text-amber-500" />
              Dataset Balancing
            </h3>
            <div className="space-y-4">
              <p className="text-sm text-slate-400">
                To handle class imbalance (e.g., fewer <span className="text-rose-400">Threat</span> samples compared to <span className="text-emerald-400">Non-Bullying</span>), we implemented:
              </p>
              <ul className="text-xs space-y-2 text-slate-300">
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 flex-shrink-0" />
                  <span>Cost-sensitive learning using class weights in the loss function.</span>
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 flex-shrink-0" />
                  <span>Back-translation augmentation for minority classes.</span>
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 flex-shrink-0" />
                  <span>Cross-lingual transfer learning leveraging XLM-R pre-training.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-xl shadow-indigo-600/20">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare size={24} />
              <h3 className="font-bold">Total Corpus</h3>
            </div>
            <div className="text-4xl font-black mb-1">142,500+</div>
            <p className="text-indigo-100 text-sm opacity-80 font-medium">Verified social media interactions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataInsights;
