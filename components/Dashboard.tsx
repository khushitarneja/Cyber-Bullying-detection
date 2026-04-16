
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, Cell
} from 'recharts';
import { TRAINING_METRICS, CLASS_COLORS, MOCK_CONFUSION_MATRIX } from '../constants';
import { TrendingUp, Target, Activity, AlertCircle, Database } from 'lucide-react';

const Dashboard: React.FC = () => {
  const barData = Object.entries(CLASS_COLORS).map(([name, color]) => ({
    name,
    count: Math.floor(Math.random() * 500) + 200,
    color
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Training Performance</h2>
          <p className="text-slate-400">Monitoring XLM-RoBERTa model evaluation metrics across 8 epochs.</p>
        </div>
        <div className="flex gap-4">
          <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs font-medium text-slate-300">
            Batch Size: 32
          </span>
          <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs font-medium text-slate-300">
            LR: 2e-5
          </span>
        </div>
      </header>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Intervention Success', value: '88.4%', icon: Target, color: 'text-emerald-400' },
          { label: 'Harm Reduction', value: '72.1%', icon: TrendingUp, color: 'text-indigo-400' },
          { label: 'Avg Response Time', value: '140ms', icon: Activity, color: 'text-rose-400' },
          { label: 'Nudge Engagement', value: '64%', icon: AlertCircle, color: 'text-amber-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`${stat.color}`} size={24} />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Best</span>
            </div>
            <div className="text-3xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Loss & Accuracy Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Activity className="text-indigo-500" size={20} />
            Learning Curves
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TRAINING_METRICS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="epoch" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend />
                <Line type="monotone" dataKey="accuracy" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="val_accuracy" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Moderation Feed */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Activity className="text-rose-500 animate-pulse" size={20} />
            Live Moderation Feed
          </h3>
          <div className="flex-1 space-y-4 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
            {[
              { user: "@alex_j", text: "You're so pathetic, stop posting.", status: "Flagged", time: "2s ago" },
              { user: "@sam_k", text: "Great photo! Love the colors.", status: "Safe", time: "15s ago" },
              { user: "@user99", text: "I'll find where you live.", status: "Critical", time: "1m ago" },
              { user: "@dev_m", text: "This is a very helpful guide.", status: "Safe", time: "3m ago" },
              { user: "@toxic_t", text: "Nobody likes your content, loser.", status: "Flagged", time: "5m ago" },
            ].map((item, i) => (
              <div key={i} className="p-3 bg-slate-950/50 rounded-xl border border-slate-800 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-indigo-400">{item.user}</span>
                    <span className="text-[10px] text-slate-600">{item.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate">{item.text}</p>
                </div>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${
                  item.status === 'Safe' ? 'bg-emerald-500/10 text-emerald-400' : 
                  item.status === 'Critical' ? 'bg-rose-600 text-white' : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800">
            <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
              <span>Total Audited</span>
              <span className="text-white">1,284 Today</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Dataset Distribution */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Database className="text-indigo-500" size={20} />
            Dataset Class Distribution
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={100} fontSize={12} />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Benchmark Comparison */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Target className="text-indigo-500" size={20} />
            Architecture Benchmark (F1-Score)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Logistic Reg', score: 0.72, color: '#94a3b8' },
                { name: 'Naive Bayes', score: 0.68, color: '#94a3b8' },
                { name: 'Random Forest', score: 0.78, color: '#94a3b8' },
                { name: 'SVM', score: 0.81, color: '#94a3b8' },
                { name: 'XLM-RoBERTa', score: 0.95, color: '#6366f1' },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} />
                <YAxis domain={[0, 1]} stroke="#94a3b8" fontSize={10} />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Bar dataKey="score">
                  {[
                    { name: 'Logistic Reg', score: 0.72, color: '#94a3b8' },
                    { name: 'Naive Bayes', score: 0.68, color: '#94a3b8' },
                    { name: 'Random Forest', score: 0.78, color: '#94a3b8' },
                    { name: 'SVM', score: 0.81, color: '#94a3b8' },
                    { name: 'XLM-RoBERTa', score: 0.95, color: '#6366f1' },
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="bg-indigo-600/5 border border-indigo-500/20 p-6 rounded-2xl">
        <h3 className="font-semibold text-indigo-400 mb-2 flex items-center gap-2">
          <AlertCircle size={18} />
          Training Insight
        </h3>
        <p className="text-slate-400 leading-relaxed">
          The model demonstrates strong convergence by epoch 6. Significant improvements in F1-score for 
          <span className="text-blue-400 mx-1 font-medium">Sarcasm / Implicit Bullying</span> were achieved by introducing 
          context-aware synthetic data and applying class-weight balancing to counteract the scarcity of high-threat samples.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
