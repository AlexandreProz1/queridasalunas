import React, { useState, useEffect, useRef } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Code2, 
  Sparkles, 
  Heart, 
  Calendar, 
  ChevronRight, 
  ChevronLeft, 
  Send, 
  Trash2, 
  CheckCircle2, 
  Award, 
  Laptop, 
  Users, 
  MessageSquare,
  Volume2,
  VolumeX,
  Share2,
  Bookmark,
  Compass,
  Star,
  Quote
} from 'lucide-react';

// Pre-seeded inspirational testimonials
interface Testimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  tag: string;
  date: string;
  avatarBg: string;
}

const initialTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Mariana Silva',
    role: 'Formanda Dev Front-End',
    message: 'Entrei no curso sem saber o que era uma div, e hoje saio construindo aplicações completas. A união de nossa turma foi a nossa maior fortaleza. Obrigada a todas as colegas e professores!',
    tag: 'Gratidão',
    date: '25/06/2026',
    avatarBg: 'from-rose-500 to-pink-500'
  },
  {
    id: '2',
    name: 'Gabriela Santos',
    role: 'UI/UX Designer & Dev',
    message: 'Conciliar trabalho, vida pessoal e código não foi fácil, mas olhar para trás e ver nossa evolução faz cada noite em claro valer a pena. Somos imparáveis!',
    tag: 'Orgulho',
    date: '25/06/2026',
    avatarBg: 'from-amber-400 to-orange-500'
  },
  {
    id: '3',
    name: 'Beatriz Costa',
    role: 'Engenheira de Software',
    message: 'Mais do que aprender sintaxe, aprendi sobre resiliência, empatia e o poder de mulheres na tecnologia. Que orgulho fazer parte desta história com vocês!',
    tag: 'Sinergia',
    date: '24/06/2026',
    avatarBg: 'from-indigo-500 to-purple-600'
  }
];

// Timeline milestones
interface Milestone {
  id: number;
  title: string;
  period: string;
  icon: React.ReactNode;
  subtitle: string;
  description: string;
  accentColor: string;
  highlightText: string;
}

// Gallery items
interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  gradient: string;
  details: string;
}

export default function App() {
  // States
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('Aluna Graduada');
  const [newMessage, setNewMessage] = useState('');
  const [newTag, setNewTag] = useState('Gratidão');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [audioPlayedOnce, setAudioPlayedOnce] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);

  // References
  const journeyRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const muralRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load and seed testimonials from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('depoimentos_turma');
    if (saved) {
      try {
        setTestimonials(JSON.parse(saved));
      } catch (e) {
        setTestimonials(initialTestimonials);
      }
    } else {
      setTestimonials(initialTestimonials);
      localStorage.setItem('depoimentos_turma', JSON.stringify(initialTestimonials));
    }
  }, []);

  // Set up background sound effect or synthesized notes (Web Audio API fallback if no external file)
  const synthWarmNote = (freq: number, type: 'sine' | 'triangle', duration: number) => {
    if (isMuted) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.value = freq;
      
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio context block bypass
    }
  };

  const playCelebrationSound = () => {
    if (isMuted) return;
    // Arpeggio of celebration
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        synthWarmNote(freq, 'sine', 1.5);
      }, idx * 150);
    });
  };

  // Trigger interactive confetti overlay
  const triggerConfetti = () => {
    setConfettiActive(true);
    playCelebrationSound();
    setTimeout(() => {
      setConfettiActive(false);
    }, 4500);
  };

  // Auto trigger once on load
  useEffect(() => {
    const timer = setTimeout(() => {
      triggerConfetti();
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Handle message submission
  const handleSubmitTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newMessage.trim()) return;

    const bgOptions = [
      'from-rose-500 to-pink-500',
      'from-amber-400 to-orange-500',
      'from-indigo-500 to-purple-600',
      'from-teal-400 to-emerald-500',
      'from-sky-500 to-blue-600'
    ];
    const randomBg = bgOptions[Math.floor(Math.random() * bgOptions.length)];

    const newDepo: Testimonial = {
      id: Date.now().toString(),
      name: newName.trim(),
      role: newRole.trim() || 'Aluna Graduada',
      message: newMessage.trim(),
      tag: newTag,
      date: new Date().toLocaleDateString('pt-BR'),
      avatarBg: randomBg
    };

    const updated = [newDepo, ...testimonials];
    setTestimonials(updated);
    localStorage.setItem('depoimentos_turma', JSON.stringify(updated));

    // Reset inputs & celebrate
    setNewName('');
    setNewMessage('');
    setFormSubmitted(true);
    triggerConfetti();

    setTimeout(() => {
      setFormSubmitted(false);
    }, 4000);
  };

  const handleDeleteTestimonial = (id: string) => {
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonials(updated);
    localStorage.setItem('depoimentos_turma', JSON.stringify(updated));
    synthWarmNote(180, 'triangle', 0.2);
  };

  // Navigation Helper
  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    synthWarmNote(440, 'sine', 0.1);
  };

  // Timeline Data
  const milestones: Milestone[] = [
    {
      id: 0,
      title: "O Início da Jornada",
      period: "Mês 01",
      icon: <BookOpen className="w-5 h-5 text-rose-300" />,
      subtitle: "Desbravando o Desconhecido",
      description: "O primeiro contato com o terminal, HTML semântico, variáveis e a doce empolgação de ver um 'Hello World' impresso no navegador. Superamos juntas o medo do desconhecido.",
      accentColor: "border-rose-400/50 bg-rose-500/10 text-rose-300",
      highlightText: "Primeiros Passos"
    },
    {
      id: 1,
      title: "Desbravando a Lógica",
      period: "Mês 02",
      icon: <Code2 className="w-5 h-5 text-amber-300" />,
      subtitle: "Bugs, Loops e Condições",
      description: "As semanas em que a nossa mente se abriu para pensar de forma lógica. Desvendamos funções, matrizes, arrays e aprendemos a ler mensagens de erro com orgulho e paciência.",
      accentColor: "border-amber-400/50 bg-amber-500/10 text-amber-300",
      highlightText: "Mente Programadora"
    },
    {
      id: 2,
      title: "Elegância & Sentimento",
      period: "Mês 03",
      icon: <Compass className="w-5 h-5 text-indigo-300" />,
      subtitle: "Arquitetura Visual UX/UI",
      description: "Aprendemos que a usabilidade é o coração do software. Unindo conceitos de psicologia das cores, espaçamento, tipografia expressiva e criando caminhos intuitivos para nossos usuários.",
      accentColor: "border-indigo-400/50 bg-indigo-500/10 text-indigo-300",
      highlightText: "Prototipagem Humana"
    },
    {
      id: 3,
      title: "Sinergia e Projetos",
      period: "Mês 04",
      icon: <Users className="w-5 h-5 text-teal-300" />,
      subtitle: "Trabalho em Equipe",
      description: "Nossos primeiros projetos colaborativos no GitHub. Branchs, merges, conflitos resolvidos de mãos dadas e a incrível experiência de criar juntas soluções fantásticas para o mundo real.",
      accentColor: "border-teal-400/50 bg-teal-500/10 text-teal-300",
      highlightText: "Criação Coletiva"
    },
    {
      id: 4,
      title: "O Voo das Graduadas",
      period: "Mês 05",
      icon: <GraduationCap className="w-5 h-5 text-pink-300" />,
      subtitle: "Prontas para o Futuro",
      description: "Mais do que programadoras ou designers: agora somos criadoras de tecnologia com voz e propósito. Carregamos o conhecimento técnico e os laços eternos que criamos aqui.",
      accentColor: "border-pink-400/50 bg-pink-500/10 text-pink-300",
      highlightText: "Graduação Vitoriosa"
    }
  ];

  // Gallery Data
  const galleryItems: GalleryItem[] = [
    {
      id: 'g1',
      title: 'Noites de Debug',
      category: 'Momento de Integração',
      description: 'Onde o cansaço dava lugar à risada e ao apoio mútuo.',
      gradient: 'from-slate-900 via-indigo-950/70 to-slate-900',
      details: 'Sessões intensas de monitoria online regadas a café, sorrisos e a sensação indescritível de finalmente ver o console limpo de erros!'
    },
    {
      id: 'g2',
      title: 'Apresentação do Hackathon',
      category: 'Projetos de Impacto',
      description: 'Ideias inovadoras para problemas reais de nossa sociedade.',
      gradient: 'from-slate-900 via-rose-950/60 to-slate-900',
      details: 'Desenvolvemos um aplicativo voltado à saúde mental e liderança feminina, unindo wireframes de alta fidelidade e integrações dinâmicas de API.'
    },
    {
      id: 'g3',
      title: 'A Sinergia do Grupo',
      category: 'Nossa Comunidade',
      description: 'Mulheres que apoiam mulheres para alcançar o topo.',
      gradient: 'from-slate-900 via-amber-950/50 to-slate-900',
      details: 'Nosso grupo de WhatsApp e encontros semanais que serviram de refúgio, espaço de desabafo e, acima de tudo, celebração de cada pequena vitória de cada colega.'
    },
    {
      id: 'g4',
      title: 'O Portfólio Perfeito',
      category: 'Desenvolvimento e Arte',
      description: 'Interfaces interativas que contam nossas trajetórias.',
      gradient: 'from-slate-900 via-purple-950/60 to-slate-900',
      details: 'Projetamos portfólios elegantes usando as melhores práticas de SEO, acessibilidade WCAG e animações de alta fluidez.'
    },
    {
      id: 'g5',
      title: 'Momento de Transição',
      category: 'Carreira',
      description: 'Preparação para entrevistas de tecnologia.',
      gradient: 'from-slate-900 via-teal-950/60 to-slate-900',
      details: 'Simulações de entrevistas técnicas, feedbacks construtivos e construção de perfis de destaque que mostram nossa verdadeira paixão.'
    }
  ];

  const handleNextMilestone = () => {
    setActiveMilestone((prev) => (prev + 1) % milestones.length);
    synthWarmNote(523.25, 'sine', 0.15);
  };

  const handlePrevMilestone = () => {
    setActiveMilestone((prev) => (prev - 1 + milestones.length) % milestones.length);
    synthWarmNote(392.00, 'sine', 0.15);
  };

  const toggleSound = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    if (!nextState) {
      // play welcome chime
      setTimeout(() => {
        synthWarmNote(523.25, 'sine', 0.3);
        synthWarmNote(659.25, 'sine', 0.3);
        synthWarmNote(783.99, 'sine', 0.5);
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden selection:bg-rose-500/30 selection:text-white">
      
      {/* Interactive Confetti Overlay */}
      {confettiActive && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 65 }).map((_, i) => {
            const randomX = Math.random() * 100; // %
            const randomDelay = Math.random() * 3; // s
            const randomDuration = Math.random() * 3 + 2; // s
            const randomScale = Math.random() * 0.8 + 0.4;
            const colors = ['bg-rose-400', 'bg-amber-400', 'bg-indigo-400', 'bg-teal-400', 'bg-pink-400', 'bg-purple-400'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            return (
              <div 
                key={i}
                className={`absolute rounded-sm ${randomColor} animate-bounce opacity-80`}
                style={{
                  left: `${randomX}%`,
                  top: `-20px`,
                  width: `${8 * randomScale}px`,
                  height: `${14 * randomScale}px`,
                  transform: `rotate(${Math.random() * 360}deg)`,
                  animation: `fallDown ${randomDuration}s linear infinite`,
                  animationDelay: `${randomDelay}s`
                }}
              />
            );
          })}
        </div>
      )}

      {/* Styled Animation Keyframes in Style tag */}
      <style>{`
        @keyframes fallDown {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(105vh) rotate(720deg);
            opacity: 0;
          }
        }
        .text-glow {
          text-shadow: 0 0 20px rgba(244, 63, 94, 0.3);
        }
        .gold-glow {
          text-shadow: 0 0 20px rgba(245, 158, 11, 0.4);
        }
      `}</style>

      {/* Background Ambience Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-5%] left-[-15%] w-[65vw] h-[65vw] bg-rose-900/15 rounded-full blur-[160px]"></div>
        <div className="absolute top-[35%] right-[-10%] w-[55vw] h-[55vw] bg-indigo-950/30 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[60vw] h-[60vw] bg-amber-950/15 rounded-full blur-[160px]"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[45vw] h-[45vw] bg-rose-950/15 rounded-full blur-[140px]"></div>
        
        {/* Discretely sparkling stars / background noise */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-12 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping duration-1000"></div>
          <div className="absolute top-48 right-1/4 w-1 h-1 bg-amber-300 rounded-full"></div>
          <div className="absolute top-1/3 left-10 w-1.5 h-1.5 bg-rose-400 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 right-12 w-1 h-1 bg-indigo-300 rounded-full"></div>
          <div className="absolute bottom-40 left-1/3 w-1 h-1 bg-emerald-300 rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-pink-300 rounded-full animate-ping"></div>
        </div>
      </div>

      {/* Persistent floating controls (Sound, Celebrar, Share) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col md:flex-row gap-3 items-end md:items-center">
        {/* Sound Feedback toggle */}
        <button 
          onClick={toggleSound}
          id="sound-toggle-btn"
          className="flex items-center justify-center p-3.5 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 rounded-full transition-all hover:scale-110 group shadow-lg shadow-black/20"
          title={isMuted ? "Ativar efeitos sonoros" : "Mutar efeitos sonoros"}
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-rose-300/80 group-hover:text-rose-400 transition-colors" />
          ) : (
            <Volume2 className="w-5 h-5 text-rose-400 animate-pulse" />
          )}
        </button>

        {/* Dynamic Celebration Thrower */}
        <button 
          onClick={triggerConfetti}
          id="confetti-throw-btn"
          className="flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-rose-500/20 transition-all hover:scale-105 active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-amber-200 animate-spin" />
          <span>Celebrar!</span>
        </button>
      </div>

      {/* Elegant minimalist Navigation Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 via-rose-400 to-amber-300 flex items-center justify-center shadow-md shadow-rose-500/10">
            <GraduationCap className="w-5.5 h-5.5 text-slate-950 stroke-[1.8]" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold block leading-none">Turma Alpha</span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400">Graduação 2026</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-slate-400 font-semibold">
          <button onClick={() => scrollTo(journeyRef)} className="hover:text-rose-400 transition-colors cursor-pointer">Jornada</button>
          <button onClick={() => scrollTo(messageRef)} className="hover:text-rose-400 transition-colors cursor-pointer">Mensagem</button>
          <button onClick={() => scrollTo(galleryRef)} className="hover:text-rose-400 transition-colors cursor-pointer">Galeria</button>
          <button onClick={() => scrollTo(muralRef)} className="hover:text-rose-400 transition-colors cursor-pointer">Mural de Depoimentos</button>
        </nav>

        <button 
          onClick={() => scrollTo(muralRef)}
          id="nav-action-btn"
          className="px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 transition-all rounded-full text-xs font-semibold tracking-wider text-slate-300 hover:text-white"
        >
          Deixar Recado
        </button>
      </header>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-24">

        {/* SECTION 1: HERO CONTAINER (Deskside Grid layout) */}
        <section className="py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Hero Left Column (Info / Titles) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-xs text-rose-400 font-semibold mb-6">
              <Star className="w-3.5 h-3.5 fill-current text-rose-400 animate-pulse" />
              <span>Formatura de Desenvolvimento e Design • Turma Alpha 2026</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-serif text-white font-medium leading-tight mb-6">
              A Jornada <br />
              <span className="italic font-light text-rose-300">de Vocês</span> <br />
              Apenas <span className="relative">
                Começou
                <span className="absolute left-0 bottom-1 w-full h-[3px] bg-gradient-to-r from-rose-500 to-amber-500 rounded-full"></span>
              </span>.
            </h1>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-10">
              Cada linha de código, cada protótipo desafiador e cada superação moldaram as profissionais brilhantes que vocês são hoje. O mundo está pronto para acolher a sua luz e as suas criações.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button 
                onClick={() => scrollTo(journeyRef)}
                id="hero-primary-btn"
                className="px-8 py-4 bg-white hover:bg-slate-100 text-slate-950 rounded-full font-bold text-sm tracking-wider transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-white/5"
              >
                <span>Nossa Jornada</span>
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
              <button 
                onClick={() => scrollTo(galleryRef)}
                id="hero-secondary-btn"
                className="px-8 py-4 border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.06] backdrop-blur-sm rounded-full font-semibold text-sm tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <span>Ver Galeria</span>
              </button>
            </div>

            {/* Quick Metrics of Pride */}
            <div className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-white/5 w-full max-w-lg">
              <div>
                <span className="block text-3xl font-bold font-serif text-rose-400">100%</span>
                <span className="text-[11px] uppercase tracking-wider text-slate-400">Dedicação</span>
              </div>
              <div>
                <span className="block text-3xl font-bold font-serif text-amber-300">450h+</span>
                <span className="text-[11px] uppercase tracking-wider text-slate-400">De Códigos</span>
              </div>
              <div>
                <span className="block text-3xl font-bold font-serif text-teal-400">Eterno</span>
                <span className="text-[11px] uppercase tracking-wider text-slate-400">Orgulho</span>
              </div>
            </div>
          </div>

          {/* Hero Right Column (Beautiful immersive collage mockup) */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Outer Glow behind */}
              <div className="absolute inset-0 bg-gradient-to-tr from-rose-500 to-indigo-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              
              {/* Floating UI Elements resembling code editor & wireframes */}
              <div className="absolute top-10 left-6 right-6 bottom-10 bg-slate-900/90 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-xl flex flex-col justify-between overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-400/80"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 tracking-widest">jornada_sucesso.tsx</span>
                </div>

                <div className="my-auto space-y-4">
                  <p className="text-rose-300 font-mono text-xs leading-relaxed">
                    <span className="text-indigo-400">const</span> <span className="text-amber-300">alunasEstudiosas</span> = [<span className="text-teal-300">"Resiliência"</span>, <span className="text-teal-300">"Criatividade"</span>, <span className="text-teal-300">"Amizade"</span>];
                  </p>
                  <p className="text-slate-300 font-mono text-xs leading-relaxed">
                    alunasEstudiosas.<span className="text-blue-300">forEach</span>((habilidade) =&gt; &#123;
                    <br />
                    &nbsp;&nbsp;console.log(<span className="text-emerald-300">`A força de vocês é: $&#123;habilidade&#125; 🚀`</span>);
                    <br />
                    &#125;);
                  </p>
                  <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center gap-3">
                    <Award className="w-8 h-8 text-amber-300 animate-bounce" />
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">Status do Código</p>
                      <p className="text-[10px] text-teal-400">Build bem sucedida. Prontas para decolar!</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5 text-slate-400 text-[10px]">
                  <span>✨ Design & Código Integrados</span>
                  <span>v1.0.0</span>
                </div>
              </div>

              {/* Decorative Floating badges around the mock card */}
              <div className="absolute -top-4 -right-2 p-3.5 bg-rose-500 text-white rounded-2xl shadow-xl shadow-rose-500/20 flex items-center justify-center transform rotate-6 hover:rotate-0 transition-transform">
                <Heart className="w-5 h-5 fill-current" />
              </div>

              <div className="absolute -bottom-4 -left-4 p-4 bg-slate-900 border border-white/10 rounded-2xl shadow-xl flex items-center gap-3 transform -rotate-3">
                <div className="w-8 h-8 rounded-full bg-amber-400/25 flex items-center justify-center text-amber-300">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">Formadas!</p>
                  <p className="text-[10px] text-slate-400">Próxima Parada: O Topo</p>
                </div>
              </div>

            </div>
          </div>

        </section>


        {/* SECTION 2: NOSSA JORNADA (Timeline) */}
        <section id="journey" ref={journeyRef} className="py-20 border-t border-white/5 relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold">Resgate das Memórias</span>
            <h2 className="text-3xl sm:text-5xl font-serif text-white mt-2 mb-4">Nossa Linda Jornada</h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Navegue pelos marcos marcantes que definiram nosso caminho ao longo do curso. Cada fase representou um pilar para a construção de quem somos hoje.
            </p>
          </div>

          {/* Interactive Timeline Layout */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-[40px] p-6 sm:p-10 relative">
            
            {/* Top Milestones Dots Navigator */}
            <div className="relative mb-12">
              {/* Center connecting line */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2 z-0 hidden md:block"></div>
              
              {/* Highlight active path */}
              <div 
                className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-rose-500 to-amber-500 -translate-y-1/2 z-0 hidden md:block transition-all duration-500"
                style={{ width: `${(activeMilestone / (milestones.length - 1)) * 100}%` }}
              ></div>

              {/* Milestones Buttons */}
              <div className="relative z-10 flex flex-col md:flex-row justify-between gap-4 md:gap-0">
                {milestones.map((milestone, idx) => {
                  const isActive = idx === activeMilestone;
                  return (
                    <button
                      key={milestone.id}
                      onClick={() => {
                        setActiveMilestone(idx);
                        synthWarmNote(261.63 + idx * 50, 'sine', 0.15);
                      }}
                      className="flex md:flex-col items-center gap-3 md:gap-2 group focus:outline-none cursor-pointer"
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        isActive 
                          ? 'bg-rose-500 border-rose-400 text-white shadow-lg shadow-rose-500/30 scale-110' 
                          : 'bg-slate-900 border-white/10 text-slate-400 group-hover:border-white/30 group-hover:text-slate-200'
                      }`}>
                        {milestone.icon}
                      </div>
                      <div className="text-left md:text-center">
                        <span className={`block text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-rose-400' : 'text-slate-500'}`}>
                          {milestone.period}
                        </span>
                        <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-slate-400'}`}>
                          {milestone.highlightText}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Milestone Card details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/[0.02] border border-white/5 rounded-3xl p-6 sm:p-8">
              
              {/* Left Column of Card (Highlight Badge & Visual Icon) */}
              <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className={`p-6 rounded-3xl border ${milestones[activeMilestone].accentColor} mb-4 inline-flex items-center justify-center`}>
                  {React.cloneElement(milestones[activeMilestone].icon as React.ReactElement, { className: "w-12 h-12 stroke-[1.5]" })}
                </div>
                <span className="text-xs font-mono text-rose-300 font-bold tracking-wider uppercase mb-1">
                  {milestones[activeMilestone].period}
                </span>
                <h3 className="text-2xl font-serif text-white font-semibold">
                  {milestones[activeMilestone].title}
                </h3>
              </div>

              {/* Right Column of Card (Body Text & Navigation) */}
              <div className="lg:col-span-8 flex flex-col justify-between h-full">
                <div>
                  <h4 className="text-lg font-serif italic text-amber-200/95 mb-4 font-medium">
                    "{milestones[activeMilestone].subtitle}"
                  </h4>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {milestones[activeMilestone].description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-4">
                  <div className="text-xs text-slate-500 font-mono">
                    Marcos {activeMilestone + 1} de {milestones.length}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handlePrevMilestone}
                      className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title="Voltar"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNextMilestone}
                      className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title="Avançar"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>


        {/* SECTION 3: MENSAGEM DO PROFESSOR (Helena Rios tribute card) */}
        <section id="professor-message" ref={messageRef} className="py-20 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Avatar & Card representation */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative group">
                {/* Visual frame highlights */}
                <div className="absolute inset-0 bg-gradient-to-tr from-rose-500 to-amber-400 rounded-[38px] blur-lg opacity-35 group-hover:opacity-50 transition-all duration-300"></div>
                
                {/* Frame of the picture */}
                <div className="relative w-72 h-88 bg-gradient-to-b from-slate-800 to-slate-900 border border-white/15 rounded-[32px] p-4 flex flex-col justify-between shadow-2xl">
                  
                  {/* Decorative abstract visual standing for picture */}
                  <div className="relative w-full h-[65%] rounded-2xl overflow-hidden bg-gradient-to-tr from-rose-950 via-slate-950 to-indigo-950 flex items-center justify-center border border-white/5">
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-950/80"></div>
                    <Users className="w-16 h-16 text-rose-400/45 animate-pulse" />
                    <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                      <span className="text-[10px] text-amber-200 font-bold uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Mentora de Tecnologia
                      </span>
                    </div>
                  </div>

                  {/* Identification and text */}
                  <div className="text-left pt-4">
                    <h4 className="text-xl font-serif text-white font-bold leading-tight">Dra. Helena Rios</h4>
                    <p className="text-xs text-rose-400/80 uppercase tracking-widest font-bold mt-0.5">Professora & Desenvolvedora Sênior</p>
                    <p className="text-[10px] text-slate-500 mt-2 font-mono">"Mais de 15 anos transformando código em arte"</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inspiring Message content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <span className="text-xs uppercase tracking-widest text-rose-400 font-bold mb-4 block">Carta Inspiradora</span>
              <h2 className="text-3xl sm:text-5xl font-serif text-white mb-6 leading-tight">Mensagem da Mentoria</h2>
              
              <div className="relative">
                <Quote className="absolute -top-6 -left-6 w-12 h-12 text-white/[0.04] stroke-[1.5]" />
                <div className="space-y-6 text-slate-300 text-sm sm:text-base leading-relaxed">
                  <p className="italic">
                    "Queridas alunas, ver a evolução de cada uma de vocês ao longo desta jornada foi o meu maior prêmio profissional e pessoal. Lembro com orgulho do primeiro dia: as dúvidas sobre lógica, a hesitação antes de digitar a primeira linha de código, os primeiros wireframes."
                  </p>
                  <p>
                    "Durante as aulas, vi em cada olhar o cansaço ser vencido pela determinação. Vocês superaram desafios de escopo, lidaram com bugs inexplicáveis e, acima de tudo, construíram pontes entre vocês através de uma empatia generosa."
                  </p>
                  <p className="font-medium text-amber-200/90">
                    "O mundo da tecnologia precisa desesperadamente de soluções criadas por mulheres como vocês. Mulheres com visão refinada de UX/UI, arquitetura de código impecável e a coragem necessária para inovar de verdade."
                  </p>
                  <p className="italic text-slate-400">
                    "Nunca parem de estudar, nunca aceitem menos do que o espaço que vocês merecem por direito, e levem essa amizade poderosa para sempre. Estou imensamente orgulhosa de vocês!"
                  </p>
                </div>
              </div>

              {/* Core Reminders of the Mentor */}
              <div className="flex flex-wrap gap-3 mt-10">
                <span className="px-4 py-2 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-300 font-semibold">✨ Resiliência</span>
                <span className="px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 font-semibold">🚀 Aprendizado Contínuo</span>
                <span className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-xs text-indigo-300 font-semibold">🤝 Sororidade</span>
                <span className="px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-xl text-xs text-teal-300 font-semibold">💻 Autonomia</span>
              </div>
            </div>

          </div>
        </section>


        {/* SECTION 4: GALERIA BENTO GRID */}
        <section id="gallery" ref={galleryRef} className="py-20 border-t border-white/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold">Nossa História Visual</span>
            <h2 className="text-3xl sm:text-5xl font-serif text-white mt-2 mb-4">Galeria de Conquistas</h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Vislumbres de noites em claro, sessões de design colaborativo e a vibração única de construir algo espetacular juntas. Clique para mergulhar nos detalhes.
            </p>
          </div>

          {/* Elegant Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            
            {/* Box 1 (Wide 4 Columns) */}
            <div 
              onClick={() => setSelectedGalleryItem(galleryItems[0])}
              className="md:col-span-4 min-h-[300px] bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-white/10 rounded-[32px] p-8 flex flex-col justify-between group hover:border-white/20 transition-all duration-300 cursor-pointer relative overflow-hidden shadow-xl"
            >
              {/* Overlay glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-rose-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <div className="flex justify-between items-start relative z-10">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-slate-300 uppercase tracking-wider">
                  {galleryItems[0].category}
                </span>
                <Compass className="w-5 h-5 text-indigo-400/60" />
              </div>
              
              <div className="relative z-10 pt-16">
                <h3 className="text-2xl sm:text-3xl font-serif text-white font-medium mb-2 group-hover:text-rose-300 transition-colors">
                  {galleryItems[0].title}
                </h3>
                <p className="text-slate-400 text-sm max-w-xl">
                  {galleryItems[0].description}
                </p>
              </div>
            </div>

            {/* Box 2 (2 Columns) */}
            <div 
              onClick={() => setSelectedGalleryItem(galleryItems[1])}
              className="md:col-span-2 min-h-[300px] bg-gradient-to-bl from-slate-900 via-rose-950/30 to-slate-900 border border-white/10 rounded-[32px] p-8 flex flex-col justify-between group hover:border-white/20 transition-all duration-300 cursor-pointer relative overflow-hidden shadow-xl"
            >
              <div className="flex justify-between items-start">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-slate-300 uppercase tracking-wider">
                  {galleryItems[1].category}
                </span>
                <Laptop className="w-5 h-5 text-rose-400/60" />
              </div>

              <div className="pt-16">
                <h3 className="text-2xl font-serif text-white font-medium mb-2 group-hover:text-rose-300 transition-colors">
                  {galleryItems[1].title}
                </h3>
                <p className="text-slate-400 text-sm">
                  {galleryItems[1].description}
                </p>
              </div>
            </div>

            {/* Box 3 (2 Columns) */}
            <div 
              onClick={() => setSelectedGalleryItem(galleryItems[2])}
              className="md:col-span-2 min-h-[300px] bg-gradient-to-tr from-slate-900 via-amber-950/30 to-slate-900 border border-white/10 rounded-[32px] p-8 flex flex-col justify-between group hover:border-white/20 transition-all duration-300 cursor-pointer relative overflow-hidden shadow-xl"
            >
              <div className="flex justify-between items-start">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-slate-300 uppercase tracking-wider">
                  {galleryItems[2].category}
                </span>
                <Users className="w-5 h-5 text-amber-300/60" />
              </div>

              <div className="pt-16">
                <h3 className="text-2xl font-serif text-white font-medium mb-2 group-hover:text-amber-200 transition-colors">
                  {galleryItems[2].title}
                </h3>
                <p className="text-slate-400 text-sm">
                  {galleryItems[2].description}
                </p>
              </div>
            </div>

            {/* Box 4 (Wide 4 Columns with beautiful highlight text and white backdrop card) */}
            <div 
              className="md:col-span-4 min-h-[300px] bg-white text-slate-950 rounded-[32px] p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 bg-slate-950/5 border border-slate-950/10 rounded-full text-[10px] text-slate-600 uppercase tracking-wider font-bold">
                    Destaque Coletivo
                  </span>
                  <Award className="w-6 h-6 text-rose-500 animate-bounce" />
                </div>
                <h3 className="text-2xl sm:text-4xl font-serif font-bold italic tracking-tight leading-tight text-slate-900 mb-4">
                  "O conhecimento é o nosso superpoder."
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-slate-950/10 border border-slate-950/20 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-800">Resiliência</span>
                  <span className="px-3 py-1 bg-slate-950/10 border border-slate-950/20 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-800">Inovação</span>
                  <span className="px-3 py-1 bg-slate-950/10 border border-slate-950/20 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-800">Empatia</span>
                  <span className="px-3 py-1 bg-slate-950/10 border border-slate-950/20 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-800">Foco Técnico</span>
                </div>
              </div>

              <p className="text-slate-700 text-sm sm:text-base font-medium max-w-2xl leading-relaxed">
                Cada protótipo polido, cada debate caloroso nas aulas e cada noite superada moldaram em nós a certeza de que somos engenheiras da nossa própria realidade.
              </p>
            </div>

          </div>

          {/* Lightbox Modal for Gallery detail */}
          {selectedGalleryItem && (
            <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-6">
              <div 
                className="bg-slate-900 border border-white/10 rounded-[36px] p-6 sm:p-10 max-w-2xl w-full relative overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl"></div>
                
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-rose-400 font-mono font-bold block mb-1">
                      {selectedGalleryItem.category}
                    </span>
                    <h4 className="text-3xl font-serif text-white font-medium">
                      {selectedGalleryItem.title}
                    </h4>
                  </div>
                  <button 
                    onClick={() => setSelectedGalleryItem(null)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-6 mb-6">
                  <p className="text-slate-300 text-base leading-relaxed mb-4 italic">
                    "{selectedGalleryItem.description}"
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {selectedGalleryItem.details}
                  </p>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-500 font-mono">
                  <span>✨ Memória da Turma Alpha 2026</span>
                  <button 
                    onClick={() => {
                      triggerConfetti();
                      setSelectedGalleryItem(null);
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-rose-500 to-amber-500 text-white rounded-full font-bold uppercase tracking-wider text-[10px]"
                  >
                    Celebrar Este Momento
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>


        {/* SECTION 5: MURAL DE CONQUISTAS & HABILIDADES */}
        <section className="py-20 border-t border-white/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold">Mural de Conquistas</span>
            <h2 className="text-3xl sm:text-5xl font-serif text-white mt-2 mb-4">Competências que Desenvolvemos</h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Nossa capacitação foi integral. Consolidamos as habilidades de maior relevância do ecossistema de tecnologia atual, unindo mente analítica e sensibilidade visual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Skill Card 1 */}
            <div className="bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/5 hover:border-white/15 rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-6 group-hover:scale-110 transition-transform">
                  <Laptop className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-white font-semibold mb-3">Front-End Moderno</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Proficiência total em HTML semântico, estilizações modulares com Tailwind CSS, estruturação reativa em JavaScript e componentes desacoplados de alto rendimento.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>React & Componentes</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            {/* Skill Card 2 */}
            <div className="bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/5 hover:border-white/15 rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-300 mb-6 group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-white font-semibold mb-3">Interfaces UX/UI</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Habilidade nata para arquitetar caminhos cognitivos intuitivos, wireframes interativos de alta fidelidade, sistemas de design consistentes e design centrado nas pessoas.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>Figma & Design Systems</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            {/* Skill Card 3 */}
            <div className="bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/5 hover:border-white/15 rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-white font-semibold mb-3">Resolução de Bugs</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Mente analítica e paciência para desconstruir problemas complexos de código e renderização em pequenas tarefas solucionáveis de forma lógica, limpa e padronizada.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>Debug e Otimização</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            {/* Skill Card 4 */}
            <div className="bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/5 hover:border-white/15 rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-white font-semibold mb-3">Colaboração Ágil</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Comunicação clara usando Git/GitHub Flow, metodologias ágeis de desenvolvimento (Scrum e Kanban), revisões construtivas de código e co-criação inspiradora.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>Scrum & Git Flow</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

          </div>
        </section>


        {/* SECTION 6: GUESTBOOK / MURAL DE DEPOIMENTOS (Interactive LocalStorage Form + Board) */}
        <section id="mural" ref={muralRef} className="py-20 border-t border-white/5 relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Testimonial submission form */}
            <div className="lg:col-span-5 flex flex-col justify-start">
              <span className="text-xs uppercase tracking-widest text-rose-400 font-bold mb-3 block">Interatividade</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-white mb-6">Mural de Depoimentos</h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
                Queridas alunas, este espaço é de vocês! Deixem registrado o seu carinho, uma frase marcante da turma ou um agradecimento especial. Suas palavras persistirão para sempre na nossa galeria virtual de lembranças.
              </p>

              {/* Success Notification Alert */}
              {formSubmitted ? (
                <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-3xl text-emerald-300 flex items-start gap-4 mb-6 animate-in fade-in duration-300">
                  <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-400" />
                  <div>
                    <h5 className="font-bold text-sm">Depoimento Publicado!</h5>
                    <p className="text-xs mt-1 text-emerald-400/90">Sua mensagem já brilha no mural. Obrigado por espalhar gratidão e boas energias pela nossa turma!</p>
                  </div>
                </div>
              ) : null}

              {/* Form card */}
              <form onSubmit={handleSubmitTestimonial} className="bg-white/[0.02] border border-white/10 rounded-[32px] p-6 sm:p-8 relative overflow-hidden backdrop-blur-xl">
                
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-rose-500/5 to-amber-500/5 rounded-full blur-xl"></div>
                
                <div className="space-y-6 relative z-10">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Seu Nome Completo</label>
                    <input 
                      type="text" 
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Ex: Ana Maria Mendonça" 
                      required
                      className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-5 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-rose-400/70 transition-all focus:ring-2 focus:ring-rose-500/15"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Qual seu papel?</label>
                      <select 
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-rose-400/70 transition-all"
                      >
                        <option value="Aluna Graduada">Aluna Graduada</option>
                        <option value="UI/UX Designer">UI/UX Designer</option>
                        <option value="Desenvolvedora">Desenvolvedora</option>
                        <option value="Professora">Professora</option>
                        <option value="Visitante Especial">Visitante</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Categoria</label>
                      <select 
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-rose-400/70 transition-all"
                      >
                        <option value="Gratidão">Gratidão</option>
                        <option value="Orgulho">Orgulho</option>
                        <option value="Sinergia">Sinergia</option>
                        <option value="Vitória">Vitória</option>
                        <option value="Lembrança">Lembrança</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Sua Mensagem de Despedida</label>
                    <textarea 
                      rows={4}
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Escreva algo emocionante, lembre de momentos felizes ou faça agradecimentos à turma..."
                      required
                      className="w-full bg-slate-950/60 border border-white/10 rounded-2xl px-5 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-rose-400/70 transition-all focus:ring-2 focus:ring-rose-500/15 resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    id="submit-testimonial-btn"
                    className="w-full py-4 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-rose-500/10 hover:shadow-rose-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span>Fixar no Mural de Depoimentos</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column: Board of public testimonials */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-rose-400" />
                  Depoimentos Ativos ({testimonials.length})
                </span>
                <span className="text-[10px] text-rose-300 font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
                  Tempo Real
                </span>
              </div>

              {/* Scrollable list panel */}
              <div className="space-y-6 max-h-[580px] overflow-y-auto pr-2 custom-scrollbar">
                {testimonials.map((testimonial) => (
                  <div 
                    key={testimonial.id}
                    className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl relative overflow-hidden group hover:border-white/15 transition-all hover:scale-[1.01]"
                  >
                    {/* Corner gradient tag accent */}
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] text-slate-300 uppercase font-mono font-bold">
                        {testimonial.tag}
                      </span>
                      
                      {/* Delete option if not pre-seeded */}
                      <button 
                        onClick={() => handleDeleteTestimonial(testimonial.id)}
                        className="p-1 bg-white/5 border border-white/5 rounded-md text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                        title="Deletar este depoimento"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-start gap-4">
                      {/* Avatar initial letters */}
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${testimonial.avatarBg} text-white flex items-center justify-center font-bold text-sm tracking-wide shrink-0`}>
                        {testimonial.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()}
                      </div>

                      <div>
                        <div className="mb-2">
                          <h4 className="text-sm font-semibold text-white leading-tight">
                            {testimonial.name}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {testimonial.role} • {testimonial.date}
                          </span>
                        </div>
                        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light italic">
                          "{testimonial.message}"
                        </p>
                      </div>
                    </div>

                  </div>
                ))}

                {testimonials.length === 0 ? (
                  <div className="text-center py-16 bg-white/[0.01] border border-dashed border-white/10 rounded-3xl text-slate-500 text-sm">
                    <p className="mb-2">Nenhuma mensagem fixada no mural ainda.</p>
                    <p className="text-xs text-rose-400">Seja a primeira a escrever algo inesquecível!</p>
                  </div>
                ) : null}
              </div>

            </div>

          </div>
        </section>


        {/* SECTION 7: FINAL MESSAGE BOARD / CELEBRATION SHIELDS */}
        <section className="py-12 mt-12 bg-gradient-to-r from-rose-500 to-amber-500 rounded-[40px] p-1 shadow-2xl">
          <div className="bg-slate-950 w-full h-full rounded-[36px] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            
            {/* Ambient visual shine on the card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="text-left max-w-xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-rose-400 block mb-3">Votos de Sucesso</span>
              <h3 className="text-2xl sm:text-4.5xl font-serif text-white font-medium italic leading-snug mb-4">
                "O futuro pertence àquelas que acreditam na beleza dos seus próprios sonhos."
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                — Eleanor Roosevelt (adaptado para a nossa maravilhosa turma de brilhantes formandas).
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end shrink-0 gap-4">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
                <span className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">Sucesso, Alunas Vitoriosas!</span>
              </div>
              <button 
                onClick={triggerConfetti}
                id="confetti-bottom-btn"
                className="px-6 py-3 bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 hover:from-rose-600 hover:to-amber-600 hover:text-white rounded-full font-bold text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-lg shadow-rose-500/10 cursor-pointer"
              >
                Celebrar Formatura 🎉
              </button>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 bg-slate-950/60 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-serif italic text-white text-sm">Turma Alpha 2026</span>
            <span>•</span>
            <span>Feito com carinho e gratidão sem limites.</span>
          </div>
          <div className="flex gap-4">
            <span>© 2026 Graduação Tecnológica</span>
            <span>•</span>
            <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-rose-400 transition-colors font-bold cursor-pointer">Voltar ao Topo</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
