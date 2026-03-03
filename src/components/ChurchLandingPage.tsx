import { ReactNode } from "react";
import { motion } from "motion/react";
import { 
  Shield, 
  Play, 
  CheckCircle2, 
  Users, 
  AudioLines, 
  FileText, 
  LayoutDashboard, 
  PlusCircle,
  HelpCircle,
  ArrowRight,
  Quote
} from "lucide-react";

const SectionHeader = ({ children, subtitle }: { children: ReactNode, subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">{children}</h2>
    {subtitle && <p className="text-gray-400 text-lg max-w-2xl">{subtitle}</p>}
  </div>
);

const PricingTable = () => (
  <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="border-bottom border-white/10">
          <th className="p-6 font-bold text-gray-400 uppercase text-xs tracking-wider">Youth Group Size</th>
          <th className="p-6 font-bold text-gray-400 uppercase text-xs tracking-wider">Monthly Cost</th>
          <th className="p-6 font-bold text-gray-400 uppercase text-xs tracking-wider">Annual Cost</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-white/5">
        {[
          { size: "15 teens", monthly: "$44.85", annual: "$538" },
          { size: "30 teens", monthly: "$89.70", annual: "$1,076" },
          { size: "50 teens", monthly: "$149.50", annual: "$1,794" },
          { size: "100 teens", monthly: "$299.00", annual: "$3,588" },
        ].map((row, i) => (
          <tr key={i} className="hover:bg-white/5 transition-colors">
            <td className="p-6 font-medium">{row.size}</td>
            <td className="p-6 text-blue-400 font-bold">{row.monthly}/month</td>
            <td className="p-6 text-gray-400">{row.annual}/year</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => (
  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
    <h4 className="text-lg font-bold mb-3 flex items-start gap-3">
      <HelpCircle className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
      {question}
    </h4>
    <p className="text-gray-400 leading-relaxed">{answer}</p>
  </div>
);

const Testimonial = ({ quote, author, role }: { quote: string, author: string, role: string }) => (
  <div className="p-8 rounded-3xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 relative">
    <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5" />
    <p className="text-lg italic mb-6 relative z-10">"{quote}"</p>
    <div>
      <div className="font-bold text-white">{author}</div>
      <div className="text-sm text-gray-500">{role}</div>
    </div>
  </div>
);

export default function ChurchLandingPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-[#0A192F] text-white selection:bg-blue-500/30">
      {/* Header / Nav */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight">Faith Defense</span>
        </button>
        <div className="hidden md:flex items-center gap-8">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full">Church Edition</span>
          <button onClick={onBack} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Back to Main</button>
        </div>
      </nav>

      {/* Section 1: Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight max-w-5xl mx-auto">
            Your Teens Are Hearing Arguments Against God Every Day. <span className="text-blue-500">Most Can't Answer a Single One.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Christ Over Culture is the audio series that equips teens to defend their faith — in language they actually speak. Now available for youth groups, small groups, and church programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-blue-600/20">
              See How It Works
            </button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2">
              Listen to a Sample Episode <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Section 2: The Problem */}
      <section className="bg-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader>The Problem You Already Know About</SectionHeader>
              <div className="space-y-6 text-lg text-gray-300">
                <p className="text-2xl font-bold text-white">66% of young Christians walk away from faith by their early twenties.</p>
                <p>Not because they found better answers. Because nobody gave them any answers at all.</p>
                <p>Your teens are sitting in classrooms, scrolling TikTok, and watching YouTube videos where smart, confident voices tell them:</p>
                <ul className="space-y-3 pl-4 border-l-2 border-blue-500/30">
                  <li>— "Science disproves God."</li>
                  <li>— "Evolution makes the Bible irrelevant."</li>
                  <li>— "The universe doesn't need a creator."</li>
                  <li>— "Suffering proves God isn't real."</li>
                  <li>— "Religion is just a coping mechanism."</li>
                </ul>
                <p>And when they come to youth group and ask about it, most churches give them one of two responses: a Bible verse with no context, or an uncomfortable silence.</p>
                <p className="font-bold text-blue-400">That's not their failure. That's ours.</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-white/10 flex items-center justify-center overflow-hidden">
                <div className="p-12 text-center">
                  <div className="text-8xl font-black text-blue-500 mb-4">66%</div>
                  <div className="text-xl font-bold uppercase tracking-widest text-gray-500">Walk Away Rate</div>
                </div>
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/teens/800/800')] opacity-10 mix-blend-overlay" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Solution */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader subtitle="No lectures. No cringe. No dumbed-down theology. Just real conversations about real questions.">
            What If Your Teens Could Actually Respond?
          </SectionHeader>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-600/20 to-transparent border border-blue-500/20">
              <h3 className="text-2xl font-bold mb-4">Season 1: Science & Faith</h3>
              <p className="text-gray-400 mb-6">10 episodes covering the biggest scientific hurdles to faith.</p>
              <div className="flex flex-wrap gap-2">
                {['Big Bang', 'Evolution', 'Quantum Physics', 'DNA', 'AI & Soul'].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold">{tag}</span>
                ))}
              </div>
            </div>
            <div className="p-8 rounded-3xl bg-gradient-to-br from-orange-600/20 to-transparent border border-orange-500/20">
              <h3 className="text-2xl font-bold mb-4">Season 2: Suffering & Evil</h3>
              <p className="text-gray-400 mb-6">10 episodes tackling the hardest emotional and philosophical questions.</p>
              <div className="flex flex-wrap gap-2">
                {['Natural Disasters', 'Cancer', 'War', 'Mental Health', 'Unanswered Prayer'].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-bold">{tag}</span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="text-center p-8 rounded-3xl bg-white/5 border border-white/10">
            <p className="text-gray-400 italic">Seasons 3–10 in production covering world religions, Bible reliability, culture wars, and more.</p>
          </div>
        </div>
      </section>

      {/* Section 4: Why It Works */}
      <section className="bg-blue-600/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader>Built for How Teens Actually Learn</SectionHeader>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "They don't read 40-page books.",
                desc: "They listen. On AirPods. In the car. Christ Over Culture meets them where they are — in 3–5 minute audio conversations."
              },
              {
                title: "They don't respond to 'because the Bible says so.'",
                desc: "Every episode engages actual arguments from science and culture, responding with evidence, logic, and scripture together."
              },
              {
                title: "They need characters who feel real.",
                desc: "No cheesy voices. Pre-med students, NASA engineers, bioinformatics researchers. People teens actually listen to."
              },
              {
                title: "They need permission to doubt.",
                desc: "We normalize hard questions instead of punishing them. Teens leave feeling equipped to think, not ashamed for doubting."
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="shrink-0 w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 & 6: License & Math */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Simple Pricing. No Curriculum Budget Headaches.</h2>
            <div className="text-6xl font-black text-blue-500 mb-4">$2.99</div>
            <p className="text-xl text-gray-400">per member / per month</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-20">
            {[
              { step: "1", title: "Sign Up", desc: "Takes 5 minutes. Tell us how many teens are in your ministry." },
              { step: "2", title: "Teens Get Access", desc: "Each student gets their own login to the full library and study guides." },
              { step: "3", title: "You Get Tools", desc: "Downloadable Youth Leader Kits: discussion guides, sermon tie-ins, and more." }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-6 text-xl font-black">{item.step}</div>
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>

          <SectionHeader subtitle="Compare this to $500 curriculum boxes that collect dust. You only pay for active members.">
            What It Actually Costs
          </SectionHeader>
          <PricingTable />
        </div>
      </section>

      {/* Section 7: What's Included */}
      <section className="bg-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader>Everything Your Youth Ministry Gets</SectionHeader>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: AudioLines, title: "Full Audio Library", desc: "Every episode from every season. New content added throughout the year." },
              { icon: FileText, title: "Study Companion Guides", desc: "Written articles covering core arguments plus 5-question quizzes." },
              { icon: Users, title: "Youth Leader Kits", desc: "Discussion questions, facilitator guides, and parent summaries." },
              { icon: LayoutDashboard, title: "Church Dashboard", desc: "Track participation and see what questions your group is wrestling with." }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-3xl bg-[#0A192F] border border-white/10">
                <item.icon className="w-10 h-10 text-blue-500 mb-6" />
                <h4 className="text-lg font-bold mb-3">{item.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Listen */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader subtitle="Press play. You'll know within 60 seconds if this belongs in your ministry.">
            Don't Take Our Word For It. Listen.
          </SectionHeader>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-3xl bg-blue-900/20 border border-blue-500/30 flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0">
                <Play className="w-8 h-8 fill-white" />
              </div>
              <div>
                <div className="text-sm text-blue-400 font-bold uppercase tracking-wider mb-1">Episode 1</div>
                <div className="text-lg font-bold">"Your Science Teacher Is Wrong About God"</div>
              </div>
            </div>
            <div className="p-6 rounded-3xl bg-orange-900/20 border border-orange-500/30 flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0">
                <Play className="w-8 h-8 fill-white" />
              </div>
              <div>
                <div className="text-sm text-orange-400 font-bold uppercase tracking-wider mb-1">Episode 12</div>
                <div className="text-lg font-bold">"School Shootings: Where Was God?"</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: FAQ */}
      <section className="bg-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader>Questions You Might Be Asking</SectionHeader>
          <div className="grid md:grid-cols-2 gap-6">
            <FAQItem 
              question="Is this theologically sound?" 
              answer="Rooted in orthodox Christian theology. Every episode engages scripture directly and takes the Bible's authority seriously." 
            />
            <FAQItem 
              question="Will this conflict with our denomination?" 
              answer="We present the strongest Christian responses without locking into one position. We focus on what all Christians share: God is the Creator." 
            />
            <FAQItem 
              question="What if our teens aren't engaged?" 
              answer="Designed from the ground up for teens bored by traditional content. If they listen to podcasts, they'll listen to this." 
            />
            <FAQItem 
              question="We already have a curriculum." 
              answer="Great. This is a supplement. Use it as a midweek starter, take-home resource, or standalone summer series." 
            />
          </div>
        </div>
      </section>

      {/* Section 10: Social Proof */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader>What Youth Leaders Are Saying</SectionHeader>
          <div className="grid md:grid-cols-3 gap-8">
            <Testimonial 
              quote="We played Episode 2 and the room went silent. Then the questions started. We talked for 45 minutes."
              author="Pastor Mark"
              role="Youth Pastor, Texas"
            />
            <Testimonial 
              quote="My daughter came home and told me the Big Bang actually points to God. She explained it better than I could."
              author="Sarah J."
              role="Parent"
            />
            <Testimonial 
              quote="This is the first church thing that doesn't feel like church. It feels like someone actually gets what we're dealing with."
              author="Jason, 16"
              role="Teen"
            />
          </div>
        </div>
      </section>

      {/* Section 11: CTA */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-8">Start Equipping Your Teens This Week</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
            Your students are hearing arguments against God in every classroom and group chat. They deserve answers that hold up.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all shadow-xl">
              Get Your Church License →
            </button>
            <button className="bg-blue-700 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-800 transition-all">
              Listen to a Free Episode
            </button>
          </div>
          <p className="mt-8 text-blue-200">Questions? Email us directly — we respond within 24 hours.</p>
        </div>
      </section>

      {/* Section 12: Footer Strip */}
      <footer className="py-12 border-t border-white/10 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-blue-500" />
            <span className="text-xl font-bold">Christ Over Culture</span>
          </div>
          <p className="text-gray-500 text-sm">A Kingdom Builders Publishing Production</p>
          <p className="text-gray-600 text-xs mt-2">10 Seasons. 100+ Episodes. One mission: teens who can defend what they believe.</p>
        </div>
      </footer>
    </div>
  );
}
