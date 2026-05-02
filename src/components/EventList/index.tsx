import React from 'react';
import { EmergencyEvent, EventType, EventLevel, EventStatus } from '../../types';
import { eventTypeNames, levelNames, statusNames } from '../../data/mockData';
import { getTimeAgo } from '../../utils';

interface EventListProps {
  events: EmergencyEvent[];
  onEventClick: (event: EmergencyEvent) => void;
  selectedEventId?: string;
}

const EventList: React.FC<EventListProps> = ({ events, onEventClick, selectedEventId }) => {
  const [filterType, setFilterType] = React.useState<string>('all');
  const [filterStatus, setFilterStatus] = React.useState<string>('active');

  const filteredEvents = events.filter(event => {
    const typeMatch = filterType === 'all' || event.type === filterType;
    let statusMatch = true;
    
    if (filterStatus === 'active') {
      statusMatch = event.status !== 'resolved';
    } else if (filterStatus === 'resolved') {
      statusMatch = event.status === 'resolved';
    }
    
    return typeMatch && statusMatch;
  });

  const sortedEvents = [...filteredEvents].sort((a, b) => {
    const levelOrder: Record<EventLevel, number> = { critical: 0, high: 1, medium: 2, low: 3 };
    const statusOrder: Record<EventStatus, number> = { new: 0, dispatched: 1, processing: 2, resolved: 3 };
    
    if (levelOrder[a.level] !== levelOrder[b.level]) {
      return levelOrder[a.level] - levelOrder[b.level];
    }
    if (statusOrder[a.status] !== statusOrder[b.status]) {
      return statusOrder[a.status] - statusOrder[b.status];
    }
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  const getLevelBadge = (level: EventLevel) => {
    const styles = {
      critical: 'bg-red-500/20 text-red-400 border-red-500/50',
      high: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
      medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
      low: 'bg-green-500/20 text-green-400 border-green-500/50'
    };
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-medium border ${styles[level]}`}>
        {levelNames[level]}
      </span>
    );
  };

  const getStatusBadge = (status: EventStatus) => {
    const styles = {
      new: 'bg-blue-500/20 text-blue-400',
      dispatched: 'bg-yellow-500/20 text-yellow-400',
      processing: 'bg-purple-500/20 text-purple-400',
      resolved: 'bg-green-500/20 text-green-400'
    };
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-medium ${styles[status]}`}>
        {statusNames[status]}
      </span>
    );
  };

  const getTypeIcon = (type: EventType) => {
    const icons = {
      fire: '🔥',
      accident: '🚗💥',
      medical: '🏥',
      police: '👮'
    };
    return icons[type];
  };

  const activeCount = events.filter(e => e.status !== 'resolved').length;
  const resolvedCount = events.filter(e => e.status === 'resolved').length;

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border flex flex-col h-full">
      <div className="p-4 border-b border-dark-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            事件列表
          </h3>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-orange-400 font-medium">{activeCount}</span>
            <span className="text-gray-500">活跃</span>
            <span className="text-gray-600">|</span>
            <span className="text-green-400 font-medium">{resolvedCount}</span>
            <span className="text-gray-500">已解决</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <select
            className="bg-dark-border border border-gray-700 rounded px-2 py-1 text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">全部类型</option>
            <option value="fire">🔥 火警</option>
            <option value="accident">🚗 车祸</option>
            <option value="medical">🏥 医疗</option>
            <option value="police">👮 治安</option>
          </select>
          
          <select
            className="bg-dark-border border border-gray-700 rounded px-2 py-1 text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="active">活跃事件</option>
            <option value="resolved">已解决</option>
            <option value="all">全部</option>
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {sortedEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <svg className="w-12 h-12 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm">暂无符合条件的事件</p>
          </div>
        ) : (
          sortedEvents.map((event) => {
            const isSelected = selectedEventId === event.id;
            return (
              <div
                key={event.id}
                onClick={() => onEventClick(event)}
                className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${isSelected ? 'bg-cyan-500/10 border-cyan-500/50 glow-blue' : 'bg-dark-border/50 border-dark-border hover:bg-dark-border hover:border-gray-600'} ${event.level === 'critical' && !isSelected ? 'border-red-500/30' : ''}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getTypeIcon(event.type)}</span>
                    <div>
                      <div className="text-sm font-medium text-white">{eventTypeNames[event.type]}</div>
                      <div className="text-xs text-gray-500">{event.id}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {getLevelBadge(event.level)}
                    {getStatusBadge(event.status)}
                  </div>
                </div>

                <div className="text-xs text-gray-400 mb-2">
                  <p className="truncate" title={event.location}>
                    <span className="text-gray-500">📍</span> {event.location}
                  </p>
                </div>

                {event.status !== 'resolved' && (
                  <div className="mb-2">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-500">处置进度</span>
                      <span className="text-cyan-400 font-medium">{event.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${event.progress >= 80 ? 'bg-green-500' : event.progress >= 50 ? 'bg-blue-500' : 'bg-yellow-500'}`}
                        style={{ width: `${event.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>⏱ {getTimeAgo(event.createdAt)}</span>
                  <span>{event.assignedVehicles.length > 0 ? `已派 ${event.assignedVehicles.length} 车` : '待派单'}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default EventList;