import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Cpu, DollarSign, Zap, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

// Models fetched from API
interface LLMModel {
  id: number;
  name: string;
  provider: string;
  context_window: string;
  input_price: string;
  output_price: string;
  type: string;
  description: string;
  tags: string;
}

export default function LLMModels() {
  const [searchTerm, setSearchTerm] = useState("");
  const [providerFilter, setProviderFilter] = useState("all");
  const [modelsData, setModelsData] = useState<LLMModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        // In production, this URL should be configurable via env vars
        const response = await fetch('/api/models/');
        if (response.ok) {
          const data = await response.json();
          setModelsData(data);
        }
      } catch (error) {
        console.error("Failed to fetch models:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchModels();
  }, []);

  const filteredModels = modelsData.filter((model) => {
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          model.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProvider = providerFilter === "all" || model.provider === providerFilter;
    return matchesSearch && matchesProvider;
  });

  const uniqueProviders = Array.from(new Set(modelsData.map(m => m.provider)));

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-white">大模型列表</h1>
        <p className="text-muted-foreground">对比最新AI模型、价格和能力。</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between glass-panel p-4 rounded-xl">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="搜索模型或提供商..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 bg-white/5 border-white/10"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-sm text-muted-foreground whitespace-nowrap">提供商:</span>
          <Select value={providerFilter} onValueChange={setProviderFilter}>
            <SelectTrigger className="w-full md:w-[180px] bg-white/5 border-white/10">
              <SelectValue placeholder="所有提供商" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">所有提供商</SelectItem>
              {uniqueProviders.map(provider => (
                <SelectItem key={provider} value={provider}>{provider}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModels.map((model) => (
          <Card key={model.id} className="glass-panel border-white/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <Badge variant="outline" className="mb-2 border-white/20 text-muted-foreground">
                    {model.provider}
                  </Badge>
                  <CardTitle className="text-xl text-white group-hover:text-primary transition-colors">
                    {model.name}
                  </CardTitle>
                </div>
                <div className={`p-2 rounded-lg ${model.type === 'Open Source' ? 'bg-green-500/10 text-green-400' : 'bg-primary/10 text-primary'}`}>
                  {model.type === 'Open Source' ? <Cpu className="size-5" /> : <Zap className="size-5" />}
                </div>
              </div>
              <CardDescription className="line-clamp-2 mt-2">
                {model.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Cpu className="size-3" /> Context
                  </span>
                  <span className="font-medium text-white">{model.context_window}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <DollarSign className="size-3" /> Input / 1M
                  </span>
                  <span className="font-medium text-white">{model.input_price}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-4">
                {model.tags.split(',').map(tag => (
                  <Badge key={tag} variant="secondary" className="bg-white/5 hover:bg-white/10 text-xs font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>

              <Button className="w-full mt-2 bg-white/5 hover:bg-primary hover:text-white border border-white/10 transition-all" variant="ghost">
                查看详情 <ExternalLink className="ml-2 size-3" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredModels.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <p>未找到符合条件的模型。</p>
          <Button 
            variant="link" 
            onClick={() => {setSearchTerm(""); setProviderFilter("all");}}
            className="text-primary"
          >
            清除筛选
          </Button>
        </div>
      )}
    </div>
  );
}
