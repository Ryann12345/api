export type EventType = 'fire' | 'accident' | 'medical' | 'police';

export type EventLevel = 'critical' | 'high' | 'medium' | 'low';

export type EventStatus = 'new' | 'dispatched' | 'processing' | 'resolved';

export type VehicleType = 'fire_truck' | 'ambulance' | 'police_car';

export type VehicleStatus = 'available' | 'dispatched' | 'on_site' | 'returning';

export interface Position {
  x: number;
  y: number;
}

export interface EmergencyEvent {
  id: string;
  type: EventType;
  level: EventLevel;
  status: EventStatus;
  position: Position;
  location: string;
  description: string;
  reporterName: string;
  reporterPhone: string;
  createdAt: Date;
  progress: number;
  assignedVehicles: string[];
}

export interface Vehicle {
  id: string;
  type: VehicleType;
  status: VehicleStatus;
  position: Position;
  currentEventId: string | null;
  crew: number;
  name: string;
  station: string;
}

export interface DispatchRecord {
  id: string;
  eventId: string;
  vehicleId: string;
  dispatchedAt: Date;
  status: 'dispatched' | 'arrived' | 'completed';
  notes: string;
}

export interface RiskAlert {
  id: string;
  type: 'high_density' | 'resource_shortage' | 'weather' | 'traffic';
  severity: 'high' | 'medium' | 'low';
  message: string;
  location: string;
  createdAt: Date;
}

export interface Statistics {
  totalEvents: number;
  resolvedEvents: number;
  criticalEvents: number;
  activeEvents: number;
  eventsByType: {
    fire: number;
    accident: number;
    medical: number;
    police: number;
  };
  eventsByHour: { hour: number; count: number }[];
  averageResponseTime: number;
  resourceUtilization: {
    fire: number;
    medical: number;
    police: number;
  };
}

export interface RecommendedResource {
  vehicleId: string;
  vehicleName: string;
  vehicleType: VehicleType;
  distance: number;
  score: number;
  reason: string;
}