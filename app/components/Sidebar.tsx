'use client';

import { Home, Activity, Trophy, Users, Settings2, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: Activity, label: 'Sleep Data', active: false },
    { icon: Trophy, label: 'Challenges', active: false },
    { icon: Users, label: 'Community', active: false },
    { icon: Settings2, label: 'Settings', active: false },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden sidebar-icon bg-surface"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-full w-20 bg-surface z-40
          flex flex-col items-center py-6 gap-4
          transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
          <span className="text-2xl font-bold">S</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`sidebar-icon ${item.active ? 'bg-primary' : ''}`}
              aria-label={item.label}
              title={item.label}
            >
              <item.icon size={24} />
            </button>
          ))}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
