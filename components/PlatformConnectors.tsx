
import React, { useState } from 'react';
import { simulatePlatformFetch, classifyText } from '../services/geminiService';
import { SocialMediaPost, BullyingClass } from '../types';
import { 
  Twitter, 
  Search, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  Code, 
  Layers, 
  ShieldAlert,
  Database,
  Terminal,
  ShieldX,
  UserCheck
} from 'lucide-react';

const PlatformConnectors: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SocialMediaPost[]>([]);
  const [showCode, setShowCode] = useState(false);

  const fetchAndAnalyze = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const posts = await simulatePlatformFetch(query, 'twitter');
      const analyzedPosts = await Promise.all(posts.map(async (post) => {
        const prediction = await classifyText(post.text);
        return {
          ...post,
          prediction,
          isFlagged: prediction.cyberbullyingStatus === 'CYBERBULLYING DETECTED'
        };
      }));
      setResults(analyzedPosts);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const pythonCode = `
import re
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

class SafetyAudit(BaseModel):
    decision: str  # "CYBERBULLYING DETECTED" or "NON-CYBERBULLYING"
    warning_label: str
    safety_recommendation: str
    suggested_actions: List[str]
    impact_context: str
    safety_flag: bool

class AuditResponse(BaseModel):
    content_id: str
    text: str
    predicted_class: str
    confidence: float
    safety: SafetyAudit

# -- Decision Logic Implementation --
def get_safety_metrics(label: str, confidence: float):
    # Rule: Class is binary bullying if not "Non-Bullying"
    is_bullying = label != "Non-Bullying"
    
    decision = "CYBERBULLYING DETECTED" if is_bullying else "NON-CYBERBULLYING"
    
    warning_mapping = {
        "Threat": "🚨 CRITICAL WARNING",
        "Hate Speech": "⚠️ HIGH-RISK CONTENT",
        "Insult / Harassment": "⚠️ MODERATE WARNING",
        "Sarcasm": "⚠️ CAUTION ADVISED",
        "Non-Bullying": "✅ SAFE CONTENT"
    }
    
    recommendation = "Notify safety team and restrict visibility." if is_bullying else "No action required."
    actions = ["Flag for review", "Restrict account"] if is_bullying else ["Keep visible"]
    
    return SafetyAudit(
        decision=decision,
        warning_label=warning_mapping.get(label, "⚠️ CAUTION ADVISED"),
        safety_recommendation=recommendation,
        suggested_actions=actions,
        impact_context="Targeting detected via linguistic patterns.",
        safety_flag=is_bullying
    )

@app.post("/audit-stream", response_model=List[AuditResponse])
async def safety_audit(query: str):
    # 1. Ingest from Platform API
    posts = fetch_stream(query)
    
    results = []
    for post in posts:
        # 2. XLM-RoBERTa Classifier
        prediction = transformer_model.predict(post.text)
        
        # 3. Decision Logic Layer
        safety_metrics = get_safety_metrics(prediction.label, prediction.score)
        
        results.append(AuditResponse(
            content_id=post.id,
            text=post.text,
            predicted_class=prediction.label,
            confidence=prediction.score,
            safety=safety_metrics
        ))
    return results
  `;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Safety Ingestion Hub</h2>
          <p className="text-slate-400">Moderation at scale with definite binary decisions and multi-class context.</p>
        </div>
        <button 
          onClick={() => setShowCode(!showCode)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm font-medium transition-colors"
        >
          {showCode ? <Database size={16} /> : <Code size={16} />}
          {showCode ? 'View Live Results' : 'View Python Backend'}
        </button>
      </header>

      {showCode ? (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-4 bg-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-400 font-bold">
                <Terminal size={18} />
                <span>safety_moderation.py</span>
              </div>
            </div>
            <pre className="p-6 overflow-x-auto text-xs font-mono text-indigo-200 leading-relaxed bg-slate-950">
              {pythonCode}
            </pre>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Audit platform content via keywords..."
                  className="w-full pl-12 pr-4 py-4 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                />
              </div>
              <button 
                onClick={fetchAndAnalyze}
                disabled={loading || !query}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-3 transition-all shadow-lg shadow-indigo-600/20"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Twitter />}
                {loading ? 'Performing Audit...' : 'Audit X (Twitter) Stream'}
              </button>
            </div>
          </div>

          {results.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden animate-in slide-in-from-top-4 shadow-2xl">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between">
                <span className="text-sm font-bold text-white uppercase tracking-tighter">Safety Stream Verdicts</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="text-slate-500 border-b border-slate-800 uppercase text-[10px] tracking-widest font-bold">
                    <tr>
                      <th className="p-4">Content Source</th>
                      <th className="p-4">Decision</th>
                      <th className="p-4">Warning</th>
                      <th className="p-4">Action Directive</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {results.map((post) => (
                      <tr key={post.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4">
                          <div className="flex flex-col">
                            <span className="text-indigo-400 font-bold text-xs">@{post.username}</span>
                            <span className="text-slate-300 line-clamp-1 italic text-xs">"{post.text}"</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-[4px] text-[9px] font-black uppercase tracking-tight ${post.isFlagged ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                            {post.prediction?.cyberbullyingStatus.split(' ')[0]}
                          </span>
                        </td>
                        <td className="p-4">
                           <span className="text-slate-400 text-xs font-medium">{post.prediction?.warningLabel}</span>
                        </td>
                        <td className="p-4">
                          <div className="text-slate-500 text-[10px] line-clamp-1 flex items-center gap-1">
                            {post.isFlagged ? <ShieldAlert size={10} className="text-rose-500" /> : <UserCheck size={10} className="text-emerald-500" />}
                            {post.prediction?.suggestedActions[0] || post.prediction?.safetyRecommendation}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PlatformConnectors;
