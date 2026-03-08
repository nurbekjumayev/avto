// ============================================
// FLEET MANAGEMENT SYSTEM — MOCK DATA
// ============================================

const MOCK = {
  // ---- USERS ----
  users: [
    { id: 1, name: 'Aziz Karimov', email: 'admin@fleet.uz', role: 'admin', avatar: 'AK', password: 'admin' },
    { id: 2, name: 'Jasur Toshmatov', email: 'manager@fleet.uz', role: 'manager', avatar: 'JT', password: 'manager' },
    { id: 3, name: 'Dilshod Rahimov', email: 'dispatcher@fleet.uz', role: 'dispatcher', avatar: 'DR', password: 'dispatcher' },
    { id: 4, name: 'Bobur Aliyev', email: 'driver1@fleet.uz', role: 'driver', avatar: 'BA', password: 'driver' },
    { id: 5, name: 'Sardor Umarov', email: 'viewer@fleet.uz', role: 'viewer', avatar: 'SU', password: 'viewer' },
  ],

  // Role permissions
  permissions: {
    admin: ['boshqaruv paneli', 'fleet', 'drivers', 'trips', 'monitoring', 'fuel', 'maintenance', 'reports', 'users', 'notifications', 'audit'],
    manager: ['dashboard', 'fleet', 'drivers', 'trips', 'monitoring', 'fuel', 'maintenance', 'reports', 'notifications'],
    dispatcher: ['dashboard', 'trips', 'monitoring', 'notifications'],
    driver: ['dashboard', 'trips', 'notifications'],
    viewer: ['dashboard', 'reports'],
  },

  // ---- VEHICLES ----
  vehicles: [
    { id: 'V-001', brand: 'Toyota', model: 'Hilux', plate: '01A123BA', vin: 'JTFHX02P600012345', year: 2022, fuelType: 'Diesel', fuelStandard: 8.5, mileage: 45230, insuranceExpiry: '2026-08-15', inspectionDate: '2026-05-20', driverId: 4, status: 'Active', lat: 41.3111, lng: 69.2797 },
    { id: 'V-002', brand: 'Chevrolet', model: 'Cobalt', plate: '01B456CA', vin: 'KL1TD56E57B123456', year: 2021, fuelType: 'Gasoline', fuelStandard: 7.2, mileage: 62100, insuranceExpiry: '2026-04-10', inspectionDate: '2026-06-12', driverId: null, status: 'Inactive', lat: 41.2995, lng: 69.2401 },
    { id: 'V-003', brand: 'Isuzu', model: 'NQR', plate: '01C789DA', vin: 'JAANQR75HZ7654321', year: 2020, fuelType: 'Diesel', fuelStandard: 14.0, mileage: 98450, insuranceExpiry: '2026-03-25', inspectionDate: '2026-04-30', driverId: null, status: 'Maintenance', lat: 41.3275, lng: 69.2284 },
    { id: 'V-004', brand: 'Mercedes-Benz', model: 'Sprinter', plate: '01D012EA', vin: 'WDB9066331S987654', year: 2023, fuelType: 'Diesel', fuelStandard: 10.5, mileage: 22800, insuranceExpiry: '2027-01-20', inspectionDate: '2026-09-15', driverId: null, status: 'Active', lat: 41.3382, lng: 69.3346 },
    { id: 'V-005', brand: 'Chevrolet', model: 'Damas', plate: '01E345FA', vin: 'XWB3K32CDBA654321', year: 2019, fuelType: 'Gasoline', fuelStandard: 9.0, mileage: 112300, insuranceExpiry: '2026-06-30', inspectionDate: '2026-07-22', driverId: null, status: 'Active', lat: 41.2856, lng: 69.2031 },
    { id: 'V-006', brand: 'MAN', model: 'TGS', plate: '01F678GA', vin: 'WMAN08ZZ2CW456789', year: 2021, fuelType: 'Diesel', fuelStandard: 28.0, mileage: 78900, insuranceExpiry: '2026-11-10', inspectionDate: '2026-08-05', driverId: null, status: 'Active', lat: 41.3110, lng: 69.2790 },
    { id: 'V-007', brand: 'Toyota', model: 'Camry', plate: '01G901HA', vin: 'JTDBR32E860234567', year: 2023, fuelType: 'Gasoline', fuelStandard: 6.8, mileage: 15600, insuranceExpiry: '2027-03-15', inspectionDate: '2026-12-20', driverId: null, status: 'Active', lat: 41.3200, lng: 69.2500 },
    { id: 'V-008', brand: 'Chevrolet', model: 'Tracker', plate: '01H234JA', vin: 'KL1YJ26E99B345678', year: 2024, fuelType: 'Gasoline', fuelStandard: 7.8, mileage: 8900, insuranceExpiry: '2027-06-01', inspectionDate: '2027-02-15', driverId: null, status: 'Active', lat: 41.2950, lng: 69.2700 },
    { id: 'V-009', brand: 'Hyundai', model: 'Accent', plate: '01J567KA', vin: 'KMHDN46D94U567890', year: 2022, fuelType: 'Gasoline', fuelStandard: 6.5, mileage: 38200, insuranceExpiry: '2026-09-20', inspectionDate: '2026-07-10', driverId: null, status: 'Active', lat: 41.3050, lng: 69.2600 },
    { id: 'V-010', brand: 'GAZ', model: 'GAZelle Next', plate: '01K890LA', vin: 'X96A21R32M2890123', year: 2020, fuelType: 'Diesel', fuelStandard: 12.0, mileage: 134500, insuranceExpiry: '2026-05-15', inspectionDate: '2026-03-28', driverId: null, status: 'Maintenance', lat: 41.3180, lng: 69.2420 },
  ],

  // ---- DRIVERS ----
  drivers: [
    { id: 1, name: 'Bobur Aliyev', passport: 'AA1234567', license: 'DL-001234', category: 'B, C', licenseExpiry: '2028-05-15', phone: '+998901234567', employment: '2020-03-15', vehicleId: 'V-001', performance: 92, violations: 1, totalTrips: 156, totalDistance: 28400 },
    { id: 2, name: 'Akmal Qodirov', passport: 'AB2345678', license: 'DL-002345', category: 'B, C, D', licenseExpiry: '2027-08-20', phone: '+998902345678', employment: '2019-07-10', vehicleId: 'V-004', performance: 88, violations: 3, totalTrips: 203, totalDistance: 45200 },
    { id: 3, name: 'Sherzod Ibragimov', passport: 'AC3456789', license: 'DL-003456', category: 'B', licenseExpiry: '2026-12-01', phone: '+998903456789', employment: '2021-01-20', vehicleId: 'V-005', performance: 95, violations: 0, totalTrips: 98, totalDistance: 15600 },
    { id: 4, name: 'Farhod Nazarov', passport: 'AD4567890', license: 'DL-004567', category: 'B, C, E', licenseExpiry: '2027-03-30', phone: '+998904567890', employment: '2018-11-05', vehicleId: 'V-006', performance: 78, violations: 5, totalTrips: 312, totalDistance: 89400 },
    { id: 5, name: 'Otabek Yusupov', passport: 'AE5678901', license: 'DL-005678', category: 'B, C', licenseExpiry: '2028-01-15', phone: '+998905678901', employment: '2022-06-01', vehicleId: 'V-007', performance: 91, violations: 1, totalTrips: 67, totalDistance: 12500 },
    { id: 6, name: 'Ulugbek Kamalov', passport: 'AF6789012', license: 'DL-006789', category: 'B', licenseExpiry: '2026-06-20', phone: '+998906789012', employment: '2021-09-10', vehicleId: 'V-008', performance: 85, violations: 2, totalTrips: 142, totalDistance: 21300 },
    { id: 7, name: 'Jamshid Rakhimov', passport: 'AG7890123', license: 'DL-007890', category: 'B, C, D', licenseExpiry: '2027-11-05', phone: '+998907890123', employment: '2019-04-22', vehicleId: 'V-009', performance: 82, violations: 4, totalTrips: 245, totalDistance: 56800 },
    { id: 8, name: 'Nodir Sultanov', passport: 'AH8901234', license: 'DL-008901', category: 'B, C', licenseExpiry: '2028-07-20', phone: '+998908901234', employment: '2023-02-14', vehicleId: null, performance: 90, violations: 0, totalTrips: 34, totalDistance: 6200 },
  ],

  // ---- TRIPS ----
  trips: [
    { id: 'T-001', vehicleId: 'V-001', driverId: 1, from: 'Tashkent HQ', to: 'Samarkand Office', purpose: 'Document Delivery', status: 'Completed', startTime: '2026-03-07T08:00', endTime: '2026-03-07T13:30', odometerStart: 44900, odometerEnd: 45230, fuelIssued: 30, fuelConsumed: 28.1 },
    { id: 'T-002', vehicleId: 'V-004', driverId: 2, from: 'Tashkent HQ', to: 'Bukhara Branch', purpose: 'Equipment Transport', status: 'In Progress', startTime: '2026-03-08T06:00', endTime: null, odometerStart: 22500, odometerEnd: null, fuelIssued: 60, fuelConsumed: null },
    { id: 'T-003', vehicleId: 'V-005', driverId: 3, from: 'Warehouse A', to: 'Client Site B', purpose: 'Goods Delivery', status: 'Approved', startTime: null, endTime: null, odometerStart: null, odometerEnd: null, fuelIssued: 15, fuelConsumed: null },
    { id: 'T-004', vehicleId: 'V-007', driverId: 5, from: 'Tashkent HQ', to: 'Fergana Office', purpose: 'Staff Transport', status: 'Requested', startTime: null, endTime: null, odometerStart: null, odometerEnd: null, fuelIssued: null, fuelConsumed: null },
    { id: 'T-005', vehicleId: 'V-006', driverId: 4, from: 'Tashkent HQ', to: 'Namangan Depot', purpose: 'Cargo Delivery', status: 'Completed', startTime: '2026-03-06T07:00', endTime: '2026-03-06T17:45', odometerStart: 78200, odometerEnd: 78900, fuelIssued: 100, fuelConsumed: 196.0 },
    { id: 'T-006', vehicleId: 'V-009', driverId: 7, from: 'Office C', to: 'Airport', purpose: 'VIP Transfer', status: 'Completed', startTime: '2026-03-05T14:00', endTime: '2026-03-05T15:30', odometerStart: 37800, odometerEnd: 38200, fuelIssued: 10, fuelConsumed: 8.5 },
    { id: 'T-007', vehicleId: 'V-008', driverId: 6, from: 'Tashkent HQ', to: 'Chirchiq', purpose: 'Inspection Visit', status: 'Requested', startTime: null, endTime: null, odometerStart: null, odometerEnd: null, fuelIssued: null, fuelConsumed: null },
    { id: 'T-008', vehicleId: 'V-001', driverId: 1, from: 'Samarkand Office', to: 'Tashkent HQ', purpose: 'Return Trip', status: 'Completed', startTime: '2026-03-07T14:30', endTime: '2026-03-07T19:00', odometerStart: 45230, odometerEnd: 45560, fuelIssued: 30, fuelConsumed: 27.5 },
  ],

  // ---- FUEL LOGS ----
  fuelLogs: [
    { id: 'F-001', vehicleId: 'V-001', driverId: 1, date: '2026-03-07', liters: 30, cost: 420000, station: 'UzGasOil #12', odometer: 44900, type: 'Diesel' },
    { id: 'F-002', vehicleId: 'V-004', driverId: 2, date: '2026-03-08', liters: 60, cost: 840000, station: 'UzGasOil #5', odometer: 22500, type: 'Diesel' },
    { id: 'F-003', vehicleId: 'V-005', driverId: 3, date: '2026-03-06', liters: 15, cost: 195000, station: 'Lukoil #8', odometer: 112100, type: 'Gasoline' },
    { id: 'F-004', vehicleId: 'V-006', driverId: 4, date: '2026-03-06', liters: 100, cost: 1400000, station: 'UzGasOil #3', odometer: 78200, type: 'Diesel' },
    { id: 'F-005', vehicleId: 'V-007', driverId: 5, date: '2026-03-05', liters: 40, cost: 520000, station: 'Lukoil #15', odometer: 15200, type: 'Gasoline' },
    { id: 'F-006', vehicleId: 'V-009', driverId: 7, date: '2026-03-05', liters: 35, cost: 455000, station: 'UzGasOil #7', odometer: 37500, type: 'Gasoline' },
    { id: 'F-007', vehicleId: 'V-001', driverId: 1, date: '2026-03-01', liters: 35, cost: 490000, station: 'UzGasOil #12', odometer: 44500, type: 'Diesel' },
    { id: 'F-008', vehicleId: 'V-003', driverId: null, date: '2026-02-28', liters: 80, cost: 1120000, station: 'UzGasOil #1', odometer: 98000, type: 'Diesel' },
    { id: 'F-009', vehicleId: 'V-002', driverId: null, date: '2026-02-25', liters: 25, cost: 325000, station: 'Lukoil #3', odometer: 61800, type: 'Gasoline' },
    { id: 'F-010', vehicleId: 'V-008', driverId: 6, date: '2026-03-04', liters: 30, cost: 390000, station: 'Lukoil #22', odometer: 8600, type: 'Gasoline' },
    { id: 'F-011', vehicleId: 'V-010', driverId: null, date: '2026-02-20', liters: 50, cost: 700000, station: 'UzGasOil #9', odometer: 134000, type: 'Diesel' },
  ],

  // ---- MAINTENANCE ----
  maintenance: [
    { id: 'M-001', vehicleId: 'V-003', type: 'Engine Repair', description: 'Engine overheating fix', date: '2026-03-05', nextDate: '2026-06-05', cost: 3500000, status: 'In Progress', mechanic: 'AutoServis Pro' },
    { id: 'M-002', vehicleId: 'V-010', type: 'Oil Change', description: 'Regular oil change 10,000 km', date: '2026-03-02', nextDate: '2026-05-02', cost: 450000, status: 'Completed', mechanic: 'AutoServis Pro' },
    { id: 'M-003', vehicleId: 'V-001', type: 'Tire Replacement', description: 'All 4 tires replaced', date: '2026-02-15', nextDate: '2027-02-15', cost: 2800000, status: 'Completed', mechanic: 'Tire Center' },
    { id: 'M-004', vehicleId: 'V-006', type: 'Brake Service', description: 'Brake pads and fluid change', date: '2026-02-20', nextDate: '2026-08-20', cost: 1200000, status: 'Completed', mechanic: 'AutoServis Pro' },
    { id: 'M-005', vehicleId: 'V-004', type: 'Oil Change', description: 'Regular oil change', date: '2026-03-10', nextDate: '2026-05-10', cost: 380000, status: 'Scheduled', mechanic: 'Quick Lube' },
    { id: 'M-006', vehicleId: 'V-002', type: 'Battery Replacement', description: 'Battery dead, replaced with new', date: '2026-02-28', nextDate: '2028-02-28', cost: 650000, status: 'Completed', mechanic: 'AutoElektrik' },
    { id: 'M-007', vehicleId: 'V-007', type: 'AC Service', description: 'Air conditioning regas and service', date: '2026-04-01', nextDate: '2027-04-01', cost: 800000, status: 'Scheduled', mechanic: 'CoolAir Service' },
    { id: 'M-008', vehicleId: 'V-005', type: 'Transmission Service', description: 'Transmission fluid change', date: '2026-03-15', nextDate: '2026-09-15', cost: 950000, status: 'Scheduled', mechanic: 'AutoServis Pro' },
  ],

  // ---- NOTIFICATIONS ----
  notifications: [
    { id: 1, type: 'maintenance', title: 'Oil Change Due', desc: 'Vehicle V-004 oil change scheduled for March 10', time: '2 hours ago', read: false },
    { id: 2, type: 'alert', title: 'Insurance Expiring', desc: 'Vehicle V-003 insurance expires on March 25', time: '3 hours ago', read: false },
    { id: 3, type: 'info', title: 'Trip Requested', desc: 'Driver Otabek Yusupov requested a trip to Fergana', time: '4 hours ago', read: false },
    { id: 4, type: 'alert', title: 'License Expiring', desc: 'Driver Ulugbek Kamalov license expires June 20', time: '5 hours ago', read: true },
    { id: 5, type: 'success', title: 'Trip Completed', desc: 'Trip T-001 Tashkent → Samarkand completed successfully', time: '6 hours ago', read: true },
    { id: 6, type: 'maintenance', title: 'Service Reminder', desc: 'Vehicle V-010 scheduled brake inspection', time: '1 day ago', read: true },
    { id: 7, type: 'alert', title: 'Fuel Anomaly', desc: 'Vehicle V-006 fuel consumption 40% above standard', time: '1 day ago', read: false },
    { id: 8, type: 'info', title: 'New Driver Added', desc: 'Nodir Sultanov has been registered as a new driver', time: '2 days ago', read: true },
  ],

  // ---- AUDIT LOG ----
  auditLog: [
    { id: 1, user: 'Aziz Karimov', action: 'CREATE', target: 'Vehicle V-008', time: '2026-03-08T06:20:00' },
    { id: 2, user: 'Jasur Toshmatov', action: 'UPDATE', target: 'Trip T-002 status → In Progress', time: '2026-03-08T06:00:00' },
    { id: 3, user: 'Dilshod Rahimov', action: 'UPDATE', target: 'Trip T-003 approved', time: '2026-03-07T16:30:00' },
    { id: 4, user: 'Bobur Aliyev', action: 'CREATE', target: 'Trip T-004 requested', time: '2026-03-07T15:00:00' },
    { id: 5, user: 'Aziz Karimov', action: 'UPDATE', target: 'Vehicle V-003 → Maintenance', time: '2026-03-07T10:00:00' },
    { id: 6, user: 'Jasur Toshmatov', action: 'CREATE', target: 'Fuel Log F-004', time: '2026-03-06T07:00:00' },
    { id: 7, user: 'Aziz Karimov', action: 'LOGIN', target: 'System Login', time: '2026-03-08T05:45:00' },
    { id: 8, user: 'Aziz Karimov', action: 'DELETE', target: 'Removed old fuel record', time: '2026-03-05T14:20:00' },
  ],

  // ---- CHART DATA ----
  monthlyFuel: [
    { month: 'Sep', value: 2800 }, { month: 'Oct', value: 3200 }, { month: 'Nov', value: 2950 },
    { month: 'Dec', value: 3400 }, { month: 'Jan', value: 3100 }, { month: 'Feb', value: 2900 },
    { month: 'Mar', value: 1200 },
  ],

  monthlyMaintenance: [
    { month: 'Sep', value: 4200000 }, { month: 'Oct', value: 2800000 }, { month: 'Nov', value: 5100000 },
    { month: 'Dec', value: 3600000 }, { month: 'Jan', value: 4800000 }, { month: 'Feb', value: 6430000 },
    { month: 'Mar', value: 3880000 },
  ],

  vehicleUtilization: [
    { label: 'Active', value: 7, color: '#10b981' },
    { label: 'Inactive', value: 1, color: '#94a3b8' },
    { label: 'Maintenance', value: 2, color: '#f59e0b' },
  ],

  driverPerformance: [
    { name: 'Bobur A.', score: 92 }, { name: 'Akmal Q.', score: 88 },
    { name: 'Sherzod I.', score: 95 }, { name: 'Farhod N.', score: 78 },
    { name: 'Otabek Y.', score: 91 }, { name: 'Ulugbek K.', score: 85 },
    { name: 'Jamshid R.', score: 82 }, { name: 'Nodir S.', score: 90 },
  ],
};
