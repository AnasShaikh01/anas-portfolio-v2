"use client";

import React from "react";

type WindowFrameProps = {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
};

export default function WindowFrame({ title, icon, children }: WindowFrameProps) {
  return (
    <div className="flex h-full w-full flex-col bg-[#0A0A0C]">
      {/* Restrained, Minimalist Header */}
      <div className="flex h-10 w-full shrink-0 items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4">
        {icon && <div className="text-white/40">{icon}</div>}
        <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
          {title}
        </div>
      </div>
      
      {/* Frame Body */}
      <div className="relative flex-1 overflow-hidden p-4">
        {children}
      </div>
    </div>
  );
}