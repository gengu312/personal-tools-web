import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Theme, ToolCategory } from '../types';

// 主题相关的工具函数
const getSystemTheme = (): Theme => {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const getIsDarkMode = (theme: Theme): boolean => {
  if (theme === 'system') {
    return getSystemTheme() === 'dark';
  }
  return theme === 'dark';
};

// 应用状态管理
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // 状态
      theme: 'system',
      isDarkMode: false,
      favoriteTools: [],
      recentTools: [],
      searchQuery: '',
      selectedCategory: 'all',
      isLoading: false,

      // 主题相关的方法
      setTheme: (theme: Theme) => {
        set({ theme, isDarkMode: getIsDarkMode(theme) });
        // 更新HTML元素的class
        const root = document.documentElement;
        const isDark = getIsDarkMode(theme);
        if (isDark) {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
      },

      // 收藏相关的方法
      toggleFavorite: (toolId: string) => {
        const { favoriteTools } = get();
        const isFavorite = favoriteTools.includes(toolId);
        const newFavorites = isFavorite
          ? favoriteTools.filter(id => id !== toolId)
          : [...favoriteTools, toolId];
        
        set({ favoriteTools: newFavorites });
      },

      // 最近使用相关的方法
      addRecentTool: (toolId: string) => {
        const { recentTools } = get();
        const newRecent = [toolId, ...recentTools.filter(id => id !== toolId)].slice(0, 10);
        set({ recentTools: newRecent });
      },

      // 搜索和筛选相关的方法
      setSearchQuery: (query: string) => set({ searchQuery: query }),
      setSelectedCategory: (category: ToolCategory | 'all') => set({ selectedCategory: category }),

      // 加载状态
      setLoading: (loading: boolean) => set({ isLoading: loading }),
    }),
    {
      name: 'personal-tools-app',
      partialize: (state) => ({
        theme: state.theme,
        favoriteTools: state.favoriteTools,
        recentTools: state.recentTools,
      }),
    }
  )
);

// 初始化主题
export const initializeTheme = () => {
  const store = useAppStore.getState();
  const { theme } = store;
  const isDark = getIsDarkMode(theme);
  
  // 更新HTML元素的class
  const root = document.documentElement;
  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  
  // 更新store中的isDarkMode
  useAppStore.setState({ isDarkMode: isDark });
};

// 监听系统主题变化
if (typeof window !== 'undefined') {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const store = useAppStore.getState();
    if (store.theme === 'system') {
      initializeTheme();
    }
  });
}