import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toolCategories } from "@/config/toolCategories";

/**
 * Home Page - AI Era Design
 * Displays category cards for quick access to tool collections
 */
export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 flex flex-col items-center text-center gap-6">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background/0 to-background/0 blur-3xl" />
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-sm font-medium text-primary-foreground/80 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Sparkles className="size-3.5 text-primary" />
          <span>个人效率中心</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
          您的数字 <br />
          <span className="text-primary bg-clip-text bg-gradient-to-r from-primary to-secondary text-transparent">指挥中心</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          精心打造的高效工具集合。
          财富管理、AI模型探索，尽在一个精美的界面中。
        </p>
      </section>

      {/* Tool Categories Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {toolCategories.map((category) => (
          <a
            key={category.id}
            href={`/category/${category.id}`}
            className="no-underline group relative overflow-hidden rounded-2xl glass-panel p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] cursor-pointer"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <category.icon className="size-32 text-white" />
            </div>
            <div className="relative z-10 flex flex-col gap-4">
              <div className={`size-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                <category.icon className="size-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-muted-foreground">
                  {category.description}
                </p>
              </div>
              <div className="flex items-center text-primary font-medium mt-2 group-hover:translate-x-1 transition-transform">
                探索工具 <ArrowRight className="ml-2 size-4" />
              </div>
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
