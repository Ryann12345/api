import React from 'react';
import { EmergencyEvent, Vehicle, EventType, VehicleType } from '../../types';
import { eventTypeNames, vehicleTypeNames } from '../../data/mockData';

interface MapProps {
  events: EmergencyEvent[];
  vehicles: Vehicle[];
  onEventClick?: (event: EmergencyEvent) => void;
  onVehicleClick?: (vehicle: Vehicle) => void;
  selectedEventId?: string;
}

const GRID_SIZE = 100;
const MAP_WIDTH = 800;
const MAP_HEIGHT = 600;

const getEventColor = (type: EventType, level: string): string => {
  const colors = {
    fire: { critical: '#ef4444', high: '#f97316', medium: '#eab308', low: '#84cc16' },
    accident: { critical: '#ef4444', high: '#f97316', medium: '#eab308', low: '#84cc16' },
    medical: { critical: '#ef4444', high: '#ec4899', medium: '#a855f7', low: '#6366f1' },
    police: { critical: '#ef4444', high: '#f97316', medium: '#eab308', low: '#84cc16' }
  };
  return colors[type][level as keyof typeof colors.fire] || colors[type].medium;
};

const getVehicleColor = (type: VehicleType, status: string): string => {
  const colors = {
    fire_truck: { available: '#22c55e', dispatched: '#eab308', on_site: '#ef4444', returning: '#60a5fa' },
    ambulance: { available: '#22c55e', dispatched: '#eab308', on_site: '#ef4444', returning: '#60a5fa' },
    police_car: { available: '#22c55e', dispatched: '#eab308', on_site: '#ef4444', returning: '#60a5fa' }
  };
  return colors[type][status as keyof typeof colors.fire_truck] || colors[type].available;
};

const getEventIcon = (type: EventType): string => {
  const icons = {
    fire: '🔥',
    accident: '🚗💥',
    medical: '🏥',
    police: '👮'
  };
  return icons[type];
};

const getVehicleIcon = (type: VehicleType): string => {
  const icons = {
    fire_truck: '🚒',
    ambulance: '🚑',
    police_car: '🚓'
  };
  return icons[type];
};

const Map: React.FC<MapProps> = ({
  events,
  vehicles,
  onEventClick,
  onVehicleClick,
  selectedEventId
}) => {
  const [hoveredEvent, setHoveredEvent] = React.useState<EmergencyEvent | null>(null);
  const [hoveredVehicle, setHoveredVehicle] = React.useState<Vehicle | null>(null);

  const scaleX = MAP_WIDTH / GRID_SIZE;
  const scaleY = MAP_HEIGHT / GRID_SIZE;

  const activeEvents = events.filter(e => e.status !== 'resolved');

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          城市网格地图
        </h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-gray-400">事件</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-400">可用车辆</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-gray-400">出警中</span>
          </div>
        </div>
      </div>

      <div className="relative" style={{ width: MAP_WIDTH, height: MAP_HEIGHT, margin: '0 auto' }}>
        <svg width={MAP_WIDTH} height={MAP_HEIGHT} className="rounded-lg overflow-hidden">
          <defs>
            <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#mapGradient)" />
          
          {Array.from({ length: 11 }).map((_, i) => (
            <React.Fragment key={i}>
              <line
                x1={i * (MAP_WIDTH / 10)}
                y1={0}
                x2={i * (MAP_WIDTH / 10)}
                y2={MAP_HEIGHT}
                stroke="#334155"
                strokeWidth={1}
                strokeDasharray="5,5"
              />
              <line
                x1={0}
                y1={i * (MAP_HEIGHT / 10)}
                x2={MAP_WIDTH}
                y2={i * (MAP_HEIGHT / 10)}
                stroke="#334155"
                strokeWidth={1}
                strokeDasharray="5,5"
              />
            </React.Fragment>
          ))}
          
          <rect x={MAP_WIDTH * 0.1} y={MAP_HEIGHT * 0.1} width={MAP_WIDTH * 0.3} height={MAP_HEIGHT * 0.3} fill="#1e3a5f" opacity={0.3} rx={4} />
          <rect x={MAP_WIDTH * 0.5} y={MAP_HEIGHT * 0.2} width={MAP_WIDTH * 0.4} height={MAP_HEIGHT * 0.4} fill="#1e3a5f" opacity={0.3} rx={4} />
          <rect x={MAP_WIDTH * 0.05} y={MAP_HEIGHT * 0.6} width={MAP_WIDTH * 0.35} height={MAP_HEIGHT * 0.35} fill="#1e3a5f" opacity={0.3} rx={4} />
          
          {[
            { x: 0.15, y: 0.15, label: '东城区' },
            { x: 0.7, y: 0.35, label: '朝阳区' },
            { x: 0.15, y: 0.75, label: '西城区' },
            { x: 0.7, y: 0.75, label: '通州区' }
          ].map((area, i) => (
            <text
              key={i}
              x={MAP_WIDTH * area.x}
              y={MAP_HEIGHT * area.y}
              fill="#64748b"
              fontSize="12"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {area.label}
            </text>
          ))}
        </svg>

        {activeEvents.map((event) => {
          const x = event.position.x * scaleX;
          const y = event.position.y * scaleY;
          const isSelected = selectedEventId === event.id;
          const color = getEventColor(event.type, event.level);
          const size = event.level === 'critical' ? 24 : event.level === 'high' ? 20 : 16;

          return (
            <div
              key={event.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${isSelected ? 'z-20' : 'z-10'}`}
              style={{ left: x, top: y }}
              onClick={() => onEventClick?.(event)}
              onMouseEnter={() => setHoveredEvent(event)}
              onMouseLeave={() => setHoveredEvent(null)}
            >
              <div
                className={`relative flex items-center justify-center rounded-full ${event.level === 'critical' ? 'animate-pulse-glow' : ''}`}
                style={{
                  width: size * 2,
                  height: size * 2,
                  backgroundColor: color,
                  boxShadow: `0 0 ${size}px ${color}40, 0 0 ${size * 2}px ${color}20`
                }}
              >
                <span className="text-sm">{getEventIcon(event.type)}</span>
              </div>
              {isSelected && (
                <div
                  className="absolute inset-0 rounded-full border-2 animate-ping"
                  style={{ borderColor: color }}
                ></div>
              )}
            </div>
          );
        })}

        {vehicles.map((vehicle) => {
          const x = vehicle.position.x * scaleX;
          const y = vehicle.position.y * scaleY;
          const color = getVehicleColor(vehicle.type, vehicle.status);
          const size = 14;

          return (
            <div
              key={vehicle.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 transition-all duration-200"
              style={{ left: x, top: y }}
              onClick={() => onVehicleClick?.(vehicle)}
              onMouseEnter={() => setHoveredVehicle(vehicle)}
              onMouseLeave={() => setHoveredVehicle(null)}
            >
              <div
                className="relative flex items-center justify-center rounded-full border-2"
                style={{
                  width: size * 2,
                  height: size * 2,
                  backgroundColor: color,
                  borderColor: '#0f172a'
                }}
              >
                <span className="text-xs">{getVehicleIcon(vehicle.type)}</span>
              </div>
            </div>
          );
        })}

        {hoveredEvent && (
          <div
            className="absolute z-30 bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl min-w-64"
            style={{
              left: Math.min(hoveredEvent.position.x * scaleX + 20, MAP_WIDTH - 280),
              top: Math.max(hoveredEvent.position.y * scaleY - 80, 10)
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{getEventIcon(hoveredEvent.type)}</span>
              <span className="font-semibold text-white">{eventTypeNames[hoveredEvent.type]}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded ${hoveredEvent.level === 'critical' ? 'bg-red-500/20 text-red-400' : hoveredEvent.level === 'high' ? 'bg-orange-500/20 text-orange-400' : 'bg-yellow-500/20 text-yellow-400'}`}
              >
                {hoveredEvent.level === 'critical' ? '特级' : hoveredEvent.level === 'high' ? '一级' : '二级'}
              </span>
            </div>
            <div className="text-xs text-gray-400 space-y-1">
              <p><span className="text-gray-500">位置：</span>{hoveredEvent.location}</p>
              <p><span className="text-gray-500">状态：</span>{hoveredEvent.status === 'new' ? '新报' : hoveredEvent.status === 'dispatched' ? '已派单' : '处置中'}</p>
              <p><span className="text-gray-500">进度：</span>{hoveredEvent.progress}%</p>
            </div>
          </div>
        )}

        {hoveredVehicle && (
          <div
            className="absolute z-30 bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl min-w-48"
            style={{
              left: Math.min(hoveredVehicle.position.x * scaleX + 20, MAP_WIDTH - 220),
              top: Math.max(hoveredVehicle.position.y * scaleY - 60, 10)
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{getVehicleIcon(hoveredVehicle.type)}</span>
              <span className="font-semibold text-white">{hoveredVehicle.name}</span>
            </div>
            <div className="text-xs text-gray-400 space-y-1">
              <p><span className="text-gray-500">类型：</span>{vehicleTypeNames[hoveredVehicle.type]}</p>
              <p><span className="text-gray-500">状态：</span>{hoveredVehicle.status === 'available' ? '待命' : hoveredVehicle.status === 'dispatched' ? '出警中' : hoveredVehicle.status === 'on_site' ? '现场处置' : '返回中'}</p>
              <p><span className="text-gray-500">人员：</span>{hoveredVehicle.crew}人</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Map;