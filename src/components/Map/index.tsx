import React from 'react';
import { EmergencyEvent, Vehicle, EventType, VehicleType, EventLevel } from '../../types';
import { eventTypeNames, vehicleTypeNames } from '../../data/mockData';

interface MapProps {
  events: EmergencyEvent[];
  vehicles: Vehicle[];
  onEventClick?: (event: EmergencyEvent) => void;
  onVehicleClick?: (vehicle: Vehicle) => void;
  selectedEventId?: string;
}

const GRID_SIZE = 100;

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

const LegendItem: React.FC<{ color: string; label: string; icon?: string }> = ({ color, label, icon }) => (
  <div className="flex items-center gap-2">
    {icon ? (
      <span className="text-base">{icon}</span>
    ) : (
      <div 
        className="w-3 h-3 rounded-full"
        style={{ backgroundColor: color }}
      ></div>
    )}
    <span className="text-xs text-gray-400">{label}</span>
  </div>
);

const Map: React.FC<MapProps> = ({
  events,
  vehicles,
  onEventClick,
  onVehicleClick,
  selectedEventId
}) => {
  const [hoveredEvent, setHoveredEvent] = React.useState<EmergencyEvent | null>(null);
  const [hoveredVehicle, setHoveredVehicle] = React.useState<Vehicle | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [mapDimensions, setMapDimensions] = React.useState({ width: 800, height: 400 });

  React.useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setMapDimensions({ 
          width: Math.max(width - 32, 400), 
          height: Math.max(height - 120, 250) 
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    const timer = setTimeout(updateDimensions, 100);
    
    return () => {
      window.removeEventListener('resize', updateDimensions);
      clearTimeout(timer);
    };
  }, []);

  const scaleX = mapDimensions.width / GRID_SIZE;
  const scaleY = mapDimensions.height / GRID_SIZE;

  const activeEvents = events.filter(e => e.status !== 'resolved');

  const getLevelLabel = (level: EventLevel) => {
    const labels = { critical: '特级', high: '一级', medium: '二级', low: '三级' };
    return labels[level];
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      new: '新报',
      dispatched: '已派单',
      processing: '处置中',
      resolved: '已解决',
      available: '待命',
      on_site: '现场处置',
      returning: '返回中'
    };
    return labels[status] || status;
  };

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border p-4 flex flex-col h-full">
      <div className="flex flex-col gap-3 mb-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            城市网格地图
          </h3>
          <div className="text-xs text-gray-500">
            点击事件标记查看详情
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 p-3 bg-dark-border/50 rounded-lg">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase">事件类型:</span>
            <LegendItem icon="🔥" label="火警" />
            <LegendItem icon="🚗💥" label="车祸" />
            <LegendItem icon="🏥" label="医疗" />
            <LegendItem icon="👮" label="治安" />
          </div>
          
          <div className="w-px h-4 bg-gray-600 hidden sm:block"></div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase">事件等级:</span>
            <LegendItem color="#ef4444" label="特级" />
            <LegendItem color="#f97316" label="一级" />
            <LegendItem color="#eab308" label="二级" />
          </div>
          
          <div className="w-px h-4 bg-gray-600 hidden sm:block"></div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase">车辆状态:</span>
            <LegendItem color="#22c55e" label="待命" />
            <LegendItem color="#eab308" label="出警中" />
            <LegendItem color="#ef4444" label="现场" />
            <LegendItem color="#60a5fa" label="返回" />
          </div>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 relative min-h-0"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative" style={{ width: mapDimensions.width, height: mapDimensions.height }}>
            <svg width={mapDimensions.width} height={mapDimensions.height} className="rounded-lg overflow-hidden">
              <defs>
                <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="50%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>
              
              <rect width={mapDimensions.width} height={mapDimensions.height} fill="url(#mapGradient)" />
              
              {Array.from({ length: 11 }).map((_, i) => (
                <React.Fragment key={i}>
                  <line
                    x1={i * (mapDimensions.width / 10)}
                    y1={0}
                    x2={i * (mapDimensions.width / 10)}
                    y2={mapDimensions.height}
                    stroke="#334155"
                    strokeWidth={1}
                    strokeDasharray="5,5"
                  />
                  <line
                    x1={0}
                    y1={i * (mapDimensions.height / 10)}
                    x2={mapDimensions.width}
                    y2={i * (mapDimensions.height / 10)}
                    stroke="#334155"
                    strokeWidth={1}
                    strokeDasharray="5,5"
                  />
                </React.Fragment>
              ))}
              
              <rect x={mapDimensions.width * 0.1} y={mapDimensions.height * 0.1} width={mapDimensions.width * 0.3} height={mapDimensions.height * 0.3} fill="#1e3a5f" opacity={0.3} rx={4} />
              <rect x={mapDimensions.width * 0.5} y={mapDimensions.height * 0.2} width={mapDimensions.width * 0.4} height={mapDimensions.height * 0.4} fill="#1e3a5f" opacity={0.3} rx={4} />
              <rect x={mapDimensions.width * 0.05} y={mapDimensions.height * 0.6} width={mapDimensions.width * 0.35} height={mapDimensions.height * 0.35} fill="#1e3a5f" opacity={0.3} rx={4} />
              
              {[
                { x: 0.15, y: 0.15, label: '东城区' },
                { x: 0.7, y: 0.35, label: '朝阳区' },
                { x: 0.15, y: 0.75, label: '西城区' },
                { x: 0.7, y: 0.75, label: '通州区' }
              ].map((area, i) => (
                <text
                  key={i}
                  x={mapDimensions.width * area.x}
                  y={mapDimensions.height * area.y}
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
              const baseSize = Math.min(mapDimensions.width, mapDimensions.height) / 40;
              const size = event.level === 'critical' ? baseSize * 1.5 : event.level === 'high' ? baseSize * 1.25 : baseSize;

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
                    <span style={{ fontSize: Math.max(size * 0.7, 10) }}>{getEventIcon(event.type)}</span>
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
              const baseSize = Math.min(mapDimensions.width, mapDimensions.height) / 50;
              const size = baseSize;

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
                    <span style={{ fontSize: Math.max(size * 0.6, 8) }}>{getVehicleIcon(vehicle.type)}</span>
                  </div>
                </div>
              );
            })}

            {hoveredEvent && (
              <div
                className="absolute z-30 bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl min-w-64"
                style={{
                  left: Math.min(hoveredEvent.position.x * scaleX + 20, mapDimensions.width - 280),
                  top: Math.max(hoveredEvent.position.y * scaleY - 100, 10)
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{getEventIcon(hoveredEvent.type)}</span>
                  <span className="font-semibold text-white">{eventTypeNames[hoveredEvent.type]}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${hoveredEvent.level === 'critical' ? 'bg-red-500/20 text-red-400' : hoveredEvent.level === 'high' ? 'bg-orange-500/20 text-orange-400' : 'bg-yellow-500/20 text-yellow-400'}`}
                  >
                    {getLevelLabel(hoveredEvent.level)}
                  </span>
                </div>
                <div className="text-xs text-gray-400 space-y-1">
                  <p><span className="text-gray-500">事件ID：</span>{hoveredEvent.id}</p>
                  <p><span className="text-gray-500">位置：</span>{hoveredEvent.location}</p>
                  <p><span className="text-gray-500">状态：</span>{getStatusLabel(hoveredEvent.status)}</p>
                  <p><span className="text-gray-500">进度：</span>{hoveredEvent.progress}%</p>
                  <p className="text-gray-300 mt-2">{hoveredEvent.description}</p>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-700 text-center">
                  <span className="text-xs text-cyan-400">点击查看详情</span>
                </div>
              </div>
            )}

            {hoveredVehicle && (
              <div
                className="absolute z-30 bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl min-w-56"
                style={{
                  left: Math.min(hoveredVehicle.position.x * scaleX + 20, mapDimensions.width - 220),
                  top: Math.max(hoveredVehicle.position.y * scaleY - 80, 10)
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{getVehicleIcon(hoveredVehicle.type)}</span>
                  <span className="font-semibold text-white">{hoveredVehicle.name}</span>
                </div>
                <div className="text-xs text-gray-400 space-y-1">
                  <p><span className="text-gray-500">类型：</span>{vehicleTypeNames[hoveredVehicle.type]}</p>
                  <p><span className="text-gray-500">状态：</span>{getStatusLabel(hoveredVehicle.status)}</p>
                  <p><span className="text-gray-500">站点：</span>{hoveredVehicle.station}</p>
                  <p><span className="text-gray-500">人员：</span>{hoveredVehicle.crew}人</p>
                  {hoveredVehicle.currentEventId && (
                    <p><span className="text-gray-500">当前任务：</span><span className="text-yellow-400">{hoveredVehicle.currentEventId}</span></p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;