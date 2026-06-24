import React, { useState } from 'react';
import { 
  GraduationCap, BookOpen, Award, Compass, Search, 
  Calendar, CheckCircle2, ShieldAlert, ArrowRight, 
  BookMarked, School, Users, Network, Presentation,
  X, Layers, Trophy, Cpu
} from 'lucide-react';
import { Link } from 'react-router-dom';
import MediaSlidesPage from './mediaslide';

const Academic = () => {
  const [activeTrack, setActiveTrack] = useState(0);
  const [showSlidePreview, setShowSlidePreview] = useState(false);

  // Directly mapping your provided asset arrays into strategic viewports
  const images = {
    heroBg: "/IMG-20260603-WA0000.jpg",      // Primary structural identity focus
    paradigm: "/IMG-20260603-WA0001.jpg",    // Educational/Administrative vision context
    quranTrack: "/IMG-20260603-WA0002.jpg",  // Noble Qur'an & Hifzh module display
    arabicTrack: "/IMG-20260603-WA0003.jpg", // Classical Arabic resource display
    stemTrack: "/IMG-20260603-WA0004.jpg",   // Vocational/STEM infrastructure workspace
  };

  const educationalTracks = [
    {
      title: "Noble Qur'an & Hifzh Programs",
      icon: <BookMarked size={22} />,
      bgColor: "bg-blue-50 text-blue-900 border-blue-200/60",
      image: images.quranTrack,
      tagline: "Preserving Sound Articulation & Authentic Transmission",
      items: [
        "Structured Memorization (Hifzh) tracks for all age brackets.",
        "Advanced Tajweed (Art of Recitation) and phonetic articulation.",
        "Continuous evaluation, revision frameworks, and certification (Ijazah).",
        "Tafseer (Exegesis) and practical application of foundational ethics."
      ]
    },
    {
      title: "Classical Arabic & Islamic Civilization",
      icon: <Compass size={22} />,
      bgColor: "bg-amber-50 text-amber-900 border-amber-200/60",
      image: images.arabicTrack,
      tagline: "Deciphering Heritage Through Rigorous Linguistic Immersion",
      items: [
        "Linguistic immersion: Arabic grammar (Nahw), morphology (Sarf), and rhetoric (Balaghah).",
        "Historical contextualization of Islamic jurisprudence and classical heritage.",
        "Development of text-critical reading skills for classical scientific resources.",
        "Cross-cultural orientation modules matching community growth requirements."
      ]
    },
    {
      title: "Conventional & Vocational Frameworks",
      icon: <School size={22} />,
      bgColor: "bg-emerald-50 text-emerald-900 border-emerald-200/60",
      image: images.stemTrack,
      tagline: "Driving Technological Autonomy & Local Economic Production",
      items: [
        "Standard primary, secondary, and functional literacy structures.",
        "Integrated Science, Technology, Engineering, and Mathematics (STEM) models.",
        "Vocational enterprise training tailored to fast-track economic autonomy.",
        "Critical thinking, soft skills, and localized civic responsibility."
      ]
    }
  ];

  const outreaches = [
    { type: "Academic Seminars", frequency: "Quarterly Focus", desc: "Specialized research symposia on contemporary issues, ethics, and community welfare solutions." },
    { type: "Public Lectures & Workshops", frequency: "Bi-Monthly Tracks", desc: "Open assemblies addressing spiritual purification, ethics, drug abuse mitigation, and family values." },
    { type: "Vocational Bootcamps", frequency: "Seasonal Deployments", desc: "Intensive training cycles focused on technical skill acquisitions, business management, and digital literacy." }
  ];

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-slate-900 overflow-x-hidden antialiased">
      
     

      {/* ========================================================================= */}
      {/* HERO SECTION WITH IMG-20260603-WA0000.jpg                                 */}
      {/* ========================================================================= */}
      <section className="relative bg-slate-950 py-36 px-4 text-center text-white overflow-hidden">
        <div 
          className="absolute inset-0 opacity-25 bg-cover bg-center mix-blend-overlay"
          style={{ backgroundImage: `url(${images.heroBg})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-stone-50"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-2">
           <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight mb-6 max-w-4xl mx-auto leading-tight drop-shadow">
            At-Tasfiyah for Classical Arabic and Qur'anic Sciences Academy
          </h1>
          <p className="text-sm sm:text-lg lg:text-xl text-slate-200 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            Constructing rigorous, authentic, and holistic models that bridge classical Islamic values with contemporary scientific knowledge for structural societal advancement.
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CORE PHILOSOPHY & PARADIGM WITH IMG-20260603-WA0001.jpg                   */}
      {/* ========================================================================= */}
      <section className="py-20 lg:py-28 bg-stone-50 relative z-10 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-stone-200/80 shadow-xl shadow-stone-200/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-blue-800 font-bold uppercase tracking-widest text-xs block mb-2">Our Core Paradigm</span>
                  <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                    An Uncompromising Equilibrium of Sacred and Empirical Sciences
                  </h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  The Academy's academic policy rejects the fragmentation of knowledge. We implement an integrated framework where intellectual advancement balances spiritual growth, ensuring development metrics are rooted in transparency, ethics, and mutual social protection.
                </p>
                <div className="border-l-4 border-amber-500 pl-4 py-1 italic text-gray-500 text-sm sm:text-base bg-stone-50 rounded-r-xl pr-4">
                  "Nurturing individuals who excel in technological capacity while embodying deep ethical standards, sincerity, and communal accountability."
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden shadow-xl border border-stone-200/80 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[420px] group">
                  <img 
                    src={images.paradigm} 
                    alt="Academy Campus Environment" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
                </div>
              </div>

            </div>

            {/* Strategic Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-12 border-t border-stone-100">
              {[
                { title: "Inclusive Accessibility", desc: "Programs engineered to cut across all barriers, extending opportunities without sectarian or discrimination markers." },
                { title: "Research Driven", desc: "Utilizing empirical social frameworks and educational diagnostics to isolate issues and measure training impact accurately." },
                { title: "Vocational Readiness", desc: "Direct connection between abstract instruction and practical industry paths like technological expansion and digital enterprise." },
                { title: "Ethical Oversight", desc: "Strict focus on eliminating system corruption by cultivating personal honor, transparency, and administrative discipline." }
              ].map((pillar, index) => (
                <div key={index} className="p-5 rounded-xl bg-stone-50/60 border border-stone-200/60 hover:bg-stone-50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">{pillar.title}</h4>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
            <MediaSlidesPage/>

      {/* ========================================================================= */}
      {/* INTERACTIVE TRACK MATRIX WITH COHORT IMAGES (WA0002, WA0003, WA0004)       */}
      {/* ========================================================================= */}
      <section className="py-20 bg-stone-100 border-y border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">Integrated Curriculums</h2>
            <p className="text-gray-500 text-sm sm:text-base mt-2">Core specializations executed within our primary tracks and civilization orientation hubs.</p>
            <div className="h-1 w-14 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Tab Controller Container */}
          <div className="flex flex-col lg:flex-row gap-8 items-stretch">
            
            {/* Left Column: Interactive Navigation */}
            <div className="w-full lg:w-5/12 flex flex-col justify-start space-y-3">
              {educationalTracks.map((track, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTrack(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 group ${
                    activeTrack === idx 
                      ? 'bg-white shadow-md border-blue-600/40 ring-1 ring-blue-600/10' 
                      : 'bg-stone-50/80 border-stone-200 hover:bg-white'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                    activeTrack === idx ? 'bg-blue-900 text-white' : 'bg-white text-slate-700'
                  }`}>
                    {track.icon}
                  </div>
                  <div className="truncate">
                    <h3 className={`text-sm sm:text-base font-bold transition-colors ${activeTrack === idx ? 'text-blue-950' : 'text-slate-800'}`}>
                      {track.title}
                    </h3>
                    <p className="text-xs text-slate-400 truncate mt-0.5">{track.tagline}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Right Column: Display Viewport Content Card */}
            <div className="w-full lg:w-7/12">
              <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[420px] h-full">
                
                <div className="p-6 sm:p-8 md:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-blue-800 uppercase block mb-1">Academy Core Framework</span>
                    <h3 className="text-lg sm:text-2xl font-bold text-slate-900 leading-tight">
                      {educationalTracks[activeTrack].title}
                    </h3>
                    <div className="h-0.5 w-10 bg-amber-500 my-3"></div>
                    
                    <ul className="space-y-3 pt-2">
                      {educationalTracks[activeTrack].items.map((item, i) => (
                        <li key={i} className="text-xs sm:text-sm text-gray-600 leading-relaxed flex items-start gap-2.5">
                          <span className="text-amber-500 font-bold shrink-0 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase pt-4 border-t border-stone-100">
                    Academy Operational Blueprint Matrix Standard // Verified
                  </div>
                </div>

                {/* Photo Viewer Viewport Panel */}
                <div className="relative min-h-[240px] md:min-h-auto md:col-span-5 bg-stone-900 overflow-hidden">
                  <img 
                    key={activeTrack} // Key attribute forces clear re-render animations on transitions
                    src={educationalTracks[activeTrack].image} 
                    alt={educationalTracks[activeTrack].title}
                    className="absolute inset-0 w-full h-full object-cover animate-fadeIn duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-white via-transparent to-transparent opacity-90 md:opacity-100"></div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>
        <MediaSlidesPage/>
      {/* ========================================================================= */}
      {/* PUBLIC ENLIGHTENMENT EXTENSION SERVICE MODULE                            */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-4 space-y-5">
              <div>
                <span className="text-blue-800 font-bold uppercase tracking-widest text-xs block mb-1">External Channels</span>
                <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">Public Enlightenment Platforms</h2>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                Beyond traditional cohorts, the academy acts as an educational anchor for the general community, driving systemic progress through accessible external training modules.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xl hover:bg-slate-800 transition-colors shadow-sm w-full sm:w-auto justify-center sm:justify-start">
                Inquire on Schedules <ArrowRight size={14} />
              </Link>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {outreaches.map((outreach, i) => (
                <div key={i} className="p-5 sm:p-6 bg-stone-50/50 rounded-2xl border border-stone-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-stone-50 transition-colors">
                  <div className="max-w-xl">
                    <span className="text-[10px] font-mono font-bold uppercase text-amber-700 bg-amber-100 border border-amber-200 px-2 py-0.5 rounded-md">
                      {outreach.frequency}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-2 mb-1">{outreach.type}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{outreach.desc}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 shrink-0 self-end sm:self-center">
                    <BookOpen size={13} />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* INFRASTRUCTURE BLUEPRINT LONG-TERM MATRIX                                  */}
      {/* ========================================================================= */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white rounded-[2rem] mx-4 md:mx-8 lg:mx-12 mb-20 p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')]"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center md:text-left mb-12">
            <span className="text-amber-400 font-bold uppercase tracking-widest text-xs block mb-2">Developmental Blueprint</span>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-tight">Strategic Academy Infrastructure Goals</h2>
            <div className="h-1 w-14 bg-amber-500 mt-3 rounded-full mx-auto md:mx-0"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {[
              { icon: <Layers size={18} />, title: "Integrated Academy Campus Setup", desc: "Developing complete physical campus environments structured from introductory levels advancing systematically to full high-tier institutional architectures." },
              { icon: <Compass size={18} />, title: "Civilization Orientation Outposts", desc: "Establishing modern specialized resource libraries and research chambers focused on scientific archiving and value integration." },
              { icon: <Cpu size={18} />, title: "ICT & Digital Empowerment Labs", desc: "Deploying computing arrays to host software engineering, data management, network protocols, and advanced business technical classes." },
              { icon: <Network size={18} />, title: "Specialized Values & Educational Broadcasting", desc: "Leveraging modern media production pipelines, telecommunications platforms, and digital arrays to make instruction universally accessible." }
            ].map((node, i) => (
              <div key={i} className="flex gap-4 items-start p-5 sm:p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold shrink-0 border border-amber-500/20">
                  {node.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base mb-1 text-white">{node.title}</h4>
                  <p className="text-xs text-blue-100/70 leading-relaxed">{node.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-center">
            <Link to="/" className="text-xs font-bold uppercase tracking-widest text-amber-400 hover:text-amber-300 transition-colors flex items-center justify-center gap-2">
              Return to Main Portal Framework <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* PRESENTATION MODAL OVERLAY INLINE SYSTEM                                   */}
      {/* ========================================================================= */}
      {showSlidePreview && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-stone-900 rounded-3xl w-full max-w-5xl overflow-hidden border border-stone-800 shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Modal Header Control Pane */}
            <div className="bg-stone-950 p-4 px-6 border-b border-stone-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Presentation className="text-amber-400" size={18} />
                <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-mono">Academic Presentation Deck Viewport</span>
              </div>
              <button 
                onClick={() => setShowSlidePreview(false)}
                className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            {/* Content Display */}
            <div className="p-4 bg-stone-950 overflow-y-auto flex-grow flex items-center justify-center">
              <div className="w-full aspect-[16/9] bg-stone-900 rounded-xl border border-stone-800 flex items-center justify-center relative overflow-hidden">
                <iframe 
                  src="/attasfiyah_academic_blueprint.html" 
                  title="Academy Slide Deck Frame"
                  className="w-full h-full border-none bg-stone-900"
                  sandbox="allow-scripts allow-same-origin"
                />
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="bg-stone-950 p-4 px-6 border-t border-stone-800 text-center text-xs text-stone-500 font-mono shrink-0">
              Press Escape or Click Close button above to return back to web portal interface viewport.
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Academic;