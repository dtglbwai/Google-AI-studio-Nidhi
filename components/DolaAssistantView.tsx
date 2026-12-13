
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, CalendarIcon, ClockIcon, 
  MessageSquareIcon, MicIcon, PlusIcon, 
  BellIcon, SendIcon, CheckCircleIcon,
  UserPlusIcon, MoreHorizontalIcon
} from './icons';

interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  date: string;
  type: 'work' | 'personal' | 'social';
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  eventCreated?: CalendarEvent;
}

export const DolaAssistantView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: "Hello! I'm Dola, your AI calendar assistant. You can send me a message, voice note, or even a photo of an invite to schedule your events. What's on your mind?",
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: 'e1', title: 'Marketing Sync', time: '10:00 AM', date: '2026-06-20', type: 'work' },
    { id: 'e2', title: 'Dinner with Mom', time: '07:30 PM', date: '2026-06-20', type: 'social' }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulated AI Processing
    setTimeout(() => {
      let responseContent = "Got it! I've added that to your calendar.";
      let newEvent: CalendarEvent | undefined;

      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('lunch') || lowerInput.includes('meeting') || lowerInput.includes('dinner') || lowerInput.includes('party')) {
        newEvent = {
          id: Math.random().toString(36).substr(2, 9),
          title: input.length > 20 ? input.substring(0, 20) + '...' : input,
          time: '12:00 PM', // Mock time extraction
          date: '2026-06-21', // Mock date extraction
          type: lowerInput.includes('meeting') ? 'work' : 'social'
        };
        setEvents(prev => [...prev, newEvent!]);
        responseContent = `I've scheduled "${newEvent.title}" for you on June 21st at 12:00 PM. I'll remind you 15 minutes before!`;
      } else {
        responseContent = "I'm not sure if that's an event. Could you specify the date and time? For example: 'Lunch with Sarah at 1 PM tomorrow'.";
      }

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date(),
        eventCreated: newEvent
      };

      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-50 rounded-full transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5 text-slate-500" />
          </button>
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <CalendarIcon className="w-6 h-6 text-white" />
             </div>
             <div>
                <h1 className="text-lg font-black tracking-tight leading-none uppercase">DOLA AI</h1>
                <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mt-1">Calendar Assistant</p>
             </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
              <UserPlusIcon className="w-5 h-5" />
           </button>
           <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
              <SettingsIcon className="w-5 h-5" />
           </button>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        {/* Main Chat Area */}
        <div className="flex-grow flex flex-col bg-slate-50/50">
           <div className="flex-grow overflow-y-auto p-6 space-y-6">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                       <div className={`p-4 rounded-2xl text-sm font-medium shadow-sm ${
                         msg.role === 'user' 
                         ? 'bg-indigo-600 text-white rounded-tr-none' 
                         : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                       }`}>
                          {msg.content}
                          
                          {msg.eventCreated && (
                            <div className="mt-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center gap-3">
                               <div className="p-2 bg-white rounded-lg">
                                  <CalendarIcon className="w-4 h-4 text-indigo-600" />
                               </div>
                               <div>
                                  <div className="text-[10px] font-black text-indigo-900 uppercase tracking-tight">{msg.eventCreated.title}</div>
                                  <div className="text-[9px] font-bold text-indigo-500">{msg.eventCreated.date} at {msg.eventCreated.time}</div>
                               </div>
                            </div>
                          )}
                       </div>
                       <span className="text-[9px] font-bold text-slate-400 mt-2 px-1">
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                       </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 p-4 rounded-2xl flex gap-1 shadow-sm">
                    {[0, 1, 2].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                        className="w-1.5 h-1.5 bg-indigo-200 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
           </div>

           {/* Input Bar */}
           <div className="p-6 bg-white border-t border-slate-100">
              <div className="max-w-4xl mx-auto relative group">
                 <div className="flex items-center gap-3 bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-2 focus-within:border-indigo-600/50 transition-all">
                    <button className="p-2 hover:bg-slate-200 rounded-xl text-slate-400 transition-colors">
                       <PlusIcon className="w-5 h-5" />
                    </button>
                    <input 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Talk to Dola... (e.g., 'Lunch at 1pm tomorrow')"
                      className="flex-grow bg-transparent border-none outline-none text-sm font-bold text-slate-700 placeholder:text-slate-400 py-3"
                    />
                    <button className="p-2 hover:bg-slate-200 rounded-xl text-indigo-600 transition-colors">
                       <MicIcon className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={handleSend}
                      disabled={!input.trim()}
                      className={`p-2 rounded-xl transition-all ${input.trim() ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-300'}`}
                    >
                       <SendIcon className="w-5 h-5" />
                    </button>
                 </div>
              </div>
           </div>
        </div>

        {/* Sidebar Calendar Preview */}
        <div className="hidden lg:flex w-80 border-l border-slate-100 flex-col bg-white">
           <div className="p-6 border-b border-slate-100">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center justify-between">
                 UPCOMING EVENTS
                 <span className="text-[10px] bg-slate-50 px-2 py-1 rounded text-slate-500">JUNE 2026</span>
              </h2>
              <div className="space-y-4">
                 {events.map((event) => (
                   <div key={event.id} className="group p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-white transition-all">
                      <div className="flex items-start justify-between mb-2">
                         <div className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tight ${
                           event.type === 'work' ? 'bg-blue-100 text-blue-700' : 
                           event.type === 'social' ? 'bg-purple-100 text-purple-700' : 
                           'bg-orange-100 text-orange-700'
                         }`}>
                            {event.type}
                         </div>
                         <button className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-500 transition-all">
                            <TrashIcon className="w-3.5 h-3.5" />
                         </button>
                      </div>
                      <h4 className="text-sm font-black text-slate-900 tracking-tight mb-1">{event.title}</h4>
                      <div className="flex items-center gap-3 text-slate-400">
                         <div className="flex items-center gap-1.5">
                            <ClockIcon className="w-3 h-3" />
                            <span className="text-[10px] font-bold">{event.time}</span>
                         </div>
                         <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                         <div className="text-[10px] font-bold">Jun 20</div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           
           <div className="p-6 flex-grow flex flex-col justify-end">
              <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-6 text-white relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10">
                    <BellIcon className="w-16 h-16 rotate-12 transition-transform group-hover:scale-110" />
                 </div>
                 <h3 className="text-sm font-black uppercase tracking-tighter mb-2">Pro Tips</h3>
                 <p className="text-[10px] font-bold text-indigo-100 leading-relaxed mb-4">You can sync your Google, Apple, and Outlook calendars with Dola.</p>
                 <button className="w-full py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                    Sync Calendars
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
);

const SettingsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
