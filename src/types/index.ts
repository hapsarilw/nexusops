export interface VendorAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface VendorContact {
  firstName: string;
  lastName: string;
}

export interface VendorDocument {
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  expiryDate?: string;
}

export interface ShippingLane {
  origin: string;
  destination: string;
}

export interface Vendor {
  id: string;
  legalName: string;
  registrationNumber: string;
  country: string;
  address: VendorAddress;
  taxId: string;
  primaryContact: VendorContact;
  email: string;
  phone: string;
  role: 'owner' | 'manager' | 'logistics_coordinator' | 'finance' | 'other';
  complianceStatus: 'pending' | 'approved' | 'rejected' | 'expired';
  onboardingStep: number;
  documents: VendorDocument[];
  slaTier: 'standard' | 'priority' | 'enterprise';
  shippingLanes: ShippingLane[];
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'active' | 'suspended';
}

export interface Shipment {
  id: string;
  vendorId: string;
  vendorName: string;
  origin: string;
  destination: string;
  status: 'processing' | 'in_transit' | 'delivered' | 'delayed' | 'cancelled';
  weight: number;
  value: number;
  carrier: string;
  eta: string;
  createdAt: string;
  customsStatus: 'pending' | 'cleared' | 'held' | 'exempt';
  trackingNumber: string;
}

export interface AnalyticsKPI {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  trend: 'up' | 'down' | 'flat';
  changePercent: number;
  unit: 'count' | 'hours' | 'percent' | 'currency';
  sparklineData: number[];
}

export interface ActivityEvent {
  id: string;
  type:
    | 'vendor.created'
    | 'vendor.updated'
    | 'shipment.delivered'
    | 'shipment.delayed'
    | 'alert.sla_breach'
    | 'system.metrics';
  message: string;
  timestamp: string;
  vendorId?: string;
  shipmentId?: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface FilterState {
  status: string[];
  carrier: string[];
  weightRange: [number, number];
  valueRange: [number, number];
  dateRange: [string, string] | null;
  customsStatus: string[];
  search: string;
}

export interface SortState {
  field: string;
  order: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  cursor: string | null;
  hasMore: boolean;
  totalCount: number;
}

export interface ApiResponse<T> {
  data: T;
  timestamp: number;
}

export interface ThroughputPoint {
  timestamp: string;
  total: number;
  onTime: number;
  delayed: number;
}

export interface HeatmapCell {
  origin: string;
  destination: string;
  count: number;
  percentage: number;
}

export interface HeatmapData {
  cells: HeatmapCell[];
  origins: string[];
  destinations: string[];
  maxCount: number;
}
