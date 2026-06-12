import { VehicleStatus, VehicleType } from './enums';
import { GeoPoint } from './shipment';

export interface MaintenanceRecord {
  id: string;
  plateNo: string;
  items: string;
  cost: number;
  date: string;
  note: string;
}

export interface FleetVehicle {
  plateNo: string;
  vehicleType: VehicleType;
  status: VehicleStatus;
  currentLocation: GeoPoint;
  currentShipmentId?: string;
  mileageKm: number;
  lastMaintenanceDate: string;
  nextMaintenanceDate: string;
  maintenanceRecords: MaintenanceRecord[];
  mileageTrend: Array<{
    date: string;
    mileageKm: number;
  }>;
}
