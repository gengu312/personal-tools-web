import React, { useState } from 'react';

const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  // 输入数字
  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  // 输入小数点
  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  // 清除
  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  // 正负号切换
  const toggleSign = () => {
    setDisplay(display.charAt(0) === '-' ? display.slice(1) : '-' + display);
  };

  // 百分比
  const inputPercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  // 执行运算
  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  // 计算结果
  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  // 等于
  const calculateResult = () => {
    if (previousValue !== null && operation) {
      const inputValue = parseFloat(display);
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  // 按钮点击处理
  const handleClick = (value: string) => {
    switch (value) {
      case 'C':
        clear();
        break;
      case '±':
        toggleSign();
        break;
      case '%':
        inputPercent();
        break;
      case '=':
        calculateResult();
        break;
      case '+':
      case '-':
      case '×':
      case '÷':
        performOperation(value);
        break;
      case '.':
        inputDecimal();
        break;
      default:
        inputNumber(value);
        break;
    }
  };

  // 按钮组件
  const Button: React.FC<{ value: string; className?: string; onClick: () => void }> = ({ 
    value, 
    className = '', 
    onClick 
  }) => (
    <button
      className={`h-16 rounded-lg font-semibold text-lg transition-all duration-200 active:scale-95 ${className}`}
      onClick={onClick}
    >
      {value}
    </button>
  );

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">
        计算器
      </h2>
      
      {/* 显示屏 */}
      <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
        <div className="text-right text-3xl font-mono text-gray-800 dark:text-white overflow-hidden">
          {display}
        </div>
      </div>

      {/* 按钮网格 */}
      <div className="grid grid-cols-4 gap-3">
        {/* 第一行 */}
        <Button 
          value="C" 
          className="bg-red-500 hover:bg-red-600 text-white"
          onClick={() => handleClick('C')}
        />
        <Button 
          value="±" 
          className="bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('±')}
        />
        <Button 
          value="%" 
          className="bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('%')}
        />
        <Button 
          value="÷" 
          className="bg-blue-500 hover:bg-blue-600 text-white"
          onClick={() => handleClick('÷')}
        />

        {/* 第二行 */}
        <Button 
          value="7" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('7')}
        />
        <Button 
          value="8" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('8')}
        />
        <Button 
          value="9" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('9')}
        />
        <Button 
          value="×" 
          className="bg-blue-500 hover:bg-blue-600 text-white"
          onClick={() => handleClick('×')}
        />

        {/* 第三行 */}
        <Button 
          value="4" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('4')}
        />
        <Button 
          value="5" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('5')}
        />
        <Button 
          value="6" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('6')}
        />
        <Button 
          value="-" 
          className="bg-blue-500 hover:bg-blue-600 text-white"
          onClick={() => handleClick('-')}
        />

        {/* 第四行 */}
        <Button 
          value="1" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('1')}
        />
        <Button 
          value="2" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('2')}
        />
        <Button 
          value="3" 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('3')}
        />
        <Button 
          value="+" 
          className="bg-blue-500 hover:bg-blue-600 text-white"
          onClick={() => handleClick('+')}
        />

        {/* 第五行 */}
        <Button 
          value="0" 
          className="col-span-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('0')}
        />
        <Button 
          value="." 
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-800 dark:text-white"
          onClick={() => handleClick('.')}
        />
        <Button 
          value="=" 
          className="bg-green-500 hover:bg-green-600 text-white"
          onClick={() => handleClick('=')}
        />
      </div>

      {/* 使用说明 */}
      <div className="mt-6 text-sm text-gray-600 dark:text-gray-400">
        <p className="mb-2"><strong>使用说明：</strong></p>
        <ul className="space-y-1 text-xs">
          <li>• 点击数字按钮输入数值</li>
          <li>• 使用运算符进行计算</li>
          <li>• C键清除当前输入</li>
          <li>• ±键切换正负号</li>
          <li>• %键转换为百分比</li>
        </ul>
      </div>
    </div>
  );
};

export default Calculator;