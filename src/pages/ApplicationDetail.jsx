import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Road,
  Building2,
  Mountain,
  Trees,
  Layers,
  Plane,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Sparkles,
  Zap,
  ShieldCheck,
  ChevronRight,
  Wrench,
  HelpCircle,
  Scale,
  Clock,
} from 'lucide-react';

const applications = [
  {
    slug: 'road-embankments',
    icon: Road,
    category: 'Infrastructure',
    title: 'Road Embankments',
    description:
      'EPS/Geofoam blocks replace heavy soil fill in road embankments, reducing settlement on soft ground and speeding up construction on highways and expressways.',
    example:
      'Used in Uttarakhand hill roads to stabilize slopes without cutting into fragile terrain.',
    image: '/assets/road-embankment.png',
    gallery: [
      '/assets/road-embankment.png'
    ],
    stats: 'Up to 95% lighter than soil',
    longDescription:
      'Road embankments built over soft, compressible, or waterlogged soil are prone to long-term settlement, which leads to uneven pavements, cracking, and costly maintenance. EPS/Geofoam blocks provide a lightweight fill solution that dramatically reduces the load on the subsoil, minimizing consolidation settlement and allowing construction to proceed faster without deep piling or extensive soil replacement. The blocks are easy to cut, stack, and shape on site, and can be installed in almost any weather condition.',
    benefits: [
      'Reduces dead load on soft subsoil by up to 95%',
      'Minimizes post-construction settlement and pavement cracking',
      'Speeds up construction — no compaction or curing required',
      'Works in waterlogged and flood-prone areas',
      'Easy to cut and shape on site for complex geometries',
    ],
    useCases: [
      'Highway and expressway embankments',
      'Hill road slope stabilization',
      'Approaches to bridges and culverts',
      'Flood-prone and waterlogged road sections',
    ],
    specs: [
      { label: 'Typical Density', value: '15–30 kg/m³' },
      { label: 'Compressive Strength', value: '100–300 kPa' },
      { label: 'Water Absorption', value: '< 5% by volume' },
      { label: 'Service Life', value: '50+ years' },
      { label: 'Thermal Conductivity', value: '0.033–0.040 W/m·K' },
      { label: 'Fire Behavior', value: 'Self-extinguishing' },
      { label: 'Chemical Resistance', value: 'Good (inert)' },
    ],
    comparison: [
      { feature: 'Weight (per m³)', eps: '15–30 kg', soil: '1,800–2,000 kg' },
      { feature: 'Settlement', eps: 'Minimal', soil: 'High on soft soil' },
      { feature: 'Installation Speed', eps: 'Fast — no compaction', soil: 'Slow — compaction needed' },
      { feature: 'Weather Dependency', eps: 'Low — installs in most conditions', soil: 'High — rain delays' },
      { feature: 'Lateral Pressure', eps: 'Very low', soil: 'High' },
    ],
    steps: [
      'Prepare and level the subgrade or working platform.',
      'Lay a geotextile or protective layer as required by design.',
      'Place EPS/Geofoam blocks in interlocking layers, staggering joints.',
      'Cut blocks on site to fit slopes, curves, and services.',
      'Cover with a reinforced concrete load-distribution slab.',
      'Install pavement layers and complete road construction.',
    ],
    faqs: [
      {
        q: 'Can EPS/Geofoam embankments handle heavy truck traffic?',
        a: 'Yes. With a properly designed concrete load-distribution slab and pavement layers, EPS/Geofoam embankments are engineered for highway and heavy vehicle loads. The blocks themselves are protected from direct traffic forces.',
      },
      {
        q: 'How long do EPS/Geofoam road embankments last?',
        a: 'Engineered EPS blocks have a service life of 50+ years when properly installed and protected. They are inert, rot-resistant, and do not degrade under normal soil conditions.',
      },
      {
        q: 'Is EPS/Geofoam costlier than soil fill?',
        a: 'The material cost per cubic metre is higher than soil, but the total project cost is often lower due to faster installation, reduced settlement, less excavation, and lower maintenance over the road’s life.',
      },
    ],
    related: ['bridge-approaches', 'retaining-walls-slopes', 'airport-runways'],
  },
  {
    slug: 'bridge-approaches',
    icon: Building2,
    category: 'Infrastructure',
    title: 'Bridge Approaches',
    description:
      'Prevents the "bump at the end of the bridge" problem by eliminating differential settlement between the rigid bridge and flexible road.',
    example:
      'Ideal for Jalandhar bypass projects where soil is soft and waterlogged.',
    image: '/assets/bridge-approach.png',
    gallery: [
      '/assets/bridge-approach.png',
    ],
    stats: 'Reduces post-construction settlement',
    longDescription:
      'The transition between a rigid bridge structure and a flexible road embankment is a common failure point, causing the infamous "bump at the end of the bridge." EPS/Geofoam fill eliminates this differential settlement by providing a lightweight, uniform fill that does not consolidate under load. The result is a smoother ride, reduced maintenance, and longer pavement life.',
    benefits: [
      'Eliminates differential settlement at bridge transitions',
      'Reduces the "bump at the end of the bridge"',
      'Lightweight — minimal load on abutments and foundations',
      'Fast installation reduces road closure time',
      'Durable and dimensionally stable over decades',
    ],
    useCases: [
      'Bridge approach embankments',
      'Culvert transitions',
      'Flyover and overpass approaches',
      'Soft-soil bridge abutments',
    ],
    specs: [
      { label: 'Typical Density', value: '15–25 kg/m³' },
      { label: 'Compressive Strength', value: '100–250 kPa' },
      { label: 'Water Absorption', value: '< 5% by volume' },
      { label: 'Service Life', value: '50+ years' },
      { label: 'Thermal Conductivity', value: '0.033–0.040 W/m·K' },
      { label: 'Fire Behavior', value: 'Self-extinguishing' },
      { label: 'Chemical Resistance', value: 'Good (inert)' },
    ],
    comparison: [
      { feature: 'Weight (per m³)', eps: '15–25 kg', soil: '1,800–2,000 kg' },
      { feature: 'Differential Settlement', eps: 'Minimal', soil: 'High risk' },
      { feature: 'Load on Abutments', eps: 'Very low', soil: 'High' },
      { feature: 'Installation Speed', eps: 'Fast', soil: 'Slow' },
      { feature: 'Maintenance', eps: 'Low', soil: 'Frequent repairs' },
    ],
    steps: [
      'Prepare the abutment and approach subgrade.',
      'Install geotextile and drainage layers as designed.',
      'Stack EPS/Geofoam blocks in staggered layers.',
      'Shape blocks to match the bridge abutment profile.',
      'Cast the reinforced concrete transition slab.',
      'Complete pavement and expansion joint installation.',
    ],
    faqs: [
      {
        q: 'Why does the "bump at the end of the bridge" happen?',
        a: 'It is caused by differential settlement: the bridge is rigid and stable, while the soil embankment behind it consolidates over time. EPS/Geofoam eliminates this by providing a lightweight fill that does not settle.',
      },
      {
        q: 'Can EPS/Geofoam be used on existing bridges?',
        a: 'Yes. It is commonly used in rehabilitation projects to replace failing soil fill behind existing abutments, reducing load and stopping settlement.',
      },
      {
        q: 'Does it need special protection?',
        a: 'Yes. Blocks should be covered with a concrete load-distribution slab and protected from UV exposure and direct traffic loads as per design.',
      },
    ],
    related: ['road-embankments', 'retaining-walls-slopes', 'airport-runways'],
  },
  {
    slug: 'retaining-walls-slopes',
    icon: Mountain,
    category: 'Infrastructure',
    title: 'Retaining Walls & Slopes',
    description:
      'Lightweight EPS/Geofoam backfill dramatically reduces lateral earth pressure, allowing thinner, cheaper retaining walls.',
    example:
      'Landslide-prone zones in Uttarakhand benefit from reduced driving forces.',
    image: '/assets/retaining-wall.png',
    gallery: [
      '/assets/retaining-wall.png',
     
    ],
    stats: 'Lowers lateral pressure by 60%+',
    longDescription:
      'Traditional soil backfill behind retaining walls exerts significant lateral pressure, requiring thick, heavily reinforced walls. EPS/Geofoam backfill weighs a fraction of soil, reducing lateral earth pressure by 60% or more. This allows for thinner, more economical retaining walls and safer slopes in landslide-prone areas.',
    benefits: [
      'Reduces lateral earth pressure by 60%+',
      'Allows thinner, cheaper retaining wall designs',
      'Improves slope stability in landslide-prone zones',
      'Lightweight — reduces foundation requirements',
      'Does not degrade or lose strength over time',
    ],
    useCases: [
      'Retaining wall backfill',
      'Landslide-prone slope stabilization',
      'Basement wall backfill',
      'Bridge abutment backfill',
    ],
    specs: [
      { label: 'Typical Density', value: '15–30 kg/m³' },
      { label: 'Compressive Strength', value: '100–300 kPa' },
      { label: 'Water Absorption', value: '< 5% by volume' },
      { label: 'Service Life', value: '50+ years' },
      { label: 'Thermal Conductivity', value: '0.033–0.040 W/m·K' },
      { label: 'Fire Behavior', value: 'Self-extinguishing' },
      { label: 'Chemical Resistance', value: 'Good (inert)' },
    ],
    comparison: [
      { feature: 'Weight (per m³)', eps: '15–30 kg', soil: '1,800–2,000 kg' },
      { feature: 'Lateral Pressure', eps: '60%+ lower', soil: 'High' },
      { feature: 'Wall Thickness', eps: 'Thinner walls possible', soil: 'Thick walls required' },
      { feature: 'Foundation Load', eps: 'Low', soil: 'High' },
      { feature: 'Slope Stability', eps: 'Improved', soil: 'Standard' },
    ],
    steps: [
      'Excavate and prepare the wall foundation and backfill zone.',
      'Construct the retaining wall to design.',
      'Install drainage and geotextile layers.',
      'Place EPS/Geofoam blocks in layers behind the wall.',
      'Cover with a protective layer and backfill as required.',
      'Complete surface drainage and landscaping.',
    ],
    faqs: [
      {
        q: 'Can EPS/Geofoam replace all soil backfill behind a wall?',
        a: 'In many designs, yes — especially where lateral pressure reduction is critical. The exact extent depends on the wall design and engineer’s recommendations.',
      },
      {
        q: 'Is EPS/Geofoam suitable for landslide-prone areas?',
        a: 'Yes. Its lightweight nature reduces driving forces on slopes, improving stability. It is commonly used in hill road and slope stabilization projects.',
      },
      {
        q: 'Does it drain well?',
        a: 'EPS/Geofoam itself is closed-cell and does not absorb much water, but a proper drainage system is still required behind the wall as per design.',
      },
    ],
    related: ['road-embankments', 'bridge-approaches', 'floor-foundation-fill'],
  },
  {
    slug: 'landscaping-terraces',
    icon: Trees,
    category: 'Buildings',
    title: 'Landscaping & Terraces',
    description:
      'Create raised planters, terraces, and green roofs on rooftops or podiums without overloading the structure.',
    example:
      'Rooftop gardens in urban Jalandhar use EPS/Geofoam to stay within load limits.',
    image: '/assets/landscaping.png',
    gallery: [
      '/assets/landscaping.png',
     
    ],
    stats: 'Perfect for rooftop gardens',
    longDescription:
      'Rooftop gardens, terraces, and raised planters add significant dead load to a structure. EPS/Geofoam provides a lightweight fill that supports soil, drainage layers, and vegetation without overloading the building. It is ideal for retrofitting green roofs on existing buildings and for designing new podium landscapes.',
    benefits: [
      'Lightweight — ideal for rooftop and podium gardens',
      'Supports soil, drainage, and vegetation layers',
      'Easy to shape for planters, terraces, and contours',
      'Reduces structural load on buildings',
      'Long-lasting and rot-resistant',
    ],
    useCases: [
      'Rooftop gardens and green roofs',
      'Podium and terrace landscaping',
      'Raised planters and garden beds',
      'Artificial terrain and contouring',
    ],
    specs: [
      { label: 'Typical Density', value: '15–25 kg/m³' },
      { label: 'Compressive Strength', value: '100–200 kPa' },
      { label: 'Water Absorption', value: '< 5% by volume' },
      { label: 'Service Life', value: '50+ years' },
      { label: 'Thermal Conductivity', value: '0.033–0.040 W/m·K' },
      { label: 'Fire Behavior', value: 'Self-extinguishing' },
      { label: 'Chemical Resistance', value: 'Good (inert)' },
    ],
    comparison: [
      { feature: 'Weight (per m³)', eps: '15–25 kg', soil: '1,200–1,800 kg' },
      { feature: 'Rooftop Suitability', eps: 'Excellent', soil: 'Often too heavy' },
      { feature: 'Shaping Flexibility', eps: 'Easy to cut and contour', soil: 'Difficult' },
      { feature: 'Structural Load', eps: 'Very low', soil: 'High' },
      { feature: 'Rot Resistance', eps: 'Yes', soil: 'N/A' },
    ],
    steps: [
      'Waterproof and protect the roof or podium slab.',
      'Install a drainage layer and filter fabric.',
      'Place EPS/Geofoam blocks to build up levels and contours.',
      'Add growing medium and vegetation layers.',
      'Install irrigation and finishing touches.',
    ],
    faqs: [
      {
        q: 'Can I build a rooftop garden on an existing building?',
        a: 'Often yes, especially with EPS/Geofoam because it adds very little dead load. A structural engineer should verify the roof’s load capacity first.',
      },
      {
        q: 'Does EPS/Geofoam support plant roots?',
        a: 'The blocks themselves do not support roots, but they provide a stable, lightweight base under the growing medium. A protective layer is typically placed between the blocks and soil.',
      },
      {
        q: 'Is it safe for plants?',
        a: 'Yes. EPS is inert and does not leach harmful chemicals. It is widely used in horticulture and green roof systems.',
      },
    ],
    related: ['floor-foundation-fill', 'sunken-area-filling', 'retaining-walls-slopes'],
  },
  {
    slug: 'floor-foundation-fill',
    icon: Layers,
    category: 'Buildings',
    title: 'Floor & Foundation Fill',
    description:
      'Used as void fill under floors, parking lots, and slabs to reduce dead load on underlying soil or basement structures.',
    example:
      'Basement backfill in commercial buildings reduces structural costs.',
    image: '/assets/foundation-fill.png',
    gallery: [
      '/assets/foundation-fill.png',
      
    ],
    stats: 'Lightweight alternative to heavy fill',
    longDescription:
      'Filling voids under floors, parking lots, and slabs with traditional soil or concrete adds significant dead load to the structure. EPS/Geofoam void fill is lightweight, easy to install, and reduces the load on underlying soil and basement structures. It is ideal for large commercial and residential projects.',
    benefits: [
      'Reduces dead load on underlying soil and structures',
      'Lightweight alternative to soil or concrete fill',
      'Easy to install and shape around services',
      'Provides a stable base for slabs and finishes',
      'Durable and dimensionally stable',
    ],
    useCases: [
      'Under-floor void fill',
      'Parking lot and slab sub-base',
      'Basement backfill',
      'Large commercial floor fills',
    ],
    specs: [
      { label: 'Typical Density', value: '15–30 kg/m³' },
      { label: 'Compressive Strength', value: '100–300 kPa' },
      { label: 'Water Absorption', value: '< 5% by volume' },
      { label: 'Service Life', value: '50+ years' },
      { label: 'Thermal Conductivity', value: '0.033–0.040 W/m·K' },
      { label: 'Fire Behavior', value: 'Self-extinguishing' },
      { label: 'Chemical Resistance', value: 'Good (inert)' },
    ],
    comparison: [
      { feature: 'Weight (per m³)', eps: '15–30 kg', soil: '1,800–2,000 kg' },
      { feature: 'Dead Load', eps: 'Very low', soil: 'High' },
      { feature: 'Installation Speed', eps: 'Fast', soil: 'Slow' },
      { feature: 'Shaping Around Services', eps: 'Easy to cut', soil: 'Difficult' },
      { feature: 'Structural Cost Impact', eps: 'Lower', soil: 'Higher' },
    ],
    steps: [
      'Prepare and level the sub-base or structural slab.',
      'Install waterproofing and protection layers as required.',
      'Place EPS/Geofoam blocks to the required height.',
      'Cut blocks around pipes, drains, and services.',
      'Cast the reinforced concrete floor slab on top.',
      'Complete final flooring and finishes.',
    ],
    faqs: [
      {
        q: 'Can EPS/Geofoam be used under parking lots?',
        a: 'Yes. With a properly designed concrete slab and pavement layers, it is suitable for parking lots and areas with vehicle loads.',
      },
      {
        q: 'Does it compress over time?',
        a: 'Engineered EPS blocks are dimensionally stable and do not creep under normal design loads when properly specified and installed.',
      },
      {
        q: 'Is it termite-resistant?',
        a: 'EPS is not a food source for termites, but local building codes and protection measures should be followed. It is rot-resistant and inert.',
      },
    ],
    related: ['sunken-area-filling', 'landscaping-terraces', 'retaining-walls-slopes'],
  },
  {
    slug: 'sunken-area-filling',
    icon: Layers,
    category: 'Buildings',
    title: 'Sunken Area Filling',
    description:
      'EPS/Geofoam blocks are used to fill sunken floors, depressed areas, and lower-level spaces to achieve the required floor height without adding excessive dead load to the building structure.',
    example:
      'Ideal for filling sunken bathroom floors, indoor floor depressions, and other low-level areas before the final flooring layer.',
    image: '/assets/sunken-filling.jpg',
    gallery: [
      '/assets/sunken-filling.jpg',
     
    ],
    stats: 'Lightweight alternative to traditional filling',
    longDescription:
      'Sunken floors and depressed areas in buildings are typically filled with soil, sand, or concrete, which adds substantial dead load and can be slow to install. EPS/Geofoam blocks provide a lightweight, fast, and clean alternative. They can be cut to exact heights and shapes, making them ideal for bathroom floors, indoor depressions, and other low-level areas.',
    benefits: [
      'Lightweight — reduces dead load on building structure',
      'Fast and clean installation',
      'Easy to cut to exact height and shape',
      'Provides a stable base for final flooring',
      'Rot-resistant and durable',
    ],
    useCases: [
      'Sunken bathroom floor filling',
      'Indoor floor depressions',
      'Lower-level floor build-up',
      'Retrofit floor raising',
    ],
    specs: [
      { label: 'Typical Density', value: '15–25 kg/m³' },
      { label: 'Compressive Strength', value: '100–200 kPa' },
      { label: 'Water Absorption', value: '< 5% by volume' },
      { label: 'Service Life', value: '50+ years' },
      { label: 'Thermal Conductivity', value: '0.033–0.040 W/m·K' },
      { label: 'Fire Behavior', value: 'Self-extinguishing' },
      { label: 'Chemical Resistance', value: 'Good (inert)' },
    ],
    comparison: [
      { feature: 'Weight (per m³)', eps: '15–25 kg', soil: '1,800–2,000 kg' },
      { feature: 'Dead Load on Slab', eps: 'Very low', soil: 'High' },
      { feature: 'Installation Time', eps: 'Minutes to hours', soil: 'Hours to days' },
      { feature: 'Cleanliness', eps: 'Clean — no dust', soil: 'Dusty and messy' },
      { feature: 'Cutting to Height', eps: 'Easy and precise', soil: 'Difficult' },
    ],
    steps: [
      'Clean and waterproof the sunken area.',
      'Measure the required fill height.',
      'Cut EPS/Geofoam blocks to the exact height and shape.',
      'Place blocks tightly to fill the area.',
      'Install a protective screed or slab layer.',
      'Complete waterproofing and final flooring.',
    ],
    faqs: [
      {
        q: 'Is EPS/Geofoam strong enough for bathroom floors?',
        a: 'Yes. With a protective screed or slab over it and proper waterproofing, it provides a stable base for bathroom flooring.',
      },
      {
        q: 'Can I use it to raise an existing floor?',
        a: 'Yes. It is commonly used in retrofits to raise floor levels quickly and cleanly without adding significant weight.',
      },
      {
        q: 'Does it absorb water?',
        a: 'EPS is closed-cell and absorbs very little water (< 5% by volume). Proper waterproofing is still recommended in wet areas.',
      },
    ],
    related: ['floor-foundation-fill', 'landscaping-terraces', 'retaining-walls-slopes'],
  },
  {
    slug: 'airport-runways',
    icon: Plane,
    category: 'Special',
    title: 'Airport Runways',
    description:
      'EPS/Geofoam stabilizes runway subgrades on soft or compressible soil, preventing differential settlement that causes pavement cracking and aircraft safety issues.',
    example:
      'Used in runway extensions where soft soil would otherwise require deep piling or excavation.',
    image: '/assets/airport-runway.png',
    gallery: [
      '/assets/airport-runway.png',
     
    ],
    stats: 'Helps reduce runway settlement',
    longDescription:
      'Airport runways require extremely tight tolerances for settlement and flatness. On soft or compressible soil, traditional fill can settle unevenly and cause pavement cracking, posing safety risks. EPS/Geofoam stabilizes the subgrade by reducing the load on the soil, preventing differential settlement and ensuring a long-lasting, safe runway surface.',
    benefits: [
      'Reduces differential settlement on soft subgrades',
      'Prevents pavement cracking and safety issues',
      'Lightweight — avoids deep piling or excavation',
      'Fast installation minimizes airport downtime',
      'Durable under heavy aircraft loads',
    ],
    useCases: [
      'Runway extensions',
      'Taxiway subgrade stabilization',
      'Apron and terminal area fills',
      'Soft-soil airport construction',
    ],
    specs: [
      { label: 'Typical Density', value: '20–35 kg/m³' },
      { label: 'Compressive Strength', value: '200–400 kPa' },
      { label: 'Water Absorption', value: '< 5% by volume' },
      { label: 'Service Life', value: '50+ years' },
      { label: 'Thermal Conductivity', value: '0.033–0.040 W/m·K' },
      { label: 'Fire Behavior', value: 'Self-extinguishing' },
      { label: 'Chemical Resistance', value: 'Good (inert)' },
    ],
    comparison: [
      { feature: 'Weight (per m³)', eps: '20–35 kg', soil: '1,800–2,000 kg' },
      { feature: 'Differential Settlement', eps: 'Minimal', soil: 'High risk' },
      { feature: 'Subgrade Load', eps: 'Very low', soil: 'High' },
      { feature: 'Construction Downtime', eps: 'Low', soil: 'High' },
      { feature: 'Pavement Life', eps: 'Longer', soil: 'Shorter' },
    ],
    steps: [
      'Investigate and prepare the runway subgrade.',
      'Install drainage and geotextile layers.',
      'Place high-density EPS/Geofoam blocks in layers.',
      'Cover with a reinforced concrete load-distribution slab.',
      'Install pavement layers to runway specifications.',
      'Complete markings and safety systems.',
    ],
    faqs: [
      {
        q: 'Can EPS/Geofoam support aircraft loads?',
        a: 'Yes. With a properly engineered concrete load-distribution slab and pavement layers, EPS/Geofoam systems are designed for heavy aircraft loads.',
      },
      {
        q: 'Why use EPS/Geofoam instead of piling?',
        a: 'It can reduce or eliminate the need for deep piling, speeding up construction and lowering cost, especially on soft or compressible soil.',
      },
      {
        q: 'Is it used on operational airports?',
        a: 'Yes. It is commonly used in runway extensions and rehabilitation projects where minimizing downtime is critical.',
      },
    ],
    related: ['road-embankments', 'bridge-approaches', 'retaining-walls-slopes'],
  },
];

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

const ApplicationDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const app = applications.find((a) => a.slug === slug);

  if (!app) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7faf9] px-4">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-[#102b49] mb-4">
            Application Not Found
          </h1>
          <p className="text-slate-500 mb-6">
            The application you are looking for does not exist.
          </p>
          <Link
            to="/applications"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold"
          >
            <ArrowLeft size={18} />
            Back to Applications
          </Link>
        </div>
      </div>
    );
  }

  const Icon = app.icon;
  const relatedApps = applications.filter((a) =>
    app.related?.includes(a.slug)
  );

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[420px] md:min-h-[500px] flex items-center justify-center overflow-hidden bg-[#071426] text-white px-4 sm:px-6">
        <img
          src={app.image}
          alt={app.title}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#071426]/95 via-[#102b49]/75 to-[#071426]/90" />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="relative z-10 max-w-4xl mx-auto text-center py-24 md:py-28"
        >
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Applications
          </button>

          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-xl">
            <Icon size={14} className="text-emerald-400" />
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/90">
              {app.category}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-[-0.04em] leading-[1.1] mb-6">
            {app.title}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-7">
            {app.description}
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-400/10 border border-emerald-300/20 text-emerald-300 text-xs font-bold">
            <Zap size={14} />
            {app.stats}
          </div>
        </motion.div>
      </section>

      {/* BODY */}
      <section className="py-20 md:py-24 px-4 sm:px-6 bg-[#f7faf9]">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* IMAGE GALLERY */}
          {app.gallery && app.gallery.length > 0 && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {app.gallery.map((img, i) => (
                <div
                  key={img}
                  className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-48 sm:h-56 shadow-sm"
                >
                  <img
                    src={img}
                    alt={`${app.title} ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              ))}
            </motion.div>
          )}

          {/* LONG DESCRIPTION */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-[1.8rem] border border-slate-200 p-7 sm:p-9 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                Overview
              </span>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.9]">
              {app.longDescription}
            </p>
          </motion.div>

          {/* BENEFITS */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-[1.8rem] border border-slate-200 p-7 sm:p-9 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle size={16} className="text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                Key Benefits
              </span>
            </div>

            <ul className="space-y-3">
              {app.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />
                  <span className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* TWO COLUMN: USE CASES + SPECS */}
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-[1.8rem] border border-slate-200 p-7 sm:p-8 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-5">
                <Layers size={16} className="text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Common Use Cases
                </span>
              </div>

              <ul className="space-y-3">
                {app.useCases.map((u) => (
                  <li key={u} className="flex items-start gap-2">
                    <ChevronRight
                      size={16}
                      className="text-emerald-600 shrink-0 mt-0.5"
                    />
                    <span className="text-sm text-slate-600 leading-relaxed">
                      {u}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-[1.8rem] border border-slate-200 p-7 sm:p-8 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-5">
                <ShieldCheck size={16} className="text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Typical Specifications
                </span>
              </div>

              <div className="space-y-3">
                {app.specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between gap-4 py-2 border-b border-slate-100 last:border-0"
                  >
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {s.label}
                    </span>
                    <span className="text-sm font-bold text-[#102b49]">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* COMPARISON TABLE */}
          {app.comparison && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-[1.8rem] border border-slate-200 p-7 sm:p-9 shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-6">
                <Scale size={16} className="text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                  EPS/GeoFoam vs. Traditional Fill
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="py-3 pr-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Feature
                      </th>
                      <th className="py-3 pr-4 text-xs font-bold uppercase tracking-wider text-emerald-700">
                        EPS/GeoFoam
                      </th>
                      <th className="py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Traditional Fill
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {app.comparison.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <td className="py-3 pr-4 text-sm font-semibold text-slate-600">
                          {row.feature}
                        </td>
                        <td className="py-3 pr-4 text-sm font-bold text-emerald-700">
                          {row.eps}
                        </td>
                        <td className="py-3 text-sm text-slate-500">
                          {row.soil}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* INSTALLATION STEPS */}
          {app.steps && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-[1.8rem] border border-slate-200 p-7 sm:p-9 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-6">
                <Wrench size={16} className="text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Typical Installation Steps
                </span>
              </div>

              <ol className="space-y-4">
                {app.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white text-xs font-bold flex items-center justify-center">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </motion.div>
          )}

          {/* REAL-WORLD EXAMPLE */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-[1.8rem] bg-slate-50 border border-slate-200 p-7 sm:p-9 overflow-hidden"
          >
            <div className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-emerald-400 to-emerald-700" />

            <div className="flex items-center gap-2 mb-3">
              <CheckCircle size={16} className="text-emerald-700" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                Real-World Example
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {app.example}
            </p>
          </motion.div>

          {/* FAQ */}
          {app.faqs && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-[1.8rem] border border-slate-200 p-7 sm:p-9 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-6">
                <HelpCircle size={16} className="text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Frequently Asked Questions
                </span>
              </div>

              <div className="space-y-5">
                {app.faqs.map((f) => (
                  <div
                    key={f.q}
                    className="pb-5 border-b border-slate-100 last:border-0 last:pb-0"
                  >
                    <p className="font-bold text-[#102b49] text-sm sm:text-base mb-2">
                      {f.q}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* RELATED APPLICATIONS */}
          {relatedApps.length > 0 && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-6">
                <Clock size={16} className="text-emerald-600" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                  Related Applications
                </span>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {relatedApps.map((rel) => {
                  const RelIcon = rel.icon;
                  return (
                    <Link
                      key={rel.slug}
                      to={`/applications/${rel.slug}`}
                      className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-white hover:border-emerald-300 hover:shadow-lg transition-all duration-300 flex flex-col"
                    >
                      <div className="relative h-32 overflow-hidden bg-gradient-to-br from-[#153b61] to-[#071426]">
                        <img
                          src={rel.image}
                          alt={rel.title}
                          className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/80 to-transparent" />
                        <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white">
                          <RelIcon size={16} className="text-emerald-300" />
                          <span className="text-sm font-bold">{rel.title}</span>
                        </div>
                      </div>
                      <div className="p-4 flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                          {rel.category}
                        </span>
                        <ChevronRight
                          size={16}
                          className="text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* CTA */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#153b61] via-[#0c2947] to-[#071426] px-6 py-14 sm:px-12 text-center text-white shadow-[0_25px_80px_rgba(7,20,38,0.2)]"
          >
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4">
                Ready to Plan Your Project?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
                Use our calculator to estimate EPS/GeoFoam volume, material cost,
                and weight savings for your {app.title.toLowerCase()} project.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/calculator"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-500 hover:to-green-600 text-white font-bold shadow-[0_10px_35px_rgba(16,185,129,0.25)] hover:-translate-y-1 transition-all duration-300"
                >
                  Estimate Your Cost
                  <ArrowRight
                    size={19}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white font-bold transition-all duration-300"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ApplicationDetail;