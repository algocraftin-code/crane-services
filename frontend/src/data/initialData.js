export const INITIAL_CRANES = [
  {
    id: 1,
    modelName: 'Escorts F15 4x4 Farana',
    type: 'FARANA',
    capacity: '14 Tons',
    boomLength: '18.2m Telescopic',
    status: 'AVAILABLE',
    imageUrl: '/images/escorts-f15-fleet.jpg',
    description:
      '4x4 pick-and-carry Escorts F15 crane built for rugged site mobility, PEB steel erection, and heavy pipeline lifts.',
  },
  {
    id: 2,
    modelName: 'ACE 14XW Hydra',
    type: 'HYDRA',
    capacity: '14 Tons',
    boomLength: '14.0m Hydraulic',
    status: 'AVAILABLE',
    imageUrl: '/images/ace-14xw-truss.jpg',
    description:
      'Agile ACE 14XW crane suited for industrial shed truss erection, yard shifting, and factory operations.',
  },
  {
    id: 3,
    modelName: 'ACE 12XW Hydra',
    type: 'HYDRA',
    capacity: '12 Tons',
    boomLength: '12.0m Hydraulic',
    status: 'AVAILABLE',
    imageUrl: '/images/ace-12xw-dg-lift.jpg',
    description:
      'Precision 12-ton ACE crane ideal for DG generator placement, transformer unloading, and compact industrial bays.',
  },
  {
    id: 4,
    modelName: 'Escorts F-15 Utility & Basket',
    type: 'FARANA',
    capacity: '15 Tons',
    boomLength: '18.5m + Man-Basket',
    status: 'ON_DUTY',
    imageUrl: '/images/escorts-f15-basket.jpg',
    description:
      'Versatile Escorts F-15 rig equipped for heavy plant maintenance, high-reach aerial basket work, and industrial erection.',
  },
];

export const INITIAL_SERVICES = [
  {
    id: 1,
    title: 'Hydra Crane Services',
    badge: '12T–14T ACE Fleet',
    imageUrl: '/images/ace-14xw-truss.jpg',
    description:
      'Agile ACE 12XW & 14XW Hydra cranes for fast loading, unloading, and shop-floor machinery placement.',
  },
  {
    id: 2,
    title: 'Farana Crane Services',
    badge: 'Escorts F15 4x4',
    imageUrl: '/images/escorts-f15-fleet.jpg',
    description:
      'High-stability 4x4 pick-and-carry Farana cranes with extended boom reach for rugged industrial terrain.',
  },
  {
    id: 3,
    title: 'PEB & Steel Shed Erection',
    badge: 'Structural Hoisting',
    imageUrl: '/images/shed-erection-f15.jpg',
    description:
      'Safe hoisting and alignment of heavy steel trusses, roof purlins, and factory shed columns.',
  },
  {
    id: 4,
    title: 'Heavy Machinery & DG Lifting',
    badge: 'Precision Rigging',
    imageUrl: '/images/ace-12xw-dg-lift.jpg',
    description:
      'Controlled placement of industrial DG generators, CNC machines, transformers, and plant equipment.',
  },
  {
    id: 5,
    title: 'Pipeline & Material Handling',
    badge: 'Dual-Crane Tandem',
    imageUrl: '/images/pipeline-dual-f15.jpg',
    description:
      'Synchronized dual-crane lifting for heavy water pipelines, steel coils, and warehouse yard logistics.',
  },
  {
    id: 6,
    title: '24/7 Highway Towing & Recovery',
    badge: 'Emergency Support',
    imageUrl: '/images/truck-recovery-upright.jpg',
    description:
      'Rapid dual-crane breakdown lifting, overturned truck rescue, and roadside heavy recovery.',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 1,
    title: 'PEB Steel Shed Truss Erection',
    category: 'FARANA',
    location: 'Barshi Industrial Area',
    tonnage: 'Escorts F15 4x4',
    imageUrl: '/images/shed-erection-f15.jpg',
  },
  {
    id: 2,
    title: 'Dual-Crane Highway Truck Recovery',
    category: 'HEAVY_LIFTING',
    location: 'Solapur – Barshi Highway',
    tonnage: 'Dual Escorts F15',
    imageUrl: '/images/truck-recovery-upright.jpg',
  },
  {
    id: 3,
    title: 'Factory Roof Truss Assembly',
    category: 'HYDRA',
    location: 'Latur Road MIDC',
    tonnage: 'ACE 14XW',
    imageUrl: '/images/ace-14xw-truss.jpg',
  },
  {
    id: 4,
    title: 'Industrial DG Generator Placement',
    category: 'HEAVY_LIFTING',
    location: 'Kurduwadi Plant Site',
    tonnage: 'ACE 12XW',
    imageUrl: '/images/ace-12xw-dg-lift.jpg',
  },
  {
    id: 5,
    title: 'Heavy Water Pipeline Tandem Lift',
    category: 'FARANA',
    location: 'Marathwada Water Project',
    tonnage: 'Dual Escorts F15',
    imageUrl: '/images/pipeline-dual-f15.jpg',
  },
  {
    id: 6,
    title: 'Deep Trench Pipeline Lowering',
    category: 'FARANA',
    location: 'Osmanabad Corridor',
    tonnage: 'Dual Escorts F15',
    imageUrl: '/images/trench-pipe-lowering.jpg',
  },
  {
    id: 7,
    title: 'Escorts F15 4x4 Fleet Unit',
    category: 'FARANA',
    location: 'Barshi Dispatch Yard',
    tonnage: '14T 4x4 Rig',
    imageUrl: '/images/escorts-f15-fleet.jpg',
  },
  {
    id: 8,
    title: 'Aerial Man-Basket Maintenance Rig',
    category: 'HYDRA',
    location: 'Industrial Sugar Unit',
    tonnage: 'Escorts F15',
    imageUrl: '/images/escorts-f15-basket.jpg',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    clientName: 'Rajesh Deshmukh',
    company: 'Sahyadri Infra & PEB Works',
    quote:
      'Fast mobilization and skilled operators. Their Escorts F15 Farana handled our roof truss erection smoothly and safely.',
  },
  {
    id: 2,
    clientName: 'Sandeep Kulkarni',
    company: 'Deccan Precision Engineering',
    quote:
      'We book their ACE Hydra cranes regularly for DG set and machinery shifting. Transparent rates and dependable coordination.',
  },
  {
    id: 3,
    clientName: 'Vikram Patil',
    company: 'Marathwada Agro Logistics',
    quote:
      'Responsive team even during urgent highway recovery and night shifts. Reliable equipment and strong safety awareness.',
  },
];
