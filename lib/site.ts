/**
 * Everything the site says about Kaja Precisions & Die Casting.
 * Sources: company brochure, ISO certificate (LMS IN240723026), machine
 * specification sheet, alloy list and customer logos supplied by the client.
 */

export const site = {
  name: "Kaja Precisions & Die Casting",
  short: "Kaja Precisions",
  url: "https://kajaprecisions.in",
  tagline: "Aluminium pressure & gravity die casting, tooling and machining",
  description:
    "ISO 9001:2015 certified aluminium die-casting manufacturer in Coimbatore. High pressure die casting (HPDC) up to 250 T, gravity die casting and sand casting, PDC/GDC tooling and in-house machining.",
  founded: 2022,
  founder: "Kaliappan Aruchamy",
  proprietor: "Yogeshwaran Kaliappan",
  phones: [
    { label: "+91 97882 88374", tel: "+919788288374" },
    { label: "+91 82487 36607", tel: "+918248736607" },
  ],
  whatsapp: "919788288374",
  email: "kajaprecisions@gmail.com",
  address: {
    line1: "Plot No. 105, SIDCO Industrial Estate",
    line2: "Malumichampatti, Coimbatore",
    region: "Tamil Nadu 641050, India",
  },
  maps: "https://www.google.com/maps/search/?api=1&query=Kaja+Precisions+%26+Die+Casting+SIDCO+Industrial+Estate+Malumichampatti+Coimbatore",
  mapEmbed: "https://www.google.com/maps?q=SIDCO+Industrial+Estate+Malumichampatti+Coimbatore+641050&output=embed",
  gst: "33BAOPY6179D1Z5",
  iso: {
    standard: "ISO 9001:2015",
    number: "IN240723026",
    body: "LMS Assessments Ltd",
    since: "23 July 2024",
    renewal: "22 July 2027",
    scope:
      "Manufacturing of graded aluminium alloy die casting in PDC & GDC components, CO₂ moulds and sand casting & machined components, and PDC, GDC tools and die, shell moulded pattern and core boxes.",
  },
};

export const navLinks = [
  { id: "process", label: "Process" },
  { id: "capabilities", label: "Capabilities" },
  { id: "parts", label: "Parts" },
  { id: "plant", label: "Plant" },
  { id: "alloys", label: "Alloys" },
  { id: "quality", label: "Quality" },
];

export const stats = [
  { value: 250, suffix: "T", label: "Largest PDC cell", note: "Technocrats TDC 250" },
  { value: 725, suffix: "kg", label: "Melt capacity", note: "4 furnaces, electric & oil" },
  { value: 13, suffix: "+", label: "Alloy grades cast", note: "LM, ADC, AC & EN series" },
  { value: 9, suffix: "+", label: "Industrial customers", note: "From local OEMs to national brands" },
];

/** Six stages of a casting, used by the pinned process scene. */
export const steps = [
  {
    no: "01",
    title: "Melt",
    body: "Graded aluminium ingots are melted and held at pouring temperature in our electric and oil-fired furnaces.",
    kit: "200 kg & 300 kg electric · 150 kg & 75 kg oil-fired",
  },
  {
    no: "02",
    title: "Inject",
    body: "Molten alloy is ladled into the shot sleeve and driven into the die at high pressure, filling every rib and boss in milliseconds.",
    kit: "Technocrats TDC 120 & TDC 250 PDC machines",
  },
  {
    no: "03",
    title: "Solidify",
    body: "The intensifier holds pressure while the metal freezes against the cooled die steel — dense, sound, dimensionally repeatable.",
    kit: "Up to 38 T injection force with intensifier",
  },
  {
    no: "04",
    title: "Eject & trim",
    body: "The die opens, ejector pins push the shot free, and runners, overflows and flash come off on the trimming press.",
    kit: "15 T trimming press · bandsaw · grinding",
  },
  {
    no: "05",
    title: "Machine",
    body: "Bores, faces and threads are machined in-house so parts arrive ready to assemble, not ready for another vendor.",
    kit: "Keval lathes · Harrison DRO milling",
  },
  {
    no: "06",
    title: "Inspect",
    body: "Every batch is checked against drawing before it is packed — under a quality system certified to ISO 9001:2015.",
    kit: "ISO 9001:2015 · Cert. IN240723026",
  },
];

export const capabilities = [
  {
    id: "pdc",
    code: "PDC",
    title: "High pressure die casting",
    body: "High-pressure cold-chamber casting for thin-walled, detailed parts in volume — covers, housings, brackets and flanges with crisp detail and smooth as-cast finish.",
    points: ["120 T & 250 T machines", "Shot weights up to 3.69 kg", "Complete jobs: tool to inspection"],
  },
  {
    id: "gdc",
    code: "GDC",
    title: "Gravity die casting and sand casting",
    body: "Permanent steel moulds filled by gravity for thicker, pressure-tight and heat-treatable parts — plus CO₂ and sand moulds for prototypes, larger sections and low volumes.",
    points: ["Sound, low-porosity sections", "Heat-treatable alloys like LM25", "CO₂ / sand moulds & shell cores"],
  },
  {
    id: "tool",
    code: "TLG",
    title: "Tooling & dies",
    body: "We design and build PDC and GDC dies, shell moulded patterns and core boxes — so the tool, the process and the part are owned by one team.",
    points: ["PDC & GDC dies", "Patterns & core boxes", "Die maintenance & spares"],
  },
  {
    id: "mach",
    code: "MCH",
    title: "Machining",
    body: "Turning, facing, drilling, tapping and milling of our own castings, delivered as finished components.",
    points: ["Lathes & DRO milling", "Bores, threads & faces", "Ready-to-assemble parts"],
  },
  {
    id: "supply",
    code: "SUP",
    title: "Alloys & castings supply",
    body: "Need material or a related process? We also supply aluminium alloy ingots, sand castings and iron castings through our network.",
    points: ["Aluminium alloy ingots", "Aluminium sand castings", "Iron castings"],
  },
];

export type Part = { img: string; name: string; process: "PDC" | "GDC"; use: string };

export const parts: Part[] = [
  { img: "/img/parts/gearbox-housing.webp", name: "Gearbox housing", process: "PDC", use: "Automotive" },
  { img: "/img/parts/fan-housing.webp", name: "Fan cover frame", process: "PDC", use: "Electric motors" },
  { img: "/img/parts/multiport-valve.webp", name: "Multi-port valve body", process: "GDC", use: "Fluid fittings" },
  { img: "/img/parts/end-shield-gdc.webp", name: "Motor end shield", process: "GDC", use: "Electric motors" },
  { img: "/img/parts/finned-covers.webp", name: "Finned motor cover", process: "PDC", use: "Electric motors" },
  { img: "/img/parts/end-shield-painted.webp", name: "Painted end shield", process: "PDC", use: "Electric motors" },
  { img: "/img/parts/star-cover.webp", name: "Star-rib cover", process: "GDC", use: "Appliances" },
  { img: "/img/parts/cylinder-housing.webp", name: "Cylinder housing", process: "GDC", use: "Pumps" },
  { img: "/img/parts/ribbed-cover.webp", name: "Ribbed round cover", process: "GDC", use: "Appliances" },
  { img: "/img/parts/valve-body.webp", name: "Valve body", process: "PDC", use: "Pneumatics" },
  { img: "/img/parts/embossed-cover.webp", name: "Embossed cover", process: "PDC", use: "Appliances" },
  { img: "/img/parts/lever.webp", name: "Lever", process: "PDC", use: "Mechanisms" },
  { img: "/img/parts/bearing-shell.webp", name: "Bearing shell", process: "GDC", use: "Power transmission" },
  { img: "/img/parts/motor-cover.webp", name: "Motor end cover", process: "PDC", use: "Electric motors" },
  { img: "/img/parts/grease-pump.webp", name: "Grease pump body", process: "GDC", use: "Lubrication systems" },
  { img: "/img/parts/cover-plate.webp", name: "Ribbed cover plate", process: "PDC", use: "Off-highway equipment" },
  { img: "/img/parts/pulley.webp", name: "Pulley", process: "GDC", use: "Drives" },
  { img: "/img/parts/flange-hub.webp", name: "Square flange hub", process: "PDC", use: "Fans & blowers" },
  { img: "/img/parts/wa28.webp", name: "Perforated ring", process: "GDC", use: "Industrial machinery" },
  { img: "/img/parts/end-cover.webp", name: "End cover", process: "PDC", use: "Pumps & motors" },
  { img: "/img/parts/wa29.webp", name: "Threaded body", process: "GDC", use: "Fluid fittings" },
  { img: "/img/parts/bracket.webp", name: "Mounting bracket", process: "GDC", use: "Automotive" },
  { img: "/img/parts/plate-10d.webp", name: "Diaphragm plate", process: "PDC", use: "Pumps" },
  { img: "/img/parts/wa25.webp", name: "Hex cap", process: "GDC", use: "Fittings" },
  { img: "/img/parts/three-spoke.webp", name: "Three-spoke cover", process: "PDC", use: "Fans & blowers" },
  { img: "/img/parts/wa27.webp", name: "Tee fitting", process: "GDC", use: "Fluid fittings" },
  { img: "/img/parts/steering-cover.webp", name: "Upper steering cover", process: "GDC", use: "Automotive" },
  { img: "/img/parts/wa26.webp", name: "Lever arm", process: "GDC", use: "Mechanisms" },
  { img: "/img/parts/arm.webp", name: "Clamp arm", process: "PDC", use: "Fixtures" },
];

/** Finished parts showcase (client asked for finished parts only). */
export const finished = [
  { name: "Gearbox housing", img: "/img/parts/gearbox-housing.webp", note: "High pressure die cast · trimmed & deburred" },
  { name: "End cover", img: "/img/parts/end-cover.webp", note: "High pressure die cast · ready to assemble" },
  { name: "Fan cover frame", img: "/img/parts/fan-housing.webp", note: "High pressure die cast · thin-wall spokes" },
  { name: "Multi-port valve body", img: "/img/parts/multiport-valve.webp", note: "Gravity die cast · machined ports" },
  { name: "Gear housing", img: "/img/parts/gear.webp", note: "High pressure die cast · finished part" },
  { name: "Diaphragm plate", img: "/img/parts/plate-10d.webp", note: "High pressure die cast · finished part" },
];

export const shopFloor = [
  { img: "/img/photos/air-cooler.webp", name: "5 HP air-cooler head", process: "GDC" },
  { img: "/img/photos/pump-housing-shot.webp", name: "Pump housing — as cast", process: "PDC" },
  { img: "/img/photos/elgi-valve.webp", name: "Compressor valve body", process: "GDC" },
  { img: "/img/photos/led.webp", name: "LED luminaire cover", process: "PDC" },
  { img: "/img/photos/hub.webp", name: "Bearing hub", process: "PDC" },
  { img: "/img/photos/air-cooler-7.webp", name: "7 HP air-cooler head", process: "GDC" },
  { img: "/img/photos/fencing.webp", name: "Fencing fitting", process: "PDC" },
  { img: "/img/photos/door-handle.webp", name: "Door handle", process: "PDC" },
  { img: "/img/photos/saew.webp", name: "Valve housing", process: "GDC" },
  { img: "/img/photos/rocker-arm.webp", name: "Rocker arm", process: "PDC" },
  { img: "/img/photos/end-shield-pair.webp", name: "Motor end shield — as cast & machined", process: "PDC" },
  { img: "/img/photos/bearing-cover.webp", name: "Bearing end cover", process: "GDC" },
];

export const machines = {
  "TDC 120": {
    "Injection force (with intensifier)": [20, "T"],
    "Hydraulic ejection force": [9, "T"],
    "Max. shot weight": [1500, "g"],
    "Die mounting plates": ["650 × 650", "mm"],
    "Space between tie bars": ["428 × 428", "mm"],
    "Die height (min–max)": ["200–450", "mm"],
    "Die opening stroke": [300, "mm"],
    "Injection stroke": [275, "mm"],
    "Tie bar diameter": [82, "mm"],
    "Motor": [7.5, "kW"],
    "Machine weight": [4.6, "T"],
  },
  "TDC 250": {
    "Injection force (with intensifier)": [38, "T"],
    "Hydraulic ejection force": [15, "T"],
    "Max. shot weight": [3690, "g"],
    "Die mounting plates": ["930 × 930", "mm"],
    "Space between tie bars": ["580 × 580", "mm"],
    "Die height (min–max)": ["250–750", "mm"],
    "Die opening stroke": [500, "mm"],
    "Injection stroke": [450, "mm"],
    "Tie bar diameter": [110, "mm"],
    "Motor": [22.4, "kW"],
    "Machine weight": [12.5, "T"],
  },
} as const;

export const furnaces = [
  { kg: 300, type: "Electric", fill: 0.92 },
  { kg: 200, type: "Electric", fill: 0.78 },
  { kg: 150, type: "Oil-fired", fill: 0.64 },
  { kg: 75, type: "Oil-fired", fill: 0.5 },
];

export const facilities = {
  casting: ["PDC machine — 250 T (Technocrats)", "PDC machine — 120 T (Technocrats)", "Electric furnaces — 300 kg & 200 kg", "Oil-fired furnaces — 150 kg & 75 kg", "Trimming press — 15 T", "Bandsaw machine", "Grinding machine"],
  machining: ["Lathe machines (Keval)", "DRO milling machine (Harrison)"],
};

/** Grades from the client's list, with the standard family each belongs to. */
export const alloys = [
  { code: "LM6", std: "BS 1490", note: "Al-Si12 · excellent fluidity, thin walls, corrosion resistant" },
  { code: "LM24", std: "BS 1490", note: "Al-Si8Cu3Fe · the workhorse pressure die-casting alloy" },
  { code: "LM25", std: "BS 1490", note: "Al-Si7Mg · heat-treatable, strong, pressure tight" },
  { code: "LM9", std: "BS 1490", note: "Al-Si12Mg · good castability with heat-treat response" },
  { code: "ADC12", std: "JIS H5302", note: "Al-Si11Cu3 · most widely used die-casting alloy" },
  { code: "ADC6", std: "JIS H5302", note: "Al-Mg · bright finish, high corrosion resistance" },
  { code: "ADC1", std: "JIS H5302", note: "Al-Si12 · high fluidity for intricate parts" },
  { code: "AC2A", std: "JIS H5202", note: "Al-Cu-Si · gravity & permanent-mould casting" },
  { code: "AlSi11Cu2(Fe)", std: "EN 1706", note: "EN AC-46100 · thin-wall pressure die casting" },
  { code: "AlSi10MnMg", std: "EN 1706", note: "EN AC-43500 · ductile structural castings" },
  { code: "B12G41D", std: "Customer spec", note: "Cast to customer specification" },
  { code: "SCM 114", std: "Customer spec", note: "Cast to customer specification" },
  { code: "Commercial", std: "Graded scrap", note: "Economy grade for non-critical parts" },
];

export const clients = [
  { name: "G Plast", img: "/img/clients/gplast.webp" },
  { name: "Rabwin Jainidhi", img: "/img/clients/rabwin.webp" },
  { name: "Chain Tools", img: "/img/clients/chain-tools.webp" },
  { name: "V-Guard", img: "/img/clients/vguard.webp" },
  { name: "Audhe", img: "/img/clients/audhe.webp" },
  { name: "ADC", img: "/img/clients/adc.webp" },
  { name: "Sri Andal Engineering Works", img: "/img/clients/saew.webp" },
  { name: "Penta", img: "/img/clients/penta.webp" },
  { name: "Sri Ayyappan Die Casting", img: "/img/clients/sadc.webp" },
];

export const industries = [
  { name: "Electric motors & appliances", img: "/img/parts/motor-cover.webp" },
  { name: "Pumps & compressors", img: "/img/photos/air-cooler.webp" },
  { name: "Automotive & off-highway", img: "/img/parts/steering-cover.webp" },
  { name: "Lighting", img: "/img/photos/led.webp" },
  { name: "Fluid fittings & valves", img: "/img/photos/elgi-valve.webp" },
  { name: "Hardware & fencing", img: "/img/photos/fencing.webp" },
];

export const faqs = [
  {
    q: "What do you need to quote a casting?",
    a: "A 2D drawing or 3D model (STEP/IGES), the alloy grade, annual quantity and whether you need machining. Photos of an existing sample work too — we can reverse-engineer from a part.",
  },
  {
    q: "Do you make the die, or do I need to supply it?",
    a: "Either. We design and build PDC and GDC dies in-house, and we can also run and maintain customer-owned tooling.",
  },
  {
    q: "PDC or GDC — which is right for my part?",
    a: "High pressure die casting suits thin walls, fine detail and high volumes. Gravity die casting suits thicker sections, pressure-tight parts and heat-treatable alloys like LM25, and sand casting suits prototypes and larger parts. Send the drawing and we'll recommend the process.",
  },
  {
    q: "What size of parts can you cast?",
    a: "Our largest PDC cell takes dies up to 930 × 930 mm platens with shot weights up to about 3.7 kg. Gravity and sand casting handle heavier sections.",
  },
  {
    q: "Can you deliver machined, ready-to-fit parts?",
    a: "Yes. We turn, face, drill, tap and mill our own castings so you receive finished components.",
  },
];
