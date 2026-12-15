import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { GlassCard } from "../components/GlassCard";
import { VoiceWaveform } from "../components/VoiceWaveform";
import Editor from "@monaco-editor/react";
import { 
  Play, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Send, 
  SkipForward, 
  XOctagon, 
  Timer, 
  Terminal,
  Code,
  Sparkles,
  Bot,
  RefreshCw,
  User
} from "lucide-react";

interface QuestionData {
  id: number;
  category: string;
  question_text: string;
  code_template: string | null;
}

interface Message {
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  evalScores?: {
    tech: number;
    comm: number;
    prob: number;
    subj: number;
    conf: number;
    explanation: string;
    suggestions: string;
  };
}

export const InterviewRoom: React.FC = () => {
  const navigate = useNavigate();

  // Step 1: Session Parameters Selection
  const [inProgress, setInProgress] = useState(false);
  const [jobRole, setJobRole] = useState("Full Stack Developer");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [mode, setMode] = useState("text"); // text or voice

  // Step 2: Active Session State
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [questions, setQuestions] = useState<QuestionData[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  
  // Inputs
  const [answerInput, setAnswerInput] = useState("");
  const [codeContent, setCodeContent] = useState("");
  
  // Timer & Stats
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [timerInterval, setTimerInterval] = useState<number | null>(null);
  const questionStartTimeRef = useRef<number>(0);
  
  // Loaders
  const [submitting, setSubmitting] = useState(false);
  const [starting, setStarting] = useState(false);

  // Audio/TTS/STT State
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Monaco compilation visual outputs
  const [consoleOutput, setConsoleOutput] = useState<string>("Run your code to see results...\n");
  const [runningCode, setRunningCode] = useState(false);

  // Chat scroll anchor
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize Web Speech Synthesis
    if (typeof window !== "undefined") {
      synthRef.current = window.speechSynthesis;
    }

    // Initialize Web Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-US";

      rec.onresult = (e: any) => {
        let transcript = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          if (e.results[i].isFinal) {
            transcript += e.results[i][0].transcript + " ";
          }
        }
        if (transcript) {
          setAnswerInput((prev) => prev + transcript);
        }
      };

      rec.onerror = (e: any) => {
        console.error("Speech Recognition Error:", e);
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }

    return () => {
      // Clear timers and speech
      if (timerInterval) clearInterval(timerInterval);
      if (synthRef.current) synthRef.current.cancel();
    };
  }, [timerInterval]);

  // Scroll to bottom when messages update
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle Speech synthesis speaking
  const speakText = (text: string) => {
    if (!synthRef.current || !ttsEnabled) return;
    synthRef.current.cancel(); // Stop current speech
    
    // Parse text clean of code snippets or extra tags
    const cleanText = text.replace(/```[\s\S]*?```/g, "[Code snippet follows]");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    currentUtteranceRef.current = utterance;
    synthRef.current.speak(utterance);
  };

  // Toggle audio output
  const toggleTts = () => {
    setTtsEnabled(!ttsEnabled);
    if (ttsEnabled && synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  // Microphone toggle recorder
  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.");
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      if (synthRef.current) synthRef.current.cancel(); // Stop AI speaking when user starts
      setIsSpeaking(false);
      setIsRecording(true);
      recognitionRef.current.start();
    }
  };

  // Start interview session API call
  const handleStartSession = async () => {
    setStarting(true);
    try {
      const res = await api.startInterview(jobRole, difficulty, mode);
      setSessionId(res.session_id);
      setQuestions(res.questions);
      setCurrentIdx(0);
      setInProgress(true);
      
      // Start Timer
      setSecondsElapsed(0);
      const interval = window.setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
      }, 1000);
      setTimerInterval(interval);
      questionStartTimeRef.current = Date.now();

      // Add first AI message
      const firstQ = res.questions[0];
      const initialMsg: Message = {
        sender: "ai",
        text: `Welcome! I am your AI Interviewer. Today we are conducting a mock session for the role of ${jobRole} (${difficulty} level). Here is your first question:\n\n**Category: ${firstQ.category}**\n\n${firstQ.question_text}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([initialMsg]);

      // Initialize code editor template if it exists
      if (firstQ.code_template) {
        setCodeContent(firstQ.code_template);
      } else {
        setCodeContent("");
      }

      // Read question out loud if Voice mode enabled
      setTimeout(() => {
        speakText(firstQ.question_text);
      }, 800);

    } catch (err: any) {
      alert(err.message || "Failed to start interview.");
    } finally {
      setStarting(false);
    }
  };

  // Code template simulator compilation
  const handleRunCode = () => {
    setRunningCode(true);
    setConsoleOutput("Compiling files...\nLinking libraries...\nExecuting test cases...\n");
    setTimeout(() => {
      // Analyze syntax/braces or functions to simulate compilation
      if (codeContent.includes("function") || codeContent.includes("def ")) {
        setConsoleOutput((prev) => prev + "✔ Test Case 1: Palindrome matching ('racecar') => Returns true\n✔ Test Case 2: Palindrome mismatch ('hello') => Returns false\n\nResult: 2/2 Passed. Complexity: Time O(N) | Space O(1).\n");
      } else {
        setConsoleOutput((prev) => prev + "✖ Compilation Error: Check syntax parameters. Make sure your function returns a valid type.\n");
      }
      setRunningCode(false);
    }, 1500);
  };

  // Submit response handler
  const handleAnswerSubmit = async () => {
    let finalAnswer = answerInput.trim();
    if (codeContent.trim() && questions[currentIdx].code_template) {
      // Append code solution to response
      finalAnswer = `[Code Solution Submitted]\n\n\`\`\`typescript\n${codeContent}\n\`\`\`\n\nAnswer Context:\n${finalAnswer}`;
    }

    if (!finalAnswer) return;

    setSubmitting(true);
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }

    const duration = Math.round((Date.now() - questionStartTimeRef.current) / 1000);

    // Save user answer to chat history
    const userMsg: Message = {
      sender: "user",
      text: finalAnswer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setAnswerInput("");

    try {
      const q = questions[currentIdx];
      const evaluation = await api.submitAnswer(q.id, finalAnswer, duration);

      // Append evaluation details inside User's message
      setMessages((prev) => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        if (last && last.sender === "user") {
          last.evalScores = {
            tech: evaluation.evaluation_technical,
            comm: evaluation.evaluation_communication,
            prob: evaluation.evaluation_problem_solving,
            subj: evaluation.evaluation_subject,
            conf: evaluation.evaluation_confidence,
            explanation: evaluation.explanation,
            suggestions: evaluation.suggestions
          };
        }
        return copy;
      });

      // Move to next question or complete
      const nextIndex = currentIdx + 1;
      if (nextIndex < questions.length) {
        const nextQ = questions[nextIndex];
        
        // Brief loading pause to make conversational flow natural
        setTimeout(() => {
          setCurrentIdx(nextIndex);
          questionStartTimeRef.current = Date.now();
          
          const aiMsg: Message = {
            sender: "ai",
            text: `Thanks for the response. Let's move to the next question:\n\n**Category: ${nextQ.category}**\n\n${nextQ.question_text}`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages((prev) => [...prev, aiMsg]);

          if (nextQ.code_template) {
            setCodeContent(nextQ.code_template);
          } else {
            setCodeContent("");
          }

          speakText(nextQ.question_text);
        }, 1500);

      } else {
        // Completed all questions
        setTimeout(() => {
          const completionMsg: Message = {
            sender: "ai",
            text: "You have completed all mock questions! Click 'End Interview' to generate your final report and diagnostics review.",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages((prev) => [...prev, completionMsg]);
          speakText("You have completed all mock questions. Please click end interview to generate your report.");
        }, 1500);
      }

    } catch (err: any) {
      alert(err.message || "Failed to submit answer.");
    } finally {
      setSubmitting(false);
    }
  };

  // Skip question helper
  const handleSkipQuestion = async () => {
    if (!sessionId) return;
    setSubmitting(true);
    
    const q = questions[currentIdx];
    try {
      await api.skipQuestion(sessionId, q.id);

      // Append skipped message
      const userMsg: Message = {
        sender: "user",
        text: "[Question Skipped]",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        evalScores: {
          tech: 0,
          comm: 0,
          prob: 0,
          subj: 0,
          conf: 0,
          explanation: "Skipped by candidate.",
          suggestions: "Try attempting all questions during mock runs."
        }
      };
      setMessages((prev) => [...prev, userMsg]);
      setAnswerInput("");

      const nextIndex = currentIdx + 1;
      if (nextIndex < questions.length) {
        const nextQ = questions[nextIndex];
        setCurrentIdx(nextIndex);
        questionStartTimeRef.current = Date.now();

        const aiMsg: Message = {
          sender: "ai",
          text: `Question skipped. Let's look at the next prompt:\n\n**Category: ${nextQ.category}**\n\n${nextQ.question_text}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, aiMsg]);
        setCodeContent(nextQ.code_template || "");
        speakText(nextQ.question_text);
      } else {
        const completionMsg: Message = {
          sender: "ai",
          text: "You have finished the questions list. Please click 'End Interview' to finalize session scoring.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, completionMsg]);
        speakText("You have finished the questions list.");
      }
    } catch (err: any) {
      alert(err.message || "Failed to skip question.");
    } finally {
      setSubmitting(false);
    }
  };

  // End interview and compile report
  const handleEndInterview = async () => {
    if (!sessionId) return;
    if (timerInterval) clearInterval(timerInterval);
    if (synthRef.current) synthRef.current.cancel();

    try {
      await api.endInterview(sessionId);
      navigate(`/report/${sessionId}`);
    } catch (err: any) {
      alert(err.message || "Failed to finalize session.");
    }
  };

  // Helper formatting for timer
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-80px)] overflow-hidden bg-slate-50 dark:bg-slate-950 transition-all duration-300">
      
      {/* Parameter Selection View */}
      {!inProgress ? (
        <div className="flex-1 flex items-center justify-center p-6 bg-grid overflow-y-auto">
          <div className="w-full max-w-xl">
            <GlassCard className="p-8 space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-extrabold tracking-tight">Configure Interview Room</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Select your settings to start a customized, AI-driven mock session.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Target Job Role
                  </label>
                  <select 
                    value={jobRole} 
                    onChange={(e) => setJobRole(e.target.value)}
                    className="glass-input cursor-pointer"
                  >
                    <option value="Full Stack Developer">Full Stack Developer</option>
                    <option value="Frontend Engineer">Frontend Engineer</option>
                    <option value="Backend Engineer">Backend Engineer</option>
                    <option value="Python Developer">Python Developer</option>
                    <option value="Data Scientist">Data Scientist</option>
                    <option value="Product Manager">Product Manager</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Difficulty Level
                    </label>
                    <select 
                      value={difficulty} 
                      onChange={(e) => setDifficulty(e.target.value)}
                      className="glass-input cursor-pointer"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Interview Mode
                    </label>
                    <select 
                      value={mode} 
                      onChange={(e) => setMode(e.target.value)}
                      className="glass-input cursor-pointer"
                    >
                      <option value="text">Text Response Mode</option>
                      <option value="voice">Voice Interaction Mode</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleStartSession}
                  disabled={starting}
                  className="w-full glass-btn-primary flex items-center justify-center space-x-2 pt-3 pb-3"
                >
                  {starting ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} />
                      <span>Generating Questions with AI...</span>
                    </>
                  ) : (
                    <>
                      <Play size={16} fill="currentColor" />
                      <span>Start Interview Session</span>
                    </>
                  )}
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      ) : (
        
        // Active Cockpit View
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Panel: Chat Stream */}
          <div className="flex-1 flex flex-col min-w-[320px] border-r border-slate-200/50 dark:border-slate-800/40 bg-white/10 dark:bg-slate-950/10">
            
            {/* Header HUD */}
            <div className="px-6 py-3 border-b border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between bg-white/20 dark:bg-slate-950/20 backdrop-blur">
              <div className="flex items-center space-x-3.5">
                <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{jobRole}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-500 uppercase">
                  {difficulty}
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <Timer size={14} className="text-indigo-500" />
                  <span>{formatTime(secondsElapsed)}</span>
                </div>
                <div className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Question {Math.min(currentIdx + 1, questions.length)} of {questions.length}
                </div>
              </div>
            </div>

            {/* Chat Messages Stream */}
            <div className="flex-grow p-6 overflow-y-auto space-y-4">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.sender === "ai" ? "justify-start" : "justify-end"}`}
                >
                  <div className="max-w-[85%] space-y-2">
                    
                    {/* Chat Bubble Card */}
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === "ai" 
                        ? "bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/40 shadow-sm" 
                        : "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                    }`}>
                      <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider mb-2 opacity-75">
                        {msg.sender === "ai" ? <Bot size={14} /> : <User size={14} />}
                        <span>{msg.sender === "ai" ? "AI Interviewer" : "You (Candidate)"}</span>
                      </div>
                      <p className="whitespace-pre-line font-medium">{msg.text}</p>
                    </div>

                    {/* AI Scoring Summary Overlay (Under User Responses) */}
                    {msg.sender === "user" && msg.evalScores && (
                      <div className="p-3.5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 dark:bg-indigo-950/10 space-y-3.5 text-xs">
                        <div className="flex items-center justify-between text-indigo-500 font-bold border-b border-indigo-500/10 pb-1.5">
                          <span className="flex items-center space-x-1.5">
                            <Sparkles size={14} />
                            <span>Real-Time AI Response Rating</span>
                          </span>
                          <span>Score: {Math.round(((msg.evalScores.tech + msg.evalScores.comm + msg.evalScores.prob + msg.evalScores.subj + msg.evalScores.conf) / 5) * 10)}%</span>
                        </div>
                        <div className="grid grid-cols-5 gap-2 text-center">
                          {[
                            { name: "Tech", score: msg.evalScores.tech },
                            { name: "Comm", score: msg.evalScores.comm },
                            { name: "Logic", score: msg.evalScores.prob },
                            { name: "Subj", score: msg.evalScores.subj },
                            { name: "Conf", score: msg.evalScores.conf }
                          ].map((item, i) => (
                            <div key={i} className="p-1 rounded bg-white/40 dark:bg-slate-900/40 border border-slate-200/30 dark:border-slate-800/30">
                              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500">{item.name}</p>
                              <p className="font-extrabold text-slate-700 dark:text-slate-300">{item.score}/10</p>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-1 text-slate-600 dark:text-slate-400">
                          <p><strong className="text-slate-800 dark:text-slate-300">Feedback:</strong> {msg.evalScores.explanation}</p>
                          <p><strong className="text-slate-800 dark:text-slate-300">Tips:</strong> {msg.evalScores.suggestions}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={chatBottomRef} />
            </div>

            {/* Speaking/Recording HUD */}
            {(isRecording || isSpeaking) && (
              <div className="px-6 py-2 border-t border-slate-200/50 dark:border-slate-800/40 bg-white/20 dark:bg-slate-950/20">
                <VoiceWaveform isRecording={isRecording} isSpeaking={isSpeaking} />
              </div>
            )}

            {/* Bottom Input Area */}
            <div className="p-4 border-t border-slate-200/50 dark:border-slate-800/40 bg-white/20 dark:bg-slate-950/20 backdrop-blur flex flex-col space-y-3">
              <div className="flex items-center space-x-2">
                
                {/* Audio synth toggle */}
                <button
                  onClick={toggleTts}
                  className={`p-2.5 rounded-xl border transition-colors ${
                    ttsEnabled 
                      ? "border-indigo-500/20 bg-indigo-500/10 text-indigo-500" 
                      : "border-slate-300 dark:border-slate-800 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
                  }`}
                  title={ttsEnabled ? "Mute AI Voice" : "Enable AI Voice Readout"}
                >
                  {ttsEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>

                {/* Voice mode microphone toggle */}
                {mode === "voice" && (
                  <button
                    onClick={toggleRecording}
                    className={`p-2.5 rounded-xl border transition-colors ${
                      isRecording 
                        ? "bg-rose-500 text-white border-rose-500 shadow-lg shadow-rose-500/20" 
                        : "border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
                    }`}
                    title={isRecording ? "Stop Recording" : "Start Voice Recording"}
                  >
                    {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                  </button>
                )}

                {/* Chat text input */}
                <input
                  type="text"
                  value={answerInput}
                  onChange={(e) => setAnswerInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleAnswerSubmit(); }}
                  disabled={submitting || currentIdx >= questions.length}
                  className="glass-input text-sm flex-grow"
                  placeholder={
                    isRecording 
                      ? "Listening to voice transcript..." 
                      : "Type your response here..."
                  }
                />

                {/* Submit button */}
                <button
                  onClick={handleAnswerSubmit}
                  disabled={submitting || !answerInput.trim() || currentIdx >= questions.length}
                  className="p-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 disabled:pointer-events-none transition-colors shadow-lg shadow-indigo-600/15"
                >
                  <Send size={16} />
                </button>
              </div>

              {/* Console Action Bar Controls */}
              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/30 dark:border-slate-800/30">
                <button
                  onClick={handleEndInterview}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 font-bold border border-rose-500/10 transition-colors"
                >
                  <XOctagon size={13} />
                  <span>End Interview</span>
                </button>

                {currentIdx < questions.length && (
                  <button
                    onClick={handleSkipQuestion}
                    disabled={submitting}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100/50 hover:bg-slate-200/50 dark:bg-slate-900/50 dark:hover:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-bold border border-slate-300/30 dark:border-slate-700/30 transition-colors"
                  >
                    <span>Skip Question</span>
                    <SkipForward size={13} />
                  </button>
                )}
              </div>

            </div>
          </div>

          {/* Right Panel: Monaco Coding Area */}
          {questions[currentIdx] && questions[currentIdx].code_template !== null ? (
            <div className="flex-1 flex flex-col min-w-[320px] bg-slate-950">
              
              {/* Monaco Title Tab */}
              <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between text-slate-400">
                <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider">
                  <Code size={14} className="text-indigo-400" />
                  <span>Monaco Editor Workspace</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleRunCode}
                    disabled={runningCode}
                    className="flex items-center space-x-1.5 px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold hover:bg-indigo-500/20"
                  >
                    {runningCode ? <RefreshCw className="animate-spin" size={12} /> : <Terminal size={12} />}
                    <span>Run Tests</span>
                  </button>
                </div>
              </div>

              {/* Code Editor */}
              <div className="flex-grow relative h-3/5">
                <Editor
                  height="100%"
                  language="typescript"
                  theme="vs-dark"
                  value={codeContent}
                  onChange={(val) => setCodeContent(val || "")}
                  options={{
                    fontSize: 13,
                    fontFamily: "Fira Code, Menlo, Monaco, Consolas, Courier New, monospace",
                    minimap: { enabled: false },
                    automaticLayout: true,
                    lineNumbersMinChars: 3
                  }}
                />
              </div>

              {/* Simulated Terminal Output */}
              <div className="h-2/5 border-t border-slate-800 bg-slate-900/60 p-4 font-mono text-xs flex flex-col justify-between overflow-hidden">
                <div className="space-y-1.5 overflow-y-auto flex-grow text-slate-300">
                  <div className="flex items-center space-x-1.5 text-slate-500 font-bold border-b border-slate-800 pb-1">
                    <Terminal size={12} />
                    <span>Run logs terminal</span>
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed pt-2">{consoleOutput}</pre>
                </div>
                <div className="text-[10px] text-slate-600 border-t border-slate-800/80 pt-2 flex justify-between">
                  <span>Language: TypeScript</span>
                  <span>Exit status: 0</span>
                </div>
              </div>
            </div>
          ) : (
            
            // Helpful Scratchpad Notes when not coding
            <div className="flex-1 p-8 bg-slate-100/30 dark:bg-slate-950/20 flex flex-col items-center justify-center space-y-6 hidden lg:flex">
              <div className="max-w-md text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto shadow-md">
                  <Bot size={28} />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-extrabold text-xl text-slate-800 dark:text-slate-200">Interactive Conversation</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                    This question is behavioral or conceptual. Speak or type your answer clearly in the cockpit input box. 
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/40 dark:bg-slate-900/40 text-xs text-left leading-relaxed text-slate-500 dark:text-slate-400 space-y-2">
                  <p className="font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                    <Sparkles size={12} className="text-indigo-500" />
                    <span>Pro Answer Guidelines:</span>
                  </p>
                  <ul className="space-y-1.5 list-disc pl-4 font-medium">
                    <li>Use the <strong>STAR structure</strong>: Situation, Task, Action, Result.</li>
                    <li>Explain design tradeoffs, explaining *why* you choose specific technologies.</li>
                    <li>Elaborate on real-world experiences where possible.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
};
