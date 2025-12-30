import { useRoute } from "wouter";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { toolCategories } from "@/config/toolCategories";

/**
 * Category Page - Display all tools in a category
 * Route: /category/:categoryId
 */
export default function CategoryPage() {
  const [match, params] = useRoute("/category/:categoryId");

  if (!match) return null;

  const category = toolCategories.find(cat => cat.id === params?.categoryId);

  if (!category) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-muted-foreground text-lg">类别未找到</p>
        <a href="/" className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="size-4" />
          返回首页
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Header */}
      <section className="flex flex-col gap-4">
        <a href="/" className="text-primary hover:underline flex items-center gap-2 w-fit">
          <ArrowLeft className="size-4" />
          返回首页
        </a>
        <div>
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-sm font-medium text-primary-foreground/80 mb-4`}>
            <category.icon className="size-3.5 text-primary" />
            <span>{category.name}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mt-4">
            {category.name}
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            {category.description}
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {category.tools.map((tool) => (
          <a
            key={tool.id}
            href={tool.path}
            className="no-underline group relative overflow-hidden rounded-2xl glass-panel p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] cursor-pointer"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <tool.icon className="size-32 text-white" />
            </div>
            <div className="relative z-10 flex flex-col gap-4">
              <div className={`size-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                <tool.icon className="size-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{tool.name}</h3>
                <p className="text-muted-foreground">
                  {tool.description}
                </p>
              </div>
              <div className="flex items-center text-primary font-medium mt-2 group-hover:translate-x-1 transition-transform">
                打开工具 <ArrowRight className="ml-2 size-4" />
              </div>
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
