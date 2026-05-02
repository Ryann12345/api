import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { Statistics as StatisticsType } from '../../types';

interface StatisticsProps {
  data: StatisticsType;
}

const COLORS = {
  fire: '#ef4444',
  accident: '#f97316',
  medical: '#ec4899',
  police: '#3b82f6'
};

const TYPE_NAMES = {
  fire: '火警',
  accident: '车祸',
  medical: '医疗',
  police: '治安'
};

const Statistics: React.FC<StatisticsProps> = ({ data }) => {
  const eventTypeData = [
    { name: TYPE_NAMES.fire, value: data.eventsByType.fire, color: COLORS.fire },
    { name: TYPE_NAMES.accident, value: data.eventsByType.accident, color: COLORS.accident },
    { name: TYPE_NAMES.medical, value: data.eventsByType.medical, color: COLORS.medical },
    { name: TYPE_NAMES.police, value: data.eventsByType.police, color: COLORS.police }
  ];

  const utilizationData = [
    { name: '消防', value: data.resourceUtilization.fire, color: COLORS.fire },
    { name: '医疗', value: data.resourceUtilization.medical, color: COLORS.medical },
    { name: '治安', value: data.resourceUtilization.police, color: COLORS.police }
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-card border border-dark-border rounded-lg p-3 shadow-xl">
          <p className="text-sm font-medium text-white mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-dark-card rounded-xl border border-dark-border flex flex-col h-full">
      <div className="p-4 border-b border-dark-border">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          统计分析
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-dark-border/50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-1">{data.totalEvents}</div>
            <div className="text-xs text-gray-400">总事件数</div>
          </div>
          <div className="bg-dark-border/50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-green-400 mb-1">{data.resolvedEvents}</div>
            <div className="text-xs text-gray-400">已解决</div>
          </div>
          <div className="bg-dark-border/50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-red-400 mb-1">{data.criticalEvents}</div>
            <div className="text-xs text-gray-400">特级事件</div>
          </div>
          <div className="bg-dark-border/50 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-1">{data.averageResponseTime}分钟</div>
            <div className="text-xs text-gray-400">平均响应</div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">24小时事件分布</h4>
          <div className="bg-dark-border/30 rounded-lg p-4" style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.eventsByHour}>
                <defs>
                  <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="hour"
                  stroke="#6b7280"
                  fontSize={10}
                  tickFormatter={(value) => `${value}:00`}
                />
                <YAxis stroke="#6b7280" fontSize={10} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorEvents)"
                  name="事件数"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">事件类型分布</h4>
            <div className="bg-dark-border/30 rounded-lg p-4" style={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={eventTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {eventTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    wrapperStyle={{ fontSize: '10px', color: '#9ca3af' }}
                    formatter={(value, entry: any) => (
                      <span className="text-xs text-gray-400">
                        {value} ({entry.payload.value})
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">资源使用率</h4>
            <div className="bg-dark-border/30 rounded-lg p-4" style={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={utilizationData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis
                    type="number"
                    stroke="#6b7280"
                    fontSize={10}
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <YAxis
                    dataKey="name"
                    type="category"
                    stroke="#6b7280"
                    fontSize={10}
                    width={40}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" name="使用率" radius={[0, 4, 4, 0]}>
                    {utilizationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-3">事件类型统计</h4>
          <div className="grid grid-cols-4 gap-3">
            {eventTypeData.map((item, index) => (
              <div
                key={index}
                className="bg-dark-border/50 rounded-lg p-3 border-l-4"
                style={{ borderLeftColor: item.color }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-400">{item.name}</span>
                  <span className="text-xs text-gray-500">
                    {Math.round((item.value / data.totalEvents) * 100)}%
                  </span>
                </div>
                <div className="text-xl font-bold" style={{ color: item.color }}>
                  {item.value}
                </div>
                <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                  <div
                    className="h-1 rounded-full"
                    style={{
                      width: `${(item.value / data.totalEvents) * 100}%`,
                      backgroundColor: item.color
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;