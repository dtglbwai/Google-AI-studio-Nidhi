import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, CalendarIcon, ClockIcon,
  MicIcon, PlusIcon, BellIcon, SendIcon,
  Trash2Icon, DownloadIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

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
  timestamp: string;
  eventCreated?: CalendarEvent;
}

const DEFAULT_EVENTS: CalendarEvent[] = [
  { id: 'e1', title: 'Marketing Sync', time: '10:00 AM', date: new Date().toISOString().slice(0, 10), type: 'work' },
  { id: 'e2', title: 'Family Dinner', time: '07:30 PM', date: new Date().toISOString().slice(0, 10), type: 'social' },
];

export const DolaAssistantView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content:
        "Namaste! I'm Dola, your AI Calendar Assistant. Tell me something like 'Schedule Design Review on Friday at 3 PM' and I will extract the event, update your calendar, and export `.ics` invites.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualDate, setManualDate] = useState(new Date().toISOString().slice(0, 10));
  const [manualTime, setManualTime] = useState('11:00 AM');
  const [manualType, setManualType] = useState<CalendarEvent['type']>('work');
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const saved = localStorage.getItem('dola_calendar_events_v1');
      return saved ? JSON.parse(saved) : DEFAULT_EVENTS;
    } catch {
      return DEFAULT_EVENTS;
    }
  });
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('dola_calendar_events_v1', JSON.stringify(events));
    } catch {
      // ignore
    }
  }, [events]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const todayIso = new Date().toISOString().slice(0, 10);
      const res = await generateContent(
        `Today's date is ${todayIso}. Existing events: ${JSON.stringify(events)}.\n\nUser message: "${text}"\n\nReturn strictly valid JSON (no markdown fences) with schema:\n{\n  "reply": "helpful natural reply",\n  "createEvent": { "title": string, "date": "YYYY-MM-DD", "time": string, "type": "work" | "personal" | "social" } | null\n}`,
        [],
        {
          model: GEMINI_MODEL_FLASH,
          temperature: 0.2,
          maxOutputTokens: 600,
          systemInstruction:
            'You are Dola AI Calendar Assistant. Parse scheduling intent accurately into JSON. If the user wants to schedule something, populate createEvent; otherwise set createEvent to null and answer concisely.',
        }
      );

      let replyText = res.text || 'Processed.';
      let newEvent: CalendarEvent | undefined;
      try {
        const cleaned = replyText.replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(cleaned);
        if (parsed.reply) replyText = parsed.reply;
        if (parsed.createEvent && parsed.createEvent.title) {
          newEvent = {
            id: `evt-${Date.now()}`,
            title: String(parsed.createEvent.title),
            date: String(parsed.createEvent.date || todayIso),
            time: String(parsed.createEvent.time || '12:00 PM'),
            type: ['work', 'personal', 'social'].includes(parsed.createEvent.type)
              ? parsed.createEvent.type
              : 'work',
          };
          setEvents((prev) => [...prev, newEvent!]);
        }
      } catch {
        // Fallback if model returned plain conversational text
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-ai`,
          role: 'assistant',
          content: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          eventCreated: newEvent,
        },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: 'assistant',
          content: err?.message || 'Unable to contact calendar AI.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-sys`,
          role: 'assistant',
          content: 'Voice recognition is not supported in this browser; please type your schedule request.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      return;
    }
    const recognition = new SpeechRec();
    recognition.lang = 'en-IN';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) setInput(transcript);
    };
    recognition.start();
  };

  const handleExportIcs = () => {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Bharatcloudai//Dola Calendar//EN'];
    events.forEach((ev) => {
      const yyyymmdd = ev.date.replace(/-/g, '') || '20260620';
      lines.push(
        'BEGIN:VEVENT',
        `UID:${ev.id}@bharatcloudai.in`,
        `DTSTART;VALUE=DATE:${yyyymmdd}`,
        `SUMMARY:${ev.title} (${ev.time})`,
        `CATEGORIES:${ev.type.toUpperCase()}`,
        'END:VEVENT'
      );
    });
    lines.push('END:VCALENDAR');
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dola-schedule.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle.trim()) return;
    setEvents((prev) => [
      ...prev,
      {
        id: `evt-${Date.now()}`,
        title: manualTitle.trim(),
        date: manualDate,
        time: manualTime,
        type: manualType,
      },
    ]);
    setManualTitle('');
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col h-screen overflow-hidden">
      <header className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white z-10">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
            <ArrowLeftIcon className="w-5 h-5 text-slate-500" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <CalendarIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight leading-none uppercase">DOLA AI</h1>
              <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mt-1">
                Smart Calendar & Scheduling Assistant
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-bold hover:bg-indigo-100 flex items-center gap-1.5"
          >
            <PlusIcon className="w-4 h-4" /> Add Event
          </button>
          <button
            onClick={handleExportIcs}
            className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 flex items-center gap-1.5"
          >
            <DownloadIcon className="w-4 h-4" /> Export .ICS
          </button>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        <div className="flex-grow flex flex-col bg-slate-50/50">
          <div className="flex-grow overflow-y-auto p-6 space-y-5">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`p-4 rounded-2xl text-sm font-medium shadow-sm ${
                        msg.role === 'user'
                          ? 'bg-indigo-600 text-white rounded-tr-none'
                          : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                      }`}
                    >
                      {msg.content}
                      {msg.eventCreated && (
                        <div className="mt-3 p-3 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center gap-3">
                          <CalendarIcon className="w-4 h-4 text-indigo-600" />
                          <div>
                            <div className="text-[11px] font-black text-indigo-900 uppercase">{msg.eventCreated.title}</div>
                            <div className="text-[10px] font-bold text-indigo-500">
                              {msg.eventCreated.date} at {msg.eventCreated.time}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <span className="text-[9px] font-bold text-slate-400 mt-1 px-1">{msg.timestamp}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isTyping && <div className="text-xs font-bold text-indigo-500">Dola is scheduling...</div>}
            <div ref={chatEndRef} />
          </div>

          <div className="p-5 bg-white border-t border-slate-100">
            <div className="max-w-4xl mx-auto flex items-center gap-3 bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-2 focus-within:border-indigo-600/50">
              <button onClick={() => setShowAddModal(true)} className="p-2 hover:bg-slate-200 rounded-xl text-slate-500">
                <PlusIcon className="w-5 h-5" />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Talk to Dola... (e.g., 'Book Product Demo next Monday at 2:30 PM')"
                className="flex-grow bg-transparent border-none outline-none text-sm font-bold text-slate-700 py-2.5"
              />
              <button
                onClick={handleVoiceInput}
                className={`p-2 rounded-xl transition-colors ${isListening ? 'bg-rose-100 text-rose-600 animate-pulse' : 'hover:bg-slate-200 text-indigo-600'}`}
                title="Voice Dictation"
              >
                <MicIcon className="w-5 h-5" />
              </button>
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className={`p-2.5 rounded-xl transition-all ${input.trim() ? 'bg-indigo-600 text-white shadow' : 'text-slate-300'}`}
              >
                <SendIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex w-80 border-l border-slate-100 flex-col bg-white overflow-y-auto">
          <div className="p-6 border-b border-slate-100 flex-grow">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-5 flex items-center justify-between">
              UPCOMING EVENTS ({events.length})
            </h2>
            <div className="space-y-3">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="group p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-white transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${
                        event.type === 'work'
                          ? 'bg-blue-100 text-blue-700'
                          : event.type === 'social'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {event.type}
                    </span>
                    <button
                      onClick={() => setEvents((prev) => prev.filter((e) => e.id !== event.id))}
                      className="opacity-60 hover:opacity-100 p-1 hover:text-rose-600 transition-all"
                      title="Delete event"
                    >
                      <Trash2Icon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h4 className="text-sm font-black text-slate-900 mb-1">{event.title}</h4>
                  <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold">
                    <ClockIcon className="w-3 h-3" />
                    <span>{event.time}</span>
                    <span>•</span>
                    <span>{event.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6">
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-5 text-white">
              <div className="flex items-center gap-2 mb-2">
                <BellIcon className="w-4 h-4" />
                <h3 className="text-xs font-black uppercase">Calendar Sync</h3>
              </div>
              <p className="text-[11px] text-indigo-100 mb-4">
                Download your events as a standard .ICS file for Google, Apple, or Outlook Calendar.
              </p>
              <button
                onClick={handleExportIcs}
                className="w-full py-2.5 bg-white/15 hover:bg-white/25 rounded-xl text-[10px] font-black uppercase tracking-widest"
              >
                Download .ICS Feed
              </button>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setShowAddModal(false)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleManualAdd}
            className="bg-white rounded-3xl p-6 w-full max-w-md space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-black uppercase">Add Calendar Event</h3>
            <input
              type="text"
              required
              placeholder="Event title"
              value={manualTitle}
              onChange={(e) => setManualTitle(e.target.value)}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={manualDate}
                onChange={(e) => setManualDate(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
              />
              <input
                type="text"
                value={manualTime}
                onChange={(e) => setManualTime(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
              />
            </div>
            <select
              value={manualType}
              onChange={(e) => setManualType(e.target.value as CalendarEvent['type'])}
              className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
            >
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="social">Social</option>
            </select>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 bg-slate-100 rounded-xl text-xs font-bold">
                Cancel
              </button>
              <button type="submit" className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold">
                Save Event
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
