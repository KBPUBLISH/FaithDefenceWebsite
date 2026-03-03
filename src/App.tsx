import { useState } from "react";
import { motion } from "motion/react";
import ChurchLandingPage from "./components/ChurchLandingPage";
import { 
  Shield, 
  BookOpen, 
  Play, 
  History, 
  Dna, 
  Users, 
  ChevronLeft, 
  ChevronRight,
  Apple,
  Play as PlayIcon,
  HelpCircle,
  Globe,
  ScrollText,
  MessageSquare
} from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description, colorClass }: { icon: any, title: string, description: string, colorClass: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="relative group p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl overflow-hidden"
  >
    <div className={`absolute top-0 left-0 w-1 h-full ${colorClass}`} />
    <div className="flex gap-4 mb-6">
      <div className={`p-3 rounded-2xl ${colorClass} bg-opacity-20 flex items-center justify-center`}>
        <Icon className={`w-8 h-8 ${colorClass.replace('bg-', 'text-')}`} />
      </div>
      <div className="p-3 rounded-2xl bg-white/10 flex items-center justify-center">
        <Shield className="w-8 h-8 text-blue-400" />
      </div>
    </div>
    <h3 className="text-2xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </motion.div>
);

const AppMockup = ({ type }: { type: 'home' | 'player' | 'categories' }) => {
  const logoUrl = "https://picsum.photos/seed/faithdefense/200/200"; // Replace with your actual logo URL

  if (type === 'home') {
    return (
      <div className="w-full h-full bg-[#0F172A] rounded-[2.5rem] p-4 border-4 border-gray-800 shadow-2xl overflow-hidden flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <img src={logoUrl} alt="Logo" className="w-8 h-8 rounded-lg object-cover shadow-sm" />
          <span className="text-xs font-bold">Faith Defense</span>
        </div>
        <div className="text-sm font-medium">Hey Alex, ready for today's truth snack?</div>
        <div className="bg-blue-900/40 rounded-2xl p-4 border border-blue-500/30">
          <div className="text-[10px] uppercase tracking-wider text-blue-400 mb-1">Continue Listening</div>
          <div className="flex justify-between items-center">
            <div>
              <div className="text-xs font-bold">Someone Lost Part 1</div>
              <div className="text-[10px] text-gray-400">12:30 left</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
              <Play className="w-4 h-4 fill-white text-white" />
            </div>
          </div>
        </div>
        <div className="text-xs font-bold mt-2">Trending Defenses</div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-blue-500/20 rounded-xl p-3 border border-blue-500/20 aspect-square flex flex-col justify-between">
            <div className="text-[10px] font-bold">Did Jesus Rise tho?</div>
            <div className="text-[8px] text-gray-400">Dr. James White</div>
          </div>
          <div className="bg-orange-500/20 rounded-xl p-3 border border-orange-500/20 aspect-square flex flex-col justify-between">
            <div className="text-[10px] font-bold">The Problem of Evil</div>
            <div className="text-[8px] text-gray-400">Dr. Sean McDowell</div>
          </div>
        </div>
      </div>
    );
  }
  if (type === 'player') {
    return (
      <div className="w-full h-full bg-[#0F172A] rounded-[2.5rem] p-4 border-4 border-gray-800 shadow-2xl overflow-hidden flex flex-col items-center justify-center gap-6">
        <img src={logoUrl} alt="Logo" className="w-12 h-12 rounded-xl object-cover shadow-lg mb-2" />
        <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg relative">
          <BookOpen className="w-16 h-16 text-white" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <div className="text-white text-2xl font-bold">+</div>
             </div>
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm font-bold">Why does a good God allow suffering?</div>
          <div className="text-[10px] text-gray-400">Dr. Sean Chen</div>
        </div>
        <div className="w-full flex items-center justify-center gap-4">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </div>
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
            <Play className="w-6 h-6 fill-black text-black ml-1" />
          </div>
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full h-full bg-[#0F172A] rounded-[2.5rem] p-4 border-4 border-gray-800 shadow-2xl overflow-hidden flex flex-col gap-3">
      <div className="relative mb-2">
        <div className="w-full h-8 bg-white/5 rounded-lg flex items-center px-3 gap-2">
          <div className="w-3 h-3 rounded-full border border-gray-500" />
          <span className="text-[10px] text-gray-500">What are you questioning today?</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { icon: HelpCircle, label: 'Tough Questions', color: 'bg-blue-500' },
          { icon: Dna, label: 'Science & Origins', color: 'bg-orange-500' },
          { icon: Globe, label: 'World Religions', color: 'bg-indigo-500' },
          { icon: Users, label: 'Culture & Ethics', color: 'bg-emerald-500' },
          { icon: BookOpen, label: 'Bible 101', color: 'bg-amber-500' },
          { icon: ScrollText, label: 'Historical Evidence', color: 'bg-rose-500' },
        ].map((cat, i) => (
          <div key={i} className={`${cat.color}/20 rounded-2xl p-3 border border-${cat.color.split('-')[1]}-500/20 flex flex-col items-center gap-2`}>
            <cat.icon className={`w-6 h-6 ${cat.color.replace('bg-', 'text-')}`} />
            <span className="text-[9px] font-bold text-center leading-tight">{cat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<'main' | 'church'>('main');
  const logoUrl = "https://picsum.photos/seed/faithdefense/200/200"; // Replace with your actual logo URL

  if (currentPage === 'church') {
    return <ChurchLandingPage onBack={() => setCurrentPage('main')} />;
  }

  return (
    <div className="min-h-screen bg-[#0A192F] text-white selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="Faith Defense Logo" className="w-10 h-10 rounded-xl shadow-lg shadow-blue-500/10 object-cover" />
          <span className="text-2xl font-extrabold tracking-tight">Faith Defense</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-gray-400 font-medium">
          <a href="#" className="text-white">Home</a>
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <button onClick={() => setCurrentPage('church')} className="hover:text-white transition-colors">Churches</button>
          <a href="#" className="hover:text-white transition-colors">App</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
            Defend Your Faith <br />
            <span className="text-blue-500">with Confidence</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-lg leading-relaxed">
            Expert answers to tough questions, audio lessons, and historical evidence in your pocket.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-3 bg-black border border-white/20 px-6 py-3 rounded-2xl hover:bg-white/5 transition-all group">
              <Apple className="w-8 h-8" />
              <div className="text-left">
                <div className="text-[10px] uppercase font-bold text-gray-500">Download on the</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
            </button>
            <button className="flex items-center gap-3 bg-black border border-white/20 px-6 py-3 rounded-2xl hover:bg-white/5 transition-all group">
              <PlayIcon className="w-8 h-8 fill-white" />
              <div className="text-left">
                <div className="text-[10px] uppercase font-bold text-gray-500">Get it on</div>
                <div className="text-lg font-bold">Google Play</div>
              </div>
            </button>
          </div>
        </motion.div>

        <div className="relative flex items-center justify-center">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/10 blur-[120px] rounded-full" />
          
          {/* Mockups Carousel Simulation */}
          <div className="flex items-center gap-6 relative z-10">
            <div className="hidden sm:block w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </div>
            
            <div className="flex gap-4 md:gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="w-48 h-[400px] md:w-56 md:h-[480px] scale-90 opacity-60"
              >
                <AppMockup type="home" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-48 h-[400px] md:w-56 md:h-[480px] z-20"
              >
                <AppMockup type="player" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="w-48 h-[400px] md:w-56 md:h-[480px] scale-90 opacity-60"
              >
                <AppMockup type="categories" />
              </motion.div>
            </div>

            <div className="hidden sm:block w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-black mb-16 tracking-tight">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={MessageSquare}
            title="Tough Questions Answered"
            description="Expert answers to tough questions, lessons, and historical evidence."
            colorClass="bg-blue-500"
          />
          <FeatureCard 
            icon={Dna}
            title="Science & Origins"
            description="Explore the intersection of science and faith with deep dives into origins and biology."
            colorClass="bg-orange-500"
          />
          <FeatureCard 
            icon={ScrollText}
            title="Historical Evidence"
            description="Historical Evidence considers the aim, context, and reliability of ancient manuscripts."
            colorClass="bg-amber-500"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3 opacity-50">
          <img src={logoUrl} alt="Faith Defense Logo" className="w-6 h-6 rounded-md object-cover grayscale" />
          <span className="text-lg font-bold">Faith Defense</span>
        </div>
        <div className="flex gap-8 text-sm text-gray-500">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Support</a>
        </div>
        <p className="text-sm text-gray-600">© 2026 Faith Defense. All rights reserved.</p>
      </footer>
    </div>
  );
}
