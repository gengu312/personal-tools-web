import { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Tool } from './types';
import { TOOLS, searchTools } from './utils/tools';
import { useAppStore } from './stores/appStore';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import ToolGrid from './components/common/ToolGrid';
import ToolDetail from './components/common/ToolDetail';
import LoadingSpinner from './components/common/LoadingSpinner';

function App() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [filteredTools, setFilteredTools] = useState<Tool[]>(TOOLS);
  const [isLoading, setIsLoading] = useState(true);

  // 从store获取状态
  const { searchQuery, selectedCategory, favoriteTools, recentTools, setLoading } = useAppStore();

  // 初始化加载
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [setLoading]);

  // 过滤工具
  useEffect(() => {
    let filtered = searchQuery ? searchTools(searchQuery) : TOOLS;

    // 按分类筛选，收藏与最近使用按 store 中的工具 ID 过滤
    if (selectedCategory === 'favorites') {
      filtered = filtered.filter(tool => favoriteTools.includes(tool.id));
    } else if (selectedCategory === 'recent') {
      filtered = recentTools
        .map(id => filtered.find(tool => tool.id === id))
        .filter((tool): tool is Tool => Boolean(tool));
    } else if (selectedCategory !== 'all') {
      filtered = filtered.filter(tool => tool.category === selectedCategory);
    }

    setFilteredTools(filtered);
  }, [searchQuery, selectedCategory, favoriteTools, recentTools]);

  // 处理工具选择
  const handleToolSelect = (tool: Tool) => {
    setSelectedTool(tool);
    // 添加到最近使用
    useAppStore.getState().addRecentTool(tool.id);
  };

  // 处理返回主页
  const handleBackToHome = () => {
    setSelectedTool(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {!selectedTool ? (
          // 主页布局
          <div className="flex">
            <Sidebar />
            <div className="flex-1 flex flex-col">
              <Header />
              <main className="flex-1 p-6">
                <ToolGrid 
                  tools={filteredTools} 
                  onToolSelect={handleToolSelect}
                />
              </main>
            </div>
          </div>
        ) : (
          // 工具详情页
          <ToolDetail 
            tool={selectedTool} 
            onBack={handleBackToHome}
          />
        )}
      </div>
    </Router>
  );
}

export default App;