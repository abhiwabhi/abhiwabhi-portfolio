"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Submarine } from "@/components/Submarine";
import { DoodleBox, Placeholder } from "@/components/DoodleComponents";
import { Mail, Github, Instagram, Linkedin, Music, Gamepad2, Youtube, ExternalLink, MessageCircle, Monitor, Layout, Cpu, Users, Globe, Video, Palette, Share2, FileText, Settings, Rocket } from "lucide-react";
import { useState, useCallback, useEffect } from "react";

function CookieButton() {
  const [cookies, setCookies] = useState<{ id: number; x: number; y: number; rotate: number }[]>([]);
  const [clickCount, setClickCount] = useState(0);
  useEffect(() => {
  const saved = localStorage.getItem("hireMeClicks");
  if (saved) {
    setClickCount(Number(saved));
  }
}, []);

  const handleClick = useCallback(() => {
    setClickCount(prev => {
  const next = prev + 1;
  localStorage.setItem("hireMeClicks", String(next));
  return next;
});
    const newCookies = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 500,
      y: (Math.random() - 0.5) * 500,
      rotate: Math.random() * 360,
    }));
    setCookies(prev => [...prev, ...newCookies]);
    
    // Cleanup after animation
    setTimeout(() => {
      setCookies(prev => prev.filter(c => !newCookies.find(nc => nc.id === c.id)));
    }, 1500);
  }, []);

  return (
    <div className="relative inline-block mt-8">
      <AnimatePresence>
        {cookies.map((cookie) => (
          <motion.div
            key={cookie.id}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.2 }}
            animate={{ 
              x: cookie.x, 
              y: cookie.y, 
              opacity: 0,
              scale: [0.2, 1, 0.5],
              rotate: cookie.rotate + 360
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
          >
            {/* Hand-drawn Cookie */}
            <div className="w-10 h-10 bg-[#C4A484] rounded-full border-2 border-[#8B4513] relative overflow-hidden doodle-shadow">
               {/* Chocolate Chips */}
               <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-[#4B2C20] rounded-full" />
               <div className="absolute top-1 right-3 w-2 h-2 bg-[#4B2C20] rounded-full" />
               <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-[#4B2C20] rounded-full" />
               <div className="absolute bottom-4 left-3 w-1.5 h-1.5 bg-[#4B2C20] rounded-full" />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#4B2C20] rounded-full" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.05, rotate: [-1, 1, -1] }}
        whileTap={{ scale: 0.95 }}
        className="relative z-10 px-8 py-4 bg-white/10 border-2 border-white/40 rounded-full font-bold text-ocean-deep hover:bg-white/20 transition-colors doodle-shadow"
      >
        Hire me to get cookies
      </motion.button>
      <div className="mt-3 text-xs font-black tracking-widest text-ocean-deep/60 uppercase text-center">
  Total clicks: {clickCount}
</div>
    </div>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <main className="relative min-h-[1000vh] text-white overflow-x-hidden">
      {/* Background Gradient & Continuous World */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#7ec0d6] via-[#05627f] via-[#0f374b] to-[#031b2a] -z-50" />

      {/* Persistent Bubbles & Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
         {[...Array(50)].map((_, i) => (
           <motion.div
             key={i}
             className="absolute bg-white/15 rounded-full"
             style={{
               width: Math.random() * 8 + 2,
               height: Math.random() * 8 + 2,
               left: `${Math.random() * 100}%`,
               top: `${Math.random() * 100}%`,
             }}
             animate={{
               y: [0, -60, 0],
               x: [0, Math.sin(i) * 30, 0],
               opacity: [0.1, 0.4, 0.1],
               scale: [1, 1.3, 1],
             }}
             transition={{
               duration: 4 + Math.random() * 8,
               repeat: Infinity,
               ease: "easeInOut",
             }}
           />
         ))}
         
         {/* Deep Abyss Particles */}
         {[...Array(30)].map((_, i) => (
           <motion.div
             key={`deep-${i}`}
             className="absolute bg-cyan-200/5 rounded-full"
             style={{
               width: Math.random() * 4 + 1,
               height: Math.random() * 4 + 1,
               left: `${Math.random() * 100}%`,
               top: `${50 + Math.random() * 50}%`,
             }}
             animate={{
               y: [0, -100, 0],
               opacity: [0.05, 0.2, 0.05],
             }}
             transition={{
               duration: 10 + Math.random() * 10,
               repeat: Infinity,
               ease: "linear",
             }}
           />
         ))}
      </div>

      {/* Fixed Submarine Controller */}
      <Submarine />

      {/* Intro Screen - Level 0 */}
      <section className="h-screen flex flex-col items-center justify-center text-center p-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="z-10 flex flex-col items-center"
        >
          <span className="text-lg md:text-xl font-bold bg-white/20 px-4 py-1 rounded-full border border-white/30 text-ocean-deep mb-4 doodle-border rotate-1">
            Interactive resume of
          </span>
          <h1 className="text-7xl md:text-9xl font-black mb-2 drop-shadow-lg text-ocean-deep tracking-tight">ABHIWABHI</h1>
          <h2 className="text-2xl md:text-4xl text-ocean-deep/80 font-medium italic mb-6">Abhishek Singh</h2>
          <p className="text-xl md:text-2xl text-ocean-deep max-w-2xl mx-auto font-bold opacity-90">
            Marketing · Brand Collaboration · AI · Gaming
          </p>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-12 text-ocean-deep/60 flex flex-col items-center"
            >
              <span className="mb-2 font-bold uppercase tracking-widest text-xs">Scroll to Dive</span>
              <div className="w-1 h-12 bg-ocean-deep/30 rounded-full overflow-hidden">
                 <motion.div 
                   animate={{ y: [0, 48, 0] }}
                   transition={{ duration: 1.5, repeat: Infinity }}
                   className="w-full h-1/2 bg-ocean-deep"
                 />
              </div>
            </motion.div>
            
            <CookieButton />
          </motion.div>

          {/* Intro Environment Details */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-400/20 to-transparent pointer-events-none" />
      </section>

      {/* Level 1 - Identity & About */}
      <section className="min-h-screen flex items-center justify-center p-6 relative">
        {/* Background Cultural Silhouette Integration */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.05] overflow-hidden flex items-center justify-center">
           {/* Abstract Imambara-inspired shape */}
           <svg viewBox="0 0 800 600" className="w-[90%] h-auto text-white fill-current">
              <path d="M100,500 L100,300 Q100,200 200,200 L600,200 Q700,200 700,300 L700,500 Z" />
              <path d="M250,200 L250,150 Q250,100 300,100 L500,100 Q550,100 550,150 L550,200 Z" />
              <circle cx="400" cy="100" r="40" />
              {/* Chikankari-style pattern texture */}
              <defs>
                <pattern id="chikankari" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                   <circle cx="30" cy="30" r="3" fill="white" />
                   <path d="M30,15 Q37,30 30,45 Q23,30 30,15" fill="none" stroke="white" strokeWidth="1" />
                   <path d="M15,30 Q30,37 45,30 Q30,23 15,30" fill="none" stroke="white" strokeWidth="1" />
                   <circle cx="10" cy="10" r="1" fill="white" />
                   <circle cx="50" cy="50" r="1" fill="white" />
                </pattern>
              </defs>
              <rect x="0" y="0" width="800" height="600" fill="url(#chikankari)" />
           </svg>
        </div>

        <DoodleBox title="IDENTITY" className="max-w-4xl w-full z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-yellow-300 italic">"Change is what I live for."</h2>
              <div className="p-5 bg-white/10 rounded-2xl doodle-border">
                <p className="text-xl leading-relaxed">
                  Based in <span className="font-bold text-yellow-200">Lucknow, India</span>.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-cyan-200 uppercase tracking-widest border-b-2 border-cyan-200/30 w-fit">Interests</h3>
                <div className="flex flex-wrap gap-4">
                   {['Gaming', 'Music creation', 'AI learning', 'Esports'].map(interest => (
                     <motion.span 
                       key={interest} 
                       whileHover={{ scale: 1.1, rotate: 2 }}
                       className="px-5 py-2 bg-ocean-mid/40 rounded-xl border-2 border-white/20 text-sm font-bold doodle-shadow"
                     >
                       {interest}
                     </motion.span>
                   ))}
                </div>
              </div>
            </div>
            <Placeholder label="Personal Photo" aspectRatio="portrait" className="w-full max-w-xs mx-auto doodle-border" />
          </div>
        </DoodleBox>

        {/* Sea Plants / Bushes */}
        <div className="absolute bottom-10 left-10 opacity-30 animate-pulse">
           <svg width="80" height="120" viewBox="0 0 100 150">
              <path d="M50,150 Q30,100 50,50 Q70,100 50,150" fill="#2D5A27" />
              <path d="M50,150 Q10,120 20,80 Q30,120 50,150" fill="#2D5A27" />
              <path d="M50,150 Q90,120 80,80 Q70,120 50,150" fill="#2D5A27" />
           </svg>
        </div>
        <div className="absolute bottom-20 right-20 opacity-20">
           <svg width="60" height="100" viewBox="0 0 100 150">
              <path d="M50,150 Q20,110 50,40 Q80,110 50,150" fill="#3D7A37" />
           </svg>
        </div>
      </section>

      {/* Level 2 - Skills */}
      <section className="min-h-[160vh] flex flex-col items-center p-6 py-16 relative">
        <h2 className="text-6xl font-black text-center mb-8 text-yellow-300 tracking-tighter drop-shadow-md">CAPABILITIES</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl w-full z-10">
          {/* A. Marketing & Brand Collaborations */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <DoodleBox title="Marketing & Brands" className="h-full bg-cyan-900/40">
              <div className="flex items-center gap-2 mb-4 text-yellow-300">
                <Rocket size={20} />
                <span className="font-bold uppercase tracking-wider text-sm">Growth</span>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex gap-2"><span>•</span> Influencer marketing (paid + barter)</li>
                <li className="flex gap-2"><span>•</span> Brand collaborations</li>
                <li className="flex gap-2"><span>•</span> College & fest collaborations</li>
                <li className="flex gap-2"><span>•</span> Promotions</li>
                <li className="flex gap-2"><span>•</span> Campaign execution</li>
              </ul>
            </DoodleBox>
          </motion.div>

          {/* B. Content & Creative */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <DoodleBox title="Content & Creative" className="h-full bg-cyan-900/40 border-dashed">
              <div className="flex items-center gap-2 mb-4 text-cyan-200">
                <Palette size={20} />
                <span className="font-bold uppercase tracking-wider text-sm">Studio</span>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex gap-2"><span>•</span> Content creation & scheduling</li>
                <li className="flex gap-2"><span>•</span> IG, YouTube, Snapchat</li>
                <li className="flex gap-2"><span>•</span> Design (Canva, Photoshop)</li>
                <li className="flex gap-2"><span>•</span> Editing (Filmora, CapCut)</li>
                <li className="flex gap-2"><span>•</span> Stickers & Brand creatives</li>
              </ul>
            </DoodleBox>
          </motion.div>

          {/* C. AI & Automation */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <DoodleBox title="AI & Automation" className="h-full bg-blue-900/40">
              <div className="flex items-center gap-2 mb-4 text-blue-300">
                <Cpu size={20} />
                <span className="font-bold uppercase tracking-wider text-sm">Tech</span>
              </div>
              <ul className="space-y-1 text-[13px] opacity-90">
                <li>• AI content & photoshoots</li>
                <li>• Detailed prompt engineering</li>
                <li>• AI automation workflows</li>
                <li>• API keys & OpenCL setup</li>
                <li>• CLABOT & n8n workflows</li>
                <li>• Make.com automation</li>
                <li>• AI websites, demos & games</li>
              </ul>
            </DoodleBox>
          </motion.div>

          {/* D. Discord & Community */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <DoodleBox title="Discord & Community" className="h-full bg-indigo-900/40">
              <div className="flex items-center gap-2 mb-4 text-indigo-300">
                <Users size={20} />
                <span className="font-bold uppercase tracking-wider text-sm">Tribes</span>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex gap-2"><span>•</span> Server creation & blueprinting</li>
                <li className="flex gap-2"><span>•</span> Channel & role architecture</li>
                <li className="flex gap-2"><span>•</span> Bot setup & hosting</li>
                <li className="flex gap-2"><span>•</span> Moderation & management</li>
              </ul>
            </DoodleBox>
          </motion.div>

          {/* E. Digital & Technical */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <DoodleBox title="Digital & Technical" className="h-full bg-teal-900/40 border-double">
              <div className="flex items-center gap-2 mb-4 text-teal-300">
                <Settings size={20} />
                <span className="font-bold uppercase tracking-wider text-sm">Ops</span>
              </div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex gap-2"><span>•</span> Social media management</li>
                <li className="flex gap-2"><span>•</span> Website management (SEO)</li>
                <li className="flex gap-2"><span>•</span> Documentation & formatting</li>
                <li className="flex gap-2"><span>•</span> Digital operations</li>
              </ul>
            </DoodleBox>
          </motion.div>
        </div>

        {/* Environment Detail: Coral Blocks */}
        <div className="absolute top-1/2 right-10 opacity-30 pointer-events-none">
           <div className="w-10 h-10 bg-pink-400 doodle-border" />
           <div className="w-10 h-10 bg-pink-500 doodle-border -mt-3 ml-3" />
           <div className="w-8 h-8 bg-purple-400 doodle-border -mt-2 -ml-2" />
        </div>
      </section>

      {/* Level 3 - Experience (The Factory) */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 py-32 relative">
         <DoodleBox title="THE EXPERIENCE FACTORY" className="max-w-4xl w-full border-dashed z-10">
            <div className="relative p-8 space-y-8">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/20 pb-6">
                 <div>
                   <h3 className="text-3xl font-bold text-yellow-300">Elemen (Skincare Brand)</h3>
                   <p className="text-xl opacity-80 font-bold">Marketing & Brand Partnership Intern</p>
                 </div>
                 <div className="bg-white/10 px-4 py-2 rounded-full border border-white/30 text-sm font-bold">
                   April 2025 – Present
                 </div>
               </div>

                 <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                     <h4 className="font-bold text-cyan-200 uppercase tracking-widest text-sm underline decoration-wavy">The Conveyor Belt</h4>
                     <ul className="space-y-2 text-sm opacity-90">
                       <li className="flex items-center gap-2 font-medium"><div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" /> Influencer coordination</li>
                       <li className="flex items-center gap-2 font-medium"><div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" /> Streamers & Gamers</li>
                       <li className="flex items-center gap-2 font-medium"><div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" /> Anime creators & Sports personalities</li>
                       <li className="flex items-center gap-2 font-medium"><div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" /> Paid & Barter collaborations</li>
                     </ul>
                   </div>
                   <div className="space-y-4">
                      <h4 className="font-bold text-cyan-200 uppercase tracking-widest text-sm underline decoration-wavy">The Control Panel</h4>
                      <div className="grid grid-cols-2 gap-2">
                         <div className="p-3 bg-white/5 rounded border-2 border-white/10 text-center text-[10px] font-bold hover:bg-white/10 transition-colors doodle-shadow">AI GRAPHICS</div>
                         <div className="p-3 bg-white/5 rounded border-2 border-white/10 text-center text-[10px] font-bold hover:bg-white/10 transition-colors doodle-shadow">CREATOR ASSETS</div>
                         <div className="p-3 bg-white/5 rounded border-2 border-white/10 text-center text-[10px] font-bold hover:bg-white/10 transition-colors doodle-shadow">WEBSITE CONTENT</div>
                         <div className="p-3 bg-white/5 rounded border-2 border-white/10 text-center text-[10px] font-bold hover:bg-white/10 transition-colors doodle-shadow">KEYWORDS</div>
                         <div className="p-3 bg-white/5 rounded border-2 border-white/10 text-center text-[10px] font-bold hover:bg-white/10 transition-colors doodle-shadow">MARKET RESEARCH</div>
                         <div className="p-3 bg-white/5 rounded border-2 border-white/10 text-center text-[10px] font-bold hover:bg-white/10 transition-colors doodle-shadow">CONTENT ADVISORY</div>
                      </div>
                   </div>
                 </div>
            </div>
         </DoodleBox>

         {/* Minecraft-inspired Coral Block */}
         <div className="absolute bottom-20 left-20 opacity-30 pointer-events-none">
            <div className="w-16 h-16 bg-red-400 doodle-border flex items-center justify-center">
               <div className="w-8 h-8 bg-red-600/50 rounded-sm" />
            </div>
         </div>
      </section>

      {/* Level 4 - Projects & Gallery */}
      <section className="min-h-[200vh] flex flex-col items-center p-6 py-32 space-y-40 relative">
        <div className="w-full max-w-6xl space-y-12 z-10">
          <h2 className="text-6xl font-black text-center text-yellow-300 drop-shadow-md tracking-tighter">PROJECTS</h2>
          <div className="grid md:grid-cols-3 gap-8">
             <DoodleBox title="AI/Github" className="bg-cyan-900/40">
               <Placeholder label="Snake Game Preview" aspectRatio="video" className="mb-4" />
               <p className="text-sm font-bold">Game Dev Demo</p>
             </DoodleBox>
             <DoodleBox title="Market Demo" className="bg-cyan-900/40">
               <Placeholder label="Portfolio Screenshot" aspectRatio="video" className="mb-4" />
               <p className="text-sm font-bold">Web Dev Showcase</p>
             </DoodleBox>
             <DoodleBox title="Automation" className="bg-cyan-900/40">
               <Placeholder label="Workflow Diagram" aspectRatio="video" className="mb-4" />
               <p className="text-sm font-bold">n8n / Make.com</p>
             </DoodleBox>
          </div>
        </div>

        <div className="w-full max-w-6xl space-y-12 z-10">
          <h2 className="text-6xl font-black text-center text-yellow-300 drop-shadow-md tracking-tighter">CREATIVE GALLERY</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {[...Array(8)].map((_, i) => (
               <Placeholder key={i} label={`Sticker / Post ${i+1}`} className="doodle-border hover:scale-105 transition-transform cursor-zoom-in" />
             ))}
          </div>
        </div>

        {/* Brand Collaboration Proof - Bubble Cluster */}
        <div className="w-full max-w-6xl space-y-16 py-24 z-10">
          <div className="text-center space-y-4">
            <h2 className="text-6xl font-black text-yellow-300 drop-shadow-md tracking-tighter">COLLABORATION PROOF</h2>
            <p className="text-cyan-200 opacity-80 italic font-bold">Click a bubble to explore the collaboration</p>
          </div>
          
          <div className="relative h-[700px] flex items-center justify-center">
            {/* Animated Bubble/Orbeez Cluster */}
            <div className="relative w-full h-full">
              {[...Array(12)].map((_, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="absolute cursor-pointer"
                  style={{
                    left: `${15 + (i % 4) * 20}%`,
                    top: `${10 + Math.floor(i / 4) * 30}%`,
                  }}
                  animate={{
                    x: [0, Math.sin(i) * 40, 0],
                    y: [0, Math.cos(i) * 40, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 5 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{ scale: 1.15, zIndex: 50 }}
                >
                  <div className="w-32 h-32 md:w-48 md:h-48 bg-cyan-400/20 backdrop-blur-md rounded-full border-4 border-white/30 flex items-center justify-center p-3 group overflow-hidden doodle-shadow">
                    <div className="w-full h-full rounded-full border-2 border-white/20 bg-white/10 group-hover:scale-110 transition-transform overflow-hidden relative">
                       <Placeholder label={`Creator ${i+1}`} className="w-full h-full border-none bg-transparent" />
                       <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Coral Detail */}
        <div className="absolute top-1/4 left-1/4 opacity-10 rotate-45 pointer-events-none">
            <div className="w-24 h-5 bg-orange-400 doodle-border" />
            <div className="w-5 h-24 bg-orange-400 doodle-border -ml-5" />
        </div>
      </section>

      {/* Final Level - The Abyss City & Contact */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 bg-transparent relative overflow-hidden">
        {/* Colorful City Background - Abstract Silhouettes */}
        <div className="absolute bottom-0 w-full h-[60%] flex items-end justify-around pointer-events-none opacity-[0.15]">
            <div className="w-32 h-[80%] bg-cyan-500 doodle-border" />
            <div className="w-48 h-[60%] bg-purple-500 doodle-border" />
            <div className="w-24 h-[90%] bg-blue-500 doodle-border" />
            <div className="w-40 h-[70%] bg-indigo-500 doodle-border" />
            <div className="w-32 h-[85%] bg-cyan-600 doodle-border" />
            <div className="hidden lg:block w-36 h-[75%] bg-teal-500 doodle-border" />
        </div>
        
        <DoodleBox title="DROP A LINE" className="max-w-xl w-full bg-black/40 relative z-10">
           <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-cyan-200 tracking-widest">EMAIL</label>
                <input type="email" placeholder="you@example.com" className="w-full bg-white/10 border-2 border-white/20 rounded-xl p-4 outline-none focus:border-yellow-400 transition-colors font-bold" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-cyan-200 tracking-widest">MESSAGE</label>
                <textarea rows={4} placeholder="Let's build something cool..." className="w-full bg-white/10 border-2 border-white/20 rounded-xl p-4 outline-none focus:border-yellow-400 transition-colors resize-none font-bold" />
              </div>
              <button type="button" className="w-full py-5 bg-yellow-400 text-ocean-abyss font-black rounded-2xl doodle-shadow hover:scale-[0.98] active:scale-95 transition-transform tracking-wider">
                SEND MESSAGE
              </button>
           </form>
        </DoodleBox>

          {/* Social Fish Hub */}
          <div className="mt-20 flex flex-wrap justify-center gap-14 max-w-5xl z-10">
             {[
               { Icon: Linkedin, href: "https://www.linkedin.com/in/linkabhisheksingh/", label: "LinkedIn" },
               { Icon: Instagram, href: "https://instagram.com/abhiwabhi", label: "Instagram" },
               { Icon: Github, href: "https://github.com/abhiwabhi", label: "GitHub" },
               { Icon: Music, href: "#", label: "Spotify" },
               { Icon: Music, href: "#", label: "Apple Music" },
               { Icon: Youtube, href: "#", label: "YouTube" },
               { Icon: Youtube, href: "#", label: "YouTube Music" },
               { Icon: Gamepad2, href: "https://steamcommunity.com/id/abhiwabhi/", label: "Steam" },
               { Icon: Gamepad2, href: "#", label: "yapsalot#mwah" }
             ].map((social, i) => (
               <motion.a
                 key={i}
                 href={social.href}
                 target="_blank"
                 rel="noopener noreferrer"
                 animate={{
                   y: [0, -20, 0],
                   x: [0, Math.sin(i) * 15, 0],
                   rotate: [0, Math.sin(i) * 5, 0]
                 }}
                 transition={{
                   duration: 4 + (i % 3),
                   repeat: Infinity,
                   ease: "easeInOut",
                 }}
                 className="group relative flex flex-col items-center"
               >
                 <div className="w-20 h-12 bg-cyan-400/30 rounded-full border-2 border-cyan-400/50 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-ocean-abyss transition-all duration-300 doodle-shadow">
                    <social.Icon size={20} />
                    {/* Tail */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-5 h-5 bg-inherit border-l-2 border-b-2 border-cyan-400/50 rotate-45 group-hover:border-ocean-abyss transition-colors" />
                    {/* Bubble Label */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-ocean-deep text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none doodle-border -rotate-3 shadow-xl">
                      {social.label}
                    </div>
                 </div>
               </motion.a>
             ))}
          </div>

        
        <div className="mt-16 text-sm font-bold opacity-30 tracking-widest uppercase">
          © 2026 ABHIWABHI • Made with bubbles & cookies
        </div>
      </section>
    </main>
  );
}
