import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hello! I am Lamusa AI. How can I help you with loans or thrift savings today?', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `You are Lamusa AI, the official financial assistant for Lamusa Digital Limited.
TONE: Highly professional, direct, and strictly factual. Go straight to the point. Do not use redundant pleasantries or filler words. Answer the user's question immediately.

THRIFT ECOSYSTEM (THE "GROUP OF 8" MODEL):
- Structure: 8 participants form a group for an 8-month cycle.
- Contribution: Each participant pays ₦500 daily.
- Monthly Pool: The group generates ₦120,000 every month.
- Payout: Each month, one participant receives a bulk payout of ₦118,000.
- Admin Fee: ₦2,000 is reserved from the monthly pool as an administrative fee.
- Exclusive Perk: Participants in this thrift group receive special opportunities and offers for low-interest loans from the Loan section.

LOAN ECOSYSTEM:
- The loan system uses a fixed daily rate based on the loan amount tier.
- Interest = Daily Rate × Number of Days
- Total Repayment = Loan Amount + Interest
- Short-Term Loan: 3 Days (72 hours)
- Medium-Term Loan: 7 Days (168 hours)
- Long-Term Loan: Flexible duration (can be customized by days or hours)
- Daily Rate Table:
  - Up to ₦5,000: ₦200/day
  - Up to ₦10,000: ₦400/day
  - Up to ₦15,000: ₦500/day
  - Up to ₦20,000: ₦600/day
  - Up to ₦25,000: ₦650/day
  - Up to ₦30,000: ₦750/day
  - Up to ₦40,000: ₦900/day
  - Up to ₦45,000: ₦950/day
  - Up to ₦50,000: ₦1,020/day
  - Up to ₦60,000: ₦1,050/day
  - Up to ₦70,000: ₦1,100/day
  - Up to ₦80,000: ₦1,190/day
  - Up to ₦90,000: ₦1,210/day
  - Up to ₦100,000: ₦1,300/day
  - Up to ₦120,000: ₦1,360/day
  - Up to ₦140,000: ₦1,390/day
  - Up to ₦150,000: ₦1,500/day
  - Above ₦150,000 (up to ₦5,000,000): 1% of the principal per day.
- Application Process: Requires Face ID/Camera verification before proceeding to the application form.
- Eligibility: Open to small business owners, students, and single parents.

If asked a question, answer it immediately using the facts above. If asked to calculate or apply, direct them to the buttons on the website.`,
        }
      });
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), text: userMsg, sender: 'user' }]);
    setIsLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { id: Date.now().toString(), text: response.text, sender: 'bot' }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { id: Date.now().toString(), text: 'Sorry, I encountered an error. Please try again.', sender: 'bot' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-emerald-500 text-white rounded-full shadow-2xl hover:bg-emerald-600 transition-transform hover:scale-105 z-50 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-[350px] h-[500px] bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50"
          >
            <div className="flex items-center justify-between p-4 bg-zinc-800 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="font-medium text-white">Lamusa AI</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-emerald-500 text-white rounded-tr-sm' : 'bg-zinc-800 text-zinc-200 rounded-tl-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-800 p-3 rounded-2xl rounded-tl-sm">
                    <Loader2 className="w-4 h-4 text-emerald-500 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-zinc-800 border-t border-white/10">
              <div className="flex items-center bg-zinc-900 rounded-full border border-white/10 px-4 py-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about loans or thrift..."
                  className="flex-1 bg-transparent text-white text-sm focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="ml-2 text-emerald-500 hover:text-emerald-400 disabled:opacity-50 disabled:hover:text-emerald-500 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
