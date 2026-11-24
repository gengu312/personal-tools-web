import React, { lazy, Suspense } from 'react';
import { Tool } from '../../types';
import { ArrowLeft, Heart, Share2, Settings } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import LoadingSpinner from './LoadingSpinner';

interface ToolDetailProps {
  tool: Tool;
  onBack: () => void;
}

const ToolDetail: React.FC<ToolDetailProps> = ({ tool, onBack }) => {
  const { favoriteTools, toggleFavorite } = useAppStore();
  const isFavorite = favoriteTools.includes(tool.id);

  // 处理收藏切换
  const handleFavoriteToggle = () => {
    toggleFavorite(tool.id);
  };

  // 处理分享
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: tool.name,
          text: tool.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('分享取消:', error);
      }
    } else {
      // 降级方案：复制到剪贴板
      try {
        await navigator.clipboard.writeText(`${tool.name}: ${tool.description} - ${window.location.href}`);
        alert('链接已复制到剪贴板');
      } catch (error) {
        console.error('复制失败:', error);
      }
    }
  };

  // 动态导入工具组件
  const loadToolComponent = () => {
    if (!tool.component) {
      return null;
    }

    // 根据组件名称动态导入
    switch (tool.component) {
      case 'Calculator':
        return lazy(() => import('../tools/Calculator'));
      case 'UnitConverter':
        return lazy(() => import('../tools/UnitConverter'));
      case 'PasswordGenerator':
        return lazy(() => import('../tools/PasswordGenerator'));
      case 'ColorPicker':
        return lazy(() => import('../tools/ColorPicker'));
      default:
        return null;
    }
  };

  // 渲染工具组件
  const renderToolComponent = () => {
    const ToolComponent = loadToolComponent();
    
    if (!ToolComponent) {
      return (
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-8 text-center">
          <div className="text-6xl mb-4">{tool.icon}</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {tool.name}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            {tool.description}
          </p>
          <div className="bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 dark:border-yellow-600 text-yellow-700 dark:text-yellow-300 px-4 py-3 rounded-lg">
            <p className="text-sm">
              🚧 该工具正在开发中，敬请期待！
            </p>
          </div>
        </div>
      );
    }

    return (
      <Suspense 
        fallback={
          <div className="flex justify-center items-center h-64">
            <LoadingSpinner size="large" />
          </div>
        }
      >
        <ToolComponent />
      </Suspense>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 顶部导航栏 */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>返回</span>
              </button>
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{tool.icon}</div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    {tool.name}
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {tool.description}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* 收藏按钮 */}
              <button
                onClick={handleFavoriteToggle}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  isFavorite
                    ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-600 dark:hover:text-red-400'
                }`}
                title={isFavorite ? '取消收藏' : '添加收藏'}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>

              {/* 分享按钮 */}
              <button
                onClick={handleShare}
                className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200"
                title="分享"
              >
                <Share2 className="w-5 h-5" />
              </button>

              {/* 设置按钮 */}
              <button className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200" title="设置">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 工具内容区域 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="tool-container">
          {renderToolComponent()}
        </div>
      </div>
    </div>
  );
};

export default ToolDetail;