'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';
import { useState } from 'react';

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(true);

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: '📊',
    },
    {
      name: 'Cases',
      href: '/cases',
      icon: '📋',
    },
    {
      name: 'Contacts',
      href: '/contacts',
      icon: '👥',
    },
    {
      name: 'Documents',
      href: '/documents',
      icon: '📄',
    },
    {
      name: 'Calendar',
      href: '/calendar',
      icon: '📅',
    },
    {
      name: 'Reports',
      href: '/reports',
      icon: '📈',
    },
    {
      name: 'Users',
      href: '/users',
      icon: '👨‍💼',
    },
  ];

  const handleLogout = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      logout();
      router.push('/login');
    }
  };

  const isActive = (href: string) => pathname === href;

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className={`${isOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col h-screen fixed left-0 top-0 z-50`}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              PKC
            </div>
            {isOpen && (
              <div className="flex-1">
                <h1 className="font-bold text-gray-900">PKC-LMS</h1>
                <p className="text-xs text-gray-500">Legal Platform</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg mb-2 transition-colors ${
                isActive(item.href)
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
              title={!isOpen ? item.name : ''}
            >
              <span className="text-xl">{item.icon}</span>
              {isOpen && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>

        {/* User Profile & Settings */}
        <div className="border-t border-gray-200 p-4 space-y-2">
          {isOpen && (
            <Link
              href="/profile"
              className={`block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors ${
                isActive('/profile') ? 'bg-blue-50' : ''
              }`}
            >
              <p className="text-sm font-medium text-gray-900">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </Link>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex-1 p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
              title="Toggle sidebar"
            >
              {isOpen ? '←' : '→'}
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
              title="Logout"
            >
              {isOpen ? 'Logout' : '🚪'}
            </button>
          </div>
        </div>
      </div>

      {/* Content Area Offset */}
      <div className={`${isOpen ? 'ml-64' : 'ml-20'} flex-1 transition-all duration-300`}>
        {/* This spacer allows content to shift when sidebar toggles */}
      </div>
    </div>
  );
}
