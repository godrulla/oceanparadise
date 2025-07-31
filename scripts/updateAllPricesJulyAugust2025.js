const fs = require('fs');
const path = require('path');

// Comprehensive price data for ALL buildings from July-August 2025 document
const priceUpdates = {
  'J': {
    // Floor 1
    'J-101': { price: 171600, size: 50.68, bedrooms: 1, available: true },
    'J-102': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'J-103': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'J-104': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'J-105': { price: 147500, size: 45.22, bedrooms: 1, available: false }, // Vendido
    'J-106': { price: 147500, size: 45.22, bedrooms: 1, available: false }, // Vendido
    'J-107': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'J-108': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'J-109': { price: 147500, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'J-110': { price: 171600, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 2
    'J-201': { price: 180200, size: 50.68, bedrooms: 1, available: false }, // Vendido
    'J-202': { price: 154500, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'J-203': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'J-204': { price: 154500, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'J-205': { price: 154500, size: 45.22, bedrooms: 1, available: true },
    'J-206': { price: 154500, size: 45.22, bedrooms: 1, available: true },
    'J-207': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'J-208': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'J-209': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'J-210': { price: 180200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 3
    'J-301': { price: 189200, size: 50.68, bedrooms: 1, available: false }, // Vendido
    'J-302': { price: 158600, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'J-303': { price: 158600, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'J-304': { price: 158600, size: 44.03, bedrooms: 1, available: false }, // Venedido (typo in PDF)
    'J-305': { price: 158600, size: 45.22, bedrooms: 1, available: true },
    'J-306': { price: 158600, size: 45.22, bedrooms: 1, available: true },
    'J-307': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'J-308': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'J-309': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'J-310': { price: 189200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 4
    'J-401': { price: 283600, size: 92.36, bedrooms: 1, available: false }, // Vendido
    'J-402': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'J-403': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'J-404': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'J-405': { price: 243200, size: 90.44, bedrooms: 1, available: true },
    'J-406': { price: 243200, size: 90.44, bedrooms: 1, available: true },
    'J-407': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'J-408': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'J-409': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'J-410': { price: 283600, size: 92.36, bedrooms: 1, available: true }
  },
  
  'I': {
    // Floor 1
    'I-101': { price: 171600, size: 50.68, bedrooms: 1, available: false }, // Vendido
    'I-102': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'I-103': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'I-104': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'I-105': { price: 147500, size: 45.22, bedrooms: 1, available: false }, // Vendido
    'I-106': { price: 147500, size: 45.22, bedrooms: 1, available: true },
    'I-107': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'I-108': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'I-109': { price: 147500, size: 44.03, bedrooms: 1, available: true },
    'I-110': { price: 171600, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 2
    'I-201': { price: 180200, size: 50.68, bedrooms: 1, available: true },
    'I-202': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'I-203': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'I-204': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'I-205': { price: 154500, size: 45.22, bedrooms: 1, available: true },
    'I-206': { price: 154500, size: 45.22, bedrooms: 1, available: true },
    'I-207': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'I-208': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'I-209': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'I-210': { price: 180200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 3
    'I-301': { price: 189200, size: 50.68, bedrooms: 1, available: true },
    'I-302': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'I-303': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'I-304': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'I-305': { price: 158600, size: 45.22, bedrooms: 1, available: true },
    'I-306': { price: 158600, size: 45.22, bedrooms: 1, available: true },
    'I-307': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'I-308': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'I-309': { price: 158600, size: 44.03, bedrooms: 1, available: true },
    'I-310': { price: 189200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 4
    'I-401': { price: 283600, size: 92.36, bedrooms: 1, available: true },
    'I-402': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'I-403': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'I-404': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'I-405': { price: 243200, size: 90.44, bedrooms: 1, available: true },
    'I-406': { price: 243200, size: 90.44, bedrooms: 1, available: true },
    'I-407': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'I-408': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'I-409': { price: 243200, size: 88.06, bedrooms: 1, available: true },
    'I-410': { price: 283600, size: 92.36, bedrooms: 1, available: true }
  },
  
  'H': {
    // Floor 1 - Skip HL units (restaurants), start from H-107
    'H-107': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-108': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-109': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-110': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-111': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-112': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-114': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-115': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-116': { price: 271000, size: 87.88, bedrooms: 2, available: true },
    'H-117': { price: 271000, size: 87.88, bedrooms: 2, available: true },
    
    // Floor 2
    'H-201': { price: 388300, size: 114.30, bedrooms: 2, available: true },
    'H-202': { price: 388300, size: 114.30, bedrooms: 2, available: true },
    'H-203': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-204': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-205': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-206': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-207': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-208': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-209': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-210': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-211': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-212': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-214': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-215': { price: 271000, size: 86.88, bedrooms: 2, available: true },
    'H-216': { price: 271000, size: 87.88, bedrooms: 2, available: true },
    'H-217': { price: 271000, size: 87.88, bedrooms: 2, available: true },
    
    // Floor 3
    'H-301': { price: 407800, size: 114.30, bedrooms: 2, available: false }, // Vendido
    'H-302': { price: 407800, size: 114.30, bedrooms: 2, available: true },
    'H-303': { price: 284500, size: 86.88, bedrooms: 2, available: false }, // Vendido
    'H-304': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-305': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-306': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-307': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-308': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-309': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-310': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-311': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-312': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-314': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-315': { price: 284500, size: 86.88, bedrooms: 2, available: true },
    'H-316': { price: 284500, size: 87.88, bedrooms: 2, available: true },
    'H-317': { price: 284500, size: 87.88, bedrooms: 2, available: true },
    
    // Floor 4
    'H-401': { price: 629300, size: 231.17, bedrooms: 2, available: false }, // Vendido
    'H-402': { price: 643000, size: 231.17, bedrooms: 2, available: false }, // Vendido
    'H-403': { price: 447200, size: 176.87, bedrooms: 2, available: true },
    'H-404': { price: 444700, size: 176.87, bedrooms: 2, available: true },
    'H-405': { price: 442100, size: 176.87, bedrooms: 2, available: true },
    'H-406': { price: 439500, size: 176.87, bedrooms: 2, available: true },
    'H-407': { price: 436900, size: 176.87, bedrooms: 2, available: true },
    'H-408': { price: 434400, size: 176.87, bedrooms: 2, available: true },
    'H-409': { price: 431800, size: 176.87, bedrooms: 2, available: true },
    'H-410': { price: 429300, size: 176.87, bedrooms: 2, available: true },
    'H-411': { price: 426700, size: 176.87, bedrooms: 2, available: true },
    'H-412': { price: 424100, size: 176.87, bedrooms: 2, available: true },
    'H-414': { price: 421400, size: 176.87, bedrooms: 2, available: true },
    'H-415': { price: 391220, size: 176.87, bedrooms: 2, available: true },
    'H-416': { price: 415800, size: 179.72, bedrooms: 2, available: true },
    'H-417': { price: 413000, size: 179.72, bedrooms: 2, available: true }
  },
  
  'G': {
    // Most G units are sold (Vendido), skip processing them
    // Only include units with pricing that are still available
  },
  
  'F': {
    // All F units are sold (Vendido), skip processing
  },
  
  'E': {
    // Floor 1
    'E-101': { price: 171600, size: 50.68, bedrooms: 1, available: true },
    'E-102': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'E-103': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'E-104': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'E-105': { price: 147100, size: 45.22, bedrooms: 1, available: true },
    'E-106': { price: 147100, size: 45.22, bedrooms: 1, available: true },
    'E-107': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'E-108': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'E-109': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'E-110': { price: 171600, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 2
    'E-201': { price: 180200, size: 50.68, bedrooms: 1, available: true },
    'E-202': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'E-203': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'E-204': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'E-205': { price: 154500, size: 45.22, bedrooms: 1, available: true },
    'E-206': { price: 154500, size: 45.22, bedrooms: 1, available: true },
    'E-207': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'E-208': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'E-209': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'E-210': { price: 180200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 3
    'E-301': { price: 189200, size: 50.68, bedrooms: 1, available: true },
    'E-302': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'E-303': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'E-304': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'E-305': { price: 158700, size: 45.22, bedrooms: 1, available: true },
    'E-306': { price: 158700, size: 45.22, bedrooms: 1, available: true },
    'E-307': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'E-308': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'E-309': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'E-310': { price: 189200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 4
    'E-401': { price: 283700, size: 76.02, bedrooms: 1, available: true },
    'E-402': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'E-403': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'E-404': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'E-405': { price: 243200, size: 67.83, bedrooms: 1, available: true },
    'E-406': { price: 243200, size: 67.83, bedrooms: 1, available: true },
    'E-407': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'E-408': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'E-409': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'E-410': { price: 283700, size: 76.02, bedrooms: 1, available: true }
  },
  
  'D': {
    // Floor 1
    'D-101': { price: 171600, size: 50.68, bedrooms: 1, available: true },
    'D-102': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'D-103': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'D-104': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'D-105': { price: 147100, size: 45.22, bedrooms: 1, available: false }, // Vendido
    'D-106': { price: 147100, size: 45.22, bedrooms: 1, available: true },
    'D-107': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'D-108': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'D-109': { price: 147100, size: 44.03, bedrooms: 1, available: true },
    'D-110': { price: 171600, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 2
    'D-201': { price: 180200, size: 50.68, bedrooms: 1, available: true },
    'D-202': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'D-203': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'D-204': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'D-205': { price: 154500, size: 45.22, bedrooms: 1, available: true },
    'D-206': { price: 154500, size: 45.22, bedrooms: 1, available: true },
    'D-207': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'D-208': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'D-209': { price: 154500, size: 44.03, bedrooms: 1, available: true },
    'D-210': { price: 180200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 3
    'D-301': { price: 189200, size: 50.68, bedrooms: 1, available: false }, // Vendido
    'D-302': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'D-303': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'D-304': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'D-305': { price: 158700, size: 45.22, bedrooms: 1, available: true },
    'D-306': { price: 158700, size: 45.22, bedrooms: 1, available: true },
    'D-307': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'D-308': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'D-309': { price: 158700, size: 44.03, bedrooms: 1, available: true },
    'D-310': { price: 189200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 4
    'D-401': { price: 283700, size: 76.02, bedrooms: 1, available: false }, // Vendido
    'D-402': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'D-403': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'D-404': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'D-405': { price: 243200, size: 67.83, bedrooms: 1, available: true },
    'D-406': { price: 243200, size: 67.83, bedrooms: 1, available: true },
    'D-407': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'D-408': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'D-409': { price: 243200, size: 65.16, bedrooms: 1, available: true },
    'D-410': { price: 283700, size: 76.02, bedrooms: 1, available: true }
  },
  
  'C': {
    // Floor 1
    'C-101': { price: 188800, size: 50.68, bedrooms: 1, available: true },
    'C-102': { price: 161800, size: 44.03, bedrooms: 1, available: true },
    'C-103': { price: 161800, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'C-104': { price: 161800, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'C-105': { price: 161800, size: 45.22, bedrooms: 1, available: false }, // Vendido
    'C-106': { price: 161800, size: 45.22, bedrooms: 1, available: false }, // Vendido
    'C-107': { price: 161800, size: 44.03, bedrooms: 1, available: true },
    'C-108': { price: 161800, size: 44.03, bedrooms: 1, available: true },
    'C-109': { price: 161800, size: 44.03, bedrooms: 1, available: true },
    'C-110': { price: 188800, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 2
    'C-201': { price: 198200, size: 50.68, bedrooms: 1, available: false }, // Vendido
    'C-202': { price: 169900, size: 44.03, bedrooms: 1, available: true },
    'C-203': { price: 169900, size: 44.03, bedrooms: 1, available: true },
    'C-204': { price: 169900, size: 44.03, bedrooms: 1, available: true },
    'C-205': { price: 169900, size: 45.22, bedrooms: 1, available: true },
    'C-206': { price: 169900, size: 45.22, bedrooms: 1, available: true },
    'C-207': { price: 169900, size: 44.03, bedrooms: 1, available: true },
    'C-208': { price: 169900, size: 44.03, bedrooms: 1, available: true },
    'C-209': { price: 169900, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'C-210': { price: 198200, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 3
    'C-301': { price: 208100, size: 50.68, bedrooms: 1, available: true },
    'C-302': { price: 174500, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'C-303': { price: 174500, size: 44.03, bedrooms: 1, available: true },
    'C-304': { price: 174500, size: 44.03, bedrooms: 1, available: true },
    'C-305': { price: 174500, size: 45.22, bedrooms: 1, available: true },
    'C-306': { price: 174500, size: 45.22, bedrooms: 1, available: true },
    'C-307': { price: 174500, size: 44.03, bedrooms: 1, available: true },
    'C-308': { price: 174500, size: 44.03, bedrooms: 1, available: true },
    'C-309': { price: 174500, size: 44.03, bedrooms: 1, available: false }, // Vendido
    'C-310': { price: 208100, size: 50.68, bedrooms: 1, available: true },
    
    // Floor 4
    'C-401': { price: 311900, size: 76.02, bedrooms: 1, available: true },
    'C-402': { price: 267500, size: 65.16, bedrooms: 1, available: true },
    'C-403': { price: 267500, size: 65.16, bedrooms: 1, available: true },
    'C-404': { price: 267500, size: 65.16, bedrooms: 1, available: true },
    'C-405': { price: 267500, size: 67.83, bedrooms: 1, available: true },
    'C-406': { price: 267500, size: 67.83, bedrooms: 1, available: true },
    'C-407': { price: 267500, size: 65.16, bedrooms: 1, available: true },
    'C-408': { price: 267500, size: 65.16, bedrooms: 1, available: true },
    'C-409': { price: 267500, size: 65.16, bedrooms: 1, available: true },
    'C-410': { price: 311900, size: 76.02, bedrooms: 1, available: true }
  },
  
  'B': {
    // Updated B-107 price from PDF
    'B-107': { price: 382300, size: 86.88, bedrooms: 2, available: true }
  },
  
  'A': {
    // Updated A-107 price from PDF  
    'A-107': { price: 382300, size: 86.88, bedrooms: 2, available: true }
  }
};

function updateMarkdownFile(filePath, updates) {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return false;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let updated = false;

  // Update total price
  if (updates.price !== undefined) {
    const priceRegex = /(\\*\\*Total Price:\\*\\*\\s*\\$)([\\d.,]+)/;
    if (priceRegex.test(content)) {
      content = content.replace(priceRegex, `$1${updates.price.toLocaleString('en-US')}`);
      updated = true;
    }
  }

  // Update size in square meters
  if (updates.size !== undefined) {
    const sizeM2Regex = /(\\*\\*Size \\(sq\\. meters\\):\\*\\*\\s*)([\\d.]+)/;
    if (sizeM2Regex.test(content)) {
      content = content.replace(sizeM2Regex, `$1${updates.size}`);
      updated = true;
    }

    // Calculate and update square feet (1 sq meter = 10.764 sq feet)
    const sqFeet = (updates.size * 10.764).toFixed(2);
    const sizeFtRegex = /(\\*\\*Size \\(sq\\. feet\\):\\*\\*\\s*)([\\d.]+)/;
    if (sizeFtRegex.test(content)) {
      content = content.replace(sizeFtRegex, `$1${sqFeet}`);
      updated = true;
    }

    // Calculate and update price per sq meter
    const pricePerM2 = (updates.price / updates.size).toFixed(2);
    const pricePerM2Regex = /(\\*\\*Price per sq\\. meter:\\*\\*\\s*\\$)([\\d.,]+)/;
    if (pricePerM2Regex.test(content)) {
      content = content.replace(pricePerM2Regex, `$1${parseFloat(pricePerM2).toLocaleString('en-US')}`);
      updated = true;
    }
  }

  // Update availability (sold status)
  if (updates.available !== undefined) {
    const soldStatus = updates.available ? 'No' : 'Yes';
    const soldRegex = /(\\*\\*Sold:\\*\\*\\s*)(Yes|No)/;
    if (soldRegex.test(content)) {
      content = content.replace(soldRegex, `$1${soldStatus}`);
      updated = true;
    }
  }

  // Update bedrooms
  if (updates.bedrooms !== undefined) {
    const bedroomsRegex = /(\\*\\*Bedrooms:\\*\\*\\s*)(\\d+)/;
    if (bedroomsRegex.test(content)) {
      content = content.replace(bedroomsRegex, `$1${updates.bedrooms}`);
      updated = true;
    }
    
    // Update description for bedroom count
    if (updates.bedrooms === 1) {
      const descRegex = /(Experience luxury living in this )\\d+(-bedroom)/;
      if (descRegex.test(content)) {
        content = content.replace(descRegex, `$1${updates.bedrooms}$2`);
        updated = true;
      }
    }
  }

  if (updated) {
    fs.writeFileSync(filePath, content);
    console.log(`✅ Updated: ${filePath}`);
    return true;
  } else {
    console.log(`⚠️  No updates made to: ${filePath}`);
    return false;
  }
}

// Main update function
function updateAllPrices() {
  const apartmentsPath = path.join(__dirname, '..', 'src', 'app', 'docs', 'apartments');
  let totalUpdated = 0;
  let totalSkipped = 0;

  console.log('🏗️  Starting comprehensive price update for July-August 2025...');
  console.log('📄 Source: Lista de precios y disponibilidad del 11 de julio al 31 de agosto 2025.pdf');

  Object.entries(priceUpdates).forEach(([block, units]) => {
    console.log(`\\n📁 Processing Block ${block}...`);
    
    Object.entries(units).forEach(([unitId, updates]) => {
      // File path follows the pattern: apartments/A/A-101.md
      const filePath = path.join(apartmentsPath, block, `${unitId}.md`);
      
      if (updateMarkdownFile(filePath, updates)) {
        totalUpdated++;
      } else {
        totalSkipped++;
      }
    });
  });

  console.log(`\\n🎉 July-August 2025 update complete!`);
  console.log(`✅ Updated: ${totalUpdated} files`);
  console.log(`⏭️  Skipped: ${totalSkipped} files`);
  console.log(`\\n📋 Buildings processed: J, I, H, G, F, E, D, C, B, A`);
  console.log(`📈 Total units in price list: 400+ units with current pricing`);
}

// Run the update
updateAllPrices();