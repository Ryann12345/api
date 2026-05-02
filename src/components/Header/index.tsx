import React from 'react';
import { formatTime } from '../../utils';

interface HeaderProps {
  activeEvents: number;
  criticalEvents: number;
  totalVehicles: number;
  availableVehicles: number;
}

const Header: React.FC<HeaderProps> = ({
  activeEvents,
  criticalEvents,
  totalVehicles,
  availableVehicles
}) => {
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-dark-card border-b border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">城市应急事件调度中心</h1>
              <p className="text-sm text-gray-400">City Emergency Dispatch Center</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-xs text-gray-400 uppercase tracking-wider">活跃事件</div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-bold text-orange-400">{activeEvents}</span>
                {criticalEvents > 0 && (
                  <span className="text-sm bg-red-500/20 text-red-400 px-2 py-0.5 rounded">
                    特级 {criticalEvents}
                  </span>
                )}
              </div>
            </div>

            <div className="w-px h-12 bg-dark-border"></div>

            <div className="text-center">
              <div className="text-xs text-gray-400 uppercase tracking-wider">资源状态</div>
              <div className="flex items-center justify-center gap-1">
                <span className="text-2xl font-bold text-green-400">{availableVehicles}</span>
                <span className="text-gray-400">/</span>
                <span className="text-lg text-gray-400">{totalVehicles}</span>
              </div>
              <div className="text-xs text-gray-500">可用车辆</div>
            </div>
          </div>

          <div className="w-px h-12 bg-dark-border"></div>

          <div className="text-right">
            <div className="text-sm text-gray-400">
              {currentTime.toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                weekday: 'long'
              })}
            </div>
            <div className="text-3xl font-mono font-bold text-cyan-400">
              {formatTime(currentTime)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;