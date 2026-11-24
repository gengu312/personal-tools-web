import React from 'react';
import { Tool, ToolCategory } from '../../types';
import { useAppStore } from '../../stores/appStore';
import { TOOL_CATEGORIES, getToolsByCategory } from '../../utils/tools';

const Sidebar: React.FC = () => {
  const { selectedCategory, setSelectedCategory, favoriteTools, recentTools } = useAppStore();

  // 获取收藏的工具数量
  const favoriteCount = favoriteTools.length;

  // 获取最近使用的工具数量
  const recentCount = recentTools.length;

  // 处理分类选择
  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId as ToolCategory | 'all' | 'favorites' | 'recent');
  };

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-sm border-r border-gray-200 dark:border-gray-700 min-h-screen">
      <div className="p-6">
        {/* 快速访问 */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            ⚡ 快速访问
          </h3>
          <div className="space-y-2">
            <button
              onClick={() => handleCategorySelect('all')}
              className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors duration-200 ${
                selectedCategory === 'all'
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <div className="flex items-center">
                <span className="w-4 h-4 mr-3">📋</span>
                <span>所有工具</span>
              </div>
              <span className="text-sm bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full">
                {getToolsByCategory('all').length}
              </span>
            </button>

            <button
              onClick={() => handleCategorySelect('favorites')}
              className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors duration-200 ${
                selectedCategory === 'favorites'
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <div className="flex items-center">
                <span className="w-4 h-4 mr-3">⭐</span>
                <span>我的收藏</span>
              </div>
              {favoriteCount > 0 && (
                <span className="text-sm bg-yellow-200 dark:bg-yellow-600 px-2 py-1 rounded-full">
                  {favoriteCount}
                </span>
              )}
            </button>

            <button
              onClick={() => handleCategorySelect('recent')}
              className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors duration-200 ${
                selectedCategory === 'recent'
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <div className="flex items-center">
                <span className="w-4 h-4 mr-3">🕒</span>
                <span>最近使用</span>
              </div>
              {recentCount > 0 && (
                <span className="text-sm bg-blue-200 dark:bg-blue-600 px-2 py-1 rounded-full">
                  {recentCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* 统计信息 */}
        <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
            使用统计
          </h4>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>总工具数:</span>
              <span className="font-medium">{getToolsByCategory('all').length}</span>
            </div>
            <div className="flex justify-between">
              <span>收藏工具:</span>
              <span className="font-medium">{favoriteCount}</span>
            </div>
            <div className="flex justify-between">
              <span>最近使用:</span>
              <span className="font-medium">{recentCount}</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;