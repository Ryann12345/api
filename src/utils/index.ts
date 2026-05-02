import { Position, Vehicle, EmergencyEvent, RecommendedResource, VehicleType } from '../types';
import { mockVehicles } from '../data/mockData';

export const calculateDistance = (pos1: Position, pos2: Position): number => {
  const dx = pos1.x - pos2.x;
  const dy = pos1.y - pos2.y;
  return Math.sqrt(dx * dx + dy * dy);
};

export const getRecommendedResources = (
  event: EmergencyEvent,
  vehicles: Vehicle[]
): RecommendedResource[] => {
  const requiredVehicleTypes: VehicleType[] = [];
  
  switch (event.type) {
    case 'fire':
      requiredVehicleTypes.push('fire_truck');
      if (event.level === 'critical' || event.level === 'high') {
        requiredVehicleTypes.push('ambulance');
      }
      if (event.level === 'critical') {
        requiredVehicleTypes.push('police_car');
      }
      break;
    case 'accident':
      requiredVehicleTypes.push('police_car');
      requiredVehicleTypes.push('ambulance');
      if (event.level === 'critical') {
        requiredVehicleTypes.push('fire_truck');
      }
      break;
    case 'medical':
      requiredVehicleTypes.push('ambulance');
      if (event.level === 'critical') {
        requiredVehicleTypes.push('police_car');
      }
      break;
    case 'police':
      requiredVehicleTypes.push('police_car');
      if (event.level === 'critical' || event.level === 'high') {
        requiredVehicleTypes.push('ambulance');
      }
      break;
  }

  const recommended: RecommendedResource[] = [];
  const availableVehicles = vehicles.filter(v => v.status === 'available' && v.currentEventId === null);

  requiredVehicleTypes.forEach(vehicleType => {
    const matchingVehicles = availableVehicles.filter(v => v.type === vehicleType);
    
    matchingVehicles.forEach(vehicle => {
      const distance = calculateDistance(vehicle.position, event.position);
      
      let score = 0;
      const reasons: string[] = [];
      
      if (distance < 20) {
        score += 40;
        reasons.push('距离较近');
      } else if (distance < 40) {
        score += 25;
        reasons.push('距离适中');
      } else {
        score += 10;
        reasons.push('距离较远');
      }
      
      if (vehicle.crew >= 4) {
        score += 20;
        reasons.push('人员充足');
      }
      
      if (event.level === 'critical') {
        score += 25;
        reasons.push('事件紧急');
      } else if (event.level === 'high') {
        score += 15;
        reasons.push('事件较紧急');
      } else if (event.level === 'medium') {
        score += 8;
      }
      
      score += 15;
      
      recommended.push({
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        vehicleType: vehicle.type,
        distance: Math.round(distance * 10) / 10,
        score,
        reason: reasons.join('，')
      });
    });
  });

  return recommended.sort((a, b) => b.score - a.score);
};

export const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
};

export const formatDateTime = (date: Date): string => {
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${month}-${day} ${hours}:${minutes}`;
};

export const getTimeAgo = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (days > 0) return `${days}天前`;
  if (hours > 0) return `${hours}小时前`;
  if (minutes > 0) return `${minutes}分钟前`;
  return '刚刚';
};