import React from 'react';
import { Tool, ToolCategory } from '../../types';
import { useAppStore } from '../../stores/appStore';
import ToolCard from '../common/ToolCard';

interface ToolGridProps {
  tools: Tool[];
  onToolSelect: (tool: Tool) => void;
}

const ToolGrid: React.FC<ToolGridProps> = ({ tools, onToolSelect }) => {
  const { favoriteTools, toggleFavorite } = useAppStore();

  // 检查工具是否被收藏
  const isFavorite = (toolId: string) => favoriteTools.includes(toolId);

  // 处理收藏切换
  const handleFavoriteToggle = (toolId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // 阻止事件冒泡
    toggleFavorite(toolId);
  };

  if (tools.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400 text-lg">
          未找到相关工具
        </div>
        <p className="text-gray-400 dark:text-gray-500 mt-2">
          尝试使用其他关键词搜索
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {tools.map((tool) => (
        <ToolCard
          key={tool.id}
          tool={tool}
          onClick={() => onToolSelect(tool)}
          isFavorite={isFavorite(tool.id)}
          onFavoriteToggle={(e) => handleFavoriteToggle(tool.id, e)}
        />
      ))}
    </div>
  );
};

export default ToolGrid;