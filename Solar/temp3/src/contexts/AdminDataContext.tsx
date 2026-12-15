import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { db, isFirebaseEnabled } from '../firebase';
import { collection, onSnapshot, doc, setDoc as firestoreSetDoc, deleteDoc as firestoreDeleteDoc } from 'firebase/firestore';
import { toast } from 'sonner';

// Custom wrappers to show toast notifications if Firestore writes/deletes fail (e.g., due to permission rules)
const setDoc = async (documentRef: any, data: any, options?: any) => {
  try {
    await firestoreSetDoc(documentRef, data, options);
  } catch (err: any) {
    console.error("Firestore write failed:", err);
    toast.error(`Cloud Sync Failed: ${err.message || String(err)}`, {
      description: "Please check your Firestore Security Rules in the Firebase Console.",
      duration: 6000,
    });
    throw err;
  }
};

const deleteDoc = async (documentRef: any) => {
  try {
    await firestoreDeleteDoc(documentRef);
  } catch (err: any) {
    console.error("Firestore delete failed:", err);
    toast.error(`Cloud Sync Failed: ${err.message || String(err)}`, {
      description: "Please check your Firestore Security Rules in the Firebase Console.",
      duration: 6000,
    });
    throw err;
  }
};

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Marketer {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  region: string;
  status: 'active' | 'inactive';
  createdAt: string;
  avatar?: string;
}

export interface Telecaller {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  region: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Customer {
  id: string;
  marketerId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  interest: 'residential' | 'commercial' | 'industrial' | 'other';
  systemSize: string;
  budget: string;
  notes: string;
  status: 'lead' | 'contacted' | 'quoted' | 'converted' | 'lost';
  createdAt: string;
  updatedAt: string;
}

export interface SpecificationRow {
  parts: string;
  make: string;
  specification: string;
}

export interface OnGridQuotation {
  id: string;
  quotationNo: string;
  date: string;
  clientName: string;
  billAddress: string;
  representativeName: string;
  representativeNo: string;
  state: string;
  city: string;
  remarks: string;
  meterNo: string;
  meterUnits: string;
  unitKW: number;
  rate: number;
  selectStructure: string;
  selectRoof: string;
  structureRoofRate: number;
  structureRoofAmount: number;
  selectPanelType: string;
  panelTypeRate: number;
  markupAmount: number;
  finalAmount: number;
  totalAmount: number;
  amount70: number;
  gst5: number;
  amount30: number;
  gst18: number;
  projectAmount: number;
  annualCapacity: string;
  status: string;
  avgPowerGeneration: string;
  savingPerUnit: string;
  specifications: SpecificationRow[];
  clientScope: string[];
  termsConditions: string[];
  createdBy: string;
  createdByRole: string;
  createdAt: string;
  updatedAt: string;
  // Finance
  financeEnabled?: boolean;
  financePartner?: string;
  loanAmount?: number;
  downPayment?: number;
  interestRate?: number;
  tenureMonths?: number;
  emiAmount?: number;
}

export interface FinancialItem {
  description: string;
  quantity: string;
}

export interface OffGridQuotation {
  id: string;
  quotationNo: string;
  date: string;
  // ── Quotation Details ──
  clientName: string;
  billAddress: string;
  representativeName: string;
  representativeNo: string;
  state: string;
  city: string;
  remarks: string;
  selectOffGrid: string;  // e.g. "1 KVA", "2 KVA"
  cost: number;           // base cost of the system
  selectStructure: string;
  selectRoof: string;
  structureRoofRate: number;
  structureRoofAmount: number;
  markupAmount: number;
  totalAmount: number;
  gst89: number;          // GST @ 8.9%
  projectAmount: number;
  status: string;
  // ── Specification ──
  specifications: SpecificationRow[];
  // ── Financial Items ──
  financialItems: FinancialItem[];
  // ── Terms ──
  systemInformation: string;
  delivery: string;
  termsConditions: string[];
  // ── Meta ──
  createdBy: string;
  createdByRole: string;
  createdAt: string;
  updatedAt: string;
  // Finance
  financeEnabled?: boolean;
  financePartner?: string;
  loanAmount?: number;
  downPayment?: number;
  interestRate?: number;
  tenureMonths?: number;
  emiAmount?: number;
}

export interface SolarWaterPumpQuotation {
  id: string;
  quotationNo: string;
  date: string;
  // ── Quotation Details ──
  clientName: string;
  billAddress: string;
  representativeName: string;
  representativeNo: string;
  state: string;
  city: string;
  remarks: string;
  selectSolarWaterPump: string; // e.g. "1 HP", "2 HP"
  meterHeadValue: string;       // Meter head value (text)
  cost: number;
  markupAmount: number;
  totalAmount: number;
  gst89: number;                // GST @ 8.9%
  projectAmount: number;
  status: string;
  // ── Specification ──
  specifications: SpecificationRow[];
  // ── Financial Items ──
  financialItems: FinancialItem[];
  // ── Terms ──
  systemInformation: string;
  delivery: string;
  termsConditions: string[];
  // ── Meta ──
  createdBy: string;
  createdByRole: string;
  createdAt: string;
  updatedAt: string;
  // Finance
  financeEnabled?: boolean;
  financePartner?: string;
  loanAmount?: number;
  downPayment?: number;
  interestRate?: number;
  tenureMonths?: number;
  emiAmount?: number;
}

export interface SurveyRequest {
  id: string;
  fullName: string;
  phone: string;
  propertyType: string;
  loadConfiguration: string;
  // Extended Site Survey fields
  address?: string;
  roofArea?: string;
  electricityBill?: string;
  sanctionedLoad?: string;
  existingLoad?: string;
  gpsLatitude?: string;
  gpsLongitude?: string;
  gpsImages?: string[]; // base64 data URLs
  surveyNotes?: string;
  status: 'pending' | 'reviewed' | 'contacted' | 'completed';
  createdAt: string;
}

interface AdminDataContextType {
  marketers: Marketer[];
  customers: Customer[];
  onGridQuotations: OnGridQuotation[];
  offGridQuotations: OffGridQuotation[];
  addMarketer: (m: Omit<Marketer, 'id' | 'createdAt'>) => void;
  updateMarketer: (id: string, updates: Partial<Marketer>) => void;
  removeMarketer: (id: string) => void;
  addCustomer: (c: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  removeCustomer: (id: string) => void;
  addOnGridQuotation: (q: Omit<OnGridQuotation, 'id' | 'quotationNo' | 'createdAt' | 'updatedAt'>) => void;
  updateOnGridQuotation: (id: string, updates: Partial<OnGridQuotation>) => void;
  removeOnGridQuotation: (id: string) => void;
  addOffGridQuotation: (q: Omit<OffGridQuotation, 'id' | 'quotationNo' | 'createdAt' | 'updatedAt'>) => void;
  updateOffGridQuotation: (id: string, updates: Partial<OffGridQuotation>) => void;
  removeOffGridQuotation: (id: string) => void;
  solarWaterPumpQuotations: SolarWaterPumpQuotation[];
  addSolarWaterPumpQuotation: (q: Omit<SolarWaterPumpQuotation, 'id' | 'quotationNo' | 'createdAt' | 'updatedAt'>) => void;
  updateSolarWaterPumpQuotation: (id: string, updates: Partial<SolarWaterPumpQuotation>) => void;
  removeSolarWaterPumpQuotation: (id: string) => void;
  surveyRequests: SurveyRequest[];
  addSurveyRequest: (s: Omit<SurveyRequest, 'id' | 'createdAt' | 'status'>) => void;
  removeSurveyRequest: (id: string) => void;
  updateSurveyStatus: (id: string, status: SurveyRequest['status']) => void;
  getMarketerById: (id: string) => Marketer | undefined;
  getCustomersByMarketer: (marketerId: string) => Customer[];
  // Telecaller CRUD
  telecallers: Telecaller[];
  addTelecaller: (t: Omit<Telecaller, 'id' | 'createdAt'>) => void;
  updateTelecaller: (id: string, updates: Partial<Telecaller>) => void;
  removeTelecaller: (id: string) => void;
  // Firebase Live Sync States
  firebaseStatus: 'connecting' | 'connected' | 'error' | 'disabled';
  firebaseError: string | null;
  retryFirebaseConnection: () => Promise<void>;
}

export const DEFAULT_OFF_GRID_SPECS: SpecificationRow[] = [
  { parts: 'Solar Panel', make: 'APN Solar/Contendre or Similar', specification: 'MNRE Approved with (ALMM) of Solar Photovoltaic Modules' },
  { parts: 'Solar Inverter', make: 'Exide/ Livfast / Luminous or Similar', specification: 'Weather resistance Connector & best output' },
  { parts: 'DC Wire/ AC Wire', make: 'Polycab Cables or Reputed', specification: 'Long Life Best Connective' },
  { parts: 'Structure', make: 'HOT Galvanized GI', specification: 'Long life & Stability' },
  { parts: 'Solar Battery', make: 'Exide/ Livfast or Similar', specification: 'Solar Tubular' },
];

export const DEFAULT_OFF_GRID_FINANCIAL: FinancialItem[] = [
  { description: 'Panels 335 W', quantity: '30' },
  { description: 'Inverter 120V', quantity: '1' },
  { description: 'Battery (150 Ah)', quantity: '10' },
  { description: 'Structure', quantity: '1 set' },
  { description: 'BOS', quantity: '1 set' },
];

export const OFF_GRID_OPTIONS = [
  '1 KVA', '2 KVA', '3 KVA', '5 KVA', '7.5 KVA', '10 KVA',
  '15 KVA', '20 KVA', '25 KVA', '50 KVA', 'Custom',
];

export const DEFAULT_SWP_SPECS: SpecificationRow[] = [
  { parts: 'Solar Panel', make: 'APN Solar/Contendre or Similar', specification: 'MNRE Approved with (ALMM) of Solar Photovoltaic Modules' },
  { parts: 'Pump & Controller', make: 'Amrut/Shakti or Similar', specification: '95% efficient pump' },
  { parts: 'DC Wire/ AC Wire', make: 'Polycab Cables or Reputed', specification: 'Long Life Best Connective' },
  { parts: 'Structure', make: 'HOT Galvanized GI', specification: 'Long life & Stability' },
];

export const DEFAULT_SWP_FINANCIAL: FinancialItem[] = [
  { description: 'Panels 335 W', quantity: '3' },
  { description: 'Motor Pump & Controller', quantity: '1' },
  { description: 'Structure', quantity: '1 set' },
  { description: 'BOS', quantity: '1 set' },
];

export const SWP_OPTIONS = [
  '1 HP', '2 HP', '3 HP', '5 HP', '7.5 HP', '10 HP',
  '12.5 HP', '15 HP', '20 HP', '25 HP', '50 HP', 'Custom',
];

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Bihar', 'Delhi', 'Gujarat', 'Haryana',
  'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Punjab', 'Rajasthan', 'Tamil Nadu',
  'Telangana', 'Uttar Pradesh', 'West Bengal', 'Other'
];

export const FINANCE_PARTNERS = [
  'HDFC Bank', 'SBI', 'Axis Bank', 'ICICI Bank',
  'Bajaj Finserv', 'Mahindra Finance', 'Tata Capital', 'Custom'
];

// ─── Quotation number generators ────────────────────────────────────────────────────────────────

const SEED_MARKETERS: Marketer[] = [
  { id: 'mkt-001', name: 'Ravi Sharma', email: 'ravi@kriishsolar.com', phone: '9876543210', password: 'ravi@123', region: 'Delhi NCR', status: 'active', createdAt: new Date('2024-01-15').toISOString() },
  { id: 'mkt-002', name: 'Priya Verma', email: 'priya@kriishsolar.com', phone: '9123456780', password: 'priya@123', region: 'Mumbai', status: 'active', createdAt: new Date('2024-02-10').toISOString() },
];

const SEED_TELECALLERS: Telecaller[] = [
  { id: 'tc-001', name: 'Anita Singh', email: 'anita@kriishsolar.com', phone: '9811223344', password: 'anita@123', region: 'Delhi NCR', status: 'active', createdAt: new Date('2024-03-01').toISOString() },
  { id: 'tc-002', name: 'Rahul Kumar', email: 'rahul.tc@kriishsolar.com', phone: '9988001122', password: 'rahul@123', region: 'UP', status: 'active', createdAt: new Date('2024-03-15').toISOString() },
];

const SEED_CUSTOMERS: Customer[] = [
  { id: 'cust-001', marketerId: 'mkt-001', name: 'Amit Gupta', email: 'amit.gupta@email.com', phone: '9988776655', address: '142, Sector 21', city: 'Noida', pincode: '201301', interest: 'residential', systemSize: '5', budget: '3,00,000', notes: 'Interested in rooftop solar. Has south-facing roof.', status: 'quoted', createdAt: new Date('2024-03-01').toISOString(), updatedAt: new Date('2024-03-05').toISOString() },
  { id: 'cust-002', marketerId: 'mkt-002', name: 'Sunita Patel', email: 'sunita.patel@email.com', phone: '9876501234', address: '22, Andheri West', city: 'Mumbai', pincode: '400053', interest: 'commercial', systemSize: '20', budget: '12,00,000', notes: 'Showroom owner, wants to reduce electricity bills.', status: 'contacted', createdAt: new Date('2024-03-10').toISOString(), updatedAt: new Date('2024-03-12').toISOString() },
];

// ─── Defaults exported for form use ──────────────────────────────────────────

export const DEFAULT_SPECIFICATIONS: SpecificationRow[] = [
  { parts: '335 Watt Polycrystalline Panel', make: 'APN Solar/Contendre or Similar', specification: 'MNRE Approved with (ALMM) of Solar Photovoltaic Modules' },
  { parts: 'Solar Inverter', make: 'Growatt/ Ksolare or Similar', specification: 'Efficient Power Generation.' },
  { parts: 'DC Wire/ AC Wire', make: 'Polycab/ Finolex or Reputed', specification: 'Longer Life' },
  { parts: 'Structure', make: 'Galvanized GI', specification: 'Long life & Stability' },
  { parts: 'Lightening Arrester, Earthing Pit', make: 'As per MNRE Standard', specification: 'As per operator recommended' },
  { parts: 'BOS, PVC Pipe', make: 'As per MNRE Standard', specification: 'As per site requirement' },
];

export const DEFAULT_CLIENT_SCOPE: string[] = [
  'Shifting of Meter to the nearest point of solar installation.',
  'Provide all the papers and documentation required for Net Metering.',
  'Provide a suitable and secure space for storage of equipment and materials.',
  'Permission & approval for Net-Metering.',
  'Net metering charges to be paid as per actual to electricity operator.',
  'Facilitate access of work crew to the work site 7 days a week.',
  "Facilitate interfacing with the client's resident engineering staff for consultation as needed.",
  'Provision of water during cleaning of solar panels.',
  'Providing labor manpower at the site.',
  'Additional ladder to access the roof.',
  'Core cutting if the earthing location has RCC surface.',
];

export const DEFAULT_TERMS: string[] = [
  '40% advance along with work order',
  '40% advance before dispatched of Material',
  '10% before Installation',
  '10% after completion',
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateQuotationNo(existing: OnGridQuotation[]): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const prefix = `Q${yy}${mm}`;
  const same = existing.filter(q => q.quotationNo.startsWith(prefix));
  return `${prefix}${String(same.length + 1).padStart(5, '0')}`;
}

function generateOffGridQuotationNo(existing: OffGridQuotation[]): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const prefix = `OG${yy}${mm}`;
  const same = existing.filter(q => q.quotationNo.startsWith(prefix));
  return `${prefix}${String(same.length + 1).padStart(5, '0')}`;
}

function generateSWPQuotationNo(existing: SolarWaterPumpQuotation[]): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const prefix = `SWP${yy}${mm}`;
  const same = existing.filter(q => q.quotationNo.startsWith(prefix));
  return `${prefix}${String(same.length + 1).padStart(5, '0')}`;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AdminDataContext = createContext<AdminDataContextType | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const s = localStorage.getItem(key);
    return s ? JSON.parse(s) : fallback;
  } catch { return fallback; }
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [marketers, setMarketers] = useState<Marketer[]>(() => load('ks_marketers', SEED_MARKETERS));
  const [telecallers, setTelecallers] = useState<Telecaller[]>(() => load('ks_telecallers', SEED_TELECALLERS));
  const [customers, setCustomers] = useState<Customer[]>(() => load('ks_customers', SEED_CUSTOMERS));
  const [onGridQuotations, setOnGridQuotations] = useState<OnGridQuotation[]>(() => load('ks_ongrid_quotations', []));
  const [offGridQuotations, setOffGridQuotations] = useState<OffGridQuotation[]>(() => load('ks_offgrid_quotations', []));
  const [solarWaterPumpQuotations, setSolarWaterPumpQuotations] = useState<SolarWaterPumpQuotation[]>(() => load('ks_swp_quotations', []));
  const [surveyRequests, setSurveyRequests] = useState<SurveyRequest[]>(() => load('ks_survey_requests', []));

  // Firebase Live Sync States
  const [firebaseStatus, setFirebaseStatus] = useState<'connecting' | 'connected' | 'error' | 'disabled'>(
    isFirebaseEnabled ? 'connecting' : 'disabled'
  );
  const [firebaseError, setFirebaseError] = useState<string | null>(null);
  const [retryTrigger, setRetryTrigger] = useState(0);

  const retryFirebaseConnection = async () => {
    if (isFirebaseEnabled) {
      setFirebaseStatus('connecting');
      setFirebaseError(null);
      setRetryTrigger(prev => prev + 1);
    }
  };

  // Auto-Sync React state back to LocalStorage as a fast local cache
  useEffect(() => { localStorage.setItem('ks_marketers', JSON.stringify(marketers)); }, [marketers]);
  useEffect(() => { localStorage.setItem('ks_telecallers', JSON.stringify(telecallers)); }, [telecallers]);
  useEffect(() => { localStorage.setItem('ks_customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('ks_ongrid_quotations', JSON.stringify(onGridQuotations)); }, [onGridQuotations]);
  useEffect(() => { localStorage.setItem('ks_offgrid_quotations', JSON.stringify(offGridQuotations)); }, [offGridQuotations]);
  useEffect(() => { localStorage.setItem('ks_swp_quotations', JSON.stringify(solarWaterPumpQuotations)); }, [solarWaterPumpQuotations]);
  useEffect(() => { localStorage.setItem('ks_survey_requests', JSON.stringify(surveyRequests)); }, [surveyRequests]);

  // Real-time sync from Firestore if enabled
  useEffect(() => {
    if (!isFirebaseEnabled || !db) {
      setFirebaseStatus('disabled');
      return;
    }

    setFirebaseStatus('connecting');
    setFirebaseError(null);
    let activeUnsubscribes: (() => void)[] = [];

    const setupListeners = () => {
      try {
        const unsubscribes = [
          onSnapshot(collection(db, 'marketers'), (snapshot) => {
            const list = snapshot.docs.map(doc => doc.data() as Marketer);
            setMarketers(list);
            setFirebaseStatus('connected');
          }, (err) => {
            console.error("Firestore marketers sync failed:", err);
            setFirebaseStatus('error');
            setFirebaseError(err.message || String(err));
          }),
          onSnapshot(collection(db, 'telecallers'), (snapshot) => {
            const list = snapshot.docs.map(doc => doc.data() as Telecaller);
            setTelecallers(list);
            setFirebaseStatus('connected');
          }, (err) => {
            console.error("Firestore telecallers sync failed:", err);
            setFirebaseStatus('error');
            setFirebaseError(err.message || String(err));
          }),
          onSnapshot(collection(db, 'customers'), (snapshot) => {
            const list = snapshot.docs.map(doc => doc.data() as Customer);
            setCustomers(list);
            setFirebaseStatus('connected');
          }, (err) => {
            console.error("Firestore customers sync failed:", err);
            setFirebaseStatus('error');
            setFirebaseError(err.message || String(err));
          }),
          onSnapshot(collection(db, 'ongrid_quotations'), (snapshot) => {
            const list = snapshot.docs.map(doc => doc.data() as OnGridQuotation);
            setOnGridQuotations(list);
            setFirebaseStatus('connected');
          }, (err) => {
            console.error("Firestore ongrid_quotations sync failed:", err);
            setFirebaseStatus('error');
            setFirebaseError(err.message || String(err));
          }),
          onSnapshot(collection(db, 'offgrid_quotations'), (snapshot) => {
            const list = snapshot.docs.map(doc => doc.data() as OffGridQuotation);
            setOffGridQuotations(list);
            setFirebaseStatus('connected');
          }, (err) => {
            console.error("Firestore offgrid_quotations sync failed:", err);
            setFirebaseStatus('error');
            setFirebaseError(err.message || String(err));
          }),
          onSnapshot(collection(db, 'swp_quotations'), (snapshot) => {
            const list = snapshot.docs.map(doc => doc.data() as SolarWaterPumpQuotation);
            setSolarWaterPumpQuotations(list);
            setFirebaseStatus('connected');
          }, (err) => {
            console.error("Firestore swp_quotations sync failed:", err);
            setFirebaseStatus('error');
            setFirebaseError(err.message || String(err));
          }),
          onSnapshot(collection(db, 'survey_requests'), (snapshot) => {
            const list = snapshot.docs.map(doc => doc.data() as SurveyRequest);
            setSurveyRequests(list);
            setFirebaseStatus('connected');
          }, (err) => {
            console.error("Firestore survey_requests sync failed:", err);
            setFirebaseStatus('error');
            setFirebaseError(err.message || String(err));
          })
        ];
        activeUnsubscribes = unsubscribes;
      } catch (err: any) {
        console.error("Failed to setup Firestore listeners:", err);
        setFirebaseStatus('error');
        setFirebaseError(err.message || String(err));
      }
    };

    setupListeners();

    return () => {
      activeUnsubscribes.forEach(unsub => unsub());
    };
  }, [retryTrigger]);

  // Automatic Cloud Migration on first load
  useEffect(() => {
    if (!isFirebaseEnabled || !db) return;

    const isMigrated = localStorage.getItem('ks_firebase_migrated') === 'true';
    if (isMigrated) return;

    const migrateAll = async () => {
      try {
        console.log("Starting automatic cloud data migration...");
        
        const uploadCollection = async (colName: string, items: any[]) => {
          for (const item of items) {
            if (item && item.id) {
              await setDoc(doc(db, colName, item.id), item);
            }
          }
        };

        const localMarketers = load<Marketer[]>('ks_marketers', SEED_MARKETERS);
        const localTelecallers = load<Telecaller[]>('ks_telecallers', SEED_TELECALLERS);
        const localCustomers = load<Customer[]>('ks_customers', SEED_CUSTOMERS);
        const localOnGrid = load<OnGridQuotation[]>('ks_ongrid_quotations', []);
        const localOffGrid = load<OffGridQuotation[]>('ks_offgrid_quotations', []);
        const localSWP = load<SolarWaterPumpQuotation[]>('ks_swp_quotations', []);
        const localSurveys = load<SurveyRequest[]>('ks_survey_requests', []);

        await uploadCollection('marketers', localMarketers);
        await uploadCollection('telecallers', localTelecallers);
        await uploadCollection('customers', localCustomers);
        await uploadCollection('ongrid_quotations', localOnGrid);
        await uploadCollection('offgrid_quotations', localOffGrid);
        await uploadCollection('swp_quotations', localSWP);
        await uploadCollection('survey_requests', localSurveys);

        localStorage.setItem('ks_firebase_migrated', 'true');
        console.log("Cloud migration completed successfully! All data synced to the cloud.");
      } catch (err) {
        console.error("Cloud migration failed:", err);
      }
    };

    migrateAll();
  }, []);

  // Marketer CRUD
  const addMarketer = (m: Omit<Marketer, 'id' | 'createdAt'>) => {
    const id = generateId('mkt');
    const newM: Marketer = { ...m, id, createdAt: new Date().toISOString() };
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'marketers', id), newM);
    } else {
      setMarketers(p => [...p, newM]);
    }
  };
  const updateMarketer = (id: string, u: Partial<Marketer>) => {
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'marketers', id), u, { merge: true });
    } else {
      setMarketers(p => p.map(m => m.id === id ? { ...m, ...u } : m));
    }
  };
  const removeMarketer = (id: string) => {
    if (isFirebaseEnabled && db) {
      deleteDoc(doc(db, 'marketers', id));
      customers.filter(c => c.marketerId === id).forEach(c => {
        deleteDoc(doc(db, 'customers', c.id));
      });
    } else {
      setMarketers(p => p.filter(m => m.id !== id));
      setCustomers(p => p.filter(c => c.marketerId !== id));
    }
  };

  // Telecaller CRUD
  const addTelecaller = (t: Omit<Telecaller, 'id' | 'createdAt'>) => {
    const id = generateId('tc');
    const newT: Telecaller = { ...t, id, createdAt: new Date().toISOString() };
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'telecallers', id), newT);
    } else {
      setTelecallers(p => [...p, newT]);
    }
  };
  const updateTelecaller = (id: string, u: Partial<Telecaller>) => {
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'telecallers', id), u, { merge: true });
    } else {
      setTelecallers(p => p.map(t => t.id === id ? { ...t, ...u } : t));
    }
  };
  const removeTelecaller = (id: string) => {
    if (isFirebaseEnabled && db) {
      deleteDoc(doc(db, 'telecallers', id));
    } else {
      setTelecallers(p => p.filter(t => t.id !== id));
    }
  };

  // Customer CRUD
  const addCustomer = (c: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => {
    const id = generateId('cust');
    const now = new Date().toISOString();
    const newC: Customer = { ...c, id, createdAt: now, updatedAt: now };
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'customers', id), newC);
    } else {
      setCustomers(p => [...p, newC]);
    }
  };
  const updateCustomer = (id: string, u: Partial<Customer>) => {
    const now = new Date().toISOString();
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'customers', id), { ...u, updatedAt: now }, { merge: true });
    } else {
      setCustomers(p => p.map(c => c.id === id ? { ...c, ...u, updatedAt: now } : c));
    }
  };
  const removeCustomer = (id: string) => {
    if (isFirebaseEnabled && db) {
      deleteDoc(doc(db, 'customers', id));
    } else {
      setCustomers(p => p.filter(c => c.id !== id));
    }
  };

  // On-Grid Quotation CRUD
  const addOnGridQuotation = (q: Omit<OnGridQuotation, 'id' | 'quotationNo' | 'createdAt' | 'updatedAt'>) => {
    const id = generateId('ogq');
    const now = new Date().toISOString();
    const newQ: OnGridQuotation = { ...q, id, quotationNo: generateQuotationNo(onGridQuotations), createdAt: now, updatedAt: now };
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'ongrid_quotations', id), newQ);
    } else {
      setOnGridQuotations(p => [...p, newQ]);
    }
  };
  const updateOnGridQuotation = (id: string, u: Partial<OnGridQuotation>) => {
    const now = new Date().toISOString();
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'ongrid_quotations', id), { ...u, updatedAt: now }, { merge: true });
    } else {
      setOnGridQuotations(p => p.map(q => q.id === id ? { ...q, ...u, updatedAt: now } : q));
    }
  };
  const removeOnGridQuotation = (id: string) => {
    if (isFirebaseEnabled && db) {
      deleteDoc(doc(db, 'ongrid_quotations', id));
    } else {
      setOnGridQuotations(p => p.filter(q => q.id !== id));
    }
  };

  // Off-Grid Quotation CRUD
  const addOffGridQuotation = (q: Omit<OffGridQuotation, 'id' | 'quotationNo' | 'createdAt' | 'updatedAt'>) => {
    const id = generateId('ofgq');
    const now = new Date().toISOString();
    const newQ: OffGridQuotation = { ...q, id, quotationNo: generateOffGridQuotationNo(offGridQuotations), createdAt: now, updatedAt: now };
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'offgrid_quotations', id), newQ);
    } else {
      setOffGridQuotations(p => [...p, newQ]);
    }
  };
  const updateOffGridQuotation = (id: string, u: Partial<OffGridQuotation>) => {
    const now = new Date().toISOString();
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'offgrid_quotations', id), { ...u, updatedAt: now }, { merge: true });
    } else {
      setOffGridQuotations(p => p.map(q => q.id === id ? { ...q, ...u, updatedAt: now } : q));
    }
  };
  const removeOffGridQuotation = (id: string) => {
    if (isFirebaseEnabled && db) {
      deleteDoc(doc(db, 'offgrid_quotations', id));
    } else {
      setOffGridQuotations(p => p.filter(q => q.id !== id));
    }
  };

  // Solar Water Pump Quotation CRUD
  const addSolarWaterPumpQuotation = (q: Omit<SolarWaterPumpQuotation, 'id' | 'quotationNo' | 'createdAt' | 'updatedAt'>) => {
    const id = generateId('swpq');
    const now = new Date().toISOString();
    const newQ: SolarWaterPumpQuotation = { ...q, id, quotationNo: generateSWPQuotationNo(solarWaterPumpQuotations), createdAt: now, updatedAt: now };
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'swp_quotations', id), newQ);
    } else {
      setSolarWaterPumpQuotations(p => [...p, newQ]);
    }
  };
  const updateSolarWaterPumpQuotation = (id: string, u: Partial<SolarWaterPumpQuotation>) => {
    const now = new Date().toISOString();
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'swp_quotations', id), { ...u, updatedAt: now }, { merge: true });
    } else {
      setSolarWaterPumpQuotations(p => p.map(q => q.id === id ? { ...q, ...u, updatedAt: now } : q));
    }
  };
  const removeSolarWaterPumpQuotation = (id: string) => {
    if (isFirebaseEnabled && db) {
      deleteDoc(doc(db, 'swp_quotations', id));
    } else {
      setSolarWaterPumpQuotations(p => p.filter(q => q.id !== id));
    }
  };

  // Survey Requests CRUD
  const addSurveyRequest = (s: Omit<SurveyRequest, 'id' | 'createdAt' | 'status'>) => {
    const id = generateId('srvy');
    const now = new Date().toISOString();
    const newS: SurveyRequest = { ...s, id, status: 'pending', createdAt: now };
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'survey_requests', id), newS);
    } else {
      setSurveyRequests(p => [...p, newS]);
    }
  };
  const removeSurveyRequest = (id: string) => {
    if (isFirebaseEnabled && db) {
      deleteDoc(doc(db, 'survey_requests', id));
    } else {
      setSurveyRequests(p => p.filter(s => s.id !== id));
    }
  };
  const updateSurveyStatus = (id: string, status: SurveyRequest['status']) => {
    if (isFirebaseEnabled && db) {
      setDoc(doc(db, 'survey_requests', id), { status }, { merge: true });
    } else {
      setSurveyRequests(p => p.map(s => s.id === id ? { ...s, status } : s));
    }
  };

  // Helpers
  const getMarketerById = (id: string) => marketers.find(m => m.id === id);
  const getCustomersByMarketer = (mid: string) => customers.filter(c => c.marketerId === mid);

  return (
    <AdminDataContext.Provider value={{
      marketers, telecallers, customers, onGridQuotations, offGridQuotations, solarWaterPumpQuotations,
      addMarketer, updateMarketer, removeMarketer,
      addTelecaller, updateTelecaller, removeTelecaller,
      addCustomer, updateCustomer, removeCustomer,
      addOnGridQuotation, updateOnGridQuotation, removeOnGridQuotation,
      addOffGridQuotation, updateOffGridQuotation, removeOffGridQuotation,
      addSolarWaterPumpQuotation, updateSolarWaterPumpQuotation, removeSolarWaterPumpQuotation,
      surveyRequests, addSurveyRequest, removeSurveyRequest, updateSurveyStatus,
      getMarketerById, getCustomersByMarketer,
      firebaseStatus, firebaseError, retryFirebaseConnection,
    }}>
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) throw new Error('useAdminData must be used inside AdminDataProvider');
  return ctx;
}
