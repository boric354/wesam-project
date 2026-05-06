/**
 * MVC MAPPING - Messages Page
 * Route: /messages (GET/POST)
 * Controller: MessageController@index, MessageController@send
 * Model: Conversation[] + Message[]
 * View: Messages.tsx — Direct messaging between student and company
 */

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Search, Building2, CheckCheck, Clock, Paperclip } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  time: string;
  read: boolean;
}

interface Conversation {
  id: string;
  name: string;
  taskTitle: string;
  taskTitleAr: string;
  lastMessage: string;
  lastMessageAr: string;
  time: string;
  unread: number;
  type: 'company' | 'student';
  messages: Message[];
}

const CONVERSATIONS: Conversation[] = [
  {
    id: 'c1', name: 'TechVision Saudi', type: 'company',
    taskTitle: 'Build React Dashboard', taskTitleAr: 'بناء لوحة تحكم React',
    lastMessage: 'Can you share your portfolio link?', lastMessageAr: 'هل يمكنك مشاركة رابط محفظتك؟',
    time: '2m ago', unread: 2,
    messages: [
      { id: 'm1', text: 'Hello Ahmed, we reviewed your application.', sender: 'other', time: '10:00 AM', read: true },
      { id: 'm2', text: 'Your experience looks great for this project.', sender: 'other', time: '10:01 AM', read: true },
      { id: 'm3', text: 'Thank you! I am very interested in this project.', sender: 'me', time: '10:15 AM', read: true },
      { id: 'm4', text: 'Can you share your portfolio link so we can review your previous work?', sender: 'other', time: '10:30 AM', read: false },
      { id: 'm5', text: 'Also, what is your availability for a quick call this week?', sender: 'other', time: '10:31 AM', read: false },
    ],
  },
  {
    id: 'c2', name: 'Green Energy KSA', type: 'company',
    taskTitle: 'Dashboard Design', taskTitleAr: 'تصميم لوحة التحكم',
    lastMessage: 'The design looks perfect!', lastMessageAr: 'التصميم يبدو رائعاً!',
    time: '1h ago', unread: 0,
    messages: [
      { id: 'm1', text: 'Hi! We have reviewed your dashboard design submission.', sender: 'other', time: '9:00 AM', read: true },
      { id: 'm2', text: 'The design looks perfect! We will approve it today.', sender: 'other', time: '9:05 AM', read: true },
      { id: 'm3', text: 'That is great news! Thank you for the quick review.', sender: 'me', time: '9:20 AM', read: true },
    ],
  },
  {
    id: 'c3', name: 'FinTech Arabia', type: 'company',
    taskTitle: 'API Integration Testing', taskTitleAr: 'اختبار تكامل API',
    lastMessage: 'Please check the test cases document.', lastMessageAr: 'يرجى مراجعة مستند حالات الاختبار.',
    time: 'Yesterday', unread: 1,
    messages: [
      { id: 'm1', text: 'Welcome to the project! Please check the test cases document I sent.', sender: 'other', time: 'Yesterday 3:00 PM', read: false },
      { id: 'm2', text: 'I have reviewed the requirements and can start immediately.', sender: 'me', time: 'Yesterday 3:30 PM', read: true },
    ],
  },
];

export default function Messages() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const ar = language === 'ar';

  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS);
  const [activeConvId, setActiveConvId] = useState(CONVERSATIONS[0].id);
  const [search, setSearch] = useState('');
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find(c => c.id === activeConvId)!;
  const filtered = conversations.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (ar ? c.taskTitleAr : c.taskTitle).toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    // Mark messages as read when opening conversation
    setConversations(prev => prev.map(c =>
      c.id === activeConvId ? { ...c, unread: 0, messages: c.messages.map(m => ({ ...m, read: true })) } : c
    ));
  }, [activeConvId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages.length]);

  const handleSend = async () => {
    if (!inputText.trim()) return;
    setSending(true);
    const newMsg: Message = {
      id: `new-${Date.now()}`, text: inputText, sender: 'me',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), read: false,
    };
    setConversations(prev => prev.map(c =>
      c.id === activeConvId
        ? { ...c, messages: [...c.messages, newMsg], lastMessage: inputText, lastMessageAr: inputText, time: 'Now' }
        : c
    ));
    setInputText('');
    await new Promise(r => setTimeout(r, 400));
    setSending(false);
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" />

      <div className="container py-4 flex-fill d-flex flex-column" style={{ maxWidth: '1100px' }}>
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-3">
          <h1 className="h4 fw-bold mb-1 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <MessageSquare style={{ width: '22px', height: '22px', color: 'var(--wesam-blue)' }} />
            {ar ? 'الرسائل' : 'Messages'}
          </h1>
          <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
            {ar ? 'تواصل مباشر مع الشركات والطلاب في سياق المهمة' : 'Direct communication with companies and students in task context'}
          </p>
        </motion.div>

        <div className="card border shadow-sm overflow-hidden flex-fill" style={{ borderColor: 'var(--border)', borderRadius: '1rem', minHeight: '500px' }}>
          <div className="row g-0 h-100" style={{ minHeight: '500px' }}>
            {/* Sidebar */}
            <div className="col-lg-4 border-end d-flex flex-column" style={{ borderColor: 'var(--border)' }}>
              {/* Search */}
              <div className="p-3 border-bottom" style={{ borderColor: 'var(--border)' }}>
                <div className="position-relative">
                  <Search style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', width: '14px', color: 'var(--muted-foreground)' }} />
                  <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                    className="form-control form-control-sm ps-4" placeholder={ar ? 'بحث...' : 'Search...'}
                    style={{ borderColor: 'var(--border)', borderRadius: '0.5rem', backgroundColor: 'var(--wesam-bg)' }} />
                </div>
              </div>

              {/* Conversation List */}
              <div className="overflow-auto flex-fill">
                {filtered.map(conv => (
                  <button key={conv.id} onClick={() => setActiveConvId(conv.id)}
                    className="w-100 text-start border-0 bg-transparent p-3 border-bottom"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: activeConvId === conv.id ? '#EFF6FF' : 'transparent',
                      cursor: 'pointer', transition: 'background-color 0.15s',
                    }}>
                    <div className="d-flex align-items-start gap-3">
                      <div className="d-flex align-items-center justify-content-center rounded flex-shrink-0"
                        style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', color: 'white', fontWeight: 700, fontSize: '1.1rem' }}>
                        {conv.name.charAt(0)}
                      </div>
                      <div className="flex-fill overflow-hidden">
                        <div className="d-flex align-items-center justify-content-between mb-1">
                          <span className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{conv.name}</span>
                          <div className="d-flex align-items-center gap-1">
                            <span style={{ fontSize: '0.65rem', color: 'var(--muted-foreground)' }}>{conv.time}</span>
                            {conv.unread > 0 && (
                              <span className="badge rounded-pill" style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', fontSize: '0.65rem' }}>
                                {conv.unread}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="small text-truncate" style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem' }}>
                          {ar ? conv.taskTitleAr : conv.taskTitle}
                        </div>
                        <div className="small text-truncate" style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem', fontWeight: conv.unread > 0 ? 600 : 400 }}>
                          {ar ? conv.lastMessageAr : conv.lastMessage}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="col-lg-8 d-flex flex-column" style={{ backgroundColor: 'white' }}>
              {/* Chat Header */}
              <div className="p-3 border-bottom d-flex align-items-center gap-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                <div className="d-flex align-items-center justify-content-center rounded flex-shrink-0"
                  style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', color: 'white', fontWeight: 700 }}>
                  {activeConv.name.charAt(0)}
                </div>
                <div>
                  <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{activeConv.name}</div>
                  <div className="d-flex align-items-center gap-1" style={{ fontSize: '0.68rem', color: 'var(--wesam-green)' }}>
                    <div className="rounded-circle" style={{ width: '6px', height: '6px', backgroundColor: 'var(--wesam-green)' }} />
                    {ar ? 'متصل' : 'Online'} · {ar ? activeConv.taskTitleAr : activeConv.taskTitle}
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-fill overflow-auto p-3 d-flex flex-column gap-3" style={{ maxHeight: '400px' }}>
                {activeConv.messages.map((msg, i) => (
                  <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
                    className={`d-flex ${msg.sender === 'me' ? 'justify-content-end' : 'justify-content-start'}`}>
                    <div style={{ maxWidth: '75%' }}>
                      <div className="px-3 py-2 rounded-3"
                        style={{
                          backgroundColor: msg.sender === 'me' ? 'var(--wesam-blue)' : 'var(--wesam-bg)',
                          color: msg.sender === 'me' ? 'white' : 'var(--foreground)',
                          borderRadius: msg.sender === 'me' ? '1rem 1rem 0 1rem' : '1rem 1rem 1rem 0',
                          lineHeight: 1.5,
                          fontSize: '0.875rem',
                        }}>
                        {msg.text}
                      </div>
                      <div className={`d-flex align-items-center gap-1 mt-1 ${msg.sender === 'me' ? 'justify-content-end' : ''}`}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--muted-foreground)' }}>{msg.time}</span>
                        {msg.sender === 'me' && (
                          msg.read
                            ? <CheckCheck style={{ width: '12px', height: '12px', color: 'var(--wesam-blue)' }} />
                            : <Clock style={{ width: '11px', height: '11px', color: 'var(--muted-foreground)' }} />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div className="p-3 border-top" style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-center gap-2">
                  <button className="btn btn-link p-1" style={{ color: 'var(--muted-foreground)' }} title={ar ? 'مرفق' : 'Attachment'}>
                    <Paperclip style={{ width: '18px', height: '18px' }} />
                  </button>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                    placeholder={ar ? 'اكتب رسالتك...' : 'Type your message...'}
                    style={{ borderColor: 'var(--border)', borderRadius: '2rem', backgroundColor: 'var(--wesam-bg)', padding: '8px 16px' }}
                  />
                  <button onClick={handleSend} disabled={sending || !inputText.trim()}
                    className="btn d-flex align-items-center justify-content-center"
                    style={{ width: '38px', height: '38px', padding: 0, borderRadius: '50%', backgroundColor: inputText.trim() ? 'var(--wesam-blue)' : 'var(--border)', border: 'none', flexShrink: 0 }}>
                    {sending
                      ? <span className="spinner-border spinner-border-sm" style={{ color: 'white', width: '14px', height: '14px' }} />
                      : <Send style={{ width: '16px', height: '16px', color: inputText.trim() ? 'white' : 'var(--muted-foreground)' }} />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
