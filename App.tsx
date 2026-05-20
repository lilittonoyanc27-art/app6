/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Gamepad2, GraduationCap } from 'lucide-react';
import TheoryView from './TheoryView';
import GameView from './GameView';
import { Screen } from './types';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');

  const navItems = [
    { id: 'theory', label: 'Տեսություն', icon: BookOpen },
    { id: 'game', label: 'Խաղ', icon: Gamepad2 },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setScreen('home')}
          >
            <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none">Pedro</h1>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Arm to Esp</span>
            </div>
          </div>

          <nav className="flex gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setScreen(item.id as Screen)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  screen === item.id 
                    ? 'bg-slate-800 text-white shadow-lg shadow-slate-200' 
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                <item.icon size={18} />
                <span className="hidden sm:block">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          {screen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <div className="space-y-4">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-24 h-24 bg-slate-800 rounded-full mx-auto flex items-center justify-center text-4xl shadow-xl border-4 border-white mb-6"
                >
                  👨‍🏫
                </motion.div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  Իսպաներենի <br />
                  <span className="text-blue-600 italic">Անդրադարձ բայեր</span>
                </h2>
                <p className="text-xl text-slate-500 max-w-lg mx-auto leading-relaxed">
                  Սովորիր և ամրապնդիր գիտելիքներդ Պեդրոյի հետ: Խաղա և հասկացիր տարբերությունը սովորական և անդրադարձ բայերի միջև:
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-8">
                <button
                  onClick={() => setScreen('theory')}
                  className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left group"
                >
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <BookOpen size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Տեսություն</h3>
                  <p className="text-slate-400 text-sm">Ուսումնասիրիր կանոնները և խոնարհումները</p>
                </button>

                <button
                  onClick={() => setScreen('game')}
                  className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left group"
                >
                  <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <Gamepad2 size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Խաղ</h3>
                  <p className="text-slate-400 text-sm">Ստուգիր քեզ 30 ինտերակտիվ հարցերով</p>
                </button>
              </div>
            </motion.div>
          )}

          {screen === 'theory' && (
            <motion.div
              key="theory"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <TheoryView />
            </motion.div>
          )}

          {screen === 'game' && (
            <motion.div
              key="game"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <GameView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 border-t border-slate-200 mt-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm font-medium">
            Pedro: Reflexive Verbs (Arm-Esp) &copy; 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
