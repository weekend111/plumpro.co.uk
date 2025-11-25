
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { PhoneOff, Mic, MicOff, Activity, Bot, User, Sparkles, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { KNOWLEDGE_BASE, SYSTEM_PROMPT_TEMPLATE } from '../services/knowledgeBase';
import { getDirectoryAsContext } from '../services/plumberData';

interface Props {
  onClose: () => void;
}

interface TranscriptItem {
  role: 'user' | 'model';
  text: string;
}

const VoiceAgentDemo: React.FC<Props> = ({ onClose }) => {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [connectionStep, setConnectionStep] = useState<string>('');
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0); // 0 to 100 for visualizer
  
  // Refs for Audio and Session management
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const sessionRef = useRef<any>(null); // Store the session object directly
  const nextStartTimeRef = useRef<number>(0);
  const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  
  // Visualizer animation frame
  const animationFrameRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);

  // Initial startup
  useEffect(() => {
    startCall();
    return () => {
      stopCall();
    };
  }, []);

  const stopCall = () => {
    // Close session
    if (sessionRef.current) {
       sessionRef.current = null;
    }
    
    // Stop tracks
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    // Stop audio context
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    // Stop animation
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  };

  const startCall = async () => {
    try {
      setStatus('connecting');
      setConnectionStep('Initializing Audio...');

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      // Initialize Audio Contexts
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass({ sampleRate: 24000 }); // Output sample rate
      await ctx.resume(); // CRITICAL: Ensure context is running
      audioContextRef.current = ctx;
      nextStartTimeRef.current = ctx.currentTime;

      // Analyser for visualizer
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      // Start Visualizer Loop
      const updateVisualizer = () => {
        if (!analyserRef.current) return;
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        
        // Calculate average volume
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const average = sum / dataArray.length;
        setVolumeLevel(average); // 0-255 approx
        
        animationFrameRef.current = requestAnimationFrame(updateVisualizer);
      };
      updateVisualizer();

      setConnectionStep('Connecting to Microphone...');
      // Input Stream (Microphone)
      const stream = await navigator.mediaDevices.getUserMedia({ audio: {
        channelCount: 1,
        sampleRate: 16000
      }});
      streamRef.current = stream;

      // Handle Input Audio Processing (Set up nodes but connect later)
      const source = ctx.createMediaStreamSource(stream);
      const processor = ctx.createScriptProcessor(4096, 1, 1);
      
      sourceRef.current = source;
      processorRef.current = processor;

      processor.onaudioprocess = async (e) => {
        if (!sessionRef.current) return; // Only send if session exists

        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = floatTo16BitPCM(inputData);
        const base64Data = arrayBufferToBase64(pcmData);
        
        try {
           sessionRef.current.sendRealtimeInput({
             media: {
               mimeType: "audio/pcm;rate=16000",
               data: base64Data
             }
           });
        } catch (err) {
          console.error("Error sending audio:", err);
        }
      };

      source.connect(processor);
      processor.connect(ctx.destination);
      
      setConnectionStep('Calling Plum...');
      // Prepare System Prompt with Directory Data
      const directoryContext = getDirectoryAsContext();
      const finalSystemInstruction = SYSTEM_PROMPT_TEMPLATE(KNOWLEDGE_BASE, directoryContext);

      // Connect to Gemini Live
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: finalSystemInstruction,
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          }
        },
        callbacks: {
          onopen: () => {
            console.log("Session Opened");
            setStatus('connected');
            setConnectionStep('Connecting...'); // Briefly show connecting before speech
            // TRICK: Send a silent/text message to trigger the model's greeting immediately
            sessionPromise.then(session => {
                // Cast to any to access send method as it might not be in the type definitions yet
                (session as any).send({
                    parts: [{ text: "Introduce yourself now." }]
                });
            });
          },
          onmessage: async (msg: LiveServerMessage) => {
            // Audio Output
            const base64Audio = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
               setIsSpeaking(true);
               setConnectionStep(''); // Clear step once speaking starts
               const audioData = base64ToArrayBuffer(base64Audio);
               const audioBuffer = await decodeAudioData(audioData, audioContextRef.current);
               playAudioChunk(audioBuffer);
            }
          },
          onclose: () => {
            console.log("Session Closed");
            setStatus('idle');
          },
          onerror: (err) => {
            console.error("Session Error", err);
            setStatus('error');
            setConnectionStep('Connection Failed');
          }
        }
      });

      // Save session ref
      const session = await sessionPromise;
      sessionRef.current = session;

    } catch (error) {
      console.error("Failed to start call:", error);
      setStatus('error');
      setConnectionStep('Failed to Connect');
    }
  };

  const playAudioChunk = (buffer: AudioBuffer) => {
    if (!audioContextRef.current) return;
    
    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffer;
    
    // Connect to visualizer analyser AND output
    if (analyserRef.current) {
        source.connect(analyserRef.current);
    }
    source.connect(audioContextRef.current.destination);

    // Schedule
    const currentTime = audioContextRef.current.currentTime;
    // Ensure we don't schedule in the past
    if (nextStartTimeRef.current < currentTime) {
        nextStartTimeRef.current = currentTime;
    }
    
    source.start(nextStartTimeRef.current);
    nextStartTimeRef.current += buffer.duration;
    
    audioSourcesRef.current.add(source);
    source.onended = () => {
        audioSourcesRef.current.delete(source);
        if (audioSourcesRef.current.size === 0) {
            setIsSpeaking(false);
        }
    };
  };

  // --- Audio Helpers ---

  const floatTo16BitPCM = (input: Float32Array) => {
    const output = new Int16Array(input.length);
    for (let i = 0; i < input.length; i++) {
      const s = Math.max(-1, Math.min(1, input[i]));
      output[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return output.buffer;
  };

  const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  };

  const base64ToArrayBuffer = (base64: string) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };

  const decodeAudioData = async (arrayBuffer: ArrayBuffer, ctx: AudioContext) => {
      // Custom PCM decode since raw PCM has no header
      // The model sends 24kHz 1 channel PCM
      const dataView = new DataView(arrayBuffer);
      const numSamples = arrayBuffer.byteLength / 2;
      const audioBuffer = ctx.createBuffer(1, numSamples, 24000);
      const channelData = audioBuffer.getChannelData(0);
      
      for(let i=0; i < numSamples; i++) {
          const sample = dataView.getInt16(i * 2, true); // Little endian
          channelData[i] = sample < 0 ? sample / 0x8000 : sample / 0x7FFF;
      }
      return audioBuffer;
  };


  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4">
       
       <button 
         onClick={onClose}
         className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
       >
         <X size={32} />
       </button>

       {/* Status Badge */}
       <div className={`
         mb-8 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest border flex items-center gap-2
         ${status === 'connected' ? 'border-green-500/50 text-green-400 bg-green-500/10' : 'border-red-500/50 text-red-400 bg-red-500/10'}
       `}>
          <div className={`w-2 h-2 rounded-full ${status === 'connected' ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
          {status === 'connecting' ? 'Establishing Secure Link...' : status === 'connected' ? 'Live Call Active' : 'Disconnected'}
       </div>

       {/* Detailed Connection Steps Overlay */}
       {connectionStep && (
         <motion.div 
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           className="absolute top-32 bg-slate-800/80 backdrop-blur text-white px-6 py-3 rounded-full text-sm font-medium border border-white/10 shadow-xl flex items-center gap-3"
         >
           <Loader2 size={16} className="animate-spin text-indigo-400" />
           {connectionStep}
         </motion.div>
       )}

       {/* THE ORB Visualizer */}
       <div className="relative w-64 h-64 mb-16 flex items-center justify-center mt-8">
          {/* Core Orb */}
          <motion.div 
            animate={{ 
               scale: 1 + (volumeLevel / 100) * 0.5,
               filter: `brightness(${1 + (volumeLevel / 50)})` 
            }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600 shadow-[0_0_100px_rgba(99,102,241,0.5)] relative z-10 flex items-center justify-center"
          >
             <Bot size={48} className="text-white opacity-80" />
          </motion.div>
          
          {/* Speaking Indicator */}
          {status === 'connected' && isSpeaking && (
             <>
               <div className="absolute inset-0 rounded-full border border-indigo-500/30 animate-[ping_2s_ease-out_infinite]"></div>
               <div className="absolute inset-0 rounded-full border border-purple-500/20 animate-[ping_3s_ease-out_infinite_delay-300]"></div>
             </>
          )}

           {/* Listening Indicator (Pulsing Microphone) - When Connected but NOT Speaking */}
           {status === 'connected' && !isSpeaking && !isMuted && !connectionStep && (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="absolute -bottom-20 flex flex-col items-center gap-2"
             >
                <div className="flex gap-1 h-6 items-end">
                   <motion.div animate={{ height: [10, 20, 10] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 bg-green-400 rounded-full"></motion.div>
                   <motion.div animate={{ height: [15, 25, 15] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1 bg-green-400 rounded-full"></motion.div>
                   <motion.div animate={{ height: [10, 20, 10] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-green-400 rounded-full"></motion.div>
                </div>
                <span className="text-green-400 text-xs font-bold uppercase tracking-widest">Listening...</span>
             </motion.div>
           )}
       </div>

       {/* Instructions */}
       <div className="text-center max-w-md space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-white tracking-tight">Speak to Plum</h2>
          <p className="text-indigo-200/60 text-lg">
             Ask about plumbers in East London or check standard prices.
          </p>
       </div>

       {/* Controls */}
       <div className="flex gap-6">
          <button 
            onClick={() => {
                if (streamRef.current) {
                    streamRef.current.getAudioTracks().forEach(t => t.enabled = !isMuted);
                    setIsMuted(!isMuted);
                }
            }}
            className={`p-6 rounded-full border transition-all ${isMuted ? 'bg-red-500 border-red-400 text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}
          >
             {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
          
          <button 
             onClick={onClose}
             className="p-6 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 transition-all hover:scale-105"
          >
             <PhoneOff size={24} fill="currentColor" />
          </button>
       </div>

       <div className="absolute bottom-8 text-white/20 text-xs font-mono">
         POWERED BY GEMINI 2.5 FLASH • REALTIME AUDIO
       </div>
    </div>
  );
};

export default VoiceAgentDemo;