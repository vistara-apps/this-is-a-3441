import React from 'react'
import { User, Crown, Zap } from 'lucide-react'
import type { User as SupabaseUser } from '@supabase/supabase-js'

interface UserProfileCardProps {
  user: SupabaseUser
}

export function UserProfileCard({ user }: UserProfileCardProps) {
  const subscriptionTier = 'Free' // This would come from your database
  const conversionsUsed = 2
  const conversionsLimit = 5

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
          <User className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-text-primary">{user.email}</h3>
          <div className="flex items-center space-x-1">
            <Crown className="w-4 h-4 text-accent" />
            <span className="text-sm text-text-secondary">{subscriptionTier} Plan</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">Conversions This Month</span>
            <span className="text-sm font-medium text-text-primary">
              {conversionsUsed}/{conversionsLimit}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(conversionsUsed / conversionsLimit) * 100}%` }}
            ></div>
          </div>
        </div>

        <button className="btn-primary w-full flex items-center justify-center space-x-2">
          <Zap className="w-4 h-4" />
          <span>Upgrade Plan</span>
        </button>
      </div>
    </div>
  )
}