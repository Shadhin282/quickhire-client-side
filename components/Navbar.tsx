"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  LogOutIcon,
  UserIcon,
  ChevronDownIcon,
  MenuIcon,
  XIcon
} from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const { user, logout, isLoading } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const isActive = (path: string) => {
    if (path === '/jobs') return pathname.startsWith('/jobs');
    if (path === '/admin') return pathname.startsWith('/admin');
    return pathname === path;
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    setShowMobileMenu(false);
  };
  return (
    <header className="sticky top-0 z-50 w-full bg-[#F8F8FD] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-[#4640DE] rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <span className="text-lg font-bold text-gray-900">QuickHire</span>
          </Link>

          {/* Center Nav - Desktop */}
          <nav className="hidden md:flex items-center space-x-12 ml-12 flex-1">
            <Link
              href="/jobs"
              className={`text-sm font-medium transition-colors ${
                isActive('/jobs') ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Find Jobs
            </Link>
            <a
              href="/companies"
              className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Browse Companies
            </a>
            {user?.role === 'ADMIN' && (
              <Link
                href="/admin/dashboard"
                className={`text-sm font-medium transition-colors ${
                  isActive('/admin') ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Admin Dashboard
              </Link>
            )}
          </nav>

          {/* Right Actions - Desktop */}
          <div className="hidden md:flex items-center space-x-3 ml-auto">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 max-w-[120px] truncate">
                    {user.name}
                  </span>
                  <ChevronDownIcon className="w-4 h-4 text-gray-400" />
                </button>

                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg border border-gray-200 shadow-lg z-50 py-2">
                      <div className="px-4 py-3 border-b border-gray-200">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user.email}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Role: {user.role}
                        </p>
                      </div>
                      {user.role === 'ADMIN' && (
                        <Link
                          href="/admin/dashboard"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <UserIcon className="w-4 h-4 text-gray-400" />
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        disabled={isLoading}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                      >
                        <LogOutIcon className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm text-blue-600 font-bold hover:text-blue-700 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors">
            
            {showMobileMenu ?
            <XIcon className="w-6 h-6" /> :

            <MenuIcon className="w-6 h-6" />
            }
          </button>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-1">
            <Link
              href="/jobs"
              onClick={() => setShowMobileMenu(false)}
              className={`block px-4 py-3 rounded-lg font-medium text-sm ${
                isActive('/jobs')
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Find Jobs
            </Link>
            <a
              href="/companies"
              onClick={() => setShowMobileMenu(false)}
              className="block px-4 py-3 rounded-lg font-medium text-sm text-gray-600 hover:bg-gray-50"
            >
              Browse Companies
            </a>
            {user?.role === 'ADMIN' && (
              <Link
                href="/admin/dashboard"
                onClick={() => setShowMobileMenu(false)}
                className={`block px-4 py-3 rounded-lg font-medium text-sm ${
                  isActive('/admin')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                Admin Dashboard
              </Link>
            )}
            <div className="pt-3 mt-3 border-t border-gray-200">
              {user ? (
                <div className="space-y-1">
                  <div className="px-4 py-2">
                    <p className="text-sm font-semibold text-gray-900">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Role: {user.role}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setShowMobileMenu(false);
                    }}
                    disabled={isLoading}
                    className="w-full text-left px-4 py-3 rounded-lg text-red-600 font-medium hover:bg-red-50 disabled:opacity-50"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 px-4">
                  <Link
                    href="/login"
                    onClick={() => setShowMobileMenu(false)}
                    className="text-center py-2.5 text-blue-600 font-medium border border-blue-600 rounded-lg hover:bg-blue-50 text-sm"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setShowMobileMenu(false)}
                    className="text-center py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 text-sm"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}