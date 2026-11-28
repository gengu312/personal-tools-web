// 工具类型定义
export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
  // 组件名，由 ToolDetail 按名称懒加载
  component: string;
  isNew?: boolean;
  isPopular?: boolean;
}

export type ToolCategory = 
  | 'development'
  | 'text'
  | 'image'
  | 'color'
  | 'converter'
  | 'calculator'
  | 'generator'
  | 'other';

// 侧边栏快速访问的虚拟分类
export type CategoryFilter = ToolCategory | 'all' | 'favorites' | 'recent';

export interface ToolCategoryConfig {
  id: ToolCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
}

// 主题类型
export type Theme = 'light' | 'dark' | 'system';

// 用户设置
export interface UserSettings {
  theme: Theme;
  favoriteTools: string[];
  recentTools: string[];
  language: string;
}

// 计算器相关类型
export interface CalculatorHistory {
  id: string;
  expression: string;
  result: string;
  timestamp: Date;
}

// 单位转换相关类型
export interface ConversionUnit {
  id: string;
  name: string;
  symbol: string;
  factor: number;
}

export interface ConversionCategory {
  id: string;
  name: string;
  units: ConversionUnit[];
}

// 文本处理相关类型
export interface TextProcessingOption {
  id: string;
  name: string;
  description: string;
  action: (text: string) => string;
}

// 状态管理相关类型
export interface AppState {
  theme: Theme;
  isDarkMode: boolean;
  favoriteTools: string[];
  recentTools: string[];
  searchQuery: string;
  selectedCategory: CategoryFilter;
  isLoading: boolean;
  setTheme: (theme: Theme) => void;
  toggleFavorite: (toolId: string) => void;
  addRecentTool: (toolId: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: CategoryFilter) => void;
  setLoading: (loading: boolean) => void;
}

// 组件属性类型
export interface ToolCardProps {
  tool: Tool;
  onFavorite: (toolId: string) => void;
  isFavorite: boolean;
  onClick: (tool: Tool) => void;
}

export interface LayoutProps {
  children: React.ReactNode;
}

export interface HeaderProps {
  onSearch: (query: string) => void;
  onCategoryChange: (category: ToolCategory | 'all') => void;
  selectedCategory: ToolCategory | 'all';
  searchQuery: string;
}

// API响应类型
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 错误类型
export interface AppError {
  code: string;
  message: string;
  details?: any;
}