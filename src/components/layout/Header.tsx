import React from 'react';
import { BrainCircuit, Bell, Settings, User, Search } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-border bg-card/30 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">RAG INSIGHT</h1>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Pipeline Visualizer</p>
          </div>
        </div>

        <div className="hidden md:flex items-center bg-muted/30 border border-border px-3 py-1.5 rounded-full w-96 gap-2">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="동작 원리를 검색해보세요..." 
            className="bg-transparent border-none text-xs focus:ring-0 w-full placeholder:text-muted-foreground/50"
          />
          <kbd className="text-[10px] bg-muted px-1.5 py-0.5 rounded border border-border text-muted-foreground">⌘K</kbd>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-muted rounded-full transition-colors relative">
              <Bell className="w-4 h-4 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-blue-500 rounded-full border border-card" />
            </button>
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <Settings className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <div className="h-8 w-[1px] bg-border mx-1" />
          <div className="flex items-center gap-3 pl-1">
            <div className="text-right hidden sm:block">
              <p className="text-[11px] font-bold">건설적인 AI 팀</p>
              <p className="text-[9px] text-emerald-500 font-bold uppercase">Pro Plan</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-0.5">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
