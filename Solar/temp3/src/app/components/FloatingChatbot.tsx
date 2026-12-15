import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Bot, Zap, ArrowRight } from 'lucide-react';

interface Message {
    type: 'bot' | 'user';
    text: string;
    time: Date;
    link?: string;
}

export const FloatingChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { type: 'bot', text: 'Namaste! 🙏 Welcome to Kriish Solar Energy PVT. LTD. How can I help you today?', time: new Date() }
    ]);
    const [inputValue, setInputValue] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage: Message = { type: 'user', text: inputValue, time: new Date() };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');

        setTimeout(() => {
            const botMessage: Message = {
                type: 'bot',
                text: "Thank you for reaching out! Our expert team is currently analyzing your request. Would you like to check our Power Calculator in the meantime?",
                time: new Date(),
                link: '/products#calculator'
            };
            setMessages(prev => [...prev, botMessage]);
        }, 1000);
    };

    return (
        <>
            {/* Floating Bubble */}
            <motion.button
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-gray-950 text-white rounded-full shadow-2xl flex items-center justify-center border-4 border-white overflow-hidden group"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-solar-yellow to-solar-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ opacity: 0, rotate: 90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: -90 }}
                            className="relative z-10"
                        >
                            <X className="w-8 h-8" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="open"
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                            className="relative z-10"
                        >
                            <MessageSquare className="w-8 h-8" />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Ping Animation */}
                {!isOpen && (
                    <span className="absolute top-0 right-0 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-solar-yellow opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-solar-yellow"></span>
                    </span>
                )}
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="fixed bottom-28 right-8 z-[100] w-[400px] h-[600px] bg-white rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="bg-gray-950 p-6 flex items-center gap-4 border-b border-white/5">
                            <div className="w-12 h-12 bg-solar-yellow rounded-2xl flex items-center justify-center relative">
                                <Bot className="w-7 h-7 text-gray-950" />
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-gray-950 rounded-full" />
                            </div>
                            <div>
                                <h3 className="text-white font-black tracking-tight">Solar Consultant</h3>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Always Active</span>
                                </div>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div
                            ref={scrollRef}
                            className="flex-grow p-6 overflow-y-auto bg-gray-50/50 space-y-6 scroll-smooth"
                        >
                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: msg.type === 'bot' ? -10 : 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`flex ${msg.type === 'bot' ? 'justify-start' : 'justify-end'}`}
                                >
                                    <div className={`max-w-[80%] flex flex-col ${msg.type === 'bot' ? 'items-start' : 'items-end'}`}>
                                        <div className={`p-4 rounded-3xl text-sm font-medium leading-relaxed ${msg.type === 'bot'
                                            ? 'bg-white text-gray-950 border border-gray-100 rounded-tl-none shadow-sm'
                                            : 'bg-gray-900 text-white rounded-tr-none'
                                            }`}>
                                            {msg.text}
                                            {msg.link && (
                                                <a
                                                    href={msg.link}
                                                    onClick={() => setIsOpen(false)}
                                                    className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-solar-yellow/10 text-solar-orange font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-solar-yellow transition-all"
                                                >
                                                    <Zap className="w-3 h-3" />
                                                    Power Calculator
                                                </a>
                                            )}
                                        </div>
                                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-2 px-1">
                                            {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-6 bg-white border-t border-gray-100">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your question..."
                                    className="w-full bg-gray-50 px-6 py-4 rounded-2xl border border-gray-100 outline-none focus:border-solar-yellow transition-all font-medium text-sm pr-16"
                                />
                                <button
                                    onClick={handleSend}
                                    className="absolute right-2 w-12 h-12 bg-gray-950 text-white rounded-xl flex items-center justify-center hover:bg-solar-orange transition-all active:scale-95 shadow-lg"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
