import React, { useState, useEffect, useRef } from 'react';
import { 
  Copy, 
  Menu, 
  X, 
  Twitter, 
  Send, 
  ExternalLink, 
  Heart, 
  Zap, 
  TrendingUp, 
  ShieldCheck, 
  Coins,
  Globe,
  MessageCircle,
  BarChart3,
  Image as ImageIcon,
  Download,
  Rocket
} from 'lucide-react';

// --- ANIMATION STYLES (Injected for Single File Portability) ---
const AnimationStyles = () => (
  <style>{`
    @keyframes floatUp {
      0% { transform: translateY(100vh); opacity: 0; }
      10% { opacity: 0.8; }
      90% { opacity: 0.8; }
      100% { transform: translateY(-20vh); opacity: 0; }
    }
    @keyframes scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-scroll {
      animation: scroll 40s linear infinite;
    }
  `}</style>
);

// --- FLOATING BUBBLES COMPONENT ---
const FloatingBubbles = () => {
  const messages = [
    "bro pls .1 sol",
    "hey legend...",
    "rent due help",
    "wallet empty :(",
    "just 0.05 sol pls",
    "wagmi if u send",
    "i beg u legend",
    "need gas fees",
    "check dm pls",
    "sending u good vibes for sol",
    "yo reply guy here",
    "notice me senpai",
    "solana summer pls",
    "dev do something"
  ];

  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    // Generate bubbles only on client side to prevent hydration mismatches
    const newBubbles = messages.map((msg, i) => ({
      id: i,
      text: msg,
      left: `${Math.random() * 95}%`,
      animationDuration: `${20 + Math.random() * 15}s`,
      delay: `${Math.random() * 20}s`,
      scale: 0.8 + Math.random() * 0.4,
      color: Math.random() > 0.5 ? 'bg-[#34C759]' : 'bg-[#007AFF]',
      tail: Math.random() > 0.5 ? 'rounded-tr-sm' : 'rounded-tl-sm'
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 h-full w-full">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="absolute bottom-[-100px]" // Initial position off-screen
          style={{
            left: b.left,
            animation: `floatUp ${b.animationDuration} linear infinite`,
            animationDelay: b.delay,
          }}
        >
          {/* Inner div handles scale to avoid transform conflicts with animation */}
          <div 
            className={`${b.color} text-white px-5 py-3 rounded-3xl ${b.tail} text-sm md:text-base font-bold shadow-xl opacity-80`}
            style={{ transform: `scale(${b.scale})` }}
          >
            {b.text}
          </div>
        </div>
      ))}
    </div>
  );
};

// --- INFINITE IMAGE SCROLL COMPONENT ---
const ImageMarquee = () => {
  // Array for image1.png through image10.png
  const images = Array.from({ length: 10 }, (_, i) => i + 1);
  
  // Duplicate array for seamless looping
  const loopImages = [...images, ...images];

  return (
    <div className="w-full bg-[#111] border-y border-white/10 py-8 overflow-hidden relative z-20">
      <div className="flex w-max animate-scroll">
        {loopImages.map((num, index) => (
          <div key={index} className="mx-4 flex-shrink-0">
            <img 
              src={`/image${num}.png`} 
              alt={`Legend ${num}`} 
              className="h-64 w-auto rounded-xl border-2 border-[#FFD700] object-cover shadow-[0_0_15px_rgba(255,215,0,0.3)]"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = `<div class="h-64 w-48 bg-gray-800 rounded-xl border-2 border-[#FFD700] flex items-center justify-center text-gray-500 text-xs text-center p-4">Image #${num}<br/>Missing</div>`;
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// --- TWEET EMBED COMPONENT ---
const TweetEmbed = () => {
  useEffect(() => {
    // Check if script already exists to avoid duplicates
    if (!document.querySelector('script[src="https://platform.twitter.com/widgets.js"]')) {
      const script = document.createElement("script");
      script.src = "https://platform.twitter.com/widgets.js";
      script.async = true;
      document.body.appendChild(script);
    } else {
      // If script exists, force re-render of widgets
      if (window.twttr && window.twttr.widgets) {
        window.twttr.widgets.load();
      }
    }
  }, []);

  return (
    <div className="flex justify-center w-full min-h-[400px] h-auto bg-black rounded-2xl border border-[#333] p-4 items-center">
      <blockquote className="twitter-tweet" data-theme="dark" data-dnt="true" data-align="center">
        <p lang="en" dir="ltr">
          Legend coin to the world... TikTok to the world.<br/><br/>
          This is just a start and many more legends will be fed all across the world 🌍
        </p>
        &mdash; Thicc Thug Taskforce (@TTTASKFORCE69) <a href="https://twitter.com/TTTASKFORCE69/status/2006837959991980485?ref_src=twsrc%5Etfw">January 1, 2026</a>
      </blockquote> 
    </div>
  );
};

// --- MEME GENERATOR COMPONENT ---
const MemeGenerator = () => {
  const [selectedImage, setSelectedImage] = useState(1);
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const canvasRef = useRef(null);

  // Generate list of images (meme1.png to meme10.png)
  const images = Array.from({ length: 10 }, (_, i) => i + 1);

  // Draw on Canvas whenever text or image changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    // Path to images in the public folder
    img.src = `/meme${selectedImage}.png`; 
    img.crossOrigin = "anonymous";

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      // Draw Image
      ctx.drawImage(img, 0, 0);
      drawText(ctx, canvas);
    };

    // Fallback for preview mode if images aren't uploaded yet
    img.onerror = () => {
        canvas.width = 600;
        canvas.height = 400;
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#333';
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Image /meme${selectedImage}.png not found`, canvas.width/2, canvas.height/2);
        ctx.font = '14px sans-serif';
        ctx.fillText(`(Place images in public/ folder locally)`, canvas.width/2, canvas.height/2 + 30);
        drawText(ctx, canvas);
    }
    
    const drawText = (ctx, canvas) => {
        // Text Styles (Impact Font, White with Black Outline)
        const fontSize = canvas.width * 0.1; // Responsive font size
        const lineHeight = fontSize * 1.2;
        const maxWidth = canvas.width * 0.9;
        
        ctx.font = `900 ${fontSize}px Impact`;
        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = fontSize * 0.05;
        ctx.textAlign = 'center';

        // Function to wrap text
        const wrapText = (text, x, y, maxWidth, lineHeight, isBottom) => {
            const words = text.toUpperCase().split(' ');
            let line = '';
            let lines = [];

            for(let n = 0; n < words.length; n++) {
              let testLine = line + words[n] + ' ';
              let metrics = ctx.measureText(testLine);
              let testWidth = metrics.width;
              if (testWidth > maxWidth && n > 0) {
                lines.push(line);
                line = words[n] + ' ';
              } else {
                line = testLine;
              }
            }
            lines.push(line);

            // Calculate start Y. If bottom, shift up by total height of lines
            let startY = y;
            if (isBottom) {
                startY = y - ((lines.length - 1) * lineHeight);
            }

            for(let k = 0; k < lines.length; k++) {
                ctx.strokeText(lines[k], x, startY + (k * lineHeight));
                ctx.fillText(lines[k], x, startY + (k * lineHeight));
            }
        };

        // Draw Top Text
        if (topText) {
            wrapText(topText, canvas.width / 2, fontSize + 20, maxWidth, lineHeight, false);
        }

        // Draw Bottom Text
        if (bottomText) {
            wrapText(bottomText, canvas.width / 2, canvas.height - 40, maxWidth, lineHeight, true);
        }
    }

  }, [selectedImage, topText, bottomText]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `legend-meme-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="bg-[#111] border border-white/10 rounded-[3rem] p-6 md:p-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#FFD700] to-[#34C759]"></div>
      
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-black italic uppercase">
          Meme <span className="text-[#34C759]">Kitchen</span>
        </h2>
        <p className="text-gray-400">Cook up some pasta for the raids.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Controls */}
        <div className="space-y-6">
          <div className="bg-black/40 p-4 rounded-2xl border border-white/10">
            <label className="text-xs font-bold text-[#FFD700] uppercase mb-2 block">1. Select Template</label>
            <div className="grid grid-cols-5 gap-2">
              {images.map((num) => (
                <button
                  key={num}
                  onClick={() => setSelectedImage(num)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImage === num ? 'border-[#34C759] scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img 
                    src={`/meme${num}.png`} 
                    alt={`Meme ${num}`} 
                    className="w-full h-full object-cover" 
                    onError={(e) => {
                        e.target.style.display='none';
                        e.target.parentElement.classList.add('bg-gray-800', 'flex', 'items-center', 'justify-center');
                        e.target.parentElement.innerHTML = `<span class="text-xs text-gray-500">#${num}</span>`;
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Top Text</label>
              <input 
                type="text" 
                placeholder="WHEN YOU SEE..."
                className="w-full bg-[#222] border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:outline-none focus:border-[#FFD700]"
                value={topText}
                onChange={(e) => setTopText(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Bottom Text</label>
              <input 
                type="text" 
                placeholder="THE CHART PUMPING"
                className="w-full bg-[#222] border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:outline-none focus:border-[#FFD700]"
                value={bottomText}
                onChange={(e) => setBottomText(e.target.value)}
              />
            </div>
          </div>

          <button 
            onClick={handleDownload}
            className="w-full bg-[#FFD700] text-black font-black text-xl py-4 rounded-xl hover:bg-[#ffe44d] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,215,0,0.3)]"
          >
            <Download size={24} /> DOWNLOAD MEME
          </button>
        </div>

        {/* Preview */}
        <div className="bg-[#050505] rounded-2xl border border-gray-800 p-4 flex items-center justify-center min-h-[400px]">
          <canvas ref={canvasRef} className="max-w-full h-auto rounded-lg shadow-2xl" />
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Raid Simulator State
  const [begCount, setBegCount] = useState(0);
  const [solScavenged, setSolScavenged] = useState(0);
  const [raidMessage, setRaidMessage] = useState("Ready to beg?");
  const [raidRank, setRaidRank] = useState("Broke Intern");

  // UPDATED CONTRACT ADDRESS
  const contractAddress = "J4ixzSEG99FWNoHRYfoaE3y2e7T7e7KX8NKNPy96pump";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Raid Simulator Logic
  const handleRaid = () => {
    const outcomes = [
      { msg: "Seen. No reply.", val: 0 },
      { msg: "Sent you 0.001 SOL.", val: 0.001 },
      { msg: "Blocked instantly by @patty_fi.", val: 0 },
      { msg: "OMG a real Legend! 0.1 SOL received.", val: 0.1 },
      { msg: "Meteor pinned them down. No funds.", val: 0 },
      { msg: "Raid success! 0.02 SOL secured.", val: 0.02 },
      { msg: "Top G sent 0.5 SOL. What color is your Bugatti?", val: 0.5 },
      { msg: "'Get a job' - reply from 10 accounts.", val: 0 },
      { msg: "Received 0.00001 SOL (dust). Disrespectful.", val: 0.00001 },
      { msg: "Influencer quoted you: 'This guy is grinding'. No SOL though.", val: 0 },
      { msg: "Wallet flagged as 'Professional Beggar'.", val: 0 },
      { msg: "You spammed too hard. Twitter jail for 1 hour.", val: 0 },
      { msg: "Dev sent you 1 SOL! (You woke up, it was a dream).", val: 0 },
    ];

    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
    const newSol = solScavenged + outcome.val;
    setBegCount(begCount + 1);
    setSolScavenged(newSol);
    setRaidMessage(outcome.msg);

    if (newSol > 1) setRaidRank("Legendary Commander");
    else if (newSol > 0.5) setRaidRank("Elite Beggar");
    else if (newSol > 0.1) setRaidRank("Reply Guy");
    else if (newSol > 0) setRaidRank("Intern");
  };

  const NavLink = ({ href, children }) => (
    <a 
      href={href} 
      className="text-gray-300 hover:text-[#FFD700] transition-colors font-bold uppercase tracking-wider text-sm py-2"
      onClick={() => setIsMenuOpen(false)}
    >
      {children}
    </a>
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-[#34C759] selection:text-white relative overflow-x-hidden">
      
      {/* Styles for Animations */}
      <AnimationStyles />

      {/* GLOBAL BACKGROUND BUBBLES */}
      <FloatingBubbles />

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#09090b]/80 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-black text-white flex items-center gap-2 italic tracking-tighter">
            <span className="text-2xl">👑</span> $LEGEND
          </div>
          
          <div className="hidden md:flex gap-8 items-center">
            <NavLink href="#stats">Stats</NavLink>
            <NavLink href="#raid">Raid Sim</NavLink>
            <NavLink href="#meme-kitchen">Meme Gen</NavLink>
            <NavLink href="#philanthropy">Impact</NavLink>
            
            {/* Join Community Button - Desktop */}
            <a 
              href="https://x.com/i/communities/2003523155730616378" 
              target="_blank" 
              rel="noreferrer"
              className="bg-white/10 text-white border border-white/20 font-bold px-4 py-2 rounded-lg hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Twitter size={16} /> Join Legends
            </a>

            <a 
              href={`https://pump.fun/${contractAddress}`}
              target="_blank" 
              rel="noreferrer"
              className="bg-white text-black font-black px-5 py-2 rounded-lg hover:bg-[#FFD700] transition-all transform hover:-translate-y-0.5"
            >
              BUY ON PUMP
            </a>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#09090b] border-b border-white/10 p-6 flex flex-col items-center gap-6 shadow-2xl animate-in slide-in-from-top-5">
            <NavLink href="#stats">Stats</NavLink>
            <NavLink href="#raid">Raid Sim</NavLink>
            <NavLink href="#meme-kitchen">Meme Gen</NavLink>
            <NavLink href="#philanthropy">Impact</NavLink>
            <a 
              href="https://x.com/i/communities/2003523155730616378" 
              target="_blank" 
              rel="noreferrer"
              className="text-[#FFD700] font-bold flex items-center gap-2"
            >
              <Twitter size={16} /> Join The Legends
            </a>
          </div>
        )}
      </nav>

      {/* MAIN CONTENT WRAPPER - Relative z-10 so it sits above bubbles */}
      <main className="relative z-10 pt-32 pb-20 space-y-32">
        
        {/* HERO SECTION */}
        <section className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-bold text-[#FFD700] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#34C759] animate-pulse"></span>
              OFFICIAL CURRENCY OF REPLY GUYS
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
              BECOME A <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-yellow-200 to-[#FFD700] drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]">
                LEGEND
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
              The first memecoin powered by begging, memes, and charity. 
              Join the taskforce.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
               <a href={`https://pump.fun/${contractAddress}`} className="w-full md:w-auto bg-[#34C759] text-white px-8 py-4 rounded-xl font-black text-lg hover:bg-[#2db54d] hover:scale-105 transition-all shadow-[0_0_20px_rgba(52,199,89,0.4)] flex items-center justify-center gap-2">
                 <Rocket size={20} /> BUY ON PUMP.FUN
               </a>
               <a href={`https://dexscreener.com/solana/${contractAddress}`} target="_blank" rel="noreferrer" className="w-full md:w-auto bg-[#1a1a1a] border border-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#2a2a2a] transition-all flex items-center justify-center gap-2">
                 <BarChart3 size={20} className="text-blue-400"/> DEXSCREENER
               </a>
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
              <code className="bg-black/40 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-lg text-gray-400 font-mono text-sm md:text-base">
                {contractAddress.slice(0,6)}...{contractAddress.slice(-6)}
              </code>
              <button onClick={copyToClipboard} className="text-gray-400 hover:text-white transition-colors">
                {copied ? <ShieldCheck size={20} className="text-green-500"/> : <Copy size={20}/>}
              </button>
            </div>
          </div>
        </section>

        {/* IMAGE MARQUEE / INFINITE SCROLL */}
        <ImageMarquee />

        {/* STATS & TOKENOMICS */}
        <section id="stats" className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:border-[#FFD700]/50 transition-colors group">
              <div className="flex justify-between items-start mb-4">
                <Coins className="text-gray-500 group-hover:text-[#FFD700] transition-colors" />
                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-gray-300">SUPPLY</span>
              </div>
              <h3 className="text-4xl font-black">~1B</h3>
              <p className="text-gray-400 text-sm mt-2">Total Tokens</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:border-[#FFD700]/50 transition-colors group">
              <div className="flex justify-between items-start mb-4">
                <Zap className="text-gray-500 group-hover:text-[#FFD700] transition-colors" />
                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-gray-300">CIRCULATING</span>
              </div>
              <h3 className="text-4xl font-black">215M+</h3>
              <p className="text-gray-400 text-sm mt-2">In Circulation</p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:border-[#FFD700]/50 transition-colors group">
              <div className="flex justify-between items-start mb-4">
                <TrendingUp className="text-gray-500 group-hover:text-[#FFD700] transition-colors" />
                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-gray-300">LIQUIDITY</span>
              </div>
              <h3 className="text-4xl font-black">LOCKED</h3>
              <p className="text-gray-400 text-sm mt-2">Raydium & Jupiter</p>
            </div>
          </div>
        </section>

        {/* MEME GENERATOR SECTION */}
        <section id="meme-kitchen" className="container mx-auto px-4">
          <MemeGenerator />
        </section>

        {/* RAID SIMULATOR */}
        <section id="raid" className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left space-y-6">
              <h2 className="text-5xl font-black italic">
                TRAIN TO <span className="text-[#34C759]">BEG</span>
              </h2>
              <p className="text-xl text-gray-400">
                The streets of X (Twitter) are harsh. Hone your reply-guy skills in our simulator before you risk your dignity for real SOL.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="w-12 h-12 bg-[#FFD700]/20 rounded-full flex items-center justify-center text-[#FFD700] font-black">1</div>
                  <div className="text-left">
                    <p className="font-bold text-white">Press Button</p>
                    <p className="text-xs text-gray-400">Send a risky DM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="w-12 h-12 bg-[#FFD700]/20 rounded-full flex items-center justify-center text-[#FFD700] font-black">2</div>
                  <div className="text-left">
                    <p className="font-bold text-white">Get Rejected (or Paid)</p>
                    <p className="text-xs text-gray-400">RNG Gods decide your fate</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full max-w-sm">
              <div className="bg-black border-4 border-gray-800 rounded-[3rem] p-4 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20"></div>
                <div className="bg-[#1c1c1e] rounded-[2.5rem] h-[500px] flex flex-col relative overflow-hidden">
                  <div className="bg-[#2c2c2e] p-4 pt-8 text-center border-b border-gray-700">
                    <p className="text-xs text-gray-400">To:</p>
                    <p className="font-bold text-white">@ElonMusk</p>
                  </div>
                  <div className="flex-1 p-4 flex flex-col justify-end space-y-4">
                    <div className="self-end bg-[#007AFF] text-white px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%] text-sm">
                      Pls sir 0.1 sol for food? 🥺
                    </div>
                    {raidMessage !== "Ready to beg?" && (
                       <div className="self-start bg-[#3a3a3c] text-white px-4 py-2 rounded-2xl rounded-tl-sm max-w-[80%] text-sm animate-in slide-in-from-left-2 fade-in">
                         {raidMessage}
                       </div>
                    )}
                  </div>
                  <div className="p-4 bg-[#2c2c2e] border-t border-gray-700">
                    <div className="flex justify-between text-xs text-gray-400 mb-2 font-mono">
                      <span>Rank: {raidRank}</span>
                      <span>SOL: {solScavenged.toFixed(3)}</span>
                    </div>
                    <button 
                      onClick={handleRaid}
                      className="w-full bg-[#34C759] hover:bg-[#2db54d] text-white font-bold py-3 rounded-full flex items-center justify-center gap-2 transition-transform active:scale-95"
                    >
                      <Send size={18} /> SEND BEG
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LORE SECTION */}
        <section id="about" className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-[#111] to-black border border-white/10 rounded-[3rem] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700] blur-[150px] opacity-10 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="space-y-6 text-center max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-black uppercase italic">
                  The <span className="text-[#FFD700]">Origin</span>
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Launched in late 2025, <span className="text-[#FFD700] font-bold">$LEGEND</span> is the currency of the "reply guy" economy. Born from a viral video and endorsed by the internet's most chaotic figures, we turned "begging for gas fees" into a philanthropic movement.
                </p>
                <div className="p-6 bg-white/5 rounded-2xl border-l-4 border-[#FFD700] text-left">
                  <p className="italic text-gray-400">
                    "Please legend a meteor had me pinned to the ground I need .02 to escape..."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PHILANTHROPY */}
        <section id="philanthropy" className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Content */}
            <div className="space-y-8 order-2 md:order-1">
               <div className="flex items-center gap-3">
                 <Heart size={40} className="text-red-500 animate-pulse" />
                 <span className="text-[#FFD700] font-bold tracking-widest uppercase">Philanthropy</span>
               </div>
               
               <h2 className="text-4xl md:text-6xl font-black leading-tight">
                  REAL WORLD <br/>
                  <span className="text-white text-stroke-gold">IMPACT</span>
               </h2>
               
               <p className="text-xl text-gray-400">
                  While you beg for SOL, we feed the world. 
                  <br/><span className="text-white font-bold">Jan 1, 2026:</span> First food distribution in Nigeria completed.
               </p>

               {/* Stats Grid */}
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#1a1a1a] p-4 rounded-xl border border-white/5">
                    <div className="text-2xl font-bold text-[#FFD700] mb-1">100%</div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest">Community Driven</div>
                  </div>
                  <div className="bg-[#1a1a1a] p-4 rounded-xl border border-white/5">
                    <div className="text-2xl font-bold text-blue-500 mb-1">Global</div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest">Expansion Soon</div>
                  </div>
               </div>
            </div>

            {/* Right Column: Tweet */}
            <div className="order-1 md:order-2">
               <TweetEmbed />
            </div>

          </div>
        </section>

        {/* ROADMAP */}
        <section id="roadmap" className="container mx-auto px-4 pb-20">
           <h2 className="text-center text-3xl font-black text-gray-500 mb-12 uppercase tracking-widest">The Master Plan</h2>
           <div className="grid md:grid-cols-3 gap-8 text-center md:text-left relative">
             <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-[#FFD700] to-gray-800 z-0 opacity-20"></div>
             
             {[
               { phase: "PHASE 1", title: "The Begging", desc: "Launch. Raids. Nigeria Feed.", status: "text-[#FFD700]" },
               { phase: "PHASE 2", title: "The Expansion", desc: "1000 Paid Tasks. Viral Clips.", status: "text-white" },
               { phase: "PHASE 3", title: "The Legend", desc: "CEX Listings. Global Charity.", status: "text-gray-500" }
             ].map((item, i) => (
               <div key={i} className="relative z-10 bg-[#09090b] p-6">
                 <div className={`text-sm font-bold mb-2 ${item.status}`}>{item.phase}</div>
                 <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                 <p className="text-gray-400">{item.desc}</p>
               </div>
             ))}
           </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 bg-black border-t border-white/10 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-black text-2xl text-white italic">$LEGEND</h4>
            <p className="text-xs text-gray-500 mt-2">© 2026 Legend Taskforce.</p>
          </div>
          <div className="flex gap-6 items-center">
            <a href="https://x.com/i/communities/2003523155730616378" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors"><Twitter /></a>
            <a href={`https://pump.fun/${contractAddress}`} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-green-400 transition-colors"><Rocket /></a>
            <a href={`https://dexscreener.com/solana/${contractAddress}`} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors"><BarChart3 /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};
 
export default App;