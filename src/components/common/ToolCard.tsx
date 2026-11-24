import React from 'react';
import { Tool } from '../../types';
import { Heart } from 'lucide-react';

interface ToolCardProps {
  tool: Tool;
  onClick: () => void;
  isFavorite: boolean;
  onFavoriteToggle: (e: React.MouseEvent) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ 
  tool, 
  onClick, 
  isFavorite, 
  onFavoriteToggle 
}) => {
  return (
    <div 
      className="tool-card bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden"
      onClick={onClick}
    >
      {/* 工具图标和状态标签 */}
      <div className="relative">
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="text-4xl">{tool.icon}</div>
            <div className="flex space-x-2">
              {tool.isNew && (
                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs px-2 py-1 rounded-full">
                  新
                </span>
              )}
              {tool.isPopular && (
                <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 text-xs px-2 py-1 rounded-full">
                  热门
                </span>
              )}
            </div>
          </div>
          
          {/* 工具名称 */}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {tool.name}
          </h3>
          
          {/* 工具描述 */}
          <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
            {tool.description}
          </p>
        </div>
        
        {/* 收藏按钮 */}
        <button
          onClick={onFavoriteToggle}
          className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-200 ${
            isFavorite 
              ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400' 
              : 'bg-gray-100 dark:bg-gray-700 text-gray-400 hover:text-red-500 dark:hover:text-red-400'
          }`}
          title={isFavorite ? '取消收藏' : '添加收藏'}
        >
          <Heart 
            className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} 
          />
        </button>
      </div>
      
      {/* 底部操作栏 */}
      <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-600">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            点击使用工具
          </span>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span className="text-xs text-gray-500 dark:text-gray-400">可用</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolCard;