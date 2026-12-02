/**
 * Mechanical Engineering department content.
 * Program names and one-line descriptions are taken from the official
 * "KC Technology – Mechanical Engineering Training & Certification Programs"
 * brochure. Longer explanations describe the standard subject matter of each
 * topic; they do not add fees, durations, accreditation or placement claims.
 * Images are cropped from that brochure (public/images/mechanical).
 */

export const mechImg = (name: string) => `/images/mechanical/${name}.webp`;

export const mechIntro = {
  title: "Mechanical Engineering Training & Certification",
  pageTitle: "Mechanical Engineering Training & Certification Programs",
  subtitle: "Industry-Focused Technical Training for Engineering Graduates and Final-Year Students.",
  heroSubtitle: "From Learning to Certification – Your Professional Growth Partner.",
  overview:
    "KC Technology provides mechanical engineering training and certification support covering material testing, metallurgy, manufacturing processes, heat treatment, non-destructive testing, welding inspection, corrosion engineering and industrial inspection practices.",
  tags: ["Materials", "NDT", "Welding", "Corrosion", "Inspection", "API"],
  audience: [
    "Engineering Graduates",
    "Final-Year Engineering Students",
    "Mechanical Engineering Professionals",
    "Inspection and Quality Professionals",
  ],
  highlights: [
    { title: "Industry-Oriented Training", icon: "Factory" },
    { title: "Practical and Hands-on Learning", icon: "Wrench" },
    { title: "Certification Preparation", icon: "BadgeCheck" },
    { title: "Career Development Support", icon: "TrendingUp" },
  ],
} as const;

/** The ten training areas named in the brochure, for the landing-page overview. */
export const trainingAreas = [
  { title: "Material Testing", text: "Test material properties and evaluate performance for industrial applications.", image: "material-testing", href: "material-testing-metallurgy" },
  { title: "Metallurgy", text: "Structure–property relationships of metals, explained for non-metallurgists.", image: "replica-metallography", href: "material-testing-metallurgy" },
  { title: "Manufacturing Processes", text: "Machining, fabrication and industrial production methods.", image: "cnc-machining", href: "manufacturing-heat-treatment" },
  { title: "Mechanical Testing", text: "Tensile, hardness and other tests that quantify mechanical properties.", image: "tensile-testing", href: "material-testing-metallurgy" },
  { title: "Heat Treatment", text: "Processes that improve material properties and service life, including field heat treatment.", image: "heat-treatment-furnace", href: "manufacturing-heat-treatment" },
  { title: "Non-Destructive Testing", text: "VT, PT, MT, UT, RT and ET to find defects without damaging the part.", image: "ndt-ultrasonic", href: "non-destructive-testing" },
  { title: "Welding Inspection", text: "Welding processes, codes, inspection methods and acceptance criteria.", image: "welding", href: "welding-inspection" },
  { title: "Material Selection", text: "Choosing the right material for each operating environment.", image: "material-selection", href: "material-testing-metallurgy" },
  { title: "Corrosion Engineering", text: "Mechanisms, prevention, monitoring and control for asset integrity.", image: "corrosion-pipeline", href: "corrosion-engineering" },
  { title: "Industrial Inspection", text: "API-based inspection of pressure vessels, piping and storage tanks.", image: "refinery", href: "api-certification" },
] as const;

export const ndtMethods = [
  {
    code: "VT",
    name: "Visual Testing",
    principle: "Direct or aided (magnifiers, borescopes) examination of a surface under adequate lighting.",
    detects: "Surface cracks, porosity, undercut, misalignment, corrosion and weld profile issues.",
  },
  {
    code: "PT",
    name: "Liquid Penetrant Testing",
    principle: "A coloured or fluorescent liquid seeps into surface-breaking flaws and is drawn out by a developer.",
    detects: "Surface-breaking cracks, laps and porosity on non-porous materials.",
  },
  {
    code: "MT",
    name: "Magnetic Particle Testing",
    principle: "A magnetised ferromagnetic part leaks flux at discontinuities, which attracts fine magnetic particles.",
    detects: "Surface and near-surface cracks in ferromagnetic materials such as carbon steel.",
  },
  {
    code: "UT",
    name: "Ultrasonic Testing",
    principle: "High-frequency sound pulses travel through the material and reflect from internal boundaries and flaws.",
    detects: "Internal flaws, lack of fusion, laminations and wall-thickness loss.",
  },
  {
    code: "RT",
    name: "Radiographic Testing",
    principle: "X-rays or gamma rays pass through the part; differences in absorption form an image on film or a detector.",
    detects: "Volumetric flaws such as porosity, slag inclusions and incomplete penetration in welds and castings.",
  },
  {
    code: "ET",
    name: "Eddy Current Testing",
    principle: "An alternating magnetic field induces eddy currents in a conductor; flaws change the coil's impedance.",
    detects: "Surface cracks, conductivity changes and wall thinning in tubes and conductive materials.",
  },
] as const;

export const apiPrograms = [
  { code: "API 571", title: "Damage Mechanisms in Refining Industries", text: "Damage mechanisms affecting fixed equipment in refining – their causes, affected materials, appearance and inspection methods." },
  { code: "API 577", title: "Metallurgy and Welding", text: "Welding processes, welding metallurgy, procedure and welder qualification, and weld inspection for refinery equipment." },
  { code: "API 580", title: "Risk-Based Inspection", text: "Principles of risk-based inspection (RBI): probability and consequence of failure, and prioritising inspection effort." },
  { code: "API 588", title: "Source Inspection for Fixed Equipment", text: "Inspection activities at the manufacturer's facility to confirm fixed equipment meets purchase requirements." },
  { code: "API 579", title: "Fitness-for-Service Overview", text: "An overview of fitness-for-service assessment for equipment with flaws or damage, to support run, repair or replace decisions." },
  { code: "API 510", title: "Pressure Vessel Inspection", text: "In-service inspection, repair, alteration and rerating of pressure vessels." },
  { code: "API 570", title: "Piping Inspection", text: "Inspection, repair and alteration of in-service metallic piping systems." },
  { code: "API 653", title: "Aboveground Storage Tank Inspection", text: "Inspection, repair, alteration and reconstruction of aboveground storage tanks." },
] as const;

export const apiDisclaimer =
  "These are training and certification-preparation programs on API standards. KC Technology does not claim to be an API-authorised training provider. API certification examinations are conducted by the American Petroleum Institute, and certification depends on meeting API's own eligibility and examination requirements.";

export const trainingSupport = [
  { title: "Industry-Oriented Training", text: "Practical and application-based learning aligned with industry standards such as API, ASME and ASTM.", icon: "Factory" },
  { title: "Certification Preparation", text: "Comprehensive training for API, NDT and other relevant international certifications.", icon: "BadgeCheck" },
  { title: "Hands-on Practical Sessions", text: "Lab and field-based demonstrations for material testing, welding, NDT and inspection techniques.", icon: "Wrench" },
  { title: "Study Material and Expert Guidance", text: "Well-structured course content, industry codes, standards and real-time case studies.", icon: "BookOpen" },
  { title: "Career and Placement Support", text: "Guidance on career opportunities in inspection, QA/QC, refinery, oil and gas, and manufacturing sectors. (Guidance only – employment is not guaranteed.)", icon: "TrendingUp" },
  { title: "Project and Case Study Assistance", text: "Support for industrial projects, failure analysis and hands-on industry case studies.", icon: "Users" },
] as const;

export type MechProgram = { title: string; text: string; topics?: string[]; image?: string };

export type MechCategory = {
  slug: string;
  title: string;
  navLabel: string;
  short: string;
  intro: string;
  explanation: string[];
  image: string;
  gallery: { image: string; alt: string }[];
  programs: MechProgram[];
  topics: string[];
  applications: string[];
  related: string[];
  icon: string;
};

export const mechCategories: MechCategory[] = [
  {
    slug: "material-testing-metallurgy",
    title: "Material Testing & Metallurgy",
    navLabel: "Material Testing & Metallurgy",
    short: "Understand materials, test their properties and evaluate their performance for industrial applications.",
    intro:
      "Every inspection and engineering decision starts with the material. This program builds a working understanding of how metals behave, how their properties are measured, and how material documentation is verified.",
    explanation: [
      "Mechanical tests such as tensile, hardness and impact testing quantify strength, ductility and toughness. Metallography – preparing, etching and examining a polished sample under a microscope – reveals the microstructure that controls those properties.",
      "In industry, materials arrive with a Material Test Certificate (MTC). Reading an MTC correctly and checking its chemical and mechanical results against the purchase specification is a core skill for inspection and QA/QC engineers.",
    ],
    image: "material-testing",
    gallery: [
      { image: "material-testing", alt: "Material testing laboratory with metallographic microscope and steel samples" },
      { image: "tensile-testing", alt: "Tensile testing machine gripping a test specimen" },
      { image: "material-selection", alt: "Steel bars, pipes and plates used for material selection" },
    ],
    programs: [
      { title: "Material Testing", text: "Understand materials, test their properties and evaluate their performance for industrial applications.", image: "material-testing" },
      {
        title: "Material Test Certificate (MTC) Review & Verification",
        text: "How to interpret and verify Material Test Certificates – heat numbers, chemical composition, mechanical test results and compliance with the specified material standard.",
        topics: ["Structure of an MTC", "Chemical and mechanical results", "Checking against specifications", "Traceability and heat numbers"],
      },
      {
        title: "Metallurgy for Non-Metallurgists",
        text: "Fundamental metallurgy concepts for engineers and inspectors without a specialised metallurgy background.",
        topics: ["Crystal structure and phases", "Iron–carbon basics", "Alloying elements", "Structure–property relationships"],
      },
      {
        title: "Mechanical Testing & Material Metallography",
        text: "Material testing methods, mechanical properties and metallographic examination of microstructures.",
        topics: ["Tensile, hardness and impact tests", "Specimen preparation", "Etching and microscopy", "Interpreting microstructures"],
        image: "tensile-testing",
      },
      { title: "Material Selection", text: "Learn the principles and factors for selecting the right material for different operating environments.", image: "material-selection" },
    ],
    topics: ["Mechanical properties of metals", "Tensile, hardness and impact testing", "Metallographic sample preparation", "Microstructure examination", "MTC interpretation and verification", "Material selection criteria"],
    applications: ["Incoming material inspection", "QA/QC documentation review", "Supporting failure investigations", "Choosing materials for service conditions"],
    related: ["manufacturing-heat-treatment", "material-identification-testing", "failure-analysis"],
    icon: "Microscope",
  },
  {
    slug: "manufacturing-heat-treatment",
    title: "Manufacturing & Heat Treatment",
    navLabel: "Manufacturing & Heat Treatment",
    short: "Learn modern manufacturing processes, machining and fabrication techniques, and heat treatment to improve material properties.",
    intro:
      "How a component is made and heat treated decides how it will perform in service. This program connects manufacturing methods with the heat treatment steps that set final properties.",
    explanation: [
      "Manufacturing covers casting, forming, machining (including CNC) and fabrication by cutting and welding. Each route leaves its own characteristics, such as residual stress, surface finish and grain structure.",
      "Heat treatment – annealing, normalising, hardening, tempering and post-weld heat treatment – changes microstructure to achieve the required strength, toughness or stress relief. Field heat treatment applies these processes on site, for example to welded joints in piping.",
    ],
    image: "cnc-machining",
    gallery: [
      { image: "cnc-machining", alt: "CNC milling machine cutting a gear" },
      { image: "heat-treatment-furnace", alt: "Heat treatment furnace with glowing steel blocks" },
      { image: "material-testing", alt: "Molten metal being poured in a foundry" },
    ],
    programs: [
      { title: "Manufacturing Methods", text: "Learn modern manufacturing processes, machining and fabrication techniques used in industry.", image: "cnc-machining" },
      {
        title: "Manufacturing Processes",
        text: "Manufacturing fundamentals, machining, fabrication and industrial production processes.",
        topics: ["Casting and forming", "Machining and CNC", "Fabrication", "Production planning basics"],
      },
      {
        title: "Heat Treatment & Field Heat Treatment",
        text: "Study heat treatment processes to improve material properties and service life.",
        topics: ["Annealing and normalising", "Hardening and tempering", "Post-weld heat treatment", "On-site (field) heat treatment"],
        image: "heat-treatment-furnace",
      },
    ],
    topics: ["Casting, forming and machining", "CNC machining fundamentals", "Fabrication processes", "Heat treatment cycles", "Post-weld heat treatment", "Field heat treatment practice"],
    applications: ["Fabrication shops", "Pressure equipment manufacturing", "Weld stress relief on site", "Improving component service life"],
    related: ["material-testing-metallurgy", "welding-inspection", "failure-analysis"],
    icon: "Cog",
  },
  {
    slug: "non-destructive-testing",
    title: "Non-Destructive Testing (NDT)",
    navLabel: "Non-Destructive Testing",
    short: "Learn NDT techniques such as VT, PT, MT, UT, RT and ET to identify defects without damaging the material.",
    intro:
      "Non-destructive testing finds flaws in materials and welds while leaving the component fit for service. It is central to fabrication quality control and in-service inspection.",
    explanation: [
      "Each NDT method relies on a different physical principle, so each finds different kinds of flaws. Surface methods (VT, PT, MT) detect flaws at or near the surface; volumetric methods (UT, RT) find internal flaws; ET suits conductive materials and tubing.",
      "Choosing the right method, following a written procedure and judging indications against acceptance criteria are as important as operating the equipment.",
    ],
    image: "ndt-ultrasonic",
    gallery: [
      { image: "ndt-ultrasonic", alt: "Ultrasonic flaw detector being used on a welded pipe" },
      { image: "welding", alt: "Welding of a component to be inspected" },
      { image: "pressure-vessel", alt: "Pressure vessel and piping inspected with NDT" },
    ],
    programs: [
      {
        title: "Non-Destructive Testing (NDT) Overview",
        text: "An overview of NDT methods, inspection principles, defect identification, inspection procedures and practical inspection applications.",
        topics: ["NDT overview", "NDT inspection principles", "Defect identification", "Inspection procedures", "Practical inspection applications"],
      },
    ],
    topics: ["NDT overview", "Inspection principles", "Defect identification", "Inspection procedures", "Practical inspection applications", "Method selection"],
    applications: ["Weld inspection in fabrication", "In-service inspection of plant equipment", "Thickness monitoring", "Quality control of castings and forgings"],
    related: ["welding-inspection", "corrosion-engineering", "api-certification"],
    icon: "ScanSearch",
  },
  {
    slug: "welding-inspection",
    title: "Welding Inspection and Quality Control",
    navLabel: "Welding Inspection",
    short: "Understand welding processes, codes, inspection methods and acceptance criteria including AWS and ASME.",
    intro:
      "Welds are often the most critical joints in a structure or pressure system. Welding inspectors make sure they are made correctly, inspected properly and documented completely.",
    explanation: [
      "The program covers common welding processes, welding symbols, procedure and welder qualification, and the defects each process can produce – porosity, lack of fusion, cracks, undercut and slag inclusions.",
      "Inspection is carried out before, during and after welding, and results are judged against acceptance criteria in the applicable code, such as AWS D1.1 for structural steel or ASME Section IX and the ASME B31 piping codes.",
    ],
    image: "welding",
    gallery: [
      { image: "welding", alt: "Welder at work with sparks" },
      { image: "ndt-ultrasonic", alt: "Ultrasonic inspection of a pipe weld" },
      { image: "pressure-vessel", alt: "Welded pressure equipment" },
    ],
    programs: [
      {
        title: "Welding Inspection",
        text: "Understand welding processes, codes, inspection methods and acceptance criteria (including AWS/ASME).",
        topics: ["Welding fundamentals", "Welding inspection", "Welding defects", "Welding quality control", "Welding inspection documentation", "Applicable AWS and ASME standards"],
        image: "welding",
      },
    ],
    topics: ["Welding fundamentals and processes", "Welding symbols and joint design", "Welding defects and causes", "Visual weld inspection", "Quality control and documentation (WPS, PQR, WPQ)", "AWS and ASME code requirements"],
    applications: ["Structural steel fabrication", "Pressure vessel and piping fabrication", "Shutdown and maintenance work", "QA/QC documentation"],
    related: ["non-destructive-testing", "manufacturing-heat-treatment", "api-certification"],
    icon: "Flame",
  },
  {
    slug: "corrosion-engineering",
    title: "Corrosion Engineering",
    navLabel: "Corrosion Engineering",
    short: "Understand corrosion mechanisms, prevention, monitoring and control methods for long-term asset integrity.",
    intro:
      "Corrosion is one of the main causes of degradation in pipelines, refineries and process plants. Understanding it is essential to keep assets safe and reliable.",
    explanation: [
      "Corrosion is an electrochemical process. Its forms include uniform corrosion, pitting, galvanic, crevice and erosion corrosion, and stress corrosion cracking – each with its own causes and appearance.",
      "Control methods include material selection, coatings, cathodic protection and inhibitors, while monitoring uses thickness measurement, corrosion coupons and probes to track degradation over time.",
    ],
    image: "corrosion-pipeline",
    gallery: [
      { image: "corrosion-pipeline", alt: "Corroded flanged pipeline" },
      { image: "refinery", alt: "Oil refinery at dusk" },
      { image: "pressure-vessel", alt: "Process plant piping and vessel" },
    ],
    programs: [
      {
        title: "Basics of Corrosion / Corrosion Engineering",
        text: "Understand corrosion mechanisms, prevention, monitoring and control methods for long-term asset integrity.",
        topics: ["Corrosion fundamentals", "Corrosion mechanisms", "Corrosion prevention", "Corrosion monitoring", "Corrosion control", "Industrial corrosion applications"],
        image: "corrosion-pipeline",
      },
    ],
    topics: ["Corrosion fundamentals", "Forms and mechanisms of corrosion", "Prevention: materials, coatings, cathodic protection", "Monitoring: thickness, coupons, probes", "Corrosion control programs", "Industrial case examples"],
    applications: ["Oil & gas pipelines", "Refineries and petrochemical plants", "Storage tanks", "Asset integrity management"],
    related: ["api-certification", "non-destructive-testing", "failure-analysis"],
    icon: "Droplets",
  },
  {
    slug: "api-certification",
    title: "American Petroleum Institute (API) Certification Courses",
    navLabel: "API Certification Training",
    short: "Specialized training for API standards and inspection-related knowledge to build expertise in inspection, metallurgy, RBI and fitness-for-service.",
    intro:
      "API standards are widely used for inspecting refinery and process equipment. These programs prepare engineers and inspectors to understand and apply the codes covered by API's individual certification programs.",
    explanation: [
      "The courses cover the body of knowledge for each standard: damage mechanisms (API 571), welding metallurgy (API 577), risk-based inspection (API 580), source inspection (API 588), fitness-for-service (API 579), and inspection of pressure vessels (API 510), piping (API 570) and storage tanks (API 653).",
      "Training focuses on understanding the codes, worked examples and practice questions, so participants can apply the standards on the job and prepare for API's examinations.",
    ],
    image: "refinery",
    gallery: [
      { image: "refinery", alt: "Refinery towers lit at dusk" },
      { image: "refinery-inspector", alt: "Inspector with a tablet in front of a refinery" },
      { image: "pressure-vessel", alt: "Pressure vessel and piping in a process plant" },
    ],
    programs: [],
    topics: ["Damage mechanisms", "Welding metallurgy", "Risk-based inspection", "Source inspection", "Fitness-for-service", "Pressure vessel, piping and tank inspection"],
    applications: ["Refinery and petrochemical inspection", "Oil & gas asset integrity", "Third-party and source inspection", "Inspection planning"],
    related: ["corrosion-engineering", "welding-inspection", "non-destructive-testing"],
    icon: "ShieldCheck",
  },
  {
    slug: "material-identification-testing",
    title: "Material Identification & Field Testing",
    navLabel: "Material Identification & Testing",
    short: "PMI using XRF, field hardness testing (UCI, Leeb) and in-situ replica metallography for on-site material evaluation.",
    intro:
      "Many material checks have to be done in the field, on installed equipment. This program covers three hands-on techniques used to verify and assess materials in service.",
    explanation: [
      "Positive Material Identification (PMI) with a handheld XRF analyser confirms alloy composition and grade, preventing mix-ups such as carbon steel installed where an alloy steel is required.",
      "Portable hardness testers (UCI and Leeb) estimate strength and check heat treatment on site, and in-situ replica metallography lets inspectors examine microstructure without cutting a sample – useful for assessing creep and other in-service degradation.",
    ],
    image: "pmi-xrf",
    gallery: [
      { image: "pmi-xrf", alt: "Inspector using a handheld XRF analyser on a pipe" },
      { image: "hardness-testing", alt: "Portable hardness tester reading 185 HV" },
      { image: "replica-metallography", alt: "Replica film taken from a pipe surface and its microstructure" },
    ],
    programs: [
      {
        title: "Positive Material Identification Using XRF",
        text: "Hands-on training on material verification using XRF for alloy and grade identification in the field.",
        topics: ["PMI fundamentals", "XRF equipment introduction", "Alloy identification", "Material grade verification", "Field inspection applications"],
        image: "pmi-xrf",
      },
      {
        title: "Field Hardness Testing",
        text: "Learn portable hardness testing methods such as UCI and Leeb for in-situ evaluation of material strength and condition.",
        topics: ["Hardness testing fundamentals", "UCI testing", "Leeb testing", "Portable hardness testing equipment", "Industrial applications"],
        image: "hardness-testing",
      },
      {
        title: "In-situ Replica Metallography (Hands-on Training)",
        text: "Learn replica preparation, surface examination and microstructure analysis for in-service condition assessment.",
        topics: ["Replica preparation", "Surface examination", "Metallographic analysis", "Microstructure examination", "In-service condition assessment"],
        image: "replica-metallography",
      },
    ],
    topics: ["PMI with handheld XRF", "Alloy and grade verification", "UCI and Leeb hardness methods", "Surface preparation for field tests", "Replica preparation", "Microstructure assessment in service"],
    applications: ["Verifying alloy piping and fittings", "Checking post-weld heat treatment", "Remaining-life and condition assessment", "Shutdown inspection"],
    related: ["material-testing-metallurgy", "failure-analysis", "api-certification"],
    icon: "Gauge",
  },
  {
    slug: "failure-analysis",
    title: "Failure & Root Cause Analysis",
    navLabel: "Failure Analysis",
    short: "Understand failure modes, root cause analysis and prevention through real industrial case studies.",
    intro:
      "When a component fails, finding the true root cause prevents it happening again. This program teaches a structured approach to failure investigation.",
    explanation: [
      "Investigations combine background information, visual and fractographic examination, material testing and metallography to identify the failure mechanism – for example fatigue, overload, creep, corrosion or wear.",
      "Root cause analysis then links the mechanism to its underlying cause, such as design, material, manufacturing or operating conditions, so that effective corrective and preventive actions can be defined.",
    ],
    image: "failure-analysis",
    gallery: [
      { image: "failure-analysis", alt: "Cracked gear tooth showing a fatigue failure" },
      { image: "corrosion-pipeline", alt: "Corrosion damage on a pipeline" },
      { image: "replica-metallography", alt: "Microstructure examination during failure analysis" },
    ],
    programs: [
      {
        title: "Failure & Root Cause Analysis",
        text: "Understand failure modes, root cause analysis and prevention through real industrial case studies.",
        topics: ["Failure investigation", "Failure mechanisms", "Root cause identification", "Material-related failures", "Industrial case studies", "Failure prevention"],
        image: "failure-analysis",
      },
    ],
    topics: ["Failure investigation steps", "Fracture and failure mechanisms", "Root cause identification", "Material-related failures", "Industrial case studies", "Corrective and preventive actions"],
    applications: ["Plant reliability improvement", "Warranty and quality investigations", "Maintenance planning", "Design and material improvements"],
    related: ["material-testing-metallurgy", "material-identification-testing", "corrosion-engineering"],
    icon: "SearchCheck",
  },
];

export const getMechCategory = (slug: string) => mechCategories.find((c) => c.slug === slug);
export const mechHref = (slug: string) => `/mechanical-engineering/${slug}`;
