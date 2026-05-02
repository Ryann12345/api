import React from 'react';
import { RiskAlert } from '../../types';
import { formatTime, getTimeAgo } from '../../utils';

interface RiskAlertsProps {
  alerts: RiskAlert[];
}

const RiskAlerts: React.FC<RiskAlertsProps> = ({ alerts }) => {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'high_density': return '👥';
      case 'resource_shortage': return '⚠️';
      case 'weather': return '🌤️';
      case 'traffic': return '🚦';
      default: return '📋';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500/10 border-red-500/30';
      case 'medium': return 'bg-yellow-500/10 border-yellow-500/30';
      case 'low': return 'bg-green-500/10 border-green-500/30';
      default: return 'bg-gray-500/10 border-gray-500/30';
    }
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case 'high': return '高风险';
      case 'medium': return '中风险';
      case 'low': return '低风险';
      default: return '未知';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'high_density': return '人员密集';
      case 'resource_shortage': return '资源紧张';
      case 'weather': return '天气变化';
      case 'traffic': return '交通拥堵';
      default: return '其他';
    }
  };

  const highPriorityCount = alerts.filter(a => a.severity === 'high').length;

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border flex flex-col h-full">
      <div className="p-4 border-b border-dark-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            风险提醒
          </h3>
          {highPriorityCount > 0 && (
            <span className="flex items-center gap-1 bg-red-500/20 text-red-400 px-2 py-1 rounded text-sm">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              {highPriorityCount} 项高风险
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <svg className="w-12 h-12 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm">暂无风险提醒</p>
            <p className="text-xs text-gray-600 mt-1">系统状态良好</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg border transition-all duration-200 ${getSeverityColor(alert.severity)} ${alert.severity === 'high' ? 'animate-pulse-glow' : ''}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getTypeIcon(alert.type)}</span>
                  <div>
                    <div className="text-sm font-medium text-white">{getTypeText(alert.type)}</div>
                    <div className="text-xs text-gray-500">{alert.location}</div>
                  </div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded font-medium ${alert.severity === 'high' ? 'bg-red-500/30 text-red-400' : alert.severity === 'medium' ? 'bg-yellow-500/30 text-yellow-400' : 'bg-green-500/30 text-green-400'}`}>
                  {getSeverityIcon(alert.severity)} {getSeverityText(alert.severity)}
                </span>
              </div>

              <p className="text-sm text-gray-300 mb-2">{alert.message}</p>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>⏰ {formatTime(alert.createdAt)}</span>
                <span>{getTimeAgo(alert.createdAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RiskAlerts;