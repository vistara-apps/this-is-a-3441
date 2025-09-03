import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Zap, Target, ArrowRight } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold text-text-primary">ContentRemix</span>
        </div>
        <Link to="/auth" className="btn-primary">
          Get Started
        </Link>
      </header>

      {/* Hero Section */}
      <main className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6 leading-tight">
            Turn Any Content into<br />
            <span className="text-primary">Viral Social Snippets</span>
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Transform long-form content into engaging social media posts, threads, and scripts with AI-powered summarization and format conversion.
          </p>
          <Link to="/auth" className="btn-primary inline-flex items-center space-x-2">
            <span>Start Creating</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-3">
              Automated Summarization
            </h3>
            <p className="text-text-secondary">
              Input any URL or text and get concise, engaging summaries perfect for social media.
            </p>
          </div>

          <div className="card text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-3">
              Multi-Format Conversion
            </h3>
            <p className="text-text-secondary">
              Transform content into Twitter threads, LinkedIn posts, video scripts, and more.
            </p>
          </div>

          <div className="card text-center">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-3">
              Smart Optimization
            </h3>
            <p className="text-text-secondary">
              AI-optimized content designed to maximize engagement on each platform.
            </p>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card border-2 border-transparent">
              <h3 className="text-xl font-semibold mb-4">Free</h3>
              <div className="text-3xl font-bold mb-4">$0<span className="text-base font-normal">/month</span></div>
              <ul className="space-y-3 text-left mb-6">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>5 conversions/month</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Basic formats</span>
                </li>
              </ul>
              <button className="btn-secondary w-full">Get Started</button>
            </div>

            <div className="card border-2 border-primary relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm">
                Popular
              </div>
              <h3 className="text-xl font-semibold mb-4">Pro</h3>
              <div className="text-3xl font-bold mb-4">$19<span className="text-base font-normal">/month</span></div>
              <ul className="space-y-3 text-left mb-6">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>50 conversions/month</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>All formats</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Priority support</span>
                </li>
              </ul>
              <button className="btn-primary w-full">Upgrade to Pro</button>
            </div>

            <div className="card border-2 border-transparent">
              <h3 className="text-xl font-semibold mb-4">Business</h3>
              <div className="text-3xl font-bold mb-4">$49<span className="text-base font-normal">/month</span></div>
              <ul className="space-y-3 text-left mb-6">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Unlimited conversions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Team features</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>API access</span>
                </li>
              </ul>
              <button className="btn-secondary w-full">Contact Sales</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}