import React, { useState } from 'react';
import { Search, Sun, Moon, Settings, Heart } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { TOOL_CATEGORIES } from '../../utils/tools';
import { CategoryFilter, Theme } from '../../types';

const Header: React.FC = () => {
  const { 
    theme, 
    setTheme, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory,
    favoriteTools 
  } = useAppStore();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 处理主题切换
  const handleThemeToggle = () => {
    const themes: Theme[] = ['light', 'dark', 'system'];
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
  };

  // 获取主题图标
  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="w-5 h-5" />;
      case 'dark':
        return <Moon className="w-5 h-5" />;
      default:
        return <Settings className="w-5 h-5" />;
    }
  };

  // 处理搜索
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // 处理分类选择
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category as CategoryFilter);
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo和标题 */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                🔧 个人工具集
              </h1>
            </div>
          </div>

          {/* 搜索栏 */}
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="input-base pl-10"
                placeholder="搜索工具..."
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
          </div>

          {/* 右侧按钮组 */}
          <div className="flex items-center space-x-4">
            {/* 收藏夹按钮 */}
            <button
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              title="收藏夹"
            >
              <Heart className="w-5 h-5" />
              {favoriteTools.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {favoriteTools.length}
                </span>
              )}
            </button>

            {/* 主题切换按钮 */}
            <button
              onClick={handleThemeToggle}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              title={`当前主题: ${theme === 'system' ? '系统' : theme === 'light' ? '浅色' : '深色'}`}
            >
              {getThemeIcon()}
            </button>

            {/* 设置按钮 */}
            <button
              onClick={() => setIsSettingsOpen(!isSettingsOpen)}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              title="设置"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 分类导航 */}
        <div className="border-t border-gray-200 dark:border-gray-700">
          <div className="flex space-x-8 overflow-x-auto py-3">
            <button
              onClick={() => handleCategoryChange('all')}
              className={`whitespace-nowrap pb-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                selectedCategory === 'all'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              全部工具
            </button>
            {Object.entries(TOOL_CATEGORIES).map(([categoryId, category]) => (
              <button
                key={categoryId}
                onClick={() => handleCategoryChange(categoryId)}
                className={`whitespace-nowrap pb-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  selectedCategory === categoryId
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;