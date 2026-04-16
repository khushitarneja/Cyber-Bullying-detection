
import React from 'react';
import { Cpu, Zap, Layers, Network, BookOpen, Search } from 'lucide-react';

const ModelTheory: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <section className="max-w-4xl">
        <h2 className="text-4xl font-black text-white mb-6">Why Transformers?</h2>
        <p className="text-xl text-slate-400 leading-relaxed">
          Traditional models like <span className="text-slate-200 font-semibold">SVM</span> and <span className="text-slate-200 font-semibold">LSTM</span> 
          often fail to capture the subtle, context-dependent nuances of cyberbullying, especially in multilingual settings.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          {
            title: "Contextual Awareness",
            desc: "Unlike LSTM which processes sequences linearly, Transformers use Multi-Head Attention to look at every word in a sentence simultaneously, capturing long-range dependencies and sarcasm.",
            icon: Search,
            color: "text-blue-400"
          },
          {
            title: "Cross-Lingual Transfer",
            desc: "XLM-RoBERTa is trained on 100+ languages with a shared vocabulary. This allows a model trained on English cyberbullying data to effectively detect bullying in Hindi or Arabic without explicit translation.",
            icon: Network,
            color: "text-purple-400"
          },
          {
            title: "Implicit Detection",
            desc: "Subtle bullying (e.g., 'Nice job failing again') requires understanding sentiment polarity versus literal meaning. Deep transformer layers excel at extracting these high-level semantic features.",
            icon: Zap,
            color: "text-amber-400"
          },
          {
            title: "Parameter Density",
            desc: "With 270M+ parameters, XLM-R creates a much higher-dimensional representation of toxic language than traditional feature-engineered ML models.",
            icon: Cpu,
            color: "text-emerald-400"
          }
        ].map((item, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl group hover:bg-slate-800/50 transition-all duration-300">
            <div className={`p-3 bg-slate-950 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform ${item.color}`}>
              <item.icon size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
            <p className="text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Layers className="text-indigo-500" />
          The XLM-RoBERTa Pipeline
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          {[
            { step: "1. Tokenization", sub: "SentencePiece BPE" },
            { step: "2. Embeddings", sub: "Dynamic Masking" },
            { step: "3. Encoder", sub: "12/24 Transf. Blocks" },
            { step: "4. Classification", sub: "Softmax Output" },
          ].map((item, i) => (
            <div key={i} className="relative">
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
                <div className="text-indigo-400 font-black mb-1">{item.step}</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{item.sub}</div>
              </div>
              {i < 3 && <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 text-slate-700">→</div>}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <Cpu className="text-emerald-500" />
          Baseline Comparison: Traditional ML
        </h3>
        <p className="text-slate-400 mb-6">
          While Transformers provide state-of-the-art results, we maintain a suite of traditional models for performance benchmarking and low-latency environments.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: "Logistic Regression", use: "Fast, interpretable baseline." },
            { name: "Naive Bayes", use: "Excellent for word-frequency patterns." },
            { name: "Random Forest", use: "Captures non-linear feature interactions." },
            { name: "SVM (Linear)", use: "High-dimensional text classification." },
          ].map((m, i) => (
            <div key={i} className="p-4 bg-slate-950 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-indigo-400 mb-1">{m.name}</div>
              <p className="text-[10px] text-slate-500">{m.use}</p>
            </div>
          ))}
        </div>
      </section>
      
      <div className="flex items-center gap-4 p-6 bg-slate-800/30 rounded-2xl border border-slate-700">
        <BookOpen className="text-slate-400 flex-shrink-0" />
        <p className="text-sm text-slate-400">
          The transformer architecture leverages <code className="text-indigo-400">Positional Encodings</code> and <code className="text-indigo-400">Attention Masks</code> to maintain structural integrity of languages with varying syntax, like the right-to-left flow of Arabic versus the left-to-right flow of English.
        </p>
      </div>
    </div>
  );
};

export default ModelTheory;
