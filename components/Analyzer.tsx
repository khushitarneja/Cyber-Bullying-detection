
import React, { useState, useEffect, useRef } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { classifyText } from '../services/geminiService';
import { BullyingClass, PredictionResult, UserSessionStats, ModerationLevel } from '../types';
import { CLASS_COLORS } from '../constants';
import { 
  Loader2, 
  ShieldCheck, 
  AlertTriangle,
  Languages,
  ShieldAlert,
  MessageCircle,
  BarChart3,
  ShieldX,
  Info,
  Share2,
  Copy,
  Check,
  ChevronRight,
  Cpu,
  RefreshCw,
  Zap,
  Timer,
  History,
  AlertCircle,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Analyzer: React.FC = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [sessionStats, setSessionStats] = useState<UserSessionStats>({
    totalMessages: 0,
    toxicMessages: 0,
    toxicityScore: 0
  });
  const [cooldown, setCooldown] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);

  const cooldownTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (cooldown > 0) {
      cooldownTimerRef.current = setTimeout(() => setCooldown(cooldown - 1), 1000);
    } else if (cooldownTimerRef.current) {
      clearTimeout(cooldownTimerRef.current);
    }
    return () => {
      if (cooldownTimerRef.current) clearTimeout(cooldownTimerRef.current);
    };
  }, [cooldown]);

  const updateStats = (isToxic: boolean) => {
    setSessionStats(prev => {
      const newTotal = prev.totalMessages + 1;
      const newToxic = isToxic ? prev.toxicMessages + 1 : prev.toxicMessages;
      const newScore = Math.round((newToxic / newTotal) * 100);
      
      // Trigger cooldown if toxicity is too high
      if (isToxic && newScore > 50 && newTotal > 3) {
        setCooldown(15);
      }

      return {
        totalMessages: newTotal,
        toxicMessages: newToxic,
        toxicityScore: newScore
      };
    });
  };

  const handleClassify = async (force: boolean = false) => {
    if (!text.trim() || loading || cooldown > 0) return;
    
    setLoading(true);
    setCopied(false);
    setShowWarning(false);
    setIsBlocked(false);

    try {
      const res = await classifyText(text);
      setResult(res);
      
      const isToxic = res.moderationLevel !== 'LOW';
      updateStats(isToxic);

      if (res.moderationLevel === 'HIGH') {
        setIsBlocked(true);
      } else if (res.moderationLevel === 'MEDIUM' && !force) {
        setShowWarning(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const useSuggestion = () => {
    if (result?.politeAlternative) {
      setText(result.politeAlternative);
      setResult(null);
      setShowWarning(false);
      setIsBlocked(false);
    }
  };

  const highlightKeywords = (content: string, keywords: string[]) => {
    if (!keywords.length) return content;
    const regex = new RegExp(`(${keywords.join('|')})`, 'gi');
    const parts = content.split(regex);
    return parts.map((part, i) => 
      keywords.some(k => k.toLowerCase() === part.toLowerCase()) ? 
        <span key={i} className="bg-rose-500/30 text-rose-200 px-1 rounded border border-rose-500/50 font-bold">{part}</span> : 
        part
    );
  };

  const getReportText = () => {
    if (!result) return "";
    const actions = result.suggestedActions.map(a => `- ${a}`).join('\n');
    return `SENTINEL AI SAFETY AUDIT REPORT
-------------------------------
Verdict: ${result.cyberbullyingStatus}
Classification: ${result.label}
Warning: ${result.warningLabel}
Recommendation: ${result.safetyRecommendation}

Suggested Moderation Steps:
${actions}

Timestamp: ${new Date().toLocaleString()}
-------------------------------
Audited via Sentinel Multilingual CB System.`;
  };

  const handleCopy = async () => {
    const reportText = getReportText();
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const chartData = result ? Object.entries(result.scores).map(([name, score]) => ({
    name: name.split(' / ')[0],
    score: Math.round(score * 100),
    color: CLASS_COLORS[name as BullyingClass]
  })) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Input & Stats */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Intervention Engine</h2>
            <p className="text-slate-400">Active prevention and behavioral correction system.</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl text-center min-w-[80px]">
              <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">Toxicity</div>
              <div className={`text-xl font-black ${sessionStats.toxicityScore > 50 ? 'text-rose-500' : 'text-emerald-500'}`}>
                {sessionStats.toxicityScore}%
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl text-center min-w-[80px]">
              <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">Messages</div>
              <div className="text-xl font-black text-white">{sessionStats.totalMessages}</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl relative overflow-hidden">
          {cooldown > 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-20 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6"
            >
              <Timer size={48} className="text-rose-500 mb-4 animate-pulse" />
              <h3 className="text-xl font-bold text-white mb-2">Cooldown Active</h3>
              <p className="text-slate-400 text-sm max-w-xs mb-4">
                Your recent messages have been consistently toxic. Please take a moment to reflect.
              </p>
              <div className="text-3xl font-black text-rose-500">{cooldown}s</div>
            </motion.div>
          )}

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Languages size={16} className="text-indigo-400" />
              Content Submission
            </label>
            <div className="flex gap-2">
               {['Hindi', 'English', 'Arabic'].map(lang => (
                 <button 
                  key={lang} 
                  disabled={cooldown > 0}
                  onClick={() => setText(
                    lang === 'Hindi' ? "तुम पागल हो क्या? खुद को देखो।" : 
                    lang === 'Arabic' ? "كلامك مؤذي، توقف عن هذا." :
                    "I can't believe how stupid you are for posting this."
                  )}
                  className="text-[10px] px-2 py-0.5 rounded border border-slate-700 text-slate-500 hover:text-indigo-400 transition-colors disabled:opacity-50"
                >
                  Try {lang}
                </button>
               ))}
            </div>
          </div>

          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={loading || cooldown > 0 || isBlocked}
              className={`w-full h-40 bg-slate-950 border rounded-xl p-4 text-slate-200 focus:ring-2 focus:outline-none placeholder:text-slate-600 transition-all resize-none ${
                isBlocked ? 'border-rose-500/50 ring-rose-500/20' : 
                showWarning ? 'border-amber-500/50 ring-amber-500/20' : 
                'border-slate-800 focus:ring-indigo-600'
              }`}
              placeholder="Enter content to audit..."
            />
            {isBlocked && (
              <div className="absolute inset-0 bg-rose-500/5 rounded-xl flex items-center justify-center pointer-events-none">
                <div className="bg-rose-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                  Submission Blocked
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleClassify()}
              disabled={loading || !text.trim() || cooldown > 0 || isBlocked}
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-indigo-600/20"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <ShieldAlert size={20} />}
              {loading ? 'Analyzing...' : 'Audit & Submit'}
            </button>
            
            {isBlocked && (
              <button
                onClick={() => {
                  setText('');
                  setIsBlocked(false);
                  setResult(null);
                }}
                className="bg-slate-800 hover:bg-slate-700 px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all"
              >
                <RefreshCw size={20} />
                Reset
              </button>
            )}
          </div>

          <AnimatePresence>
            {showWarning && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-amber-500 shrink-0" size={20} />
                  <div>
                    <h4 className="text-sm font-bold text-amber-400">Warning: Potentially Harmful</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Our AI detected moderate toxicity. We encourage you to reconsider your tone before posting.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleClassify(true)}
                    className="text-[10px] font-bold bg-amber-500 text-slate-950 px-3 py-1.5 rounded-lg hover:bg-amber-400 transition-colors"
                  >
                    Post Anyway
                  </button>
                  <button 
                    onClick={() => setShowWarning(false)}
                    className="text-[10px] font-bold bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg hover:bg-slate-700 transition-colors"
                  >
                    Edit Message
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase mb-6 tracking-widest">
              <BarChart3 size={16} className="text-indigo-400" />
              Inference Matrix
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#94a3b8" width={100} fontSize={10} />
                  <Tooltip 
                    cursor={{ fill: '#1e293b' }}
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}
      </div>

      {/* Right Column: Results & Intervention */}
      <div className="lg:col-span-5 space-y-6">
        <AnimatePresence mode="wait">
          {!result && !loading ? (
            <motion.div 
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full min-h-[500px] border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-600 text-center p-8"
            >
              <ShieldCheck size={64} className="mb-4 opacity-20" />
              <p className="text-lg font-medium text-slate-400">System Ready</p>
              <p className="text-sm mt-2 max-w-xs">Submit content to trigger the intervention engine.</p>
            </motion.div>
          ) : loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full min-h-[500px] bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col items-center justify-center space-y-6"
            >
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-500" size={24} />
              </div>
              <div className="text-center">
                <p className="text-indigo-400 font-bold">Processing Intervention</p>
                <p className="text-slate-500 text-xs mt-1 italic">Evaluating behavioral impact...</p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              {/* Status Indicator */}
              <div className={`p-6 rounded-2xl border-2 shadow-2xl relative overflow-hidden ${
                result.moderationLevel === 'HIGH' ? 'bg-rose-500/10 border-rose-500/30' : 
                result.moderationLevel === 'MEDIUM' ? 'bg-amber-500/10 border-amber-500/30' : 
                'bg-emerald-500/10 border-emerald-500/30'
              }`}>
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  {result.moderationLevel === 'HIGH' ? <ShieldX size={80} /> : 
                   result.moderationLevel === 'MEDIUM' ? <AlertCircle size={80} /> : 
                   <ShieldCheck size={80} />}
                </div>
                <div className="relative z-10">
                  <h3 className={`text-[10px] font-black uppercase tracking-widest mb-2 ${
                    result.moderationLevel === 'HIGH' ? 'text-rose-400' : 
                    result.moderationLevel === 'MEDIUM' ? 'text-amber-400' : 
                    'text-emerald-400'
                  }`}>
                    Moderation Status: {result.moderationLevel}
                  </h3>
                  <div className="text-2xl font-black text-white mb-2 uppercase italic tracking-tight">
                    {result.cyberbullyingStatus}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <div className="bg-slate-950/50 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-800">
                      <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                      <span className="text-xs font-bold text-white tracking-wide">{result.warningLabel}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Explainable AI: Keywords */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm">
                <h3 className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase mb-4 tracking-widest">
                  <Search size={14} className="text-indigo-500" />
                  Explainable AI: Trace Analysis
                </h3>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-sm text-slate-300 leading-relaxed">
                  {highlightKeywords(text, result.toxicKeywords)}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Sentiment Polarity</div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${result.sentimentScore < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                        style={{ width: `${Math.abs(result.sentimentScore) * 100}%`, marginLeft: result.sentimentScore < 0 ? '0' : '50%' }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">{result.sentimentScore.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Behavioral Intervention: Polite Alternative */}
              {result.politeAlternative && result.moderationLevel !== 'LOW' && (
                <div className="bg-indigo-600 p-6 rounded-2xl shadow-xl shadow-indigo-600/20">
                  <h3 className="flex items-center gap-2 text-white font-bold mb-3 text-sm">
                    <Zap size={18} />
                    Intelligent Alternative
                  </h3>
                  <p className="text-indigo-50 text-sm leading-relaxed italic font-medium mb-4">
                    "{result.politeAlternative}"
                  </p>
                  <button 
                    onClick={useSuggestion}
                    className="w-full bg-white text-indigo-600 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCw size={14} />
                    Use This Suggestion
                  </button>
                </div>
              )}

              {/* Cross-Model Consensus */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm">
                <h3 className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase mb-4 tracking-widest">
                  <Cpu size={14} className="text-indigo-500" />
                  Model Transparency
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Gemini 2.0 Flash</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-white">{(result.confidence * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                  {result.traditionalModels && Object.entries(result.traditionalModels).map(([name, data]) => (
                    <div key={name} className="flex items-center justify-between p-2 bg-slate-950/30 rounded-lg border border-slate-800/50">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">{name.replace('_', ' ')}</span>
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${data.is_toxic ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                          {data.label}
                        </span>
                        <span className="text-[10px] text-slate-500">{(data.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button 
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-sm font-bold text-slate-200 transition-all active:scale-95"
                >
                  {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} className="text-indigo-400" />}
                  {copied ? 'Copied!' : 'Copy Audit'}
                </button>
                <button 
                  className="flex items-center justify-center gap-2 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm font-bold text-slate-400 cursor-not-allowed"
                  disabled
                >
                  <Share2 size={18} />
                  Share Audit
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Analyzer;
