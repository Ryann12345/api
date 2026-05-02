import React from 'react';
import { Vehicle, VehicleType, VehicleStatus } from '../../types';
import { vehicleTypeNames, vehicleStatusNames } from '../../data/mockData';

interface VehicleStatusProps {
  vehicles: Vehicle[];
  onVehicleClick?: (vehicle: Vehicle) => void;
}

const VehicleStatusComponent: React.FC<VehicleStatusProps> = ({ vehicles, onVehicleClick }) => {
  const [filterType, setFilterType] = React.useState<string>('all');
  const [filterStatus, setFilterStatus] = React.useState<string>('all');

  const filteredVehicles = vehicles.filter(vehicle => {
    const typeMatch = filterType === 'all' || vehicle.type === filterType;
    const statusMatch = filterStatus === 'all' || vehicle.status === filterStatus;
    return typeMatch && statusMatch;
  });

  const stats = {
    total: vehicles.length,
    available: vehicles.filter(v => v.status === 'available').length,
    dispatched: vehicles.filter(v => v.status === 'dispatched').length,
    onSite: vehicles.filter(v => v.status === 'on_site').length,
    returning: vehicles.filter(v => v.status === 'returning').length,
    fireTrucks: vehicles.filter(v => v.type === 'fire_truck').length,
    ambulances: vehicles.filter(v => v.type === 'ambulance').length,
    policeCars: vehicles.filter(v => v.type === 'police_car').length
  };

  const getVehicleIcon = (type: VehicleType) => {
    const icons = {
      fire_truck: '🚒',
      ambulance: '🚑',
      police_car: '🚓'
    };
    return icons[type];
  };

  const getStatusColor = (status: VehicleStatus) => {
    const colors = {
      available: 'bg-green-500/20 text-green-400 border-green-500/50',
      dispatched: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
      on_site: 'bg-purple-500/20 text-purple-400 border-purple-500/50',
      returning: 'bg-blue-500/20 text-blue-400 border-blue-500/50'
    };
    return colors[status];
  };

  const getTypeColor = (type: VehicleType) => {
    const colors = {
      fire_truck: 'bg-red-500/10 border-red-500/30',
      ambulance: 'bg-pink-500/10 border-pink-500/30',
      police_car: 'bg-blue-500/10 border-blue-500/30'
    };
    return colors[type];
  };

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border flex flex-col h-full">
      <div className="p-4 border-b border-dark-border">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          车辆状态监控
        </h3>

        <div className="grid grid-cols-4 gap-2 mb-4">
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-2 text-center">
            <div className="text-xl font-bold text-green-400">{stats.available}</div>
            <div className="text-xs text-gray-400">待命</div>
          </div>
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-2 text-center">
            <div className="text-xl font-bold text-yellow-400">{stats.dispatched}</div>
            <div className="text-xs text-gray-400">出警中</div>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-2 text-center">
            <div className="text-xl font-bold text-purple-400">{stats.onSite}</div>
            <div className="text-xs text-gray-400">现场</div>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-2 text-center">
            <div className="text-xl font-bold text-blue-400">{stats.returning}</div>
            <div className="text-xs text-gray-400">返回</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            className="bg-dark-border border border-gray-700 rounded px-2 py-1 text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">全部类型</option>
            <option value="fire_truck">🚒 消防车</option>
            <option value="ambulance">🚑 救护车</option>
            <option value="police_car">🚓 警车</option>
          </select>
          
          <select
            className="bg-dark-border border border-gray-700 rounded px-2 py-1 text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">全部状态</option>
            <option value="available">待命</option>
            <option value="dispatched">出警中</option>
            <option value="on_site">现场处置</option>
            <option value="returning">返回中</option>
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredVehicles.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <svg className="w-12 h-12 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            <p className="text-sm">暂无符合条件的车辆</p>
          </div>
        ) : (
          filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              onClick={() => onVehicleClick?.(vehicle)}
              className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${getTypeColor(vehicle.type)} hover:brightness-110`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getVehicleIcon(vehicle.type)}</span>
                  <div>
                    <div className="text-sm font-medium text-white">{vehicle.name}</div>
                    <div className="text-xs text-gray-500">{vehicleTypeNames[vehicle.type]} · {vehicle.station}</div>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getStatusColor(vehicle.status)}`}>
                  {vehicleStatusNames[vehicle.status]}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>👥 人员: {vehicle.crew}人</span>
                <span>📍 位置: ({vehicle.position.x}, {vehicle.position.y})</span>
              </div>

              {vehicle.currentEventId && (
                <div className="mt-2 pt-2 border-t border-gray-700">
                  <span className="text-xs text-yellow-400">
                    ⚡ 当前任务: {vehicle.currentEventId}
                  </span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default VehicleStatusComponent;