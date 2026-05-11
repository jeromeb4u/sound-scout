import {
  Music,
  TrendingUp,
  BarChart3,
  Download,
  Users,
  Bell,
  Zap,
  Check,
  Play,
  ArrowRight,
  Flame,
} from "lucide-react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const TRENDING_SOUNDS = [
  {
    id: 1,
    title: "Midnight Drift",
    artist: "Synthwave Dreams",
    uses: "847.2K",
    velocity: 94,
    thumbnails: [1, 2, 3],
  },
  {
    id: 2,
    title: "Café Days",
    artist: "Lo-Fi Collective",
    uses: "512.4K",
    velocity: 88,
    thumbnails: [4, 5, 6],
  },
  {
    id: 3,
    title: "Neon Pulse",
    artist: "Electric Horizon",
    uses: "1.2M",
    velocity: 76,
    thumbnails: [7, 8, 9],
  },
  {
    id: 4,
    title: "Golden Hour",
    artist: "Sunset Boulevard",
    uses: "623.8K",
    velocity: 81,
    thumbnails: [10, 11, 12],
  },
  {
    id: 5,
    title: "Echo Chamber",
    artist: "Deep Space",
    uses: "389.1K",
    velocity: 69,
    thumbnails: [13, 14, 15],
  },
];

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Early Trend Detection",
    description:
      "Our algorithm surfaces sounds 24–72 hours before they hit mainstream TikTok feeds.",
  },
  {
    icon: BarChart3,
    title: "Audio Usage Analytics",
    description:
      "See exactly how many videos used a sound, average views, and engagement rates.",
  },
  {
    icon: Zap,
    title: "Trending Velocity Score",
    description:
      "A proprietary score that tells you how fast a sound is climbing — ride the wave early.",
  },
  {
    icon: Download,
    title: "One-Click Audio Download",
    description:
      "Download studio-quality audio files ready for your editing workflow in seconds.",
  },
  {
    icon: Users,
    title: "Creator Pairing",
    description:
      "See which top creators used a sound, their follower counts, and how their videos performed.",
  },
  {
    icon: Bell,
    title: "Sound Alert System",
    description:
      "Get notified the moment a sound starts trending in your chosen niche or genre.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ava Chen",
    handle: "@avachen",
    followers: "2.4M",
    quote:
      "I found the 'Café Days' sound on SoundScout 3 days before it went viral. My video got 4.2M views because I was early.",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Marcus Bell",
    handle: "@marcusbell",
    followers: "890K",
    quote:
      "The velocity score is like a crypto chart for audio trends. Game changer for my content calendar.",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Sofia Reyes",
    handle: "@sofiareyes",
    followers: "1.7M",
    quote:
      "I was skeptical at first but SoundScout helped me catch 4 trending sounds before saturation. My growth tripled.",
    color: "from-green-500 to-teal-500",
  },
];

const PRICING_PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Explore trending sounds and test the waters.",
    features: ["Browse all trending sounds", "1 audio download per month", "Basic velocity scores"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Starter",
    price: "$12",
    period: "per month",
    description: "For creators serious about riding trends early.",
    features: ["Everything in Free", "10 audio downloads per month", "Sound alert notifications", "Creator pairing data"],
    cta: "Get Started",
    highlighted: true,
  },
  {
    name: "Growth",
    price: "$29",
    period: "per month",
    description: "For power users and agencies managing multiple accounts.",
    features: ["Everything in Starter", "Unlimited audio downloads", "Early access to new features", "API access", "Priority support"],
    cta: "Go Pro",
    highlighted: false,
  },
];

// ─── Components ────────────────────────────────────────────────────────────────

function WaveformBars({ count = 20, color = "#a855f7" }: { count?: number; color?: string }) {
  return (
    <div className="flex items-center gap-0.5 h-12">
      {Array.from({ length: count }).map((_, i) => {
        const height = 20 + Math.sin(i * 0.5) * 30 + Math.random() * 10;
        return (
          <div
            key={i}
            className="w-1 rounded-full animate-pulse"
            style={{
              height: `${height}%`,
              backgroundColor: color,
              animationDelay: `${i * 50}ms`,
              animationDuration: `${600 + i * 40}ms`,
            }}
          />
        );
      })}
    </div>
  );
}

function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1f1f1f] bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#a855f7] flex items-center justify-center">
            <Music className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg text-white">SoundScout</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#trending" className="text-sm text-[#666666] hover:text-white transition-colors">Trending</a>
          <a href="#features" className="text-sm text-[#666666] hover:text-white transition-colors">For Creators</a>
          <a href="#pricing" className="text-sm text-[#666666] hover:text-white transition-colors">Pricing</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="text-sm text-[#666666] hover:text-white transition-colors px-3 py-2">Login</button>
          <button className="text-sm bg-[#a855f7] hover:bg-[#9333ea] text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Discover Free
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#a855f7]/5 to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center relative">
        <div className="inline-flex items-center gap-2 bg-[#141414] border border-[#1f1f1f] rounded-full px-4 py-1.5 mb-6">
          <Flame className="w-3.5 h-3.5 text-[#f97316]" />
          <span className="text-xs text-[#666666]">48 sounds trending now</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-white">
          Hear the next viral sound.{" "}
          <span className="text-[#a855f7]">Before it goes mainstream.</span>
        </h1>
        <p className="text-lg text-[#666666] mb-10 max-w-2xl mx-auto">
          SoundScout surfaces trending audio on TikTok 24–72 hours before saturation.
          Discover which sounds are climbing, which creators are using them, and
          download studio-quality audio — all in one place.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button className="flex items-center gap-2 bg-[#a855f7] hover:bg-[#9333ea] text-white px-6 py-3 rounded-lg font-semibold transition-colors">
            Start Discovering Free
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 text-white border border-[#1f1f1f] hover:border-[#a855f7]/50 px-6 py-3 rounded-lg font-medium transition-colors bg-[#141414]">
            <Play className="w-4 h-4" />
            Watch Demo
          </button>
        </div>
        <div className="mt-16 flex justify-center">
          <div className="bg-[#141414] border border-[#1f1f1f] rounded-xl p-6 w-full max-w-xl">
            <WaveformBars />
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Midnight Drift</p>
                <p className="text-xs text-[#666666]">Synthwave Dreams</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-[#666666]">
                <span className="flex items-center gap-1">
                  <Flame className="w-3 h-3 text-[#f97316]" /> 94 velocity
                </span>
                <span>847.2K uses</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SoundPreviewSection() {
  return (
    <section id="trending" className="py-20 px-6 border-t border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Trending Sounds Right Now</h2>
            <p className="text-[#666666]">Updated every hour. Catch them before they peak.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-[#a855f7] text-sm font-medium hover:underline">
            View all sounds <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRENDING_SOUNDS.map((sound) => (
            <div
              key={sound.id}
              className="group bg-[#141414] border border-[#1f1f1f] hover:border-[#a855f7]/40 rounded-xl p-5 cursor-pointer transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-[#a855f7]/5"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#1f1f1f] flex items-center justify-center flex-shrink-0">
                  <Music className="w-5 h-5 text-[#a855f7]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{sound.title}</p>
                  <p className="text-xs text-[#666666]">{sound.artist}</p>
                </div>
              </div>
              <WaveformBars color="#a855f7" />
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#666666]">{sound.uses} uses</span>
                  <span className="flex items-center gap-1 text-xs text-[#f97316] font-medium">
                    <Flame className="w-3 h-3" /> {sound.velocity}%
                  </span>
                </div>
                <div className="flex -space-x-2">
                  {sound.thumbnails.map((t) => (
                    <div
                      key={t}
                      className="w-7 h-7 rounded-md bg-[#1f1f1f] border-2 border-[#141414] overflow-hidden"
                    >
                      <div className="w-full h-full bg-gradient-to-br from-[#a855f7]/20 to-[#f97316]/20" />
                    </div>
                  ))}
                </div>
              </div>
              <button className="mt-4 w-full py-2 rounded-lg bg-[#a855f7]/10 hover:bg-[#a855f7]/20 text-[#a855f7] text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <Download className="w-3.5 h-3.5" /> Download Audio
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-6 bg-[#141414] border-y border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white mb-3">Everything you need to catch the wave</h2>
          <p className="text-[#666666] max-w-xl mx-auto">
            From early detection to one-click download — SoundScout gives you the
            full toolkit to ride audio trends before they saturate.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-xl p-6 hover:border-[#a855f7]/30 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#a855f7]/10 flex items-center justify-center mb-4 group-hover:bg-[#a855f7]/20 transition-colors">
                <f.icon className="w-5 h-5 text-[#a855f7]" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-[#666666] leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { num: "01", title: "Browse Sounds", desc: "Explore the daily feed of trending audio — sorted by velocity score, not just popularity." },
    { num: "02", title: "Check Velocity", desc: "Each sound shows a climbing velocity score so you know if it's still early or already saturated." },
    { num: "03", title: "Download Audio", desc: "One-click download of studio-quality audio files, ready for your editing software." },
    { num: "04", title: "Film Your Trend", desc: "Create your video using the trending sound while it's still climbing — and watch your views spike." },
  ];
  return (
    <section className="py-20 px-6 border-t border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white mb-3">How it works</h2>
          <p className="text-[#666666]">From discovery to download in under 2 minutes.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.num} className="relative">
              <div className="bg-[#141414] border border-[#1f1f1f] rounded-xl p-6 h-full">
                <div className="w-10 h-10 rounded-full bg-[#a855f7] flex items-center justify-center text-white font-bold text-sm mb-4">{s.num}</div>
                <h3 className="text-base font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-[#666666]">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-[#1f1f1f]">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { value: "50K+", label: "Active Creators" },
    { value: "120K+", label: "Sounds Tracked" },
    { value: "10M+", label: "Audio Downloads" },
    { value: "4.8/5", label: "Creator Rating" },
  ];
  return (
    <section className="py-16 px-6 bg-[#141414] border-y border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-bold text-white mb-1">{s.value}</p>
            <p className="text-sm text-[#666666]">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20 px-6 border-t border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white mb-3">Creators who caught the wave</h2>
          <p className="text-[#666666]">Real stories from creators who used SoundScout to get ahead.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.handle} className="bg-[#141414] border border-[#1f1f1f] rounded-xl p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-[#666666]">{t.handle} · {t.followers}</p>
                </div>
              </div>
              <p className="text-sm text-[#999999] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-1 mt-auto">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#f97316]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-6 bg-[#141414] border-y border-[#1f1f1f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white mb-3">Simple, transparent pricing</h2>
          <p className="text-[#666666]">Start free, upgrade when you're ready to go all in.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PRICING_PLANS.map((p) => (
            <div
              key={p.name}
              className={`rounded-xl p-6 flex flex-col gap-5 ${
                p.highlighted
                  ? "bg-[#0a0a0a] border-2 border-[#a855f7] relative"
                  : "bg-[#0a0a0a] border border-[#1f1f1f]"
              }`}
            >
              {p.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#a855f7] text-white text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{p.price}</span>
                  <span className="text-sm text-[#666666]">/{p.period}</span>
                </div>
                <p className="text-sm text-[#666666] mt-2">{p.description}</p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-[#999999]">
                    <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-auto w-full py-2.5 rounded-lg font-semibold text-sm transition-colors ${
                  p.highlighted
                    ? "bg-[#a855f7] hover:bg-[#9333ea] text-white"
                    : "bg-[#1f1f1f] hover:bg-[#2a2a2a] text-white"
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#a855f7] to-[#f97316] p-12">
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start catching trends before they catch you
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Join 50,000+ creators who discovered their next viral sound with SoundScout.
            No credit card required.
          </p>
          <button className="bg-white text-[#a855f7] font-semibold px-6 py-3 rounded-lg hover:bg-white/90 transition-colors">
            Discover Free Sounds Now
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#1f1f1f] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#a855f7] flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white">SoundScout</span>
            </div>
            <p className="text-sm text-[#666666]">Discover trending audio before it goes mainstream.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Trending</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">API</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Creators</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Help Center</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="text-sm text-[#666666] hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#1f1f1f] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#666666]">&copy; 2025 SoundScout. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[#666666] hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            <a href="#" className="text-[#666666] hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
            </a>
            <a href="#" className="text-[#666666] hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <NavBar />
      <Hero />
      <SoundPreviewSection />
      <FeaturesSection />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <PricingSection />
      <CTABanner />
      <Footer />
    </main>
  );
}