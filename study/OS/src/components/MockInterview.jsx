import React, { useState, useEffect, useRef } from 'react';
import { Send, Terminal, User, Play, AlertCircle, RefreshCw, Star } from 'lucide-react';

export default function MockInterview({ topic, onMockComplete }) {
  const [sessionStarted, setSessionStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [performanceLog, setPerformanceLog] = useState([]);
  const chatEndRef = useRef(null);

  // Pool of interview questions and evaluation criteria based on active topic
  const interviewQuestions = [
    {
      q: `What is the core purpose of ${topic.title}? Can you define it briefly?`,
      keywords: topic.id === 'intro' ? ['hardware', 'kernel', 'interface', 'user', 'resource'] :
                topic.id === 'processes' ? ['execution', 'pcb', 'address space', 'ram', 'isolate'] :
                topic.id === 'threads' ? ['lightweight', 'share', 'stack', 'concurrency', 'process'] :
                topic.id === 'scheduling' ? ['allocation', 'dispatcher', 'ready', 'select', 'cpu'] :
                topic.id === 'sync' ? ['race condition', 'critical section', 'atomic', 'mutex', 'semaphore'] :
                topic.id === 'deadlocks' ? ['block', 'waiting', 'cycle', 'resource', 'coffman'] :
                topic.id === 'memory' ? ['logical', 'physical', 'mmu', 'translate', 'page table'] :
                topic.id === 'virtualMem' ? ['demand paging', 'page fault', 'disk', 'swap', 'thrashing'] :
                topic.id === 'filesystems' ? ['inode', 'descriptor', 'block', 'organize', 'directory'] :
                topic.id === 'syscalls' ? ['mode switch', 'ring', 'trap', 'kernel', 'user'] :
                ['boot', 'kernel', 'init', 'systemd', 'monolithic'],
      advice: "Mention how the concept abstracts hardware resources to isolate processes."
    },
    {
      q: "Explain a key real-world trade-off or disadvantage associated with this concept.",
      keywords: topic.id === 'intro' ? ['overhead', 'panic', 'monolithic', 'microkernel'] :
                topic.id === 'processes' ? ['context switch', 'cache', 'tlb', 'overhead'] :
                topic.id === 'threads' ? ['protection', 'leak', 'corrupt', 'race condition'] :
                topic.id === 'scheduling' ? ['starvation', 'overhead', 'quantum', 'waiting'] :
                topic.id === 'sync' ? ['deadlock', 'busy wait', 'inversion', 'spinning'] :
                topic.id === 'deadlocks' ? ['overhead', 'underutilize', 'preemption', 'safety'] :
                topic.id === 'memory' ? ['fragmentation', 'page table', 'lookup', 'tlb'] :
                topic.id === 'virtualMem' ? ['page fault', 'latency', 'thrashing', 'disk'] :
                topic.id === 'filesystems' ? ['fragmentation', 'metadata', 'seek', 'corruption'] :
                topic.id === 'syscalls' ? ['latency', 'registers', 'mode switch', 'overhead'] :
                ['panic', 'security', 'monolithic', 'modules'],
      advice: "Mention context/mode switching latency, memory fragmentation, or thread safety issues."
    },
    {
      q: "If an interviewer asks: How is this handled under the hood in a production OS like Linux or Windows?",
      keywords: topic.id === 'intro' ? ['monolithic', 'hybrid', 'microkernel', 'mac', 'linux'] :
                topic.id === 'processes' ? ['task_struct', 'clone', 'pid', 'wait', 'fork'] :
                topic.id === 'threads' ? ['clone', 'nptl', 'scheduler', 'dispatcher'] :
                topic.id === 'scheduling' ? ['cfs', 'vruntime', 'red-black', 'priority'] :
                topic.id === 'sync' ? ['futex', 'userspace', 'mutex', 'semaphore'] :
                topic.id === 'deadlocks' ? ['ostrich', 'kill', 'mysql', 'ordering'] :
                topic.id === 'memory' ? ['huge pages', 'tlb', 'cfs', 'cr3'] :
                topic.id === 'virtualMem' ? ['swap', 'pagefile', 'active', 'inactive'] :
                topic.id === 'filesystems' ? ['ext4', 'ntfs', 'mft', 'vfs', 'journal'] :
                topic.id === 'syscalls' ? ['rax', 'sysenter', 'glibc', 'dll'] :
                ['systemd', 'grub', 'uefi', 'lkm', 'modules'],
      advice: "Mention concrete implementation features like Linux task_struct, CFS scheduler, or ext4 journaling."
    }
  ];

  useEffect(() => {
    if (sessionStarted) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages([
          {
            sender: 'interviewer',
            text: `Hello! I am your SDE Interviewer. Let's do a technical whiteboard mock session on "${topic.title}". Here is my first question: \n\n${interviewQuestions[0].q}`
          }
        ]);
        setIsTyping(false);
      }, 1000);
    }
  }, [sessionStarted]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleStart = () => {
    setSessionStarted(true);
    setCurrentStep(0);
    setPerformanceLog([]);
  };

  const handleSend = () => {
    if (!inputVal.trim() || isTyping) return;

    const userMsg = inputVal.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputVal('');
    setIsTyping(true);

    // Evaluate user's answer
    setTimeout(() => {
      const evaluation = evaluateAnswer(userMsg, interviewQuestions[currentStep]);
      setPerformanceLog((prev) => [...prev, evaluation]);

      let followUpText = '';
      const nextStep = currentStep + 1;

      if (nextStep < interviewQuestions.length) {
        followUpText = `Interviewer: ${evaluation.feedback} \n\nLet's follow up: ${interviewQuestions[nextStep].q}`;
        setMessages((prev) => [
          ...prev,
          { sender: 'interviewer', text: followUpText }
        ]);
        setCurrentStep(nextStep);
      } else {
        // Mock finished
        const allGrades = [...performanceLog, evaluation];
        const strongHires = allGrades.filter(g => g.grade === 'Strong Hire').length;
        const finalGrade = strongHires >= 2 ? 'Strong Hire' : strongHires === 1 ? 'Lean Hire' : 'No Hire';

        followUpText = `Thank you for completing this mock interview. Here is my evaluation:\n\n* **Assessed Topic**: ${topic.title}\n* **Final SDE Rating**: ${finalGrade.toUpperCase()}\n\nRecommendation: ${
          finalGrade === 'Strong Hire' ? 'Excellent! You demonstrated solid depth on core components.' :
          finalGrade === 'Lean Hire' ? 'Good effort, but check common traps to flesh out detail.' :
          'Revise the analogies, code examples, and re-try to secure standard terms.'
        }`;

        setMessages((prev) => [
          ...prev,
          { sender: 'interviewer', text: followUpText }
        ]);
        
        if (onMockComplete) {
          onMockComplete(finalGrade);
        }
      }
      setIsTyping(false);
    }, 1500);
  };

  const evaluateAnswer = (answer, questionObj) => {
    const lowerAns = answer.toLowerCase();
    const matched = questionObj.keywords.filter(kw => lowerAns.includes(kw));
    const score = matched.length;

    let grade = 'No Hire';
    let feedback = '';

    if (score >= 3) {
      grade = 'Strong Hire';
      feedback = `Excellent answer! You correctly referenced: ${matched.join(', ')}. Strong Hire.`;
    } else if (score >= 1) {
      grade = 'Lean Hire';
      feedback = `Good start. You mentioned ${matched.join(', ')}. However, make sure to cover elements like: ${questionObj.keywords.filter(k => !matched.includes(k)).slice(0, 2).join(', ')}. Lean Hire.`;
    } else {
      grade = 'No Hire';
      feedback = `Your answer was slightly too brief or lacked core terminologies. In a real SDE whiteboard discussion, you should discuss details such as: ${questionObj.keywords.slice(0, 3).join(', ')}. No Hire.`;
    }

    return { grade, matched, feedback };
  };

  if (!sessionStarted) {
    return (
      <div className="max-w-md mx-auto glass-panel border border-slate-800 rounded-3xl p-8 bg-slate-950/60 text-center space-y-6 animate-fade-in">
        <div className="w-16 h-16 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-full flex items-center justify-center mx-auto shadow-glow">
          <Terminal className="w-8 h-8 text-brand-cyan" />
        </div>
        
        <div>
          <h3 className="text-xl font-bold font-outfit text-white">SDE Mock Simulator</h3>
          <p className="text-xs text-slate-500 font-mono mt-1">Interactive Board Room</p>
        </div>

        <p className="text-xs text-slate-400 font-outfit leading-relaxed">
          Start an interactive audio-style text interview with our virtual SDE Coach. The coach will ask conceptual and production questions on <span className="text-brand-cyan font-semibold">{topic.title}</span>, grade your technical replies, and ask follow-ups.
        </p>

        <button
          onClick={handleStart}
          className="w-full py-3 bg-gradient-to-r from-brand-blue to-brand-purple text-xs font-mono text-white rounded-xl hover:shadow-glow flex items-center justify-center gap-2 transition-all duration-300"
        >
          <Play className="w-4 h-4 fill-white" />
          Begin Mock Session
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto h-[60vh] flex flex-col justify-between glass-panel border border-slate-800 rounded-3xl bg-slate-950/50 overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-900 bg-slate-950 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-cyan animate-pulse"></div>
          <div>
            <h4 className="text-xs font-bold text-white font-outfit">SDE Boardroom Simulator</h4>
            <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">{topic.title}</p>
          </div>
        </div>
        
        {currentStep > 0 && (
          <span className="text-[10px] font-mono text-brand-cyan px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-lg">
            Question {currentStep + 1} of {interviewQuestions.length}
          </span>
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4">
        {messages.map((msg, index) => {
          const isInterviewer = msg.sender === 'interviewer';
          return (
            <div key={index} className={`flex gap-3 max-w-[85%] ${isInterviewer ? '' : 'ml-auto flex-row-reverse'}`}>
              {/* Icon */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                isInterviewer ? 'bg-slate-900 border-brand-blue' : 'bg-brand-blue/10 border-brand-cyan'
              }`}>
                {isInterviewer ? <Terminal className="w-4 h-4 text-brand-blue" /> : <User className="w-4 h-4 text-brand-cyan" />}
              </div>

              {/* Message bubble */}
              <div className={`p-4 rounded-2xl text-xs md:text-sm font-outfit leading-relaxed ${
                isInterviewer 
                  ? 'bg-slate-900/60 border border-slate-800/80 text-slate-300 whitespace-pre-line' 
                  : 'bg-gradient-to-r from-brand-blue/15 to-brand-purple/10 border border-brand-blue/30 text-white'
              }`}>
                {msg.text}
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-slate-900 border border-brand-blue flex items-center justify-center flex-shrink-0">
              <Terminal className="w-4 h-4 text-brand-blue" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        )}

        <div ref={chatEndRef}></div>
      </div>

      {/* Input controls */}
      <div className="p-4 border-t border-slate-900 bg-slate-950 flex gap-3">
        <input
          type="text"
          placeholder={currentStep >= interviewQuestions.length && messages.length > 3 ? "Interview Assessment Finished." : "Type your technical answer here..."}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          disabled={currentStep >= interviewQuestions.length && messages.length > 3}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-850 rounded-xl text-slate-300 placeholder-slate-600 text-xs focus:outline-none focus:border-brand-cyan transition-all font-outfit"
        />
        <button
          onClick={handleSend}
          disabled={(currentStep >= interviewQuestions.length && messages.length > 3) || !inputVal.trim()}
          className="p-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white hover:shadow-glow hover:opacity-90 transition-all disabled:opacity-50 disabled:shadow-none"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
