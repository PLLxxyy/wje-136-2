import { create } from 'zustand';
import { AppError, FleetVehicle, MaintenanceRecord } from '../types';

interface FleetState {
  fleet: FleetVehicle[];
  error?: AppError;
  setFleet: (fleet: FleetVehicle[]) => void;
  setFleetError: (error?: AppError) => void;
  addMaintenanceRecord: (plateNo: string, record: MaintenanceRecord, nextMaintenanceDate: string) => void;
}

export const useFleetStore = create<FleetState>((set) => ({
  fleet: [],
  setFleet: (fleet) => set({ fleet }),
  setFleetError: (error) => set({ error }),
  addMaintenanceRecord: (plateNo, record, nextMaintenanceDate) =>
    set((state) => ({
      fleet: state.fleet.map((vehicle) =>
        vehicle.plateNo === plateNo
          ? {
              ...vehicle,
              lastMaintenanceDate: record.date,
              nextMaintenanceDate,
              maintenanceRecords: [record, ...vehicle.maintenanceRecords],
            }
          : vehicle,
      ),
    })),
}));
