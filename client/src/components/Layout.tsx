import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { toolCategories } from "@/config/toolCategories";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Glassmorphism Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/30">
        <div className="container flex h-16 items-center justify-between">
          <a href="/" className="flex items-center gap-2 no-underline">
            <div className="size-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="font-heading font-bold text-white text-lg">P</span>
            </div>
            <span className="font-heading font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              个人工具箱
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            {toolCategories.map((category) => (
              <div
                key={category.id}
                className="relative group"
              >
                <button
                  className={cn(
                    "text-sm font-medium transition-all hover:text-primary flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/5",
                    category.tools.some(tool => location === tool.path)
                      ? "text-primary bg-white/10 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                      : "text-muted-foreground"
                  )}
                >
                  <category.icon className="size-4" />
                  {category.name}
                  <ChevronDown className="size-3 transition-transform group-hover:rotate-180" />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute left-0 mt-0 w-48 bg-background/95 border border-white/10 backdrop-blur-xl rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50">
                  {category.tools.map((tool) => (
                    <a
                      key={tool.id}
                      href={tool.path}
                      className={cn(
                        "flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 hover:text-primary",
                        location === tool.path
                          ? "text-primary bg-white/5"
                          : "text-muted-foreground"
                      )}
                    >
                      <tool.icon className="size-4" />
                      {tool.name}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container py-8 md:py-12 animate-in fade-in duration-500">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background/40 backdrop-blur-md py-8 mt-auto">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} 个人工具箱. Built with Manus.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">隐私政策</a>
            <a href="#" className="hover:text-primary transition-colors">服务条款</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
