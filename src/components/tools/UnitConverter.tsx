import React, { useState, useEffect } from 'react';

interface UnitDef {
  name: string;
  factor?: number;
  convert?: (val: number, to: string) => number;
}

type ConversionType = 'length' | 'weight' | 'temperature' | 'area' | 'volume' | 'speed';

// 单位转换配置
const CONVERSION_UNITS: Record<ConversionType, { name: string; units: Record<string, UnitDef> }> = {
  length: {
    name: '长度',
    units: {
      mm: { name: '毫米', factor: 0.001 },
      cm: { name: '厘米', factor: 0.01 },
      m: { name: '米', factor: 1 },
      km: { name: '千米', factor: 1000 },
      inch: { name: '英寸', factor: 0.0254 },
      ft: { name: '英尺', factor: 0.3048 },
      yd: { name: '码', factor: 0.9144 },
      mile: { name: '英里', factor: 1609.344 }
    }
  },
  weight: {
    name: '重量',
    units: {
      mg: { name: '毫克', factor: 0.000001 },
      g: { name: '克', factor: 0.001 },
      kg: { name: '千克', factor: 1 },
      t: { name: '吨', factor: 1000 },
      oz: { name: '盎司', factor: 0.0283495 },
      lb: { name: '磅', factor: 0.453592 },
      stone: { name: '英石', factor: 6.35029 }
    }
  },
  temperature: {
    name: '温度',
    units: {
      celsius: { name: '摄氏度', convert: (val: number, to: string) => {
        if (to === 'fahrenheit') return val * 9/5 + 32;
        if (to === 'kelvin') return val + 273.15;
        return val;
      }},
      fahrenheit: { name: '华氏度', convert: (val: number, to: string) => {
        if (to === 'celsius') return (val - 32) * 5/9;
        if (to === 'kelvin') return (val - 32) * 5/9 + 273.15;
        return val;
      }},
      kelvin: { name: '开尔文', convert: (val: number, to: string) => {
        if (to === 'celsius') return val - 273.15;
        if (to === 'fahrenheit') return (val - 273.15) * 9/5 + 32;
        return val;
      }}
    }
  },
  area: {
    name: '面积',
    units: {
      mm2: { name: '平方毫米', factor: 0.000001 },
      cm2: { name: '平方厘米', factor: 0.0001 },
      m2: { name: '平方米', factor: 1 },
      km2: { name: '平方千米', factor: 1000000 },
      acre: { name: '英亩', factor: 4046.856 },
      hectare: { name: '公顷', factor: 10000 },
      sqft: { name: '平方英尺', factor: 0.092903 },
      sqyd: { name: '平方码', factor: 0.836127 }
    }
  },
  volume: {
    name: '体积',
    units: {
      ml: { name: '毫升', factor: 0.001 },
      l: { name: '升', factor: 1 },
      m3: { name: '立方米', factor: 1000 },
      gal: { name: '加仑(美)', factor: 3.78541 },
      qt: { name: '夸脱(美)', factor: 0.946353 },
      pt: { name: '品脱(美)', factor: 0.473176 },
      cup: { name: '杯(美)', factor: 0.236588 },
      floz: { name: '液体盎司(美)', factor: 0.0295735 }
    }
  },
  speed: {
    name: '速度',
    units: {
      'm/s': { name: '米/秒', factor: 1 },
      'km/h': { name: '千米/时', factor: 0.277778 },
      'mph': { name: '英里/时', factor: 0.44704 },
      'ft/s': { name: '英尺/秒', factor: 0.3048 },
      'knot': { name: '节', factor: 0.514444 }
    }
  }
};

const UnitConverter: React.FC = () => {
  const [selectedType, setSelectedType] = useState<ConversionType>('length');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('cm');
  const [inputValue, setInputValue] = useState('1');
  const [result, setResult] = useState('');

  // 获取当前转换类型的单位列表
  const getCurrentUnits = () => {
    return CONVERSION_UNITS[selectedType].units;
  };

  // 执行转换计算
  const convert = (value: number, from: string, to: string, type: ConversionType) => {
    if (from === to) return value;

    const units = CONVERSION_UNITS[type].units;
    
    // 温度转换特殊处理
    if (type === 'temperature') {
      const fromUnit = units[from];
      if (fromUnit?.convert) {
        return fromUnit.convert(value, to);
      }
      return value;
    }

    // 其他单位转换
    const fromFactor = units[from]?.factor || 1;
    const toFactor = units[to]?.factor || 1;
    
    // 先转换为基准单位，再转换为目标单位
    const baseValue = value * fromFactor;
    return baseValue / toFactor;
  };

  // 处理转换
  useEffect(() => {
    if (inputValue && !isNaN(parseFloat(inputValue))) {
      const value = parseFloat(inputValue);
      const convertedValue = convert(value, fromUnit, toUnit, selectedType);
      
      // 格式化结果
      let formattedResult = convertedValue.toString();
      if (convertedValue < 0.01 || convertedValue > 1000000) {
        formattedResult = convertedValue.toExponential(6);
      } else {
        formattedResult = parseFloat(convertedValue.toFixed(8)).toString();
      }
      
      setResult(formattedResult);
    } else {
      setResult('');
    }
  }, [inputValue, fromUnit, toUnit, selectedType]);

  // 处理类型改变
  const handleTypeChange = (newType: ConversionType) => {
    setSelectedType(newType);
    const units = Object.keys(CONVERSION_UNITS[newType].units);
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
  };

  // 交换单位
  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  // 获取单位显示名称
  const getUnitDisplayName = (unitKey: string) => {
    const units = getCurrentUnits();
    return units[unitKey]?.name || unitKey;
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
        单位转换器
      </h2>

      {/* 转换类型选择 */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          转换类型
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {Object.entries(CONVERSION_UNITS).map(([key, config]) => (
            <button
              key={key}
              onClick={() => handleTypeChange(key as ConversionType)}
              className={`p-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                selectedType === key
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {config.name}
            </button>
          ))}
        </div>
      </div>

      {/* 输入区域 */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* 源单位 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            从
          </label>
          <div className="space-y-3">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="输入数值"
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              {Object.entries(getCurrentUnits()).map(([key, unit]) => (
                <option key={key} value={key}>
                  {unit.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 目标单位 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            到
          </label>
          <div className="space-y-3">
            <div className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white font-mono text-lg">
              {result || '0'}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              {Object.entries(getCurrentUnits()).map(([key, unit]) => (
                <option key={key} value={key}>
                  {unit.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 交换按钮 */}
      <div className="flex justify-center mb-6">
        <button
          onClick={swapUnits}
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 flex items-center space-x-2"
        >
          <span>↔</span>
          <span>交换单位</span>
        </button>
      </div>

      {/* 转换结果详情 */}
      {result && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-blue-800 dark:text-blue-200">
              {inputValue} {getUnitDisplayName(fromUnit)}
            </div>
            <div className="text-sm text-blue-600 dark:text-blue-400 my-2">=</div>
            <div className="text-xl font-bold text-blue-900 dark:text-blue-100">
              {result} {getUnitDisplayName(toUnit)}
            </div>
          </div>
        </div>
      )}

      {/* 常用转换参考 */}
      <div className="mt-6 text-sm text-gray-600 dark:text-gray-400">
        <p className="mb-2"><strong>常用转换参考：</strong></p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {selectedType === 'length' && (
            <>
              <div>• 1 米 = 100 厘米</div>
              <div>• 1 英寸 = 2.54 厘米</div>
              <div>• 1 英尺 = 12 英寸</div>
              <div>• 1 英里 = 1.609 千米</div>
            </>
          )}
          {selectedType === 'weight' && (
            <>
              <div>• 1 千克 = 1000 克</div>
              <div>• 1 磅 = 16 盎司</div>
              <div>• 1 千克 = 2.205 磅</div>
              <div>• 1 吨 = 1000 千克</div>
            </>
          )}
          {selectedType === 'temperature' && (
            <>
              <div>• 水的冰点: 0°C = 32°F</div>
              <div>• 水的沸点: 100°C = 212°F</div>
              <div>• 绝对零度: -273.15°C = 0K</div>
              <div>• 室温: ~20°C = ~68°F</div>
            </>
          )}
          {selectedType === 'area' && (
            <>
              <div>• 1 平方米 = 10000 平方厘米</div>
              <div>• 1 公顷 = 10000 平方米</div>
              <div>• 1 英亩 = 4046.86 平方米</div>
              <div>• 1 平方千米 = 100 公顷</div>
            </>
          )}
          {selectedType === 'volume' && (
            <>
              <div>• 1 升 = 1000 毫升</div>
              <div>• 1 立方米 = 1000 升</div>
              <div>• 1 加仑 = 3.785 升</div>
              <div>• 1 品脱 = 2 杯</div>
            </>
          )}
          {selectedType === 'speed' && (
            <>
              <div>• 1 米/秒 = 3.6 千米/时</div>
              <div>• 1 英里/时 = 1.609 千米/时</div>
              <div>• 1 节 = 1.852 千米/时</div>
              <div>• 音速: ~343 米/秒</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;