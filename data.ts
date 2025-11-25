
import { Product, Question, TechCategory } from './types';

// --- PRODUCTS ---

export const products: Record<string, Product> = {
  // 1.1.1 Rail Profile
  'rail-profile-dev': {
    id: 'rail-profile-dev',
    name: 'Rail Profile Measuring Device',
    category: TechCategory.RAIL_INSPECTION,
    description: 'A high-precision laser measurement tool designed to evaluate the cross-sectional profile of the rail head, checking for wear and deformation.',
    features: ['Laser profile scanning', 'Bluetooth connectivity', 'Instant pass/fail analysis', 'Lightweight handheld unit'],
    specs: [{ label: 'Accuracy', value: '±0.1 mm' }, { label: 'Meas. Time', value: '< 5 sec' }],
    imageUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=800' // Rail generic
  },

  // 1.1.2 Eddy Current Products
  'et-single-rail': {
    id: 'et-single-rail',
    name: 'ETS2-77 Single Rail Flaw Detector',
    category: TechCategory.RAIL_INSPECTION,
    subCategory: 'Eddy Current Flaw Detector',
    description: 'Mechanized walking cart for single-rail inspection using Eddy Current technology to detect surface and near-surface cracks (Head Checks).',
    features: ['8-Channel scanning', 'GPS location tagging', 'Ceramic protected probes', 'Foldable frame'],
    specs: [{ label: 'Channels', value: '8 ECPs' }, { label: 'Speed', value: '4 km/h' }],
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800'
  },
  'et-dual-rail': {
    id: 'et-dual-rail',
    name: 'ETS2-73 Dual Rail Flaw Detector',
    category: TechCategory.RAIL_INSPECTION,
    subCategory: 'Eddy Current Flaw Detector',
    description: 'Double-rail walking cart that inspects both rails simultaneously for surface defects, maximizing efficiency during maintenance windows.',
    features: ['Simultaneous dual-rail scan', 'Adjustable bogies', 'Tablet control unit', 'Rugged aluminum frame'],
    specs: [{ label: 'Channels', value: '4 per rail' }, { label: 'Weight', value: '23 kg' }],
    imageUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=800'
  },
  'et-high-speed': {
    id: 'et-high-speed',
    name: 'OKOSCAN 73HS High Speed System',
    category: TechCategory.RAIL_INSPECTION,
    subCategory: 'Eddy Current Flaw Detector',
    description: 'Vehicle-mounted high-speed system for rapid detection of Rolling Contact Fatigue (RCF) and other surface defects over long distances.',
    features: ['Speeds up to 40 km/h', '16 Eddy Current Probes', 'Automatic curve compensation', 'Road-rail vehicle integration'],
    specs: [{ label: 'Speed', value: '40 km/h' }, { label: 'Probes', value: '16 Total' }],
    imageUrl: 'https://images.unsplash.com/photo-1535535112387-56ffe8db21ff?auto=format&fit=crop&q=80&w=800'
  },
  'et-portable': {
    id: 'et-portable',
    name: 'Eddycon C / CL Portable Detector',
    category: TechCategory.RAIL_INSPECTION,
    subCategory: 'Eddy Current Flaw Detector',
    description: 'Handheld, lightweight eddy current instrument for manual verification of defects in welds, bolt holes, and specific rail sections.',
    features: ['Handheld lightweight design', 'Dual-frequency', 'Rotary scanner support', 'IP65 Rugged casing'],
    specs: [{ label: 'Weight', value: '0.9 kg' }, { label: 'Battery', value: '7 Hours' }],
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800'
  },

  // 1.1.3 Ultrasonic Products
  'ut-single-rail': {
    id: 'ut-single-rail',
    name: 'UDS2-77 Single Rail Flaw Detector',
    category: TechCategory.RAIL_INSPECTION,
    subCategory: 'Ultrasonic Flaw Detector',
    description: 'Single-rail ultrasonic cart designed to detect internal flaws, shelling, and deep cracks in the rail head, web, and foot.',
    features: ['11 Ultrasonic Probes', 'Liquid couplant system', 'A-Scan & B-Scan display', 'Continuous recording'],
    specs: [{ label: 'Probes', value: '11 Channels' }, { label: 'Tank', value: '5 Liters' }],
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800'
  },
  'ut-dual-rail': {
    id: 'ut-dual-rail',
    name: 'UDS2-73 Dual Rail Flaw Detector',
    category: TechCategory.RAIL_INSPECTION,
    subCategory: 'Ultrasonic Flaw Detector',
    description: 'Operator-pushed double-rail cart for detecting internal defects in both rails at once. Ideal for standard track maintenance.',
    features: ['26 Probe capacity', 'Adjustable gauge width', 'Detailed defect mapping', 'Immersion or Sliding probes'],
    specs: [{ label: 'Probes', value: 'Up to 26' }, { label: 'Fluid', value: '2x 10L Tanks' }],
    imageUrl: 'https://images.unsplash.com/photo-1595843685973-1579a29dff5c?auto=format&fit=crop&q=80&w=800'
  },
  'ut-high-speed': {
    id: 'ut-high-speed',
    name: 'OKOSCAN 73HS UT High Speed',
    category: TechCategory.RAIL_INSPECTION,
    subCategory: 'Ultrasonic Flaw Detector',
    description: 'High-speed ultrasonic verification system integrated into vehicles, allowing for rapid internal defect detection without stopping traffic.',
    features: ['Roller Search Units (RSUI)', 'Pattern recognition AI', 'Remote data transfer', 'Hydraulic deployment'],
    specs: [{ label: 'Speed', value: '40 km/h' }, { label: 'Tech', value: 'Roller Immersion' }],
    imageUrl: 'https://images.unsplash.com/photo-1426604966848-d3ad1f636963?auto=format&fit=crop&q=80&w=800'
  },
  'ut-portable': {
    id: 'ut-portable',
    name: 'Sonocon B / BL Portable Detector',
    category: TechCategory.RAIL_INSPECTION,
    subCategory: 'Ultrasonic Flaw Detector',
    description: 'Portable ultrasonic flaw detector for manual weld inspection, verification of detected flaws, and spot checks.',
    features: ['Touchscreen interface', 'Weld inspection kit', 'TOFD capability', 'Compact ergonomics'],
    specs: [{ label: 'Display', value: '5 or 7 inch' }, { label: 'Weight', value: '1.2 kg' }],
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800'
  },

  // 1.2 Wheel Inspection
  'wheel-intrack': {
    id: 'wheel-intrack',
    name: 'In-track Wheel Measuring System',
    category: TechCategory.WHEEL_INSPECTION,
    description: 'A wayside monitoring system installed on the tracks that automatically measures wheel parameters of passing trains at speed.',
    features: ['Automated operation', 'High-speed cameras', 'No train stoppage required', 'Trend analysis database'],
    specs: [{ label: 'Speed', value: 'Up to 120 km/h' }, { label: 'Accuracy', value: '±0.2 mm' }],
    imageUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=800'
  },
  'wheel-diameter': {
    id: 'wheel-diameter',
    name: 'Wheel Diameter Measuring Device',
    category: TechCategory.WHEEL_INSPECTION,
    description: 'A specialized electronic caliper for precise manual measurement of wheel rolling circle diameter without removing the wheelset.',
    features: ['Digital readout', 'Magnetic mounting', 'High precision', 'Data logging'],
    specs: [{ label: 'Range', value: '600-1250 mm' }, { label: 'Accuracy', value: '±0.1 mm' }],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800'
  },
  'wheel-force': {
    id: 'wheel-force',
    name: 'Wheel Force Diagnostic System',
    category: TechCategory.WHEEL_INSPECTION,
    description: 'System for detecting wheel flats and polygons by measuring dynamic impact forces exerted by wheels on the rail.',
    features: ['Vibration sensors', 'Impact detection', 'Flat spot alarm', 'Wireless transmission'],
    specs: [{ label: 'Sensors', value: 'Fiber optic/Piezo' }, { label: 'Detection', value: 'Flats & Polygons' }],
    imageUrl: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800'
  },
  'wheel-profile': {
    id: 'wheel-profile',
    name: 'Wheel Profile Measuring Device',
    category: TechCategory.WHEEL_INSPECTION,
    description: 'Laser profilometer for measuring wheel flange height, thickness, and qR factor to ensure compliance with safety standards.',
    features: ['Laser scanning', 'Magnetic attachment', 'Instant profile graph', 'Wear calculation'],
    specs: [{ label: 'Method', value: 'Laser Triangulation' }, { label: 'Weight', value: '1.5 kg' }],
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
  },

  // 1.3 Overhead Line
  'overhead-contact': {
    id: 'overhead-contact',
    name: 'Contact Line Measuring System',
    category: TechCategory.OVERHEAD_INSPECTION,
    description: 'Laser-based system for measuring the static geometry of the overhead contact line, including height and stagger.',
    features: ['Laser distance measure', 'Height & Stagger', 'Pole position mapping', 'Safety insulated'],
    specs: [{ label: 'Range', value: 'Up to 8m' }, { label: 'Accuracy', value: '±3 mm' }],
    imageUrl: 'https://images.unsplash.com/photo-1485303427807-6c2434522f7b?auto=format&fit=crop&q=80&w=800'
  },
  'overhead-wear': {
    id: 'overhead-wear',
    name: 'Catenary Wire Wear Measuring System',
    category: TechCategory.OVERHEAD_INSPECTION,
    description: 'Device designed to measure the residual thickness of the contact wire to determine wear percentage and remaining life.',
    features: ['Micrometer precision', 'Direct contact measure', 'Wear percentage calc', 'Easy pole attachment'],
    specs: [{ label: 'Resolution', value: '0.01 mm' }, { label: 'Wire Types', value: 'All standard profiles' }],
    imageUrl: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&q=80&w=800'
  }
};

// --- DECISION TREE ---

export const questions: Record<string, Question> = {
  'root': {
    id: 'root',
    text: 'What is the primary target of your inspection?',
    subText: 'Select the main infrastructure component you need to test.',
    options: [
      { id: 'opt-rail', label: 'Railway Tracks (Rails)', icon: 'TrainTrack', nextStepId: 'q-rail-type' },
      { id: 'opt-wheel', label: 'Train Wheels', icon: 'CircleDot', nextStepId: 'q-wheel-param' },
      { id: 'opt-overhead', label: 'Overhead Catenary Lines', icon: 'Zap', nextStepId: 'q-overhead-param' },
    ]
  },
  
  // 1.1 Rail Path
  'q-rail-type': {
    id: 'q-rail-type',
    text: 'What aspect of the rail do you need to inspect?',
    options: [
      { id: 'opt-rail-profile', label: 'Profile & Geometry', description: 'Head wear, deformation, cross-section.', nextStepId: 'rail-profile-dev' }, // Direct to product
      { id: 'opt-rail-flaw', label: 'Internal or Surface Flaws', description: 'Cracks, voids, shelling, head checks.', nextStepId: 'q-flaw-tech' },
    ]
  },
  'q-flaw-tech': {
    id: 'q-flaw-tech',
    text: 'What type of flaws are you targeting?',
    subText: 'This determines the technology used (Eddy Current vs Ultrasonic).',
    options: [
      { id: 'opt-surface', label: 'Surface & Near-Surface', description: 'Head checks, RCF, gauge corner defects. (Eddy Current)', nextStepId: 'q-scale-et' },
      { id: 'opt-internal', label: 'Internal & Deep Defects', description: 'Transverse fissures, bolt hole cracks, inclusions. (Ultrasonic)', nextStepId: 'q-scale-ut' },
    ]
  },
  
  // 1.1.2 Eddy Current Scale
  'q-scale-et': {
    id: 'q-scale-et',
    text: 'How will the inspection be performed?',
    options: [
      { id: 'opt-et-portable', label: 'Manual / Spot Check', description: 'Handheld device for verifying specific defects.', nextStepId: 'et-portable' },
      { id: 'opt-et-single', label: 'Walking (Single Rail)', description: 'Operator pushing a cart on one rail.', nextStepId: 'et-single-rail' },
      { id: 'opt-et-dual', label: 'Walking (Dual Rail)', description: 'Operator pushing a cart covering both rails.', nextStepId: 'et-dual-rail' },
      { id: 'opt-et-high', label: 'High Speed Vehicle', description: 'Mounted on a truck or train for rapid network scanning.', nextStepId: 'et-high-speed' },
    ]
  },

  // 1.1.3 Ultrasonic Scale
  'q-scale-ut': {
    id: 'q-scale-ut',
    text: 'How will the inspection be performed?',
    options: [
      { id: 'opt-ut-portable', label: 'Manual / Spot Check', description: 'Handheld device for weld inspection and verification.', nextStepId: 'ut-portable' },
      { id: 'opt-ut-single', label: 'Walking (Single Rail)', description: 'Operator pushing a cart on one rail.', nextStepId: 'ut-single-rail' },
      { id: 'opt-ut-dual', label: 'Walking (Dual Rail)', description: 'Operator pushing a cart covering both rails.', nextStepId: 'ut-dual-rail' },
      { id: 'opt-ut-high', label: 'High Speed Vehicle', description: 'Mounted on a truck or train for rapid network scanning.', nextStepId: 'ut-high-speed' },
    ]
  },

  // 1.2 Wheel Path
  'q-wheel-param': {
    id: 'q-wheel-param',
    text: 'What specific wheel parameter needs measuring?',
    options: [
      { id: 'opt-wheel-intrack', label: 'Automated Fleet Monitoring', description: 'Measure all passing trains automatically.', nextStepId: 'wheel-intrack' },
      { id: 'opt-wheel-diam', label: 'Wheel Diameter', description: 'Precise measurement of the rolling circle diameter.', nextStepId: 'wheel-diameter' },
      { id: 'opt-wheel-force', label: 'Dynamic Forces & Flats', description: 'Detect flat spots and impact loads.', nextStepId: 'wheel-force' },
      { id: 'opt-wheel-prof', label: 'Flange & Tread Profile', description: 'Check flange height, thickness, and slope.', nextStepId: 'wheel-profile' },
    ]
  },

  // 1.3 Overhead Path
  'q-overhead-param': {
    id: 'q-overhead-param',
    text: 'What do you need to measure on the overhead line?',
    options: [
      { id: 'opt-oh-geo', label: 'Geometry (Height/Stagger)', description: 'Position of the contact wire relative to the track.', nextStepId: 'overhead-contact' },
      { id: 'opt-oh-wear', label: 'Wire Wear / Thickness', description: 'Remaining material thickness of the contact wire.', nextStepId: 'overhead-wear' },
    ]
  }
};
