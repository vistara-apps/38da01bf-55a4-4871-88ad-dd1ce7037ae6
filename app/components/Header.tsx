'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar, Identity } from '@coinbase/onchainkit/identity';
import { Bell } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-surface border-b border-gray-700">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold">Sleep</h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 hover:bg-bg rounded-lg transition-colors duration-200">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-warning rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 px-3 py-2 bg-bg rounded-lg">
          <span className="text-sm text-gray-400">Adam Zades</span>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-sm font-medium">AZ</span>
          </div>
        </div>

        {/* Wallet Connection */}
        <Wallet>
          <ConnectWallet>
            <Identity>
              <Avatar />
              <Name />
            </Identity>
          </ConnectWallet>
        </Wallet>

        {/* User Dropdown */}
        <button className="flex items-center gap-2 px-3 py-2 bg-bg rounded-lg hover:bg-surface transition-colors duration-200">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
            <span className="text-sm font-medium">C</span>
          </div>
          <span className="text-sm">Captain</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </header>
  );
}
