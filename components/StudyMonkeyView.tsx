
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, GraduationCapIcon, MessageSquareIcon, 
  LightbulbIcon, SparklesIcon, CalculatorIcon,
  HistoryIcon, BookOpenIcon, SendIcon,
  SearchIcon, PaperclipIcon, CheckCircleIcon
} from './icons';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Subject {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  description: string;
}

const subjects: Subject[] = [
  { id: 'math', name: 'Mathematics', icon: CalculatorIcon, color: 'text-amber-500', description: 'Algebra, Geometry, Calculus & Statistics' },
  { id: 'science', name: 'Science', icon: LightbulbIcon, color: 'text-emerald-500', description: 'Physics, Chemistry, Biology & Earth Sciences' },
  { id: 'english', name: 'English', icon: BookOpenIcon, color: 'text-blue-500', description: 'Literature, Grammar & Essay Writing' },
  { id: 'history', name: 'Social Studies', icon: HistoryIcon, color: 'text-rose-500', description: 'World History, Geography & Civics' },
];

export const StudyMonkeyView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm your StudyMonkey AI Tutor. How can I help you with your studies today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response: Message = { 
        role: 'assistant', 
        content: `That's a great question about ${selectedSubject?.name || 'your studies'}! Let me explain that step-by-step for you. Based on the curriculum, the most important thing to remember is...` 
      };
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 font-sans pb-20">
      {/* Playful Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors group"
            >
              <ArrowLeftIcon className="w-5 h-5 text-slate-600 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 p-2 rounded-2xl">
                 <span className="text-2xl">🐒</span>
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-slate-900 leading-none">STUDYMONKEY</h1>
                <p className="text-[9px] font-black text-amber-600 uppercase tracking-widest mt-1">Your 24/7 AI Homework Helper</p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
             <div className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Tutor Online</span>
             </div>
             <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg ring-4 ring-slate-900/5">
                Premium Access
             </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Workspace */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-xl shadow-slate-200/50 flex flex-col h-[700px] overflow-hidden">
               {/* Chat Header */}
               <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 backdrop-blur-sm">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                       <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-400/20">
                          <GraduationCapIcon className="w-6 h-6 text-white" />
                       </div>
                       <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div>
                       <h3 className="text-lg font-black text-slate-900 leading-none">AI Study Tutor</h3>
                       <p className="text-[10px] text-slate-400 mt-1 font-bold uppercase tracking-widest">Ask me anything about {selectedSubject?.name || 'any subject'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                     <button className="p-3 hover:bg-slate-200 rounded-xl transition-colors border border-transparent hover:border-slate-300">
                        <PaperclipIcon className="w-4 h-4 text-slate-600" />
                     </button>
                     <button className="p-3 hover:bg-slate-200 rounded-xl transition-colors border border-transparent hover:border-slate-300">
                        <SearchIcon className="w-4 h-4 text-slate-600" />
                     </button>
                  </div>
               </div>

               {/* Interaction Area */}
               <div className="flex-grow p-8 overflow-y-auto space-y-8 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]">
                  {messages.map((msg, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] p-6 rounded-3xl text-sm font-medium leading-relaxed ${
                        msg.role === 'user' 
                        ? 'bg-slate-900 text-white rounded-tr-none shadow-xl shadow-slate-900/10' 
                        : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm'
                      }`}>
                         {msg.content}
                      </div>
                    </motion.div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                       <div className="bg-slate-50 p-4 rounded-3xl flex gap-1">
                          {[0, 1, 2].map(i => (
                            <motion.div 
                              key={i}
                              animate={{ y: [0, -4, 0] }}
                              transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                              className="w-1.5 h-1.5 bg-slate-300 rounded-full"
                            />
                          ))}
                       </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
               </div>

               {/* Input Area */}
               <div className="p-8 border-t border-slate-100 bg-white">
                  <div className="relative group">
                     <input 
                       value={input}
                       onChange={(e) => setInput(e.target.value)}
                       onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                       placeholder="Paste your homework question or explain what you're stuck on..."
                       className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-6 pl-8 pr-20 text-sm font-bold text-slate-700 placeholder:text-slate-300 transition-all focus:border-amber-400/50 outline-none"
                     />
                     <button 
                       onClick={handleSend}
                       className="absolute right-3 top-3 bottom-3 aspect-square bg-amber-400 rounded-2xl flex items-center justify-center hover:bg-amber-500 transition-all shadow-lg shadow-amber-400/20 group-hover:scale-105"
                     >
                        <SendIcon className="w-5 h-5 text-white" />
                     </button>
                  </div>
                  <div className="mt-6 flex items-center justify-center gap-8">
                     <div className="flex items-center gap-2">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Step-by-Step Help</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Instant Explanations</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Essay Refinement</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Sidebar Tools */}
          <div className="lg:col-span-4 space-y-8">
            {/* Subject Selector */}
            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 shadow-lg shadow-slate-200/40">
               <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">CHOOSE SUBJECT</h3>
               <div className="space-y-4">
                  {subjects.map((sub) => (
                    <button 
                      key={sub.id}
                      onClick={() => setSelectedSubject(sub)}
                      className={`w-full p-6 rounded-3xl border transition-all flex items-center gap-5 text-left group ${
                        selectedSubject?.id === sub.id 
                        ? 'bg-slate-900 border-slate-900 shadow-xl shadow-slate-900/20 scale-[1.02]' 
                        : 'bg-slate-50 border-slate-100 hover:bg-slate-100 hover:border-slate-200'
                      }`}
                    >
                       <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                         selectedSubject?.id === sub.id ? 'bg-white/10' : 'bg-white'
                       }`}>
                          <sub.icon className={`w-6 h-6 ${selectedSubject?.id === sub.id ? 'text-white' : sub.color}`} />
                       </div>
                       <div>
                          <div className={`text-xs font-black uppercase tracking-tight ${selectedSubject?.id === sub.id ? 'text-white' : 'text-slate-900'}`}>
                             {sub.name}
                          </div>
                          <div className={`text-[9px] font-bold mt-1 max-w-[150px] line-clamp-1 ${selectedSubject?.id === sub.id ? 'text-slate-400' : 'text-slate-400'}`}>
                             {sub.description}
                          </div>
                       </div>
                    </button>
                  ))}
               </div>
            </div>

            {/* AI Insights Card */}
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-indigo-600/20">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                  <SparklesIcon className="w-24 h-24 rotate-12 transition-transform group-hover:scale-110" />
               </div>
               <h4 className="text-xl font-black italic tracking-tighter uppercase mb-2">Smart Insights</h4>
               <p className="text-[10px] text-indigo-100 font-bold leading-relaxed uppercase tracking-widest mb-8 opacity-80">Personalized study track for your current goals.</p>
               
               <div className="space-y-6">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
                     <div className="flex justify-between items-end mb-3">
                        <span className="text-[8px] font-black uppercase">Weekly Progress</span>
                        <span className="text-sm font-black italic">85%</span>
                     </div>
                     <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '85%' }}
                          className="h-full bg-white shadow-[0_0_10px_white]"
                        />
                     </div>
                  </div>
                  
                  <div className="flex gap-4">
                     <button className="flex-grow py-4 bg-white text-indigo-600 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-xl shadow-indigo-900/20">
                        View Analytics
                     </button>
                  </div>
               </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-amber-50 border border-amber-100 rounded-[2.5rem] p-10">
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-amber-400 rounded-xl flex items-center justify-center">
                     <LightbulbIcon className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-[10px] font-black text-amber-800 uppercase tracking-widest">Study Tip</h3>
               </div>
               <p className="text-xs font-bold text-amber-900/60 italic leading-relaxed">
                 "Try the Pomodoro technique: study for 25 minutes, then take a 5-minute break. This keeps your mind fresh and alert for AI tutoring!"
               </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="mt-32 pt-12 border-t border-slate-200 flex flex-col items-center gap-8">
         <div className="flex items-center gap-6 opacity-30">
            <div className="flex items-center gap-2">
               <span className="text-xl">🎓</span>
               <span className="text-[10px] font-black uppercase tracking-[0.5em]">Study Engine v2.4</span>
            </div>
            <div className="h-4 w-px bg-slate-200"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em]">Trusted by 1M+ Students</span>
         </div>
      </footer>
    </div>
  );
};
