import React, { useEffect, useState } from 'react';
import type { ElevatorStatus } from './types';
import { BASE_FLOOR_DATA as FLOOR_DATA, SAFETY_TIPS } from './types';
import './App.css';

const App: React.FC = () => {
  const [currentFloor, setCurrentFloor] = useState(1);
  const [targetFloor, setTargetFloor] = useState<number | null>(null);
  const [status, setStatus] = useState<ElevatorStatus>('door_open');
  const [safetyTip, setSafetyTip] = useState('');
  const [showTip, setShowTip] = useState(false);
  const [stars, setStars] = useState(0);

  // Speech function
  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    window.speechSynthesis.speak(utterance);
  };

  // Handle floor selection
  const handleFloorClick = (floorId: number) => {
    if (floorId === currentFloor || status.startsWith('moving') || status === 'emergency') return;
    
    setTargetFloor(floorId);
    speak(`好的，我们去${floorId}楼`);
    
    if (status === 'door_open') {
      setStatus('door_closing');
    }
  };

  // Door control
  const handleOpenDoor = () => {
    if (status === 'door_closing' || status === 'idle' || status === 'door_open') {
      setStatus('door_opening');
      speak('电梯门正在打开');
    } else if (status.startsWith('moving')) {
      speak('电梯运行中不能开门哦');
    }
  };

  const handleCloseDoor = () => {
    if (status === 'door_open' || status === 'door_opening') {
      setStatus('door_closing');
      speak('电梯门正在关闭');
    }
  };

  const handleEmergency = () => {
    setStatus('emergency');
    speak('这是紧急按钮，只有遇到危险才可以按哦。小朋友不要担心，大人马上就来。');
    setTimeout(() => {
      setStatus('idle');
    }, 5000);
  };

  // Elevator logic
  useEffect(() => {
    if (status === 'door_closing') {
      const timer = setTimeout(() => {
        if (targetFloor !== null) {
          setStatus(targetFloor > currentFloor ? 'moving_up' : 'moving_down');
          speak(targetFloor > currentFloor ? '电梯正在上行' : '电梯正在下行');
        } else {
          setStatus('idle');
        }
      }, 1500);
      return () => clearTimeout(timer);
    }

    if (status === 'moving_up' || status === 'moving_down') {
      const timer = setTimeout(() => {
        const nextFloor = status === 'moving_up' ? currentFloor + 1 : currentFloor - 1;
        setCurrentFloor(nextFloor);
        
        if (nextFloor === targetFloor) {
          setStatus('idle');
          setTargetFloor(null);
          speak(`叮咚，${nextFloor}楼到了。${FLOOR_DATA.find(f => f.id === nextFloor)?.theme}到了。`);
          setStars(s => s + 1);
          // Show random safety tip
          if (Math.random() > 0.5) {
            setSafetyTip(SAFETY_TIPS[Math.floor(Math.random() * SAFETY_TIPS.length)]);
            setShowTip(true);
          }
        }
      }, 1000);
      return () => clearTimeout(timer);
    }

    if (status === 'idle') {
      const timer = setTimeout(() => {
        setStatus('door_opening');
        speak('电梯门正在打开');
      }, 500);
      return () => clearTimeout(timer);
    }

    if (status === 'door_opening') {
      const timer = setTimeout(() => {
        setStatus('door_open');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [status, currentFloor, targetFloor]);

  return (
    <div className="flex flex-col h-screen bg-sky-50 overflow-hidden font-comic">
      {/* Top Status Bar */}
      <div className="bg-white p-4 shadow-md flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <div className="bg-blue-500 text-white text-3xl font-bold w-16 h-16 flex items-center justify-center rounded-lg shadow-inner">
            {currentFloor}F
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500 text-sm">当前状态</span>
            <span className="font-bold text-blue-600">
              {status === 'moving_up' && '↑ 上行中'}
              {status === 'moving_down' && '↓ 下行中'}
              {status === 'door_open' && '● 门已开启'}
              {status === 'door_closing' && '○ 门正在关闭'}
              {status === 'door_opening' && '○ 门正在打开'}
              {status === 'idle' && '● 准备就绪'}
              {status === 'emergency' && '🚨 紧急呼叫'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end">
            <span className="text-gray-500 text-sm">安全星星</span>
            <span className="text-2xl">{'⭐'.repeat(Math.min(stars, 5))}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row p-4 gap-4 overflow-hidden">
        {/* Elevator Scene Area */}
        <div className="flex-1 bg-gray-200 rounded-3xl relative overflow-hidden shadow-inner flex flex-col items-center justify-center border-8 border-gray-300">
          {/* Floor Theme Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none text-9xl">
             {FLOOR_DATA.find(f => f.id === currentFloor)?.id === 1 && '🏠'}
             {FLOOR_DATA.find(f => f.id === currentFloor)?.id === 2 && '🧸'}
             {FLOOR_DATA.find(f => f.id === currentFloor)?.id === 3 && '📚'}
             {FLOOR_DATA.find(f => f.id === currentFloor)?.id === 4 && '🐶'}
             {FLOOR_DATA.find(f => f.id === currentFloor)?.id === 5 && '⭐'}
             {FLOOR_DATA.find(f => f.id === currentFloor)?.id === 6 && '🌻'}
          </div>

          {/* Elevator Door Container */}
          <div className="w-64 h-96 bg-gray-400 relative border-4 border-gray-500 rounded-t-lg">
            {/* Left Door */}
            <div 
              className={`absolute left-0 top-0 bottom-0 w-1/2 bg-gradient-to-r from-gray-300 to-gray-400 border-r border-gray-500 transition-transform duration-1500 ease-in-out z-20`}
              style={{ transform: status === 'door_open' ? 'translateX(-90%)' : (status === 'door_opening' ? 'translateX(-90%)' : 'translateX(0)') }}
            >
              <div className="absolute right-2 top-1/2 w-2 h-12 bg-gray-500 rounded-full"></div>
            </div>
            {/* Right Door */}
            <div 
              className={`absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-gray-300 to-gray-400 border-l border-gray-500 transition-transform duration-1500 ease-in-out z-20`}
              style={{ transform: status === 'door_open' ? 'translateX(90%)' : (status === 'door_opening' ? 'translateX(90%)' : 'translateX(0)') }}
            >
              <div className="absolute left-2 top-1/2 w-2 h-12 bg-gray-500 rounded-full"></div>
            </div>

            {/* Inside Elevator Scene */}
            <div className="absolute inset-0 bg-gray-100 flex flex-col items-center justify-end pb-4 gap-2 z-10">
              <div className="flex gap-4 items-end">
                {/* Child Emoji */}
                <div className="text-6xl animate-bounce">👦</div>
                {/* Dog Emoji */}
                <div className="text-5xl animate-wiggle">🐶</div>
              </div>
            </div>
          </div>
          
          {/* Subtitle */}
          <div className="absolute bottom-4 left-0 right-0 px-8 text-center">
            <div className="bg-black/50 text-white px-4 py-2 rounded-full inline-block backdrop-blur-sm">
              {status === 'moving_up' && '正在上行...'}
              {status === 'moving_down' && '正在下行...'}
              {status === 'door_opening' && '电梯门正在打开'}
              {status === 'door_closing' && '电梯门正在关闭'}
              {status === 'door_open' && `${currentFloor}楼到了，欢迎来到${FLOOR_DATA.find(f => f.id === currentFloor)?.theme}`}
              {status === 'idle' && '请选择楼层'}
              {status === 'emergency' && '紧急呼叫中...不要害怕'}
            </div>
          </div>
        </div>

        {/* Control Panel Area */}
        <div className="w-full md:w-80 bg-white rounded-3xl p-6 shadow-xl flex flex-col gap-6">
          <h2 className="text-center font-bold text-gray-400 uppercase tracking-widest text-sm">操作面板</h2>
          
          {/* Floor Buttons Grid */}
          <div className="grid grid-cols-3 gap-4">
            {[6, 5, 4, 3, 2, 1].map((floor) => (
              <button
                key={floor}
                onClick={() => handleFloorClick(floor)}
                className={`
                  h-16 rounded-full text-2xl font-bold transition-all active:scale-95 shadow-lg
                  ${currentFloor === floor ? 'bg-blue-500 text-white ring-4 ring-blue-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}
                  ${targetFloor === floor ? 'animate-pulse bg-blue-300 text-white' : ''}
                `}
              >
                {floor}
              </button>
            ))}
          </div>

          <div className="h-px bg-gray-100 my-2"></div>

          {/* Door & Emergency Controls */}
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleOpenDoor}
              className="h-14 bg-green-100 text-green-700 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md"
            >
              <span>◀▶</span> 开门
            </button>
            <button 
              onClick={handleCloseDoor}
              className="h-14 bg-orange-100 text-orange-700 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md"
            >
              <span>▶◀</span> 关门
            </button>
          </div>

          <button 
            onClick={handleEmergency}
            className="h-14 bg-red-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg"
          >
            <span>🔔</span> 紧急警铃
          </button>

          <button 
            onClick={() => {
              setSafetyTip(SAFETY_TIPS[Math.floor(Math.random() * SAFETY_TIPS.length)]);
              setShowTip(true);
              speak('让我们学习电梯安全小知识吧');
            }}
            className="h-14 bg-yellow-400 text-yellow-900 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg mt-auto"
          >
            <span>📖</span> 安全小课堂
          </button>
        </div>
      </div>

      {/* Safety Tip Modal */}
      {showTip && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-300">
            <div className="text-6xl bg-yellow-100 w-24 h-24 flex items-center justify-center rounded-full shadow-inner">🚦</div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">安全小提示</h3>
              <p className="text-xl text-blue-600 font-medium">{safetyTip}</p>
            </div>
            <button 
              onClick={() => setShowTip(false)}
              className="w-full bg-blue-500 text-white py-4 rounded-2xl text-xl font-bold shadow-lg active:scale-95 transition-all"
            >
              我知道啦
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
