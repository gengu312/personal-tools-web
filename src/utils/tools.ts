import { Tool, ToolCategory } from '../types';

// 工具分类配置
export const TOOL_CATEGORIES: Record<ToolCategory, { name: string; icon: string; description: string }> = {
  development: {
    name: '开发工具',
    icon: '💻',
    description: '开发相关的实用工具'
  },
  text: {
    name: '文本处理',
    icon: '📝',
    description: '文本编辑和处理工具'
  },
  image: {
    name: '图片工具',
    icon: '🖼️',
    description: '图片处理和编辑工具'
  },
  color: {
    name: '颜色工具',
    icon: '🎨',
    description: '颜色选择和转换工具'
  },
  converter: {
    name: '转换工具',
    icon: '🔄',
    description: '各种格式转换工具'
  },
  calculator: {
    name: '计算器',
    icon: '🧮',
    description: '各种计算工具'
  },
  generator: {
    name: '生成器',
    icon: '⚡',
    description: '各种内容生成工具'
  },
  other: {
    name: '其他工具',
    icon: '🔧',
    description: '其他实用工具'
  }
};

// 工具列表配置
export const TOOLS: Tool[] = [
  {
    id: 'calculator',
    name: '计算器',
    description: '功能完整的科学计算器，支持基本运算',
    category: 'calculator',
    icon: '🧮',
    component: 'Calculator',
    isNew: true,
    isPopular: true
  },
  {
    id: 'unit-converter',
    name: '单位转换器',
    description: '支持长度、重量、温度、面积、体积、速度等单位转换',
    category: 'converter',
    icon: '🔄',
    component: 'UnitConverter',
    isNew: true,
    isPopular: false
  },
  {
    id: 'password-generator',
    name: '密码生成器',
    description: '生成安全强度高的随机密码，支持自定义规则',
    category: 'generator',
    icon: '🔐',
    component: 'PasswordGenerator',
    isNew: true,
    isPopular: true
  },
  {
    id: 'color-picker',
    name: '颜色选择器',
    description: '专业的颜色选择工具，支持多种颜色格式转换',
    category: 'color',
    icon: '🎨',
    component: 'ColorPicker',
    isNew: true,
    isPopular: false
  }
];

// 获取工具分类
export const getToolsByCategory = (categoryId: string) => {
  if (categoryId === 'all') return TOOLS;
  return TOOLS.filter(tool => tool.category === categoryId);
};

// 获取热门工具
export const getPopularTools = () => {
  return TOOLS.filter(tool => tool.isPopular);
};

// 获取新工具
export const getNewTools = () => {
  return TOOLS.filter(tool => tool.isNew);
};

// 搜索工具
export const searchTools = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return TOOLS.filter(tool => 
    tool.name.toLowerCase().includes(lowercaseQuery) ||
    tool.description.toLowerCase().includes(lowercaseQuery)
  );
};

// 获取工具分类配置
export const getCategoryConfig = (categoryId: string) => {
  return TOOL_CATEGORIES[categoryId as ToolCategory];
};