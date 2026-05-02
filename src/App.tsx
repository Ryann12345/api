import React from 'react';
import Header from './components/Header';
import Map from './components/Map';
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import VehicleStatus from './components/VehicleStatus';
import RiskAlerts from './components/RiskAlerts';
import DispatchRecords from './components/DispatchRecords';
import Statistics from './components/Statistics';
import type {
  EmergencyEvent,
  Vehicle,
  DispatchRecord as DispatchRecordType,
  RiskAlert,
  Statistics as StatisticsType,
  EventStatus,
  VehicleStatus as VehicleStatusType
} from './types';
import {
  mockEvents,
  mockVehicles,
  mockDispatchRecords,
  mockRiskAlerts,
  mockStatistics
} from './data/mockData';

function App() {
  const [events, setEvents] = React.useState<EmergencyEvent[]>(mockEvents);
  const [vehicles, setVehicles] = React.useState<Vehicle[]>(mockVehicles);
  const [dispatchRecords, setDispatchRecords] = React.useState<DispatchRecordType[]>(mockDispatchRecords);
  const [riskAlerts] = React.useState<RiskAlert[]>(mockRiskAlerts);
  const [statistics] = React.useState<StatisticsType>(mockStatistics);
  
  const [selectedEvent, setSelectedEvent] = React.useState<EmergencyEvent | null>(null);
  const [activeTab, setActiveTab] = React.useState<'map' | 'statistics'>('map');

  const activeEvents = events.filter(e => e.status !== 'resolved');
  const criticalEvents = events.filter(e => e.level === 'critical' && e.status !== 'resolved');
  const availableVehicles = vehicles.filter(v => v.status === 'available' && v.currentEventId === null);

  const handleEventClick = (event: EmergencyEvent) => {
    setSelectedEvent(event);
  };

  const handleMapEventClick = (event: EmergencyEvent) => {
    setSelectedEvent(event);
  };

  const handleDispatchVehicle = (eventId: string, vehicleId: string) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    
    setEvents(prevEvents =>
      prevEvents.map(event => {
        if (event.id === eventId) {
          const newStatus: EventStatus = event.status === 'new' ? 'dispatched' : event.status;
          const updatedEvent = {
            ...event,
            assignedVehicles: [...event.assignedVehicles, vehicleId],
            status: newStatus
          };
          
          if (selectedEvent?.id === eventId) {
            setSelectedEvent(updatedEvent);
          }
          
          return updatedEvent;
        }
        return event;
      })
    );

    setVehicles(prevVehicles =>
      prevVehicles.map(v => {
        if (v.id === vehicleId) {
          return {
            ...v,
            status: 'dispatched' as VehicleStatusType,
            currentEventId: eventId
          };
        }
        return v;
      })
    );

    const newRecord: DispatchRecordType = {
      id: `REC-${Date.now().toString().slice(-6)}`,
      eventId,
      vehicleId,
      dispatchedAt: new Date(),
      status: 'dispatched',
      notes: `${vehicle?.name || vehicleId} 已派单前往 ${eventId}`
    };
    setDispatchRecords(prev => [newRecord, ...prev]);
  };

  const handleUpdateProgress = (eventId: string, progress: number) => {
    setEvents(prevEvents =>
      prevEvents.map(event => {
        if (event.id === eventId) {
          let newStatus: EventStatus = event.status;
          if (progress === 100) {
            newStatus = 'resolved';
          } else if (progress > 0 && event.status === 'dispatched') {
            newStatus = 'processing';
          }
          
          const updatedEvent = {
            ...event,
            progress,
            status: newStatus
          };

          if (selectedEvent?.id === eventId) {
            setSelectedEvent(updatedEvent);
          }

          if (progress === 100) {
            setVehicles(prevVehicles =>
              prevVehicles.map(v => {
                if (event.assignedVehicles.includes(v.id)) {
                  return {
                    ...v,
                    status: 'returning' as VehicleStatusType,
                    currentEventId: null
                  };
                }
                return v;
              })
            );

            setDispatchRecords(prevRecords =>
              prevRecords.map(record => {
                if (record.eventId === eventId && record.status !== 'completed') {
                  return {
                    ...record,
                    status: 'completed' as const,
                    notes: `${record.notes} - 任务完成`
                  };
                }
                return record;
              })
            );
          }

          return updatedEvent;
        }
        return event;
      })
    );
  };

  React.useEffect(() => {
    const interval = setInterval(() => {
      setVehicles(prevVehicles =>
        prevVehicles.map(vehicle => {
          if (vehicle.status === 'returning') {
            return {
              ...vehicle,
              status: 'available' as VehicleStatusType
            };
          }
          if (vehicle.status === 'dispatched' && vehicle.currentEventId) {
            const event = events.find(e => e.id === vehicle.currentEventId);
            if (event && (event.status === 'processing' || event.status === 'dispatched')) {
              const rand = Math.random();
              if (rand > 0.7) {
                return {
                  ...vehicle,
                  status: 'on_site' as VehicleStatusType
                };
              }
            }
          }
          return vehicle;
        })
      );
    }, 10000);

    return () => clearInterval(interval);
  }, [events]);

  return (
    <div className="h-screen bg-dark-bg text-white flex flex-col overflow-hidden">
      <Header
        activeEvents={activeEvents.length}
        criticalEvents={criticalEvents.length}
        totalVehicles={vehicles.length}
        availableVehicles={availableVehicles.length}
      />

      <main className="flex-1 overflow-hidden p-4">
        <div className="h-full grid grid-cols-12 gap-4">
          <div className="col-span-3 h-full overflow-hidden">
            <EventList
              events={events}
              onEventClick={handleEventClick}
              selectedEventId={selectedEvent?.id}
            />
          </div>

          <div className="col-span-6 h-full overflow-y-auto pr-2">
            <div className="flex flex-col gap-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('map')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'map' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' : 'bg-dark-border text-gray-400 hover:text-white'}`}
                >
                  🗺️ 地图视图
                </button>
                <button
                  onClick={() => setActiveTab('statistics')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'statistics' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50' : 'bg-dark-border text-gray-400 hover:text-white'}`}
                >
                  📊 统计分析
                </button>
              </div>

              <div style={{ minHeight: '400px' }}>
                {activeTab === 'map' ? (
                  <Map
                    events={events}
                    vehicles={vehicles}
                    onEventClick={handleMapEventClick}
                    selectedEventId={selectedEvent?.id}
                  />
                ) : (
                  <Statistics data={statistics} />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4" style={{ height: '260px' }}>
                <RiskAlerts alerts={riskAlerts} />
                <VehicleStatus vehicles={vehicles} />
              </div>
            </div>
          </div>

          <div className="col-span-3 h-full overflow-y-auto pr-2">
            <div className="flex flex-col gap-4">
              <div style={{ minHeight: '450px' }}>
                <EventDetail
                  event={selectedEvent}
                  vehicles={vehicles}
                  onDispatchVehicle={handleDispatchVehicle}
                  onUpdateProgress={handleUpdateProgress}
                />
              </div>

              <div style={{ height: '280px' }}>
                <DispatchRecords records={dispatchRecords} vehicles={vehicles} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;