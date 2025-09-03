import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { ContentProcessor } from '../components/ContentProcessor'
import { UserProfileCard } from '../components/UserProfileCard'
import { ContentHistory } from '../components/ContentHistory'
import { Sparkles, LogOut } from 'lucide-react'

export default function Dashboard() {
  const { user, signOut, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth')
    }
  }, [user, loading, navigate])

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-text-primary">ContentRemix</span>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <UserProfileCard user={user} />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            <ContentProcessor />
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <ContentHistory />
          </div>
        </div>
      </main>
    </div>
  )
}