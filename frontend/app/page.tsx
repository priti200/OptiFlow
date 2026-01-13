import Link from 'next/link'
import { Target, TrendingUp, Lightbulb, ArrowRight, Sparkles, CheckCircle2, Zap, Shield } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] text-sm font-semibold mb-6 border border-[var(--brand-primary)]/20 shadow-sm">
              <Sparkles size={14} className="animate-pulse" />
              <span>Decision Intelligence Platform</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--text-primary)] mb-6 leading-[1.1]">
              Make decisions <br />
              <span className="text-gradient">with confidence.</span>
            </h1>

            <p className="text-xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              OptiFlow transforms how teams make choices.
              Visualize workflows, track outcomes, and build a collective intelligence engine for your organization.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/register"
                className="btn-primary inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
              >
                Start Free Trial
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/demo"
                className="btn-secondary inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
              >
                View Demo
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-[var(--text-tertiary)]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent-green)]" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent-green)]" />
                <span>14-day free trial</span>
              </div>
            </div>
          </div>

          {/* Right Visual (Abstract Dashboard) */}
          <div className="relative hidden lg:block">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[var(--brand-primary)]/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-[var(--color-fuchsia-500)]/20 rounded-full blur-3xl opacity-50 animate-pulse delay-700"></div>

            <div className="relative glass-card p-1 rounded-2xl border border-[var(--glass-border)] shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
              <div className="bg-[var(--bg-primary)] rounded-xl overflow-hidden border border-[var(--border-default)]">
                {/* Mock UI Header */}
                <div className="h-10 border-b border-[var(--border-default)] bg-[var(--bg-secondary)] flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                {/* Mock UI Body */}
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-center mb-6">
                    <div className="skeleton w-1/3 h-8 rounded-md"></div>
                    <div className="skeleton w-1/4 h-8 rounded-md"></div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="h-24 bg-[var(--bg-tertiary)] rounded-lg p-3 border border-[var(--border-default)]">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mb-2 text-indigo-600"><Target size={16} /></div>
                      <div className="skeleton w-3/4 h-3 rounded mb-1"></div>
                    </div>
                    <div className="h-24 bg-[var(--bg-tertiary)] rounded-lg p-3 border border-[var(--border-default)]">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mb-2 text-emerald-600"><TrendingUp size={16} /></div>
                      <div className="skeleton w-3/4 h-3 rounded mb-1"></div>
                    </div>
                    <div className="h-24 bg-[var(--bg-tertiary)] rounded-lg p-3 border border-[var(--border-default)]">
                      <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mb-2 text-amber-600"><Lightbulb size={16} /></div>
                      <div className="skeleton w-3/4 h-3 rounded mb-1"></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="skeleton w-full h-16 rounded-lg"></div>
                    <div className="skeleton w-full h-16 rounded-lg"></div>
                    <div className="skeleton w-full h-16 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-4">Why scalable teams choose OptiFlow</h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
            Move beyond simple note-taking. Built for high-velocity teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 group hover:-translate-y-1 transition-transform duration-300">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-[var(--brand-primary)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap size={28} />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">Velocity Tracking</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Measure decision throughput and identify bottlenecks in your team's workflow in real-time.
            </p>
          </div>

          <div className="glass-card p-8 group hover:-translate-y-1 transition-transform duration-300">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 text-[var(--accent-green)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield size={28} />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">Risk Assessment</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Integrated confidence scoring and risk matrix tools to make data-driven choices safer.
            </p>
          </div>

          <div className="glass-card p-8 group hover:-translate-y-1 transition-transform duration-300">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-900/30 text-[var(--accent-yellow)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Lightbulb size={28} />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">Knowledge Graph</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Connect related decisions automatically. Build a searchable wisdom repository for your company.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-default)] mt-24">
        <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[var(--text-primary)] rounded flex items-center justify-center">
              <span className="text-[var(--bg-primary)] font-bold text-xs">O</span>
            </div>
            <span className="font-bold text-[var(--text-primary)]">OptiFlow</span>
          </div>
          <p className="text-sm text-[var(--text-tertiary)]">
            © 2026 OptiFlow Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-medium text-[var(--text-secondary)]">
            <Link href="#" className="hover:text-[var(--brand-primary)]">Privacy</Link>
            <Link href="#" className="hover:text-[var(--brand-primary)]">Terms</Link>
            <Link href="#" className="hover:text-[var(--brand-primary)]">Twitter</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
