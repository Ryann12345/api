import { EmergencyEvent, Vehicle, DispatchRecord, RiskAlert, Statistics, EventType, EventLevel, EventStatus, VehicleType, VehicleStatus } from '../types';

const eventTypeNames: Record<EventType, string> = {
  fire: '火警',
  accident: '车祸',
  medical: '医疗求助',
  police: '治安事件'
};

const levelNames: Record<EventLevel, string> = {
  critical: '特级',
  high: '一级',
  medium: '二级',
  low: '三级'
};

const statusNames: Record<EventStatus, string> = {
  new: '新报',
  dispatched: '已派单',
  processing: '处置中',
  resolved: '已解决'
};

const vehicleTypeNames: Record<VehicleType, string> = {
  fire_truck: '消防车',
  ambulance: '救护车',
  police_car: '警车'
};

const vehicleStatusNames: Record<VehicleStatus, string> = {
  available: '待命',
  dispatched: '出警中',
  on_site: '现场处置',
  returning: '返回中'
};

const locations = [
  '东城区建国门内大街',
  '西城区西单北大街',
  '朝阳区建国路88号',
  '海淀区中关村大街',
  '丰台区丰台路',
  '石景山区古城大街',
  '通州区新华大街',
  '大兴区黄村大街',
  '顺义区府前中街',
  '昌平区政府街'
];

export const mockEvents: EmergencyEvent[] = [
  {
    id: 'EVT-001',
    type: 'fire',
    level: 'critical',
    status: 'processing',
    position: { x: 15, y: 25 },
    location: '东城区建国门内大街88号',
    description: '商场发生火灾，火势较大，有人员被困',
    reporterName: '张经理',
    reporterPhone: '13800138001',
    createdAt: new Date(Date.now() - 1800000),
    progress: 65,
    assignedVehicles: ['V-001', 'V-002']
  },
  {
    id: 'EVT-002',
    type: 'accident',
    level: 'high',
    status: 'dispatched',
    position: { x: 45, y: 35 },
    location: '朝阳区建国路50号',
    description: '多车连环追尾，有人员受伤',
    reporterName: '李先生',
    reporterPhone: '13800138002',
    createdAt: new Date(Date.now() - 900000),
    progress: 20,
    assignedVehicles: ['V-010']
  },
  {
    id: 'EVT-003',
    type: 'medical',
    level: 'high',
    status: 'processing',
    position: { x: 60, y: 50 },
    location: '海淀区中关村大街100号',
    description: '突发心脏病，需要紧急救护',
    reporterName: '王女士',
    reporterPhone: '13800138003',
    createdAt: new Date(Date.now() - 600000),
    progress: 40,
    assignedVehicles: ['V-006']
  },
  {
    id: 'EVT-004',
    type: 'police',
    level: 'medium',
    status: 'new',
    position: { x: 30, y: 70 },
    location: '西城区西单北大街200号',
    description: '商场发生盗窃事件，嫌疑人在逃',
    reporterName: '赵保安',
    reporterPhone: '13800138004',
    createdAt: new Date(Date.now() - 300000),
    progress: 0,
    assignedVehicles: []
  },
  {
    id: 'EVT-005',
    type: 'fire',
    level: 'medium',
    status: 'resolved',
    position: { x: 75, y: 20 },
    location: '通州区新华大街50号',
    description: '居民楼厨房火灾，已扑灭',
    reporterName: '刘先生',
    reporterPhone: '13800138005',
    createdAt: new Date(Date.now() - 3600000),
    progress: 100,
    assignedVehicles: ['V-003']
  },
  {
    id: 'EVT-006',
    type: 'medical',
    level: 'low',
    status: 'dispatched',
    position: { x: 85, y: 45 },
    location: '大兴区黄村大街150号',
    description: '老人摔倒，需要检查',
    reporterName: '陈女士',
    reporterPhone: '13800138006',
    createdAt: new Date(Date.now() - 450000),
    progress: 10,
    assignedVehicles: ['V-007']
  }
];

export const mockVehicles: Vehicle[] = [
  { id: 'V-001', type: 'fire_truck', status: 'on_site', position: { x: 14, y: 26 }, currentEventId: 'EVT-001', crew: 5, name: '消防-01', station: '东城消防站' },
  { id: 'V-002', type: 'fire_truck', status: 'on_site', position: { x: 16, y: 24 }, currentEventId: 'EVT-001', crew: 5, name: '消防-02', station: '东城消防站' },
  { id: 'V-003', type: 'fire_truck', status: 'returning', position: { x: 70, y: 25 }, currentEventId: null, crew: 5, name: '消防-03', station: '通州消防站' },
  { id: 'V-004', type: 'fire_truck', status: 'available', position: { x: 50, y: 50 }, currentEventId: null, crew: 5, name: '消防-04', station: '朝阳消防站' },
  { id: 'V-005', type: 'fire_truck', status: 'available', position: { x: 20, y: 80 }, currentEventId: null, crew: 5, name: '消防-05', station: '丰台消防站' },
  { id: 'V-006', type: 'ambulance', status: 'on_site', position: { x: 61, y: 51 }, currentEventId: 'EVT-003', crew: 3, name: '急救-01', station: '海淀急救中心' },
  { id: 'V-007', type: 'ambulance', status: 'dispatched', position: { x: 80, y: 40 }, currentEventId: 'EVT-006', crew: 3, name: '急救-02', station: '大兴急救中心' },
  { id: 'V-008', type: 'ambulance', status: 'available', position: { x: 30, y: 30 }, currentEventId: null, crew: 3, name: '急救-03', station: '西城急救中心' },
  { id: 'V-009', type: 'ambulance', status: 'available', position: { x: 40, y: 60 }, currentEventId: null, crew: 3, name: '急救-04', station: '朝阳急救中心' },
  { id: 'V-010', type: 'police_car', status: 'dispatched', position: { x: 42, y: 38 }, currentEventId: 'EVT-002', crew: 2, name: '警-01', station: '朝阳派出所' },
  { id: 'V-011', type: 'police_car', status: 'available', position: { x: 25, y: 65 }, currentEventId: null, crew: 2, name: '警-02', station: '西城派出所' },
  { id: 'V-012', type: 'police_car', status: 'available', position: { x: 55, y: 30 }, currentEventId: null, crew: 2, name: '警-03', station: '东城派出所' },
  { id: 'V-013', type: 'police_car', status: 'available', position: { x: 70, y: 70 }, currentEventId: null, crew: 2, name: '警-04', station: '通州派出所' }
];

export const mockDispatchRecords: DispatchRecord[] = [
  { id: 'REC-001', eventId: 'EVT-001', vehicleId: 'V-001', dispatchedAt: new Date(Date.now() - 1800000), status: 'arrived', notes: '已到达现场，正在灭火' },
  { id: 'REC-002', eventId: 'EVT-001', vehicleId: 'V-002', dispatchedAt: new Date(Date.now() - 1700000), status: 'arrived', notes: '已到达现场，协助救援' },
  { id: 'REC-003', eventId: 'EVT-002', vehicleId: 'V-010', dispatchedAt: new Date(Date.now() - 850000), status: 'dispatched', notes: '正在前往现场' },
  { id: 'REC-004', eventId: 'EVT-003', vehicleId: 'V-006', dispatchedAt: new Date(Date.now() - 550000), status: 'arrived', notes: '已到达现场，正在救治' },
  { id: 'REC-005', eventId: 'EVT-005', vehicleId: 'V-003', dispatchedAt: new Date(Date.now() - 3500000), status: 'completed', notes: '火灾已扑灭，无人员伤亡' },
  { id: 'REC-006', eventId: 'EVT-006', vehicleId: 'V-007', dispatchedAt: new Date(Date.now() - 400000), status: 'dispatched', notes: '正在前往现场' }
];

export const mockRiskAlerts: RiskAlert[] = [
  { id: 'ALT-001', type: 'high_density', severity: 'high', message: '东城区人流量骤增，可能引发拥堵', location: '东城区', createdAt: new Date(Date.now() - 600000) },
  { id: 'ALT-002', type: 'resource_shortage', severity: 'medium', message: '消防车辆使用率达75%，建议备用', location: '全局', createdAt: new Date(Date.now() - 1200000) },
  { id: 'ALT-003', type: 'weather', severity: 'low', message: '下午有小雨，注意道路安全', location: '全市', createdAt: new Date(Date.now() - 1800000) }
];

export const mockStatistics: Statistics = {
  totalEvents: 156,
  resolvedEvents: 128,
  criticalEvents: 12,
  activeEvents: 6,
  eventsByType: {
    fire: 35,
    accident: 42,
    medical: 58,
    police: 21
  },
  eventsByHour: [
    { hour: 0, count: 5 },
    { hour: 2, count: 3 },
    { hour: 4, count: 2 },
    { hour: 6, count: 8 },
    { hour: 8, count: 15 },
    { hour: 10, count: 12 },
    { hour: 12, count: 18 },
    { hour: 14, count: 14 },
    { hour: 16, count: 20 },
    { hour: 18, count: 22 },
    { hour: 20, count: 15 },
    { hour: 22, count: 8 }
  ],
  averageResponseTime: 6.8,
  resourceUtilization: {
    fire: 60,
    medical: 50,
    police: 30
  }
};

export {
  eventTypeNames,
  levelNames,
  statusNames,
  vehicleTypeNames,
  vehicleStatusNames,
  locations
};