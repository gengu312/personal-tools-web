import React, { useState, useEffect } from 'react';

const PasswordGenerator: React.FC = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [strength, setStrength] = useState('');
  const [copied, setCopied] = useState(false);

  // 字符集定义
  const CHAR_SETS = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
    similar: '0O1lI'
  };

  // 生成密码
  const generatePassword = () => {
    let charset = '';
    
    // 构建字符集
    if (includeUppercase) charset += CHAR_SETS.uppercase;
    if (includeLowercase) charset += CHAR_SETS.lowercase;
    if (includeNumbers) charset += CHAR_SETS.numbers;
    if (includeSymbols) charset += CHAR_SETS.symbols;
    
    // 排除相似字符
    if (excludeSimilar) {
      charset = charset.replace(new RegExp(`[${CHAR_SETS.similar}]`, 'g'), '');
    }
    
    // 检查是否至少选择了一种字符类型
    if (charset === '') {
      alert('请至少选择一种字符类型！');
      return;
    }
    
    let generatedPassword = '';
    
    // 确保每种选中的字符类型至少出现一次
    const requiredChars = [];
    if (includeUppercase) {
      const upperChars = excludeSimilar 
        ? CHAR_SETS.uppercase.replace(new RegExp(`[${CHAR_SETS.similar}]`, 'g'), '')
        : CHAR_SETS.uppercase;
      if (upperChars) requiredChars.push(upperChars[Math.floor(Math.random() * upperChars.length)]);
    }
    if (includeLowercase) {
      const lowerChars = excludeSimilar 
        ? CHAR_SETS.lowercase.replace(new RegExp(`[${CHAR_SETS.similar}]`, 'g'), '')
        : CHAR_SETS.lowercase;
      if (lowerChars) requiredChars.push(lowerChars[Math.floor(Math.random() * lowerChars.length)]);
    }
    if (includeNumbers) {
      const numberChars = excludeSimilar 
        ? CHAR_SETS.numbers.replace(new RegExp(`[${CHAR_SETS.similar}]`, 'g'), '')
        : CHAR_SETS.numbers;
      if (numberChars) requiredChars.push(numberChars[Math.floor(Math.random() * numberChars.length)]);
    }
    if (includeSymbols) {
      requiredChars.push(CHAR_SETS.symbols[Math.floor(Math.random() * CHAR_SETS.symbols.length)]);
    }
    
    // 生成剩余字符
    for (let i = requiredChars.length; i < length; i++) {
      generatedPassword += charset[Math.floor(Math.random() * charset.length)];
    }
    
    // 打乱字符顺序
    generatedPassword = generatedPassword.split('').sort(() => Math.random() - 0.5).join('');
    
    // 将必需的字符插入到随机位置
    let finalPassword = generatedPassword;
    requiredChars.forEach((char, index) => {
      const position = Math.floor(Math.random() * (finalPassword.length + 1));
      finalPassword = finalPassword.slice(0, position) + char + finalPassword.slice(position);
    });
    
    // 确保密码长度正确
    if (finalPassword.length > length) {
      finalPassword = finalPassword.slice(0, length);
    }
    
    setPassword(finalPassword);
  };

  // 计算密码强度
  const calculateStrength = (pwd: string) => {
    let score = 0;
    
    // 长度分数
    if (pwd.length >= 8) score += 1;
    if (pwd.length >= 12) score += 1;
    if (pwd.length >= 16) score += 1;
    
    // 字符类型分数
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    
    // 复杂度分数
    if (pwd.length > 12 && /[a-z]/.test(pwd) && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd)) {
      score += 1;
    }
    
    if (score <= 3) return '弱';
    if (score <= 5) return '中等';
    if (score <= 7) return '强';
    return '非常强';
  };

  // 复制到剪贴板
  const copyToClipboard = async () => {
    if (password) {
      try {
        await navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        // 降级方案
        const textArea = document.createElement('textarea');
        textArea.value = password;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  // 获取强度颜色
  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case '弱': return 'text-red-500 bg-red-100';
      case '中等': return 'text-yellow-500 bg-yellow-100';
      case '强': return 'text-green-500 bg-green-100';
      case '非常强': return 'text-blue-500 bg-blue-100';
      default: return 'text-gray-500 bg-gray-100';
    }
  };

  // 生成密码时更新强度
  useEffect(() => {
    if (password) {
      setStrength(calculateStrength(password));
    } else {
      setStrength('');
    }
  }, [password]);

  // 组件加载时生成一个初始密码
  useEffect(() => {
    generatePassword();
  }, []);

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
        密码生成器
      </h2>

      {/* 密码显示区域 */}
      <div className="mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={password}
              readOnly
              className="w-full px-4 py-3 pr-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white font-mono text-lg"
              placeholder="点击生成密码"
            />
            <button
              onClick={copyToClipboard}
              className={`absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 rounded text-sm transition-colors duration-200 ${
                copied 
                  ? 'bg-green-500 text-white' 
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              {copied ? '已复制!' : '复制'}
            </button>
          </div>
        </div>
        
        {/* 密码强度指示器 */}
        {strength && (
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">密码强度:</span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStrengthColor(strength)}`}>
              {strength}
            </span>
          </div>
        )}
      </div>

      {/* 密码长度设置 */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          密码长度: {length}
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
          <input
            type="number"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(Math.max(4, Math.min(50, parseInt(e.target.value) || 4)))}
            className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-center bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* 字符类型选择 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">大写字母 (A-Z)</span>
        </label>

        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={includeLowercase}
            onChange={(e) => setIncludeLowercase(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">小写字母 (a-z)</span>
        </label>

        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">数字 (0-9)</span>
        </label>

        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">特殊字符 (!@#$%)</span>
        </label>
      </div>

      {/* 高级选项 */}
      <div className="mb-6">
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={excludeSimilar}
            onChange={(e) => setExcludeSimilar(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            排除相似字符 (0, O, l, I)
          </span>
        </label>
      </div>

      {/* 生成按钮 */}
      <button
        onClick={generatePassword}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 mb-4"
      >
        生成新密码
      </button>

      {/* 密码统计信息 */}
      {password && (
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            密码统计信息
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">长度:</span>
              <span className="font-medium text-gray-900 dark:text-white">{password.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">大写字母:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {(password.match(/[A-Z]/g) || []).length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">小写字母:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {(password.match(/[a-z]/g) || []).length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">数字:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {(password.match(/[0-9]/g) || []).length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">特殊字符:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {(password.match(/[^A-Za-z0-9]/g) || []).length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">熵值:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {Math.round(password.length * Math.log2(62))} bits
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 使用提示 */}
      <div className="mt-6 text-sm text-gray-600 dark:text-gray-400">
        <p className="mb-2"><strong>安全提示：</strong></p>
        <ul className="space-y-1 text-xs">
          <li>• 建议密码长度至少为 12 位</li>
          <li>• 使用多种字符类型提高安全性</li>
          <li>• 为不同账户使用不同的密码</li>
          <li>• 定期更换重要账户的密码</li>
          <li>• 考虑使用密码管理器保存密码</li>
        </ul>
      </div>
    </div>
  );
};

export default PasswordGenerator;