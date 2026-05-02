import React from 'react';
import { DispatchRecord, Vehicle } from '../../types';
import { formatDateTime, getTimeAgo } from '../../utils';

interface DispatchRecordsProps {
  records: DispatchRecord[];
  vehicles: Vehicle[];
}

const DispatchRecords: React.FC<DispatchRecordsProps> = ({ records, vehicles }) => {
  const sortedRecords = [...records].sort((a, b) => b.dispatchedAt.getTime() - a.dispatchedAt.getTime());

  const getVehicleName = (vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    return vehicle?.name || vehicleId;
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      dispatched: 'bg-yellow-500/20 text-yellow-400',
      arrived: 'bg-purple-500/20 text-purple-400',
      completed: 'bg-green-500/20 text-green-400'
    };
    const labels = {
      dispatched: '出警中',
      arrived: '已到达',
      completed: '已完成'
    };
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const stats = {
    total: records.length,
    dispatched: records.filter(r => r.status === 'dispatched').length,
    arrived: records.filter(r => r.status === 'arrived').length,
    completed: records.filter(r => r.status === 'completed').length
  };

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border flex flex-col h-full">
      <div className="p-4 border-b border-dark-border">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          调度记录
        </h3>

        <div className="grid grid-cols-4 gap-2">
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-cyan-400">{stats.total}</div>
            <div className="text-xs text-gray-400">总计</div>
          </div>
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-yellow-400">{stats.dispatched}</div>
            <div className="text-xs text-gray-400">出警中</div>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-purple-400">{stats.arrived}</div>
            <div className="text-xs text-gray-400">已到达</div>
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-green-400">{stats.completed}</div>
            <div className="text-xs text-gray-400">已完成</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {sortedRecords.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <svg className="w-12 h-12 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-sm">暂无调度记录</p>
          </div>
        ) : (
          sortedRecords.map((record) => (
            <div
              key={record.id}
              className="p-3 rounded-lg border border-dark-border bg-dark-border/50 hover:bg-dark-border transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{getVehicleName(record.vehicleId)}</div>
                    <div className="text-xs text-gray-500">事件: {record.eventId}</div>
                  </div>
                </div>
                {getStatusBadge(record.status)}
              </div>

              <p className="text-sm text-gray-400 mb-2">{record.notes}</p>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>⏰ 派单时间: {formatDateTime(record.dispatchedAt)}</span>
                <span>{getTimeAgo(record.dispatchedAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DispatchRecords;