#!/usr/bin/env node
/**
 * Update property_inventory.csv from PDF price list data (hasta 30 de marzo 2026).
 * Rules:
 *   - Vendido/Vendida/Venedido → Sold=Yes, Total_Price=''
 *   - Available (has price) → Sold=No, update Total_Price, recalculate Price_per_m2
 *   - Update m2 and Bedrooms if PDF differs from CSV
 *   - Preserve Featured column
 *   - Recalculate sq_ft = m2 * 10.764
 */

const fs = require('fs');
const path = require('path');

const CSV_PATH = path.join(__dirname, '../public/property_inventory.csv');

// ── PDF Data (authoritative source) ──────────────────────────────────────────
// Format: { [apartment]: { m2, bedrooms, price (null = sold), sold } }

const PDF_DATA = {};

function addUnit(apartment, m2, bedrooms, price) {
  const sold = price === null;
  PDF_DATA[apartment] = { m2, bedrooms, price: sold ? null : price, sold };
}

// Building J
addUnit('J-101', 50.68, 1, 207000);
addUnit('J-102', 44.03, 1, null);
addUnit('J-103', 44.03, 1, null);
addUnit('J-104', 44.03, 1, null);
addUnit('J-105', 45.22, 1, null);
addUnit('J-106', 45.22, 1, null);
addUnit('J-107', 44.03, 1, null);
addUnit('J-108', 44.03, 1, null);
addUnit('J-109', 44.03, 1, null);
addUnit('J-110', 50.68, 1, null);
addUnit('J-201', 50.68, 1, null);
addUnit('J-202', 44.03, 1, null);
addUnit('J-203', 44.03, 1, null);
addUnit('J-204', 44.03, 1, null);
addUnit('J-205', 45.22, 1, 179400);
addUnit('J-206', 45.22, 1, 179400);
addUnit('J-207', 44.03, 1, null);
addUnit('J-208', 44.03, 1, 179400);
addUnit('J-209', 44.03, 1, null);
addUnit('J-210', 50.68, 1, 207200);
addUnit('J-301', 50.68, 1, 217400);
addUnit('J-302', 44.03, 1, null);
addUnit('J-303', 44.03, 1, null);
addUnit('J-304', 44.03, 1, null);
addUnit('J-305', 45.22, 1, 182300);
addUnit('J-306', 45.22, 1, 182300);
addUnit('J-307', 44.03, 1, null);
addUnit('J-308', 44.03, 1, 182300);
addUnit('J-309', 44.03, 1, 182300);
addUnit('J-310', 50.68, 1, 217400);
addUnit('J-401', 92.36, 1, null);
addUnit('J-402', 88.06, 1, 279400);
addUnit('J-403', 88.06, 1, 279400);
addUnit('J-404', 88.06, 1, 279400);
addUnit('J-405', 90.44, 1, 279400);
addUnit('J-406', 90.44, 1, 279400);
addUnit('J-407', 88.06, 1, 279400);
addUnit('J-408', 88.06, 1, null);
addUnit('J-409', 88.06, 1, null);
addUnit('J-410', 92.36, 1, 325800);

// Building I
addUnit('I-101', 50.68, 1, null);
addUnit('I-102', 44.03, 1, null);
addUnit('I-103', 44.03, 1, null);
addUnit('I-104', 44.03, 1, null);
addUnit('I-105', 45.22, 1, null);
addUnit('I-106', 45.22, 1, null);
addUnit('I-107', 44.03, 1, null);
addUnit('I-108', 44.03, 1, null);
addUnit('I-109', 44.03, 1, null);
addUnit('I-110', 50.68, 1, null);
addUnit('I-201', 50.68, 1, 207200);
addUnit('I-202', 44.03, 1, 179400);
addUnit('I-203', 44.03, 1, 179400);
addUnit('I-204', 44.03, 1, null);
addUnit('I-205', 45.22, 1, 179400);
addUnit('I-206', 45.22, 1, 179400);
addUnit('I-207', 44.03, 1, 179400);
addUnit('I-208', 44.03, 1, 179400);
addUnit('I-209', 44.03, 1, 179400);
addUnit('I-210', 50.68, 1, 207200);
addUnit('I-301', 50.68, 1, 217400);
addUnit('I-302', 44.03, 1, 182300);
addUnit('I-303', 44.03, 1, 182300);
addUnit('I-304', 44.03, 1, 182300);
addUnit('I-305', 45.22, 1, 182300);
addUnit('I-306', 45.22, 1, 182300);
addUnit('I-307', 44.03, 1, 182300);
addUnit('I-308', 44.03, 1, 182300);
addUnit('I-309', 44.03, 1, 182300);
addUnit('I-310', 50.68, 1, 217400);
addUnit('I-401', 92.36, 1, null);
addUnit('I-402', 88.06, 1, 279400);
addUnit('I-403', 88.06, 1, 279400);
addUnit('I-404', 88.06, 1, 279400);
addUnit('I-405', 90.44, 1, 279400);
addUnit('I-406', 90.44, 1, 279400);
addUnit('I-407', 88.06, 1, 279400);
addUnit('I-408', 88.06, 1, 279400);
addUnit('I-409', 88.06, 1, 279400);
addUnit('I-410', 92.36, 1, 325800);

// Building H
addUnit('H-107', 86.88, 2, null);
addUnit('H-108', 86.88, 2, 291500);
addUnit('H-109', 86.88, 2, null);
addUnit('H-110', 86.88, 2, 291500);
addUnit('H-111', 86.88, 2, 293500);
addUnit('H-112', 86.88, 2, 291500);
addUnit('H-114', 86.88, 2, 291500);
addUnit('H-115', 86.88, 2, null);
addUnit('H-116', 87.88, 2, 291500);
addUnit('H-117', 87.88, 2, null);
addUnit('H-201', 114.30, 2, 419700);
addUnit('H-202', 114.30, 2, 417600);
addUnit('H-203', 86.88, 2, 300800);
addUnit('H-204', 86.88, 2, 298700);
addUnit('H-205', 86.88, 2, 300800);
addUnit('H-206', 86.88, 2, 298700);
addUnit('H-207', 86.88, 2, null);
addUnit('H-208', 86.88, 2, 298700);
addUnit('H-209', 86.88, 2, null);
addUnit('H-210', 86.88, 2, 298700);
addUnit('H-211', 86.88, 2, 300800);
addUnit('H-212', 86.88, 2, 298700);
addUnit('H-214', 86.88, 2, 298700);
addUnit('H-215', 86.88, 2, 300800);
addUnit('H-216', 87.88, 2, 303800);
addUnit('H-217', 87.88, 2, 305900);
addUnit('H-301', 114.30, 2, null);
addUnit('H-302', 114.30, 2, 438600);
addUnit('H-303', 86.88, 2, null);
addUnit('H-304', 86.88, 2, 305900);
addUnit('H-305', 86.88, 2, 308000);
addUnit('H-306', 86.88, 2, 305900);
addUnit('H-307', 86.88, 2, 308000);
addUnit('H-308', 86.88, 2, 305900);
addUnit('H-309', 86.88, 2, 308000);
addUnit('H-310', 86.88, 2, 305900);
addUnit('H-311', 86.88, 2, 308000);
addUnit('H-312', 86.88, 2, 305900);
addUnit('H-314', 86.88, 2, 305900);
addUnit('H-315', 86.88, 2, 308000);
addUnit('H-316', 87.88, 2, 310000);
addUnit('H-317', 87.88, 2, 312000);
addUnit('H-401', 231.17, 2, null);
addUnit('H-402', 231.17, 2, null);
addUnit('H-403', 176.87, 2, 481000);
addUnit('H-404', 176.87, 2, 478300);
addUnit('H-405', 176.87, 2, 475400);
addUnit('H-406', 176.87, 2, 472700);
addUnit('H-407', 176.87, 2, 469900);
addUnit('H-408', 176.87, 2, 467100);
addUnit('H-409', 176.87, 2, 464400);
addUnit('H-410', 176.87, 2, 461700);
addUnit('H-411', 176.87, 2, 459000);
addUnit('H-412', 176.87, 2, 456200);
addUnit('H-414', 176.87, 2, 453200);
addUnit('H-415', 176.87, 2, 450100);
addUnit('H-416', 179.72, 2, 452200);
addUnit('H-417', 179.72, 2, 454200);

// Building G — ALL VENDIDO (mark all CSV entries as sold, skip lobby/gym/bar)
// G floors 3-4 are in the CSV; floors 1-2 are not in CSV (skipped as non-residential in build script)
// All residential G units in CSV are already Sold=Yes, but we confirm here.
// The CSV contains: G-301..G-334 and G-401..G-434 (with lobby/gym/bar entries skipped)
// We generate them all as sold.
const G_FLOOR3_UNITS = [
  'G-301','G-302','G-303','G-304','G-305','G-306','G-307','G-308','G-309','G-310',
  'G-311','G-312','G-314','G-315','G-316','G-317',
  // G-318/319/320/321 = Gym-Spa, skip
  'G-319','G-320','G-321', // Note: 318 is Gym-Spa start, 319/320/321 might be included or not
  'G-322','G-323','G-324','G-325','G-326','G-327','G-328','G-329','G-330',
  'G-331','G-332','G-333','G-334'
];
// Actually, let's just mark all G units that appear in CSV as sold — we handle this by
// checking CSV rows rather than generating G entries here. We'll handle G in the main loop.

// Building F — ALL VENDIDO
const F_UNITS = [
  'F-101','F-102','F-103','F-104','F-105','F-106','F-107','F-108','F-109','F-110',
  'F-201','F-202','F-203','F-204','F-205','F-206','F-207','F-208','F-209','F-210',
  'F-301','F-302','F-303','F-304','F-305','F-306','F-307','F-308','F-309','F-310',
  'F-401','F-402','F-403','F-404','F-405','F-406','F-407','F-408','F-409','F-410'
];
// F units: preserve existing m2/bedrooms from CSV, just mark sold
// We don't add them to PDF_DATA with specific m2 — handle separately

// Building E
addUnit('E-101', 50.68, 1, 197100);
addUnit('E-102', 44.03, 1, 169500);
addUnit('E-103', 44.03, 1, 169500);
addUnit('E-104', 44.03, 1, 169500);
addUnit('E-105', 45.22, 1, null);
addUnit('E-106', 45.22, 1, null);
addUnit('E-107', 44.03, 1, 169500);
addUnit('E-108', 44.03, 1, 169500);
addUnit('E-109', 44.03, 1, 169500);
addUnit('E-110', 50.68, 1, 197100);
addUnit('E-201', 50.68, 1, 207000);
addUnit('E-202', 44.03, 1, 177500);
addUnit('E-203', 44.03, 1, 177500);
addUnit('E-204', 44.03, 1, 177500);
addUnit('E-205', 45.22, 1, 177500);
addUnit('E-206', 45.22, 1, 177500);
addUnit('E-207', 44.03, 1, 177500);
addUnit('E-208', 44.03, 1, 177500);
addUnit('E-209', 44.03, 1, 177500);
addUnit('E-210', 50.68, 1, 207000);
addUnit('E-301', 50.68, 1, 217400);
addUnit('E-302', 44.03, 1, 182300);
addUnit('E-303', 44.03, 1, 182300);
addUnit('E-304', 44.03, 1, 182300);
addUnit('E-305', 45.22, 1, 182300);
addUnit('E-306', 45.22, 1, 182300);
addUnit('E-307', 44.03, 1, 182300);
addUnit('E-308', 44.03, 1, 182300);
addUnit('E-309', 44.03, 1, 182300);
addUnit('E-310', 50.68, 1, 217400);
addUnit('E-401', 92.36, 1, 325800);
addUnit('E-402', 88.06, 1, 279400);
addUnit('E-403', 88.06, 1, 279400);
addUnit('E-404', 88.06, 1, 279400);
addUnit('E-405', 90.44, 1, 279400);
addUnit('E-406', 90.44, 1, 279400);
addUnit('E-407', 88.06, 1, 279400);
addUnit('E-408', 88.06, 1, 279400);
addUnit('E-409', 88.06, 1, 279400);
addUnit('E-410', 92.36, 1, 325800);

// Building D
addUnit('D-101', 50.68, 1, 197100);
addUnit('D-102', 44.03, 1, null);
addUnit('D-103', 44.03, 1, 169500);
addUnit('D-104', 44.03, 1, 169500);
addUnit('D-105', 45.22, 1, null);
addUnit('D-106', 45.22, 1, null);
addUnit('D-107', 44.03, 1, 169500);
addUnit('D-108', 44.03, 1, 169500);
addUnit('D-109', 44.03, 1, 169500);
addUnit('D-110', 50.68, 1, 197100);
addUnit('D-201', 50.68, 1, 207000);
addUnit('D-202', 44.03, 1, 177500);
addUnit('D-203', 44.03, 1, 177500);
addUnit('D-204', 44.03, 1, 177500);
addUnit('D-205', 45.22, 1, 177500);
addUnit('D-206', 45.22, 1, 177500);
addUnit('D-207', 44.03, 1, 177500);
addUnit('D-208', 44.03, 1, 177500);
addUnit('D-209', 44.03, 1, 177500);
addUnit('D-210', 50.68, 1, 207000);
addUnit('D-301', 50.68, 1, 217400);
addUnit('D-302', 44.03, 1, null);
addUnit('D-303', 44.03, 1, null);
addUnit('D-304', 44.03, 1, 182300);
addUnit('D-305', 45.22, 1, 182300);
addUnit('D-306', 45.22, 1, 182300);
addUnit('D-307', 44.03, 1, 182300);
addUnit('D-308', 44.03, 1, 182300);
addUnit('D-309', 44.03, 1, 182300);
addUnit('D-310', 50.68, 1, 217400);
addUnit('D-401', 92.36, 1, null);
addUnit('D-402', 88.06, 1, 279400);
addUnit('D-403', 88.06, 1, 279400);
addUnit('D-404', 88.06, 1, 279400);
addUnit('D-405', 90.44, 1, 279400);
addUnit('D-406', 90.44, 1, 279400);
addUnit('D-407', 88.06, 1, 279400);
addUnit('D-408', 88.06, 1, 279400);
addUnit('D-409', 88.06, 1, 279400);
addUnit('D-410', 92.36, 1, 325800);

// Building C
addUnit('C-101', 50.68, 1, null);
addUnit('C-102', 44.03, 1, null);
addUnit('C-103', 44.03, 1, null);
addUnit('C-104', 44.03, 1, null);
addUnit('C-105', 45.22, 1, null);
addUnit('C-106', 45.22, 1, null);
addUnit('C-107', 44.03, 1, null);
addUnit('C-108', 44.03, 1, null);
addUnit('C-109', 44.03, 1, null);
addUnit('C-110', 50.68, 1, 216900);
addUnit('C-201', 50.68, 1, null);
addUnit('C-202', 44.03, 1, 195200);
addUnit('C-203', 44.03, 1, 195200);
addUnit('C-204', 44.03, 1, null);
addUnit('C-205', 45.22, 1, 195200);
addUnit('C-206', 45.22, 1, null);
addUnit('C-207', 44.03, 1, null);
addUnit('C-208', 44.03, 1, null);
addUnit('C-209', 44.03, 1, null);
addUnit('C-210', 50.68, 1, 227700);
addUnit('C-301', 50.68, 1, 239000);
addUnit('C-302', 44.03, 1, null);
addUnit('C-303', 44.03, 1, 200400);
addUnit('C-304', 44.03, 1, 200400);
addUnit('C-305', 45.22, 1, 200400);
addUnit('C-306', 45.22, 1, null);
addUnit('C-307', 44.03, 1, null);
addUnit('C-308', 44.03, 1, null);
addUnit('C-309', 44.03, 1, null);
addUnit('C-310', 50.68, 1, 239000);
addUnit('C-401', 92.36, 1, null);
addUnit('C-402', 88.06, 1, null);
addUnit('C-403', 88.06, 1, 307400);
addUnit('C-404', 88.06, 1, 307400);
addUnit('C-405', 90.44, 1, 307400);
addUnit('C-406', 90.44, 1, 307400);
addUnit('C-407', 88.06, 1, 307400);
addUnit('C-408', 88.06, 1, 307400);
addUnit('C-409', 88.06, 1, 307400);
addUnit('C-410', 92.36, 1, null);

// Building B
addUnit('B-101', 113.63, 2, null);
addUnit('B-102', 86.88, 2, null);
addUnit('B-103', 86.88, 2, null);
addUnit('B-104', 87.88, 2, null);
addUnit('B-105', 87.88, 2, 452300);
addUnit('B-106', 86.88, 2, 425300);
addUnit('B-107', 86.88, 2, 405600);
addUnit('B-108', 86.88, 2, null);
addUnit('B-109', 86.88, 2, 367400);
addUnit('B-110', 87.88, 2, 354200);
addUnit('B-111', 87.88, 2, 337000);
addUnit('B-112', 86.88, 2, 317400);
addUnit('B-114', 86.88, 2, 302700);
addUnit('B-115', 113.63, 2, 379800);
addUnit('B-201', 226.62, 2, null);
addUnit('B-202', 86.88, 2, null);
addUnit('B-203', 86.88, 2, null);
addUnit('B-204', 87.88, 2, 497500);
addUnit('B-205', 87.88, 2, 475500);
addUnit('B-206', 86.88, 2, 447300);
addUnit('B-207', 86.88, 2, 426400);
addUnit('B-208', 86.88, 2, 406900);
addUnit('B-209', 86.88, 2, 386000);
addUnit('B-210', 87.88, 2, 371200);
addUnit('B-211', 87.88, 2, 354000);
addUnit('B-212', 86.88, 2, 333400);
addUnit('B-214', 86.88, 2, 318600);
addUnit('B-215', 113.63, 2, 400500);
addUnit('B-301', 226.62, 2, 1200900);
addUnit('B-302', 86.88, 2, null);
addUnit('B-303', 87.88, 2, null);
addUnit('B-304', 87.88, 2, 524500);
addUnit('B-305', 86.88, 2, 497600);
addUnit('B-306', 86.88, 2, 468100);
addUnit('B-307', 86.88, 2, 447300);
addUnit('B-308', 86.88, 2, 426400);
addUnit('B-309', 87.88, 2, null);
addUnit('B-310', 87.88, 2, 392100);
addUnit('B-311', 86.88, 2, 371300);
addUnit('B-312', 86.88, 2, 349600);
addUnit('B-314', 113.63, 2, 416600);
addUnit('B-401', 200.63, 2, 1223100);
addUnit('B-402', 179.72, 2, 897100);
addUnit('B-403', 179.72, 2, 865200);
addUnit('B-404', 176.87, 2, 823600);
addUnit('B-405', 176.87, 2, 775700);
addUnit('B-406', 176.87, 2, 737800);
addUnit('B-407', 176.87, 2, 703300);
addUnit('B-408', 179.72, 2, 669100);
addUnit('B-409', 179.72, 2, 645900);
addUnit('B-410', 176.87, 2, 615200);
addUnit('B-411', 176.87, 2, 578400);
addUnit('B-412', 200.63, 2, 686300);

// Building A
addUnit('A-101', 113.63, 2, null);
addUnit('A-102', 86.88, 2, null);
addUnit('A-103', 86.88, 2, 492600);
addUnit('A-104', 87.88, 2, 474300);
addUnit('A-105', 87.88, 2, 452300);
addUnit('A-106', 86.88, 2, 425300);
addUnit('A-107', 86.88, 2, 405600);
addUnit('A-108', 86.88, 2, 386000);
addUnit('A-109', 86.88, 2, 367400);
addUnit('A-110', 87.88, 2, 354200);
addUnit('A-111', 87.88, 2, 337000);
addUnit('A-112', 86.88, 2, 317400);
addUnit('A-114', 86.88, 2, null);
addUnit('A-115', 113.63, 2, 379800);
addUnit('A-201', 226.62, 2, null);
addUnit('A-202', 86.88, 2, null);
addUnit('A-203', 86.88, 2, 517200);
addUnit('A-204', 87.88, 2, 497500);
addUnit('A-205', 87.88, 2, 475500);
addUnit('A-206', 86.88, 2, 447300);
addUnit('A-207', 86.88, 2, 426400);
addUnit('A-208', 86.88, 2, 406900);
addUnit('A-209', 86.88, 2, 386000);
addUnit('A-210', 87.88, 2, 371200);
addUnit('A-211', 87.88, 2, 354000);
addUnit('A-212', 86.88, 2, 333400);
addUnit('A-214', 86.88, 2, null);
addUnit('A-215', 113.63, 2, 400500);
addUnit('A-301', 226.62, 2, 1200900);
addUnit('A-302', 86.88, 2, 569900);
addUnit('A-303', 87.88, 2, null);
addUnit('A-304', 87.88, 2, 524500);
addUnit('A-305', 86.88, 2, 497600);
addUnit('A-306', 86.88, 2, 468100);
addUnit('A-307', 86.88, 2, 447300);
addUnit('A-308', 86.88, 2, 426400);
addUnit('A-309', 87.88, 2, 409200);
addUnit('A-310', 87.88, 2, 392100);
addUnit('A-311', 86.88, 2, 371300);
addUnit('A-312', 86.88, 2, 349600);
addUnit('A-314', 113.63, 2, 416600);
addUnit('A-401', 200.63, 2, 1223100);
addUnit('A-402', 179.72, 2, 897100);
addUnit('A-403', 179.72, 2, 865200);
addUnit('A-404', 176.87, 2, 823600);
addUnit('A-405', 176.87, 2, 775700);
addUnit('A-406', 176.87, 2, 737800);
addUnit('A-407', 176.87, 2, 703300);
addUnit('A-408', 179.72, 2, 669100);
addUnit('A-409', 179.72, 2, 645900);
addUnit('A-410', 176.87, 2, 615200);
addUnit('A-411', 176.87, 2, 578400);
addUnit('A-412', 200.63, 2, 686300);

// ── Main update logic ─────────────────────────────────────────────────────────

const csvContent = fs.readFileSync(CSV_PATH, 'utf-8');
const lines = csvContent.trim().split('\n');
const header = lines[0];
const rows = lines.slice(1);

const stats = {
  newlySold: [],
  newlyAvailable: [],
  priceChanged: [],
  m2Changed: [],
  bedroomsChanged: [],
  noChange: 0,
  notInPDF: [],
};

const updatedRows = rows.map(line => {
  const fields = line.split(',');
  const [bloque, apartment, m2Str, sqFtStr, bedroomsStr, pricePerM2Str, totalPriceStr, soldStr, floorStr, featuredStr] = fields;

  const pdfUnit = PDF_DATA[apartment];

  // Units not in PDF data (G and F buildings are handled specially)
  const isGBuilding = bloque === 'G';
  const isFBuilding = bloque === 'F';

  let newM2 = parseFloat(m2Str);
  let newBedrooms = parseFloat(bedroomsStr);
  let newSold = soldStr;
  let newTotalPrice = totalPriceStr;
  let newPricePerM2 = pricePerM2Str;
  let newSqFt = sqFtStr;

  if (isGBuilding) {
    // All G units in CSV are already sold — confirm they stay sold
    if (soldStr !== 'Yes') {
      stats.newlySold.push(apartment);
    } else {
      stats.noChange++;
    }
    return [bloque, apartment, m2Str, sqFtStr, bedroomsStr, pricePerM2Str, '', 'Yes', floorStr, featuredStr].join(',');
  }

  if (isFBuilding) {
    // All F units are sold — confirm they stay sold
    if (soldStr !== 'Yes') {
      stats.newlySold.push(apartment);
    } else {
      stats.noChange++;
    }
    return [bloque, apartment, m2Str, sqFtStr, bedroomsStr, pricePerM2Str, '', 'Yes', floorStr, featuredStr].join(',');
  }

  if (!pdfUnit) {
    stats.notInPDF.push(apartment);
    return line; // preserve unchanged
  }

  const oldSold = soldStr === 'Yes';
  const oldPrice = totalPriceStr ? parseFloat(totalPriceStr) : null;
  const oldM2 = parseFloat(m2Str);
  const oldBedrooms = parseFloat(bedroomsStr);

  // Update m2 if changed
  if (Math.abs(pdfUnit.m2 - oldM2) > 0.001) {
    stats.m2Changed.push(`${apartment}: ${oldM2} → ${pdfUnit.m2}`);
    newM2 = pdfUnit.m2;
    newSqFt = (pdfUnit.m2 * 10.764).toFixed(2);
  }

  // Update bedrooms if changed
  if (pdfUnit.bedrooms !== oldBedrooms) {
    stats.bedroomsChanged.push(`${apartment}: ${oldBedrooms} → ${pdfUnit.bedrooms}`);
    newBedrooms = pdfUnit.bedrooms;
  }

  if (pdfUnit.sold) {
    // Unit is sold
    newSold = 'Yes';
    newTotalPrice = '';
    newPricePerM2 = pricePerM2Str; // preserve old price_per_m2 for sold units

    if (!oldSold) {
      stats.newlySold.push(apartment);
    } else {
      stats.noChange++;
    }
  } else {
    // Unit is available
    newSold = 'No';
    newTotalPrice = pdfUnit.price.toString();
    newPricePerM2 = (pdfUnit.price / newM2).toFixed(2);

    if (oldSold) {
      stats.newlyAvailable.push(`${apartment}: $${pdfUnit.price.toLocaleString()}`);
    } else if (oldPrice !== pdfUnit.price) {
      stats.priceChanged.push(`${apartment}: $${oldPrice ? oldPrice.toLocaleString() : 'N/A'} → $${pdfUnit.price.toLocaleString()}`);
    } else {
      stats.noChange++;
    }
  }

  return [bloque, apartment, newM2, newSqFt, newBedrooms, newPricePerM2, newTotalPrice, newSold, floorStr, featuredStr].join(',');
});

// Write updated CSV
const updatedContent = [header, ...updatedRows].join('\n') + '\n';
fs.writeFileSync(CSV_PATH, updatedContent, 'utf-8');

// ── Print Summary ─────────────────────────────────────────────────────────────

console.log('\n════════════════════════════════════════════════════════════');
console.log('  INVENTORY UPDATE SUMMARY — hasta 30 de marzo 2026');
console.log('════════════════════════════════════════════════════════════\n');

console.log(`Newly SOLD (${stats.newlySold.length} units):`);
if (stats.newlySold.length > 0) {
  stats.newlySold.forEach(u => console.log(`  - ${u}`));
} else {
  console.log('  (none)');
}

console.log(`\nNewly AVAILABLE / status changed (${stats.newlyAvailable.length} units):`);
if (stats.newlyAvailable.length > 0) {
  stats.newlyAvailable.forEach(u => console.log(`  + ${u}`));
} else {
  console.log('  (none)');
}

console.log(`\nPrice CHANGED (${stats.priceChanged.length} units):`);
if (stats.priceChanged.length > 0) {
  stats.priceChanged.forEach(u => console.log(`  ~ ${u}`));
} else {
  console.log('  (none)');
}

if (stats.m2Changed.length > 0) {
  console.log(`\nm2 UPDATED (${stats.m2Changed.length} units):`);
  stats.m2Changed.forEach(u => console.log(`  * ${u}`));
}

if (stats.bedroomsChanged.length > 0) {
  console.log(`\nBedrooms UPDATED (${stats.bedroomsChanged.length} units):`);
  stats.bedroomsChanged.forEach(u => console.log(`  * ${u}`));
}

if (stats.notInPDF.length > 0) {
  console.log(`\nNot in PDF data (preserved as-is, ${stats.notInPDF.length} units):`);
  stats.notInPDF.forEach(u => console.log(`  ? ${u}`));
}

console.log(`\nUnchanged: ${stats.noChange} units`);

// Final tally from updated CSV
const finalLines = updatedContent.trim().split('\n').slice(1);
let totalAvailable = 0;
let totalSold = 0;
let minPrice = Infinity;
let maxPrice = 0;

finalLines.forEach(line => {
  const cols = line.split(',');
  const sold = cols[7];
  const price = cols[6] ? parseFloat(cols[6]) : null;

  if (sold === 'Yes') {
    totalSold++;
  } else {
    totalAvailable++;
    if (price) {
      if (price < minPrice) minPrice = price;
      if (price > maxPrice) maxPrice = price;
    }
  }
});

console.log('\n────────────────────────────────────────────────────────────');
console.log('  FINAL TOTALS');
console.log('────────────────────────────────────────────────────────────');
console.log(`  Total units in CSV : ${finalLines.length}`);
console.log(`  Available          : ${totalAvailable}`);
console.log(`  Sold/Reserved      : ${totalSold}`);
console.log(`  Price range        : $${minPrice.toLocaleString()} – $${maxPrice.toLocaleString()} USD`);
console.log('════════════════════════════════════════════════════════════\n');
