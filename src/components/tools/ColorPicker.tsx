import React, { useState, useEffect } from 'react';

interface ColorFormat {
  hex: string;
  rgb: string;
  hsl: string;
  hsv: string;
  cmyk: string;
}

const ColorPicker: React.FC = () => {
  const [hexColor, setHexColor] = useState('#3B82F6');
  const [colorFormats, setColorFormats] = useState<ColorFormat>({
    hex: '#3B82F6',
    rgb: 'rgb(59, 130, 246)',
    hsl: 'hsl(217, 91%, 60%)',
    hsv: 'hsv(217, 76%, 96%)',
    cmyk: 'cmyk(76, 47, 0, 4)'
  });
  const [copiedFormat, setCopiedFormat] = useState<string>('');

  // HEX转RGB
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  // RGB转HEX
  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  };

  // RGB转HSL
  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  // RGB转HSV
  const rgbToHsv = (r: number, g: number, b: number) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, v = max;

    const d = max - min;
    s = max === 0 ? 0 : d / max;

    if (max !== min) {
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      v: Math.round(v * 100)
    };
  };

  // RGB转CMYK
  const rgbToCmyk = (r: number, g: number, b: number) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const k = 1 - Math.max(r, g, b);
    const c = (1 - r - k) / (1 - k) || 0;
    const m = (1 - g - k) / (1 - k) || 0;
    const y = (1 - b - k) / (1 - k) || 0;

    return {
      c: Math.round(c * 100),
      m: Math.round(m * 100),
      y: Math.round(y * 100),
      k: Math.round(k * 100)
    };
  };

  // 更新所有颜色格式
  const updateColorFormats = (hex: string) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return;

    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);

    setColorFormats({
      hex: hex.toUpperCase(),
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
      hsv: `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`,
      cmyk: `cmyk(${cmyk.c}, ${cmyk.m}, ${cmyk.y}, ${cmyk.k})`
    });
  };

  // 处理HEX输入变化
  const handleHexChange = (value: string) => {
    // 验证HEX格式
    const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    if (hexRegex.test(value) || value === '#' || value === '') {
      setHexColor(value);
      if (hexRegex.test(value)) {
        updateColorFormats(value);
      }
    }
  };

  // 处理RGB输入变化
  const handleRgbChange = (r: string, g: string, b: string) => {
    const rNum = parseInt(r) || 0;
    const gNum = parseInt(g) || 0;
    const bNum = parseInt(b) || 0;
    
    if (rNum >= 0 && rNum <= 255 && gNum >= 0 && gNum <= 255 && bNum >= 0 && bNum <= 255) {
      const hex = rgbToHex(rNum, gNum, bNum);
      setHexColor(hex);
      updateColorFormats(hex);
    }
  };

  // 复制到剪贴板
  const copyToClipboard = async (text: string, format: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFormat(format);
      setTimeout(() => setCopiedFormat(''), 2000);
    } catch (err) {
      // 降级方案
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedFormat(format);
      setTimeout(() => setCopiedFormat(''), 2000);
    }
  };

  // 生成随机颜色
  const generateRandomColor = () => {
    const randomHex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setHexColor(randomHex);
    updateColorFormats(randomHex);
  };

  // 解析RGB值
  const parseRgbValue = (rgbString: string) => {
    const match = rgbString.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (match) {
      return {
        r: parseInt(match[1]),
        g: parseInt(match[2]),
        b: parseInt(match[3])
      };
    }
    return { r: 0, g: 0, b: 0 };
  };

  const rgbValues = parseRgbValue(colorFormats.rgb);

  // 预设颜色
  const presetColors = [
    '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD',
    '#FFB347', '#32CD32', '#87CEEB', '#F4A460', '#DA70D6', '#20B2AA'
  ];

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
        颜色选择器
      </h2>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* 左侧：颜色预览和选择器 */}
        <div className="space-y-6">
          {/* 颜色预览 */}
          <div className="text-center">
            <div 
              className="w-32 h-32 mx-auto rounded-full shadow-lg border-4 border-white dark:border-gray-600 mb-4"
              style={{ backgroundColor: hexColor }}
            ></div>
            <button
              onClick={generateRandomColor}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
            >
              随机颜色
            </button>
          </div>

          {/* HEX颜色选择器 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              HEX颜色
            </label>
            <div className="flex space-x-3">
              <input
                type="color"
                value={hexColor}
                onChange={(e) => {
                  setHexColor(e.target.value);
                  updateColorFormats(e.target.value);
                }}
                className="w-16 h-10 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer"
              />
              <input
                type="text"
                value={hexColor}
                onChange={(e) => handleHexChange(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-mono"
                placeholder="#000000"
              />
            </div>
          </div>

          {/* RGB颜色输入 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              RGB颜色
            </label>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">R</label>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={rgbValues.r}
                  onChange={(e) => handleRgbChange(e.target.value, String(rgbValues.g), String(rgbValues.b))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">G</label>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={rgbValues.g}
                  onChange={(e) => handleRgbChange(String(rgbValues.r), e.target.value, String(rgbValues.b))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">B</label>
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={rgbValues.b}
                  onChange={(e) => handleRgbChange(String(rgbValues.r), String(rgbValues.g), e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* 预设颜色 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              预设颜色
            </label>
            <div className="grid grid-cols-6 gap-2">
              {presetColors.map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    setHexColor(color);
                    updateColorFormats(color);
                  }}
                  className={`w-8 h-8 rounded-lg border-2 transition-all duration-200 hover:scale-110 ${
                    hexColor.toUpperCase() === color.toUpperCase() 
                      ? 'border-gray-800 dark:border-white' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                ></button>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：颜色格式显示 */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            颜色格式
          </h3>
          
          {Object.entries(colorFormats).map(([format, value]) => (
            <div key={format} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 uppercase">
                  {format}
                </span>
                <button
                  onClick={() => copyToClipboard(value, format)}
                  className={`px-3 py-1 rounded text-xs transition-colors duration-200 ${
                    copiedFormat === format
                      ? 'bg-green-500 text-white'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  }`}
                >
                  {copiedFormat === format ? '已复制!' : '复制'}
                </button>
              </div>
              <div className="font-mono text-sm text-gray-900 dark:text-white bg-white dark:bg-gray-800 px-3 py-2 rounded border">
                {value}
              </div>
            </div>
          ))}

          {/* 颜色预览网格 */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              颜色变体
            </h4>
            <div className="grid grid-cols-5 gap-2">
              {/* 生成颜色变体 */}
              {[0.2, 0.4, 0.6, 0.8, 1].map((opacity, index) => (
                <div
                  key={index}
                  className="w-12 h-12 rounded-lg border border-gray-300 dark:border-gray-600"
                  style={{ 
                    backgroundColor: hexColor,
                    opacity: opacity
                  }}
                  title={`不透明度: ${Math.round(opacity * 100)}%`}
                ></div>
              ))}
            </div>
          </div>

          {/* CSS代码生成 */}
          <div className="mt-6 bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              CSS代码
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400">背景色:</span>
                <button
                  onClick={() => copyToClipboard(`background-color: ${colorFormats.hex};`, 'css-bg')}
                  className="text-xs font-mono bg-white dark:bg-gray-800 px-2 py-1 rounded border hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  background-color: {colorFormats.hex};
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400">文字色:</span>
                <button
                  onClick={() => copyToClipboard(`color: ${colorFormats.hex};`, 'css-color')}
                  className="text-xs font-mono bg-white dark:bg-gray-800 px-2 py-1 rounded border hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  color: {colorFormats.hex};
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400">边框色:</span>
                <button
                  onClick={() => copyToClipboard(`border-color: ${colorFormats.hex};`, 'css-border')}
                  className="text-xs font-mono bg-white dark:bg-gray-800 px-2 py-1 rounded border hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  border-color: {colorFormats.hex};
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;