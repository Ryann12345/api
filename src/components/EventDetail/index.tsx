import React from 'react';
import { EmergencyEvent, Vehicle, RecommendedResource, VehicleType, VehicleStatus } from '../../types';
import { eventTypeNames, levelNames, statusNames, vehicleTypeNames, vehicleStatusNames } from '../../data/mockData';
import { getRecommendedResources, formatTime, formatDateTime } from '../../utils';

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
  const [showRecommendations, setShowRecommendations] = React.useState(false);
  const [newProgress, setNewProgress] = React.useState(0);

  React.useEffect(() => {
    if (event) {
      setNewProgress(event.progress);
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
          <p className="text-center">
            请从左侧事件列表中选择一个事件<br />
            <span className="text-sm">查看详情或进行调度操作</span>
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

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border flex flex-col h-full">
      <div className="p-4 border-b border-dark-border">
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

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="bg-dark-border/50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-dark-border flex items-center justify-center text-2xl">
              {getTypeIcon()}
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">{eventTypeNames[event.type]}</h4>
              <p className="text-sm text-gray-400">{event.id}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 mb-1">📍 事发位置</p>
              <p className="text-white">{event.location}</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1">⏰ 接报时间</p>
              <p className="text-white">{formatDateTime(event.createdAt)}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-500 mb-1">📝 事件描述</p>
              <p className="text-white">{event.description}</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1">👤 报案人</p>
              <p className="text-white">{event.reporterName}</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1">📞 联系电话</p>
              <p className="text-white">{event.reporterPhone}</p>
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
              <span className="text-cyan-400 font-bold text-lg">{event.progress}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${event.progress >= 80 ? 'bg-green-500' : event.progress >= 50 ? 'bg-blue-500' : 'bg-yellow-500'}`}
                style={{ width: `${event.progress}%` }}
              ></div>
            </div>
          </div>

          {event.status !== 'resolved' && (
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="100"
                value={newProgress}
                onChange={(e) => setNewProgress(Number(e.target.value))}
                className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <span className="text-sm text-gray-400 w-10 text-center">{newProgress}%</span>
              <button
                onClick={handleProgressUpdate}
                disabled={newProgress === event.progress}
                className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded text-sm hover:bg-cyan-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                更新
              </button>
            </div>
          )}
        </div>

        <div className="bg-dark-border/50 rounded-lg p-4">
          <h5 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            已派资源 ({assignedVehicles.length})
          </h5>

          {assignedVehicles.length === 0 ? (
            <p className="text-sm text-gray-500">暂无已派车辆</p>
          ) : (
            <div className="space-y-2">
              {assignedVehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="flex items-center justify-between p-2 bg-dark-border rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getVehicleIcon(vehicle.type)}</span>
                    <div>
                      <p className="text-sm font-medium text-white">{vehicle.name}</p>
                      <p className="text-xs text-gray-500">{vehicleTypeNames[vehicle.type]} · {vehicle.station}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-medium ${vehicle.status === 'available' ? 'bg-green-500/20 text-green-400' : vehicle.status === 'dispatched' ? 'bg-yellow-500/20 text-yellow-400' : vehicle.status === 'on_site' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}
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
              </h5>
              <button
                onClick={() => setShowRecommendations(!showRecommendations)}
                className="text-xs text-cyan-400 hover:text-cyan-300"
              >
                {showRecommendations ? '收起' : '展开'}
              </button>
            </div>

            {!showRecommendations ? (
              <p className="text-sm text-gray-500">
                系统推荐 {availableRecommendations.length} 个可用资源，点击展开查看
              </p>
            ) : availableRecommendations.length === 0 ? (
              <p className="text-sm text-gray-500">暂无可用推荐资源</p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {availableRecommendations.slice(0, 5).map((rec) => {
                  const vehicle = vehicles.find(v => v.id === rec.vehicleId);
                  if (!vehicle) return null;

                  return (
                    <div
                      key={rec.vehicleId}
                      className="flex items-center justify-between p-2 bg-dark-border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{getVehicleIcon(rec.vehicleType)}</span>
                          <span className="text-sm font-medium text-white">{rec.vehicleName}</span>
                          <span className="text-xs text-cyan-400">推荐分: {rec.score}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          距离: {rec.distance} 单位 · {rec.reason}
                        </p>
                      </div>
                      <button
                        onClick={() => onDispatchVehicle(event.id, rec.vehicleId)}
                        className="px-3 py-1 bg-cyan-500 text-white rounded text-sm hover:bg-cyan-600 transition-colors"
                      >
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