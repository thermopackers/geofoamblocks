import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Layers,
  ShieldCheck,
  Droplets,
  Wind,
  Ruler,
  Clock,
  AlertCircle,
  Zap,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Geotextile Layer',
    subtitle: 'White — Separator & Filter Fabric',
    color: 'white',
    image: '/assets/textile.avif',
    icon: Layers,
    shortDescription:
      'A white non-woven geotextile is spread over the prepared soil subgrade to separate, filter, and protect the layers above.',
    longDescription:
      'The first step is laying a white non-woven geotextile directly over the compacted and levelled soil subgrade. The geotextile acts as a separator between the fine soil particles and the EPS/Geofoam blocks above, preventing soil migration and maintaining the integrity of each layer. It also provides filtration, allowing water to pass through while holding soil particles in place, and adds a protective cushion that prevents puncture damage to the layers above during installation and service.',
    purpose: [
      'Separates soil from the EPS/Geofoam layer above',
      'Prevents fine soil particles from migrating upward',
      'Allows water to drain while filtering soil',
      'Protects the geofoam from puncture and abrasion',
      'Distributes loads evenly across the subgrade',
    ],
    specs: [
      { label: 'Material', value: 'Non-woven polypropylene / polyester' },
      { label: 'Color', value: 'White' },
      { label: 'Typical Weight', value: '200–400 g/m²' },
      { label: 'Tensile Strength', value: '10–25 kN/m' },
      { label: 'Water Permeability', value: 'High (filter fabric)' },
      { label: 'Roll Width', value: '2–6 m (overlapped 300 mm)' },
    ],
    tips: [
      'Ensure the soil subgrade is compacted and level before laying.',
      'Overlap adjacent geotextile rolls by at least 300 mm.',
      'Secure overlaps with staples or stitching to prevent movement.',
      'Avoid wrinkles and folds that could create uneven bearing.',
    ],
    imageCaption: 'White geotextile being laid over the prepared soil subgrade.',
  },
  {
    number: '02',
    title: 'EPS/Geofoam Blocks',
    subtitle: 'White — Lightweight Fill Core',
    color: 'white',
    image: '/assets/blocks.webp',
    icon: Sparkles,
    shortDescription:
      'White EPS/Geofoam blocks are placed in staggered layers on top of the geotextile to form the lightweight fill core.',
    longDescription:
      'The core of the system is the white EPS/Geofoam block layer. Blocks are placed in a staggered, interlocking pattern on top of the geotextile to form a continuous lightweight fill. The blocks are cut on site to fit slopes, curves, and service penetrations, and are stacked in layers to reach the required height. Their closed-cell structure makes them rot-resistant, dimensionally stable, and extremely light — reducing the load on the subsoil by up to 95% compared to traditional fill.',
    purpose: [
      'Provides the lightweight fill that replaces heavy soil',
      'Reduces dead load on the subsoil and structures',
      'Eliminates the need for compaction and curing',
      'Can be cut and shaped to fit any geometry',
      'Rot-resistant, inert, and dimensionally stable',
    ],
    specs: [
      { label: 'Material', value: 'Expanded Polystyrene (EPS)' },
      { label: 'Color', value: 'White' },
      { label: 'Typical Density', value: '15–30 kg/m³' },
      { label: 'Compressive Strength', value: '100–300 kPa' },
      { label: 'Block Sizes', value: 'Custom — typically 1 m × 0.5 m × 0.5 m' },
      { label: 'Water Absorption', value: '< 5% by volume' },
      { label: 'Service Life', value: '50+ years' },
    ],
    tips: [
      'Place blocks in staggered layers — never align vertical joints.',
      'Cut blocks precisely to fit slopes, curves, and services.',
      'Keep blocks clean and free of soil or debris before placing.',
      'Protect blocks from UV exposure before covering.',
    ],
    imageCaption: 'White EPS/Geofoam blocks being placed in staggered layers.',
  },
  {
    number: '03',
    title: 'Bituminous Chemical Coating',
    subtitle: 'Black — Protective Coating on Geofoam',
    color: 'black',
    image: '/assets/bitumin.jpg',
    icon: Droplets,
    shortDescription:
      'A black bituminous chemical coating is applied to the EPS/Geofoam blocks to protect them from moisture, chemicals, and UV exposure.',
    longDescription:
      'Once the EPS/Geofoam blocks are placed, a black bituminous chemical coating is applied over the exposed surfaces. This coating acts as a protective barrier against moisture, chemical attack, and UV degradation. It seals the block surfaces, prevents water ingress, and adds a durable protective layer that extends the service life of the geofoam. The bituminous coating is applied evenly by spray or brush, ensuring full coverage of all exposed faces and joints.',
    purpose: [
      'Protects EPS/Geofoam from moisture ingress',
      'Seals block surfaces and joints',
      'Provides resistance to chemicals and UV exposure',
      'Extends the service life of the geofoam layer',
      'Creates a bond-friendly surface for the next layer',
    ],
    specs: [
      { label: 'Material', value: 'Bituminous chemical coating' },
      { label: 'Color', value: 'Black' },
      { label: 'Application Method', value: 'Spray or brush' },
      { label: 'Coverage', value: 'Full exposed surfaces' },
      { label: 'Drying Time', value: 'As per manufacturer spec' },
      { label: 'Purpose', value: 'Moisture, chemical, and UV protection' },
    ],
    tips: [
      'Ensure blocks are clean and dry before coating.',
      'Apply evenly — do not leave bare patches.',
      'Coat all exposed faces and joints.',
      'Allow proper drying time before covering.',
    ],
    imageCaption: 'Black bituminous coating being applied over the EPS/Geofoam blocks.',
  },
  {
    number: '04',
    title: 'Geomembrane Layer',
    subtitle: 'Black — Waterproof Barrier',
    color: 'black',
    image: '/assets/membrane.webp',
    icon: ShieldCheck,
    shortDescription:
      'A black geomembrane is spread over the coated geofoam as a waterproof barrier and final protective layer.',
    longDescription:
      'A black geomembrane is laid over the coated EPS/Geofoam layer as a continuous waterproof barrier. The geomembrane prevents water from penetrating the geofoam core, protects the coating below, and provides an additional layer of separation between the geofoam and the overlying soil. It is installed with overlapping seams that are welded or sealed to create a continuous, watertight surface. This step ensures the long-term performance and durability of the entire system.',
    purpose: [
      'Acts as a continuous waterproof barrier',
      'Protects the geofoam and bituminous coating below',
      'Separates geofoam from the overlying soil',
      'Prevents water ingress and saturation',
      'Extends the overall service life of the system',
    ],
    specs: [
      { label: 'Material', value: 'HDPE / PVC geomembrane' },
      { label: 'Color', value: 'Black' },
      { label: 'Thickness', value: '0.5–2.0 mm' },
      { label: 'Seam Type', value: 'Welded or sealed overlaps' },
      { label: 'Water Resistance', value: 'Watertight barrier' },
      { label: 'Installation', value: 'Overlapped and sealed' },
    ],
    tips: [
      'Overlap seams by at least 100–150 mm.',
      'Weld or seal all seams to ensure watertightness.',
      'Avoid punctures during installation.',
      'Ensure full coverage over the geofoam layer.',
    ],
    imageCaption: 'Black geomembrane being spread over the coated geofoam layer.',
  },
 
];

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

const InstallationProcess = () => {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[420px] md:min-h-[500px] flex items-center justify-center overflow-hidden bg-[#071426] text-white px-4 sm:px-6">
        <img
          src="/assets/process-hero.png"
          alt="EPS/GeoFoam installation process"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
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
          <Link
            to="/applications"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Applications
          </Link>

          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-xl">
            <Layers size={14} className="text-emerald-400" />
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/90">
              Step-by-Step Installation
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-[-0.04em] leading-[1.1] mb-6">
            How EPS/GeoFoam
            <span className="block mt-2 bg-gradient-to-r from-emerald-300 via-green-400 to-lime-400 bg-clip-text text-transparent">
              Is Installed
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-7">
            A complete 5-step installation process — from geotextile to final soil
            cover — designed for durability, water resistance, and long-term
            performance.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
            {['Geotextile', 'Geofoam', 'Bitumen', 'Geomembrane', 'Soil'].map(
              (item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </motion.div>
      </section>

      {/* LAYER ORDER VISUAL */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-[#f7faf9]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-emerald-700">
              <span className="w-7 h-px bg-current" />
              Layer Order
              <span className="w-7 h-px bg-current" />
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#102b49] mt-4">
              The 5-Layer System
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-3 leading-relaxed">
              From bottom to top, each layer plays a specific role in protecting
              and stabilizing the entire system.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-2"
          >
            {[
              { label: 'Soil Cover', color: 'bg-amber-700', text: 'text-white', note: 'Final protective layer' },
              { label: 'Geomembrane (Black)', color: 'bg-slate-900', text: 'text-white', note: 'Waterproof barrier' },
              { label: 'Bituminous Coating (Black)', color: 'bg-zinc-800', text: 'text-white', note: 'Protective coating' },
              { label: 'EPS/Geofoam (White)', color: 'bg-white border border-slate-300', text: 'text-slate-700', note: 'Lightweight fill core' },
              { label: 'Geotextile (White)', color: 'bg-slate-100 border border-slate-300', text: 'text-slate-700', note: 'Separator & filter fabric' },
            ].map((layer, i) => (
              <div
                key={layer.label}
                className={`flex items-center justify-between gap-4 px-5 py-4 rounded-2xl ${layer.color} ${layer.text} shadow-sm`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold opacity-60">
                    Layer {5 - i}
                  </span>
                  <span className="font-bold text-sm sm:text-base">
                    {layer.label}
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs opacity-75 font-medium">
                  {layer.note}
                </span>
              </div>
            ))}
          </motion.div>

          <p className="text-center text-xs text-slate-400 mt-6">
            Bottom (soil subgrade) → Top (finished surface)
          </p>
        </div>
      </section>

      {/* STEP DETAILS */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={step.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  isEven ? '' : 'lg:grid-flow-dense'
                }`}
              >
                {/* IMAGE */}
                <div
                  className={`relative rounded-[1.8rem] overflow-hidden border border-slate-200 bg-slate-100 shadow-[0_15px_50px_rgba(15,23,42,0.08)] ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative h-72 sm:h-80 lg:h-[420px] overflow-hidden">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/70 via-transparent to-transparent" />

                    {/* STEP NUMBER BADGE */}
                    <div className="absolute top-5 left-5">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-xl border border-white/25 text-white text-xs font-extrabold tracking-wider">
                        STEP {step.number}
                      </span>
                    </div>

                    {/* COLOR BADGE */}
                    <div className="absolute top-5 right-5">
                      <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider">
                        <span
                          className={`w-3 h-3 rounded-full ${
                            step.color === 'white'
                              ? 'bg-white'
                              : step.color === 'black'
                                ? 'bg-zinc-900 border border-white/40'
                                : 'bg-amber-700'
                          }`}
                        />
                        {step.color}
                      </span>
                    </div>

                    {/* CAPTION */}
                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-white text-sm font-medium drop-shadow-lg">
                        {step.imageCaption}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CONTENT */}
                <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                  {/* HEADER */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-emerald-500 via-green-500 to-lime-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
                      <Icon size={26} />
                    </span>

                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-700 mb-1">
                        Step {step.number}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102b49] tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                    {step.subtitle}
                  </p>

                  {/* LONG DESCRIPTION */}
                  <p className="text-sm sm:text-base text-slate-600 leading-[1.9] mb-6">
                    {step.longDescription}
                  </p>

                  {/* PURPOSE */}
                  <div className="mb-6">
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700 mb-3">
                      Purpose & Role
                    </p>
                    <ul className="space-y-2">
                      {step.purpose.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <CheckCircle
                            size={16}
                            className="text-emerald-600 shrink-0 mt-0.5"
                          />
                          <span className="text-sm text-slate-600 leading-relaxed">
                            {p}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* TIPS */}
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap size={14} className="text-emerald-600" />
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">
                        Installation Tips
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {step.tips.map((t) => (
                        <li key={t} className="flex items-start gap-2">
                          <span className="text-emerald-600 text-xs font-bold mt-0.5">
                            •
                          </span>
                          <span className="text-xs text-emerald-900/80 leading-relaxed">
                            {t}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* DIAGRAM IMAGE */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-emerald-700">
              <span className="w-7 h-px bg-current" />
              System Diagram
              <span className="w-7 h-px bg-current" />
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#102b49] mt-4">
              Layer Cross-Section
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-3 leading-relaxed">
              A visual reference of all five layers — from the soil subgrade at
              the bottom to the final soil cover at the top.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-[2rem] overflow-hidden border border-slate-200 bg-[#f7faf9] shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
          >
            <div className="relative w-full aspect-[16/9] bg-gradient-to-br from-slate-50 to-slate-100">
              <img
                src="/assets/diagram.png"
                alt="EPS/Geofoam installation layer cross-section diagram"
                className="w-full h-full object-contain p-4 sm:p-6"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement.classList.add(
                    'flex',
                    'items-center',
                    'justify-center'
                  );
                  const fallback = document.createElement('p');
                  fallback.className =
                    'text-sm text-slate-400 font-medium px-6 text-center';
                  fallback.textContent =
                    'Diagram image not found — place process-diagram.png in /public/assets/';
                  e.currentTarget.parentElement.appendChild(fallback);
                }}
              />
            </div>

            {/* CAPTION */}
            <div className="px-5 sm:px-8 py-5 border-t border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-slate-100 border border-slate-300" />
                  Geotextile (White)
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-white border border-slate-300" />
                  EPS/Geofoam (White)
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-zinc-900" />
                  Bituminous Coating (Black)
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-black" />
                  Geomembrane (Black)
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-700" />
                  Soil Cover
                </span>
              </div>
            </div>
          </motion.div>

          <p className="text-center text-xs text-slate-400 mt-5">
            Bottom (soil subgrade) → Top (finished surface). Layer order is for
            illustration — final thickness depends on project design.
          </p>
        </div>
      </section>

      {/* SPEC TABLE FOR ALL STEPS */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-[#f7faf9]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-emerald-700">
              <span className="w-7 h-px bg-current" />
              Technical Summary
              <span className="w-7 h-px bg-current" />
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#102b49] mt-4">
              Material Specifications
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-3 leading-relaxed">
              A complete technical reference for all five layers in the system.
            </p>
          </motion.div>

          <div className="space-y-6">
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-[1.8rem] border border-slate-200 p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white text-xs font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                  <div>
                    <p className="font-extrabold text-[#102b49] text-sm sm:text-base">
                      {step.title}
                    </p>
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider">
                      {step.subtitle}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                  {step.specs.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between gap-4 py-2 border-b border-slate-100"
                    >
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        {s.label}
                      </span>
                      <span className="text-sm font-bold text-[#102b49] text-right">
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#153b61] via-[#0c2947] to-[#071426] px-6 py-14 sm:px-12 text-center text-white shadow-[0_25px_80px_rgba(7,20,38,0.2)]"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-emerald-300/20 bg-emerald-400/10 text-emerald-300 text-xs font-bold tracking-widest uppercase">
                <Sparkles size={14} />
                Ready to Get Started?
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4">
                Plan Your Installation with Confidence
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
                Use our calculator to estimate the EPS/GeoFoam volume and cost for
                your project, or contact our team for a detailed installation plan.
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

export default InstallationProcess;