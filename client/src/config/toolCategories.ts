import { Calculator, Brain } from 'lucide-react';

export interface Tool {
  id: string;
  name: string;
  description: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ToolCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  tools: Tool[];
}

export const toolCategories: ToolCategory[] = [
  {
    id: 'wealth-management',
    name: '财富管理',
    description: '个人财务规划和管理工具',
    icon: Calculator,
    color: 'from-emerald-500 to-teal-500',
    tools: [
      {
        id: 'loan-calculator',
        name: '贷款计算器',
        description: '精准规划您的财务未来。即时计算月供、利率和还款计划表。',
        path: '/loan-calculator',
        icon: Calculator,
      },
    ],
  },
  {
    id: 'ai-models',
    name: '大模型',
    description: '人工智能模型信息和对比',
    icon: Brain,
    color: 'from-purple-500 to-pink-500',
    tools: [
      {
        id: 'llm-models',
        name: '大模型列表',
        description: '掌握最新大语言模型动态。对比各提供商的规格、上下文窗口和价格。',
        path: '/llm-models',
        icon: Brain,
      },
    ],
  },
];
