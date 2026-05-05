import { faker } from '@faker-js/faker';
import type {
  Vendor,
  Shipment,
  AnalyticsKPI,
  ActivityEvent,
  FilterState,
  SortState,
  PaginatedResponse,
} from '@/types';

faker.seed(42);

export const CARRIER_LIST = [
  'Maersk',
  'MSC',
  'Evergreen',
  'Hapag-Lloyd',
  'CMA CGM',
  'Yang Ming',
  'OOCL',
  'ZIM',
] as const;

export const REGION_LIST = [
  'Jakarta',
  'Surabaya',
  'Singapore',
  'Port Klang',
  'Bangkok',
  'Ho Chi Minh City',
  'Manila',
  'Semarang',
  'Medan',
  'Makassar',
  'Denpasar',
  'Penang',
] as const;

export const WAREHOUSE_OPTIONS: { value: string; label: string }[] = [
  { value: 'jkt-marunda', label: 'Marunda Center, Jakarta' },
  { value: 'jkt-cilincing', label: 'Cilincing, Jakarta Utara' },
  { value: 'jkt-tpriok', label: 'Tanjung Priok, Jakarta' },
  { value: 'jkt-cakung', label: 'Cakung, Jakarta Timur' },
  { value: 'sby-rungkut', label: 'Rungkut Industrial, Surabaya' },
  { value: 'sby-tperak', label: 'Tanjung Perak, Surabaya' },
  { value: 'smg-industrial', label: 'Semarang Industrial Area' },
  { value: 'ckr-cikarang', label: 'Cikarang Industrial Estate' },
  { value: 'btm-industrial', label: 'Batam Industrial Zone' },
  { value: 'bpn-logistics', label: 'Balikpapan Logistics Hub' },
  { value: 'mdn-belawan', label: 'Medan Belawan Port' },
  { value: 'mks-newport', label: 'Makassar New Port' },
];

const COMPANY_PREFIXES = ['PT', 'PT', 'PT', 'CV', 'Sdn Bhd'];
const COMPANY_WORDS = [
  'Nusantara', 'Samudera', 'Maju', 'Jaya', 'Bersama',
  'Sejahtera', 'Makmur', 'Lestari', 'Karya', 'Abadi',
  'Mandiri', 'Persada', 'Buana', 'Cipta', 'Duta',
  'Inti', 'Mega', 'Prima', 'Utama', 'Raya',
  'Global', 'Indo', 'Asia', 'Multi', 'Trans',
];
const COMPANY_SUFFIXES = [
  'Logistik', 'Express', 'Kargo', 'Shipping Lines',
  'Transport', 'Freight', 'Supply Chain', 'Trading',
  'Commerce', 'Cargo', 'Maritime', 'Ekspres',
];

const SE_ASIAN_COUNTRIES = ['ID', 'MY', 'SG', 'TH', 'PH', 'VN'];

const DOC_TYPES = [
  'Business License',
  'Tax Certificate',
  'Insurance Certificate',
  'Bank Statement',
  'Company Registration',
];

const ACTIVITY_TYPES = [
  'vendor.created',
  'vendor.updated',
  'shipment.delivered',
  'shipment.delayed',
  'alert.sla_breach',
  'system.metrics',
] as const;

type ActivityType = (typeof ACTIVITY_TYPES)[number];

const SEVERITY_MAP: Record<ActivityType, ActivityEvent['severity']> = {
  'vendor.created': 'info',
  'vendor.updated': 'info',
  'shipment.delivered': 'info',
  'shipment.delayed': 'warning',
  'alert.sla_breach': 'critical',
  'system.metrics': 'info',
};

function seCompanyName(): string {
  const prefix = faker.helpers.arrayElement(COMPANY_PREFIXES);
  const word1 = faker.helpers.arrayElement(COMPANY_WORDS);
  const word2 = faker.helpers.arrayElement(COMPANY_WORDS);
  const suffix = faker.helpers.arrayElement(COMPANY_SUFFIXES);
  return `${prefix} ${word1} ${word2} ${suffix}`;
}

function trackingNumber(carrier: string): string {
  const prefix = carrier.slice(0, 4).toUpperCase().replace(/\s/g, '');
  return `${prefix}${faker.string.numeric(9)}`;
}

let _vendors: Vendor[] | null = null;
let _shipments: Shipment[] | null = null;

export function generateVendor(overrides: Partial<Vendor> = {}): Vendor {
  const status = faker.helpers.weightedArrayElement([
    { weight: 60, value: 'active' as const },
    { weight: 25, value: 'draft' as const },
    { weight: 15, value: 'suspended' as const },
  ]);

  const complianceStatus = faker.helpers.weightedArrayElement([
    { weight: 70, value: 'approved' as const },
    { weight: 15, value: 'pending' as const },
    { weight: 10, value: 'expired' as const },
    { weight: 5, value: 'rejected' as const },
  ]);

  const createdAt = faker.date.past({ years: 3 }).toISOString();
  const updatedAt = faker.date.between({
    from: createdAt,
    to: new Date().toISOString(),
  }).toISOString();

  const laneCount = faker.number.int({ min: 1, max: 4 });

  return {
    id: faker.string.uuid(),
    legalName: seCompanyName(),
    registrationNumber: faker.string.alphanumeric({ length: 12, casing: 'upper' }),
    country: faker.helpers.arrayElement(SE_ASIAN_COUNTRIES),
    address: {
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      postalCode: faker.location.zipCode(),
      country: faker.location.country(),
    },
    taxId: faker.string.alphanumeric({ length: 15, casing: 'upper' }),
    primaryContact: {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
    },
    email: faker.internet.email(),
    phone: faker.phone.number(),
    role: faker.helpers.arrayElement([
      'owner',
      'manager',
      'logistics_coordinator',
      'finance',
      'other',
    ] as const),
    complianceStatus,
    onboardingStep: faker.number.int({ min: 1, max: 5 }),
    documents: Array.from({ length: faker.number.int({ min: 1, max: 5 }) }, () => {
      const expiryDate = faker.helpers.maybe(
        () => faker.date.future({ years: 2 }).toISOString(),
        { probability: 0.6 }
      );
      return {
        name: faker.helpers.arrayElement(DOC_TYPES),
        type: faker.helpers.arrayElement(['pdf', 'docx', 'jpg']),
        size: faker.number.int({ min: 50_000, max: 5_000_000 }),
        uploadedAt: faker.date.past({ years: 1 }).toISOString(),
        ...(expiryDate !== undefined && { expiryDate }),
      };
    }),
    slaTier: faker.helpers.weightedArrayElement([
      { weight: 60, value: 'standard' as const },
      { weight: 30, value: 'priority' as const },
      { weight: 10, value: 'enterprise' as const },
    ]),
    shippingLanes: Array.from({ length: laneCount }, () => ({
      origin: faker.helpers.arrayElement(REGION_LIST),
      destination: faker.helpers.arrayElement(REGION_LIST),
    })),
    createdAt,
    updatedAt,
    status,
    ...overrides,
  };
}

export function generateVendors(count = 200): Vendor[] {
  if (!_vendors) {
    _vendors = Array.from({ length: count }, () => generateVendor());
  }
  return _vendors;
}

export function generateShipment(vendors: Vendor[]): Shipment {
  const vendor = faker.helpers.arrayElement(vendors);
  const carrier = faker.helpers.arrayElement(CARRIER_LIST);
  const createdAt = faker.date.past({ years: 1 }).toISOString();

  return {
    id: faker.string.uuid(),
    vendorId: vendor.id,
    vendorName: vendor.legalName,
    origin: faker.helpers.arrayElement(REGION_LIST),
    destination: faker.helpers.arrayElement(REGION_LIST),
    status: faker.helpers.weightedArrayElement([
      { weight: 40, value: 'delivered' as const },
      { weight: 30, value: 'in_transit' as const },
      { weight: 15, value: 'delayed' as const },
      { weight: 10, value: 'processing' as const },
      { weight: 5, value: 'cancelled' as const },
    ]),
    weight: faker.number.int({ min: 500, max: 45_000 }),
    value: faker.number.int({ min: 1_000, max: 500_000 }),
    carrier,
    eta: faker.date.soon({ days: 30 }).toISOString(),
    createdAt,
    customsStatus: faker.helpers.weightedArrayElement([
      { weight: 50, value: 'cleared' as const },
      { weight: 20, value: 'pending' as const },
      { weight: 15, value: 'exempt' as const },
      { weight: 15, value: 'held' as const },
    ]),
    trackingNumber: trackingNumber(carrier),
  };
}

export function generateShipments(count = 100_000, vendors: Vendor[] = generateVendors()): Shipment[] {
  if (!_shipments) {
    _shipments = Array.from({ length: count }, () => generateShipment(vendors));
  }
  return _shipments;
}

function sparkline(base: number, trend: 'up' | 'down' | 'flat', pts = 12): number[] {
  return Array.from({ length: pts }, (_, i) => {
    const progress = i / (pts - 1);
    const direction = trend === 'up' ? 1 : trend === 'down' ? -1 : 0;
    const trendOffset = direction * base * 0.08 * progress;
    const noise = faker.number.float({ min: -1, max: 1 }) * base * 0.03;
    return Math.max(0, Math.round((base - base * 0.04 + trendOffset + noise) * 10) / 10);
  });
}

export function generateKPIs(): AnalyticsKPI[] {
  const totalVendors = 247 + faker.number.int({ min: 0, max: 10 });
  const prevVendors = totalVendors - faker.number.int({ min: 5, max: 20 });

  const avgOnboarding = Math.round((47.5 + faker.number.float({ min: -3, max: 3 })) * 10) / 10;
  const prevOnboarding = Math.round((avgOnboarding + faker.number.float({ min: 2, max: 8 })) * 10) / 10;

  const shipmentsMonth = 4800 + faker.number.int({ min: -200, max: 200 });
  const prevShipments = shipmentsMonth - faker.number.int({ min: 100, max: 400 });

  const slaCompliance = Math.round((96.2 + faker.number.float({ min: -1, max: 1 })) * 10) / 10;
  const prevSla = Math.round((slaCompliance - faker.number.float({ min: 0.1, max: 1.5 })) * 10) / 10;

  const pct = (v: number, p: number) => Math.round(((v - p) / p) * 1000) / 10;

  return [
    {
      id: 'total-active-vendors',
      label: 'Total Active Vendors',
      value: totalVendors,
      previousValue: prevVendors,
      trend: 'up',
      changePercent: pct(totalVendors, prevVendors),
      unit: 'count',
      sparklineData: sparkline(totalVendors, 'up'),
    },
    {
      id: 'avg-onboarding-time',
      label: 'Avg Onboarding Time',
      value: avgOnboarding,
      previousValue: prevOnboarding,
      trend: 'down',
      changePercent: pct(avgOnboarding, prevOnboarding),
      unit: 'hours',
      sparklineData: sparkline(avgOnboarding, 'down'),
    },
    {
      id: 'shipments-this-month',
      label: 'Shipments This Month',
      value: shipmentsMonth,
      previousValue: prevShipments,
      trend: 'up',
      changePercent: pct(shipmentsMonth, prevShipments),
      unit: 'count',
      sparklineData: sparkline(shipmentsMonth, 'up'),
    },
    {
      id: 'sla-compliance',
      label: 'SLA Compliance',
      value: slaCompliance,
      previousValue: prevSla,
      trend: 'up',
      changePercent: pct(slaCompliance, prevSla),
      unit: 'percent',
      sparklineData: sparkline(slaCompliance, 'up'),
    },
  ];
}

export function generateActivityEvent(): ActivityEvent {
  const type = faker.helpers.arrayElement(ACTIVITY_TYPES);
  const companyName = seCompanyName();
  const tracking = faker.string.alphanumeric({ length: 8, casing: 'upper' });

  const messageMap: Record<ActivityType, string> = {
    'vendor.created': `New vendor onboarded: ${companyName}`,
    'vendor.updated': `Vendor profile updated: ${companyName}`,
    'shipment.delivered': `Shipment ${tracking} successfully delivered`,
    'shipment.delayed': `Shipment ${tracking} delayed at customs`,
    'alert.sla_breach': `SLA breach detected for ${companyName}`,
    'system.metrics': 'System performance metrics updated',
  };

  const hasVendor = ['vendor.created', 'vendor.updated', 'alert.sla_breach'].includes(type);
  const hasShipment = ['shipment.delivered', 'shipment.delayed'].includes(type);

  return {
    id: faker.string.uuid(),
    type,
    message: messageMap[type],
    timestamp: faker.date.recent({ days: 1 }).toISOString(),
    severity: SEVERITY_MAP[type],
    ...(hasVendor && { vendorId: faker.string.uuid() }),
    ...(hasShipment && { shipmentId: faker.string.uuid() }),
  };
}

export function generateActivityFeed(count = 30): ActivityEvent[] {
  const now = Date.now();
  const twoHours = 2 * 60 * 60 * 1000;
  return Array.from({ length: count }, (_, i) => {
    const event = generateActivityEvent();
    const offset = (i / Math.max(1, count - 1)) * twoHours;
    return { ...event, timestamp: new Date(now - offset).toISOString() };
  });
}

export function filterShipments(shipments: Shipment[], filters: FilterState): Shipment[] {
  return shipments.filter((s) => {
    if (filters.status.length && !filters.status.includes(s.status)) return false;
    if (filters.carrier.length && !filters.carrier.includes(s.carrier)) return false;
    if (s.weight < filters.weightRange[0] || s.weight > filters.weightRange[1]) return false;
    if (s.value < filters.valueRange[0] || s.value > filters.valueRange[1]) return false;
    if (filters.dateRange) {
      const [from, to] = filters.dateRange;
      if (s.createdAt < from || s.createdAt > to) return false;
    }
    if (filters.customsStatus.length && !filters.customsStatus.includes(s.customsStatus)) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !s.id.toLowerCase().includes(q) &&
        !s.vendorName.toLowerCase().includes(q) &&
        !s.origin.toLowerCase().includes(q) &&
        !s.destination.toLowerCase().includes(q) &&
        !s.trackingNumber.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });
}

export function sortShipments(shipments: Shipment[], sort: SortState): Shipment[] {
  return [...shipments].sort((a, b) => {
    const field = sort.field as keyof Shipment;
    const av = a[field];
    const bv = b[field];
    let cmp = 0;
    if (typeof av === 'string' && typeof bv === 'string') {
      cmp = av.localeCompare(bv);
    } else if (typeof av === 'number' && typeof bv === 'number') {
      cmp = av - bv;
    }
    return sort.order === 'asc' ? cmp : -cmp;
  });
}

export function paginateShipments(
  shipments: Shipment[],
  cursor: string | null,
  limit: number
): PaginatedResponse<Shipment> {
  const start = cursor ? parseInt(atob(cursor), 10) : 0;
  const data = shipments.slice(start, start + limit);
  const nextStart = start + data.length;
  const hasMore = nextStart < shipments.length;
  return {
    data,
    cursor: hasMore ? btoa(String(nextStart)) : null,
    hasMore,
    totalCount: shipments.length,
  };
}
