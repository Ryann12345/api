import React from 'react';
import type { EmergencyEvent, Vehicle, RecommendedResource, VehicleType } from '../../types';
import { eventTypeNames, levelNames, statusNames, vehicleTypeNames, vehicleStatusNames } from '../../data/mockData';
import { getRecommendedResources, formatDateTime } from '../../utils';

interface EventDetailProps {
  event: EmergencyEvent | null;
  vehicles: Vehicle[];
  onDispatchVehicle: (eventId: string, vehicleId: string) => void;
  onUpdateProgress: (eventId: string, progress: number) => void;
}

const EventDetail: React.FC<EventDetailProps> = ({
  event,
  vehicles,
  onDispatchVehicle,
  onUpdateProgress
}) => {
  const [showRecommendations, setShowRecommendations] = React.useState(true);
  const [newProgress, setNewProgress] = React.useState(0);

  React.useEffect(() => {
    if (event) {
      setNewProgress(event.progress);
      if (event.status !== 'resolved') {
        setShowRecommendations(true);
      }
    }
  }, [event]);

  if (!event) {
    return (
      <div className="bg-dark-card rounded-xl border border-dark-border flex flex-col h-full">
        <div className="p-4 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            事件详情
          </h3>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 p-8">
          <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
          <p className="text-center text-lg mb-2">
            请选择一个事件
          </p>
          <p className="text-center text-sm text-gray-600">
            从左侧事件列表点击事件卡片<br />
            或点击地图上的事件标记
          </p>
        </div>
      </div>
    );
  }

  const assignedVehicles = vehicles.filter(v => event.assignedVehicles.includes(v.id));
  const recommendations = event.status !== 'resolved' ? getRecommendedResources(event, vehicles) : [];
  const availableRecommendations = recommendations.filter(
    r => !event.assignedVehicles.includes(r.vehicleId)
  );

  const getLevelBadge = () => {
    const styles = {
      critical: 'bg-red-500/20 text-red-400 border-red-500/50',
      high: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
      medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
      low: 'bg-green-500/20 text-green-400 border-green-500/50'
    };
    return (
      <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${styles[event.level]}`}>
        {levelNames[event.level]}
      </span>
    );
  };

  const getStatusBadge = () => {
    const styles = {
      new: 'bg-blue-500/20 text-blue-400',
      dispatched: 'bg-yellow-500/20 text-yellow-400',
      processing: 'bg-purple-500/20 text-purple-400',
      resolved: 'bg-green-500/20 text-green-400'
    };
    return (
      <span className={`px-3 py-1 rounded-lg text-sm font-medium ${styles[event.status]}`}>
        {statusNames[event.status]}
      </span>
    );
  };

  const getTypeIcon = () => {
    const icons = {
      fire: '🔥',
      accident: '🚗💥',
      medical: '🏥',
      police: '👮'
    };
    return icons[event.type];
  };

  const getVehicleIcon = (type: VehicleType) => {
    const icons = {
      fire_truck: '🚒',
      ambulance: '🚑',
      police_car: '🚓'
    };
    return icons[type];
  };

  const handleProgressUpdate = () => {
    if (newProgress >= 0 && newProgress <= 100 && newProgress !== event.progress) {
      onUpdateProgress(event.id, newProgress);
    }
  };

  const handleDispatch = (vehicleId: string) => {
    onDispatchVehicle(event.id, vehicleId);
  };

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border flex flex-col h-full">
      <div className="p-4 border-b border-dark-border shrink-0">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            事件详情
          </h3>
          <div className="flex items-center gap-2">
            {getLevelBadge()}
            {getStatusBadge()}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        <div className="bg-dark-border/50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-xl bg-dark-border flex items-center justify-center text-3xl shadow-lg">
              {getTypeIcon()}
            </div>
            <div className="flex-1">
              <h4 className="text-xl font-bold text-white">{eventTypeNames[event.type]}</h4>
              <p className="text-sm text-gray-400">{event.id} · {formatDateTime(event.createdAt)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 mb-1 text-xs uppercase tracking-wider">事发位置</p>
              <p className="text-white font-medium">{event.location}</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1 text-xs uppercase tracking-wider">报案人</p>
              <p className="text-white font-medium">{event.reporterName}</p>
              <p className="text-gray-400 text-xs">{event.reporterPhone}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-500 mb-1 text-xs uppercase tracking-wider">事件描述</p>
              <p className="text-white">{event.description}</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-border/50 rounded-lg p-4">
          <h5 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            处置进度
          </h5>
          
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-400">当前进度</span>
              <span className="text-cyan-400 font-bold text-2xl">{event.progress}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${event.progress >= 80 ? 'bg-green-500' : event.progress >= 50 ? 'bg-blue-500' : 'bg-yellow-500'}`}
                style={{ width: `${event.progress}%` }}
              ></div>
            </div>
          </div>

          {event.status !== 'resolved' && (
            <div className="p-3 bg-dark-border rounded-lg">
              <p className="text-xs text-gray-400 mb-2">更新处置进度：</p>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={newProgress}
                  onChange={(e) => setNewProgress(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <span className="text-sm text-gray-300 w-12 text-center font-mono bg-dark-border/50 px-2 py-1 rounded">{newProgress}%</span>
                <button
                  onClick={handleProgressUpdate}
                  disabled={newProgress === event.progress}
                  className="px-4 py-1.5 bg-cyan-500 text-white rounded-lg text-sm font-medium hover:bg-cyan-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/25"
                >
                  更新
                </button>
              </div>
              {newProgress === 100 && (
                <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  设置为100%将标记事件为已解决
                </p>
              )}
            </div>
          )}
        </div>

        <div className="bg-dark-border/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h5 className="text-sm font-semibold text-white flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              已派资源
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${assignedVehicles.length > 0 ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'}`}>
                {assignedVehicles.length} 辆
              </span>
            </h5>
          </div>

          {assignedVehicles.length === 0 ? (
            <div className="text-center py-6 text-gray-500">
              <svg className="w-10 h-10 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              <p className="text-sm">暂无已派车辆</p>
              <p className="text-xs text-gray-600">请从下方推荐资源中派单</p>
            </div>
          ) : (
            <div className="space-y-2">
              {assignedVehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="flex items-center justify-between p-3 bg-dark-border rounded-lg hover:bg-dark-border/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-dark-card flex items-center justify-center text-xl">
                      {getVehicleIcon(vehicle.type)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{vehicle.name}</p>
                      <p className="text-xs text-gray-500">{vehicleTypeNames[vehicle.type]} · {vehicle.station}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${vehicle.status === 'available' ? 'bg-green-500/20 text-green-400' : vehicle.status === 'dispatched' ? 'bg-yellow-500/20 text-yellow-400' : vehicle.status === 'on_site' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}
                  >
                    {vehicleStatusNames[vehicle.status]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {event.status !== 'resolved' && (
          <div className="bg-dark-border/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h5 className="text-sm font-semibold text-white flex items-center gap-2">
                <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                推荐资源
                {availableRecommendations.length > 0 && (
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-yellow-500/20 text-yellow-400">
                    {availableRecommendations.length} 个可用
                  </span>
                )}
              </h5>
              <button
                onClick={() => setShowRecommendations(!showRecommendations)}
                className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                {showRecommendations ? (
                  <>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                    收起
                  </>
                ) : (
                  <>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    展开查看
                  </>
                )}
              </button>
            </div>

            {!showRecommendations ? (
              <div className="text-center py-4 text-gray-500">
                <p className="text-sm">
                  系统推荐 <span className="text-cyan-400 font-medium">{availableRecommendations.length}</span> 个可用资源
                </p>
                <p className="text-xs text-gray-600 mt-1">点击上方"展开查看"按钮查看详情</p>
              </div>
            ) : availableRecommendations.length === 0 ? (
              <div className="text-center py-6 text-gray-500">
                <svg className="w-10 h-10 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-sm">暂无可用推荐资源</p>
                <p className="text-xs text-gray-600 mt-1">所有相关车辆可能已被指派</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {availableRecommendations.slice(0, 8).map((rec, index) => {
                  const vehicle = vehicles.find(v => v.id === rec.vehicleId);
                  if (!vehicle) return null;

                  return (
                    <div
                      key={rec.vehicleId}
                      className="flex items-center justify-between p-3 bg-dark-border rounded-lg border border-gray-700/50 hover:border-cyan-500/30 transition-all"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xl">{getVehicleIcon(rec.vehicleType)}</span>
                          <span className="text-sm font-medium text-white">{rec.vehicleName}</span>
                          <div className="flex items-center gap-1 ml-auto">
                            <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">
                              推荐分: {rec.score}
                            </span>
                            <span className="text-xs text-gray-500">
                              #{index + 1}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            距离: {rec.distance} 单位
                          </span>
                          <span>·</span>
                          <span>{rec.reason}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDispatch(rec.vehicleId)}
                        className="ml-3 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg text-sm font-medium hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        派单
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetail;