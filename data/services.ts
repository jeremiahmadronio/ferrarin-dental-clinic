export interface ServiceOption {
  name: string;
  description: string;
  note: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface ServiceStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  categoryLabel: string;
  image?: string;
  imageFit?: "contain" | "cover";
  alt: string;
  summary: string;
  heroDescription: string;
  leadDoctor: string;
  stats: { value: string; label: string }[];
  optionsTitle: string;
  optionsSubtitle: string;
  options: ServiceOption[];
  journeyTitle: string;
  journey: ServiceStep[];
  faqs: ServiceFaqItem[];
  ctaHeadline: string;
  ctaSubtitle: string;
}

export const allServices: ServiceItem[] = [
  {
    slug: "braces",
    title: "Braces",
    categoryLabel: "Orthodontics",
    image: "/images/service-braces.png",
    imageFit: "contain",
    alt: "Dentist holding clear aligners and a dental model for Braces",
    summary:
      "Metal and self-ligating brackets tailored to straighten teeth and correct bite alignment.",
    heroDescription:
      "Straighten your teeth, improve your bite, and smile with confidence. Our customized orthodontic treatments use modern, gentle techniques tailored for adults and teens.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "12 to 24 Months", label: "Typical Treatment Time" },
      { value: "Every 4 to 6 Weeks", label: "Adjustment Visits" },
      { value: "Flexible Plans", label: "Installment Options Available" },
    ],
    optionsTitle: "Braces Options",
    optionsSubtitle: "Choose the right orthodontic system for your case",
    options: [
      {
        name: "Traditional Metal Braces",
        description:
          "The proven, durable method for reliable correction of crowding, spacing, and complex bite issues.",
        note: "Pricing upon assessment • Installment available",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Self-Ligating Braces",
        description:
          "Low-friction brackets designed for smoother tooth movement and comfortable monthly adjustments.",
        note: "Pricing upon assessment • Installment available",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Ceramic Braces",
        description:
          "Tooth-colored brackets that blend subtly with your natural enamel while delivering fixed-brace precision.",
        note: "Pricing upon assessment • Installment available",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Your Braces Process",
    journey: [
      {
        number: "01",
        title: "Exam & Diagnostics",
        description:
          "Oral check-up, Panoramic X-ray, and dental study models to map out your bite and tooth movement plan.",
      },
      {
        number: "02",
        title: "Cleaning & Bonding",
        description:
          "Teeth are cleaned and dried, brackets are bonded precisely to each tooth, and the initial archwire is placed.",
      },
      {
        number: "03",
        title: "Monthly Adjustments",
        description:
          "Short clinic visits every 4 to 6 weeks to change elastics, upgrade wires, and guide steady alignment.",
      },
      {
        number: "04",
        title: "Debonding & Retainers",
        description:
          "Brackets are removed, enamel is polished smooth, and custom retainers are fitted to lock in your results.",
      },
    ],
    faqs: [
      {
        question: "Does getting braces hurt?",
        answer:
          "Placement itself is painless. You may feel mild soreness for 2 to 4 days after bonding and adjustments as teeth begin moving, which eases with soft foods.",
      },
      {
        question: "How long does treatment take?",
        answer:
          "Typically 12 to 24 months, depending on bite complexity and consistent attendance at monthly adjustment visits.",
      },
      {
        question: "Do you offer installment payment plans?",
        answer:
          "Yes, flexible monthly installment options are available after your initial orthodontic assessment.",
      },
      {
        question: "What foods should I avoid?",
        answer:
          "Avoid very hard, sticky, or crunchy foods like nuts, hard candy, ice, and chewing gum to prevent detached brackets.",
      },
    ],
    ctaHeadline: "Ready for a healthier, straighter smile?",
    ctaSubtitle:
      "Schedule an orthodontic consultation at our Makati or BGC clinic today.",
  },
  {
    slug: "crowns-veneers",
    title: "Crowns / Veneers",
    categoryLabel: "Cosmetic & Restorative",
    image: "/images/service-crowns-veneers.png",
    imageFit: "contain",
    alt: "Dr. Donna holding a dental crown and veneer model",
    summary:
      "Custom ceramic crowns and porcelain veneers to restore tooth strength, shape, and natural aesthetics.",
    heroDescription:
      "Protect weakened teeth or enhance tooth shape and color with custom-crafted ceramic crowns and porcelain veneers matched to your natural smile.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "2 to 3 Visits", label: "Typical Completion" },
      { value: "Custom Shade", label: "Natural Color Matching" },
      { value: "Durable Ceramic", label: "Built for Everyday Comfort" },
    ],
    optionsTitle: "Crown & Veneer Options",
    optionsSubtitle: "Restorations selected based on tooth condition and goals",
    options: [
      {
        name: "Porcelain Veneers",
        description:
          "Thin ceramic shells bonded to the front surface of teeth to refine shape, shade, and spacing.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Zirconia Crowns",
        description:
          "High-strength, metal-free full-coverage crowns ideal for long-term durability and natural appearance.",
        note: "Pricing upon assessment • Popular choice",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "All-Ceramic Crowns",
        description:
          "Lifelike translucent crowns designed to restore chipped, cracked, or root-canal-treated teeth.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Crowns & Veneers Process",
    journey: [
      {
        number: "01",
        title: "Exam & Shade Matching",
        description:
          "We evaluate tooth strength, take X-rays if needed, and match the ideal ceramic shade to your smile.",
      },
      {
        number: "02",
        title: "Preparation & Impression",
        description:
          "Under local numbing, the tooth is conservatively shaped, an accurate mold is taken, and a temporary cover is placed.",
      },
      {
        number: "03",
        title: "Custom Lab Fabrication",
        description:
          "Dental technicians craft your porcelain veneer or zirconia crown to match exact bite and contour.",
      },
      {
        number: "04",
        title: "Try-In & Final Bonding",
        description:
          "We verify fit, color, and bite comfort before permanently cementing and polishing the restoration.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between crowns and veneers?",
        answer:
          "Veneers cover only the front surface of a tooth for cosmetic refinement, while crowns cover the entire tooth to restore strength and protection.",
      },
      {
        question: "Will my crowns or veneers look natural?",
        answer:
          "Yes. We match shade, translucency, and tooth proportions closely to your surrounding natural teeth.",
      },
      {
        question: "How many visits are required?",
        answer:
          "Most crown and veneer treatments are completed in 2 to 3 clinic visits.",
      },
    ],
    ctaHeadline: "Restore strength and confidence to your smile.",
    ctaSubtitle:
      "Book a consultation for Crowns or Veneers at our Makati or BGC clinic.",
  },
  {
    slug: "dental-implant",
    title: "Dental Implant",
    categoryLabel: "Restorative",
    image: "/images/service-implants.png",
    imageFit: "contain",
    alt: "Dentist holding a dental implant model for Dental Implant",
    summary:
      "Biocompatible titanium implants placed securely in the jaw to replace missing teeth permanently.",
    heroDescription:
      "Replace missing teeth with precision titanium implants planned using in-house 3D CBCT imaging. Designed to look, feel, and function like natural teeth.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "3D CBCT Guided", label: "In-House Digital Planning" },
      { value: "Medical Titanium", label: "Biocompatible Implant Post" },
      { value: "Long-Term Solution", label: "Fixed & Natural Feeling" },
    ],
    optionsTitle: "Implant Solutions",
    optionsSubtitle: "Permanent tooth replacement tailored to your bone support",
    options: [
      {
        name: "Single Tooth Implant",
        description:
          "Replaces one missing tooth independently without altering neighboring healthy teeth.",
        note: "Pricing upon assessment • Includes CBCT review",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Implant-Supported Bridge",
        description:
          "Restores multiple adjacent missing teeth with strong, stable implant anchors.",
        note: "Pricing upon assessment • Custom plan",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Full-Arch Restoration",
        description:
          "Comprehensive fixed replacement for patients missing most teeth on an upper or lower arch.",
        note: "Pricing upon assessment • Staged treatment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Dental Implant Process",
    journey: [
      {
        number: "01",
        title: "3D CBCT & Planning",
        description:
          "An in-house 3D CBCT scan measures bone width, density, and nerve position to plan exact placement.",
      },
      {
        number: "02",
        title: "Implant Placement",
        description:
          "Under local anesthesia and sterile surgical protocol, the titanium implant post is placed into the jawbone.",
      },
      {
        number: "03",
        title: "Osseointegration",
        description:
          "Over 3 to 6 months of healing, the surrounding bone fuses naturally to the titanium post for rock-solid support.",
      },
      {
        number: "04",
        title: "Abutment & Crown",
        description:
          "Once integrated, a connector abutment and custom shade-matched ceramic crown are secured in place.",
      },
    ],
    faqs: [
      {
        question: "Is dental implant surgery painful?",
        answer:
          "The procedure is performed under effective local anesthesia so you stay comfortable. Mild post-visit soreness is well managed with prescribed medication.",
      },
      {
        question: "How do I know if I qualify for an implant?",
        answer:
          "Our in-house 3D CBCT scan during consultation checks jawbone volume and confirms the safest plan for your case.",
      },
      {
        question: "How long does the complete process take?",
        answer:
          "Depending on healing and bone condition, treatment typically spans 3 to 6 months from placement to final crown.",
      },
    ],
    ctaHeadline: "Replace missing teeth with lasting confidence.",
    ctaSubtitle:
      "Schedule a 3D CBCT implant consultation at our Makati or BGC clinic.",
  },
  {
    slug: "dentures",
    title: "Dentures",
    categoryLabel: "Restorative",
    image: "/images/service-dentures.png",
    imageFit: "contain",
    alt: "Hand holding custom-fitted dental dentures",
    summary:
      "Comfortable, natural-looking partial and complete dentures custom-fitted for speech and chewing.",
    heroDescription:
      "Regain comfortable chewing and a confident smile with custom-fitted partial or complete dentures crafted for stability and natural appearance.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "Custom Fitted", label: "Precision Bite Impressions" },
      { value: "Partial or Full", label: "Matched to Your Needs" },
      { value: "Easy Maintenance", label: "Removable & Hygienic" },
    ],
    optionsTitle: "Denture Options",
    optionsSubtitle: "Comfortable prosthetic choices for partial or full arches",
    options: [
      {
        name: "Partial Dentures",
        description:
          "Replaces several missing teeth while keeping your remaining natural teeth supported and aligned.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Flexible Dentures",
        description:
          "Lightweight, gum-colored nylon base designed for discreet aesthetics and gentle comfort.",
        note: "Pricing upon assessment • Comfortable fit",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Complete Dentures",
        description:
          "Full upper or lower arch restoration crafted to support facial contours and natural speech.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Dentures Process",
    journey: [
      {
        number: "01",
        title: "Exam & Impressions",
        description:
          "We inspect your gums and remaining teeth, then take primary molds of your upper and lower arches.",
      },
      {
        number: "02",
        title: "Bite & Shade Record",
        description:
          "Jaw relationship measurements and tooth shade selection ensure natural facial support and bite height.",
      },
      {
        number: "03",
        title: "Wax Try-In",
        description:
          "You preview the teeth set in wax to check alignment, speech clarity, and smile appearance before final curing.",
      },
      {
        number: "04",
        title: "Delivery & Adjustments",
        description:
          "Your finished denture is fitted and polished, with follow-up adjustments to eliminate any pressure spots.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to get used to new dentures?",
        answer:
          "Most patients adjust within 1 to 2 weeks. Minor follow-up adjustments help fine-tune comfort while speaking and chewing.",
      },
      {
        question: "Can existing dentures be repaired or relined?",
        answer:
          "Yes. Bring your dentures for assessment and our dentists will advise whether relining, repair, or replacement is best.",
      },
    ],
    ctaHeadline: "Comfortable dentures tailored to your smile.",
    ctaSubtitle:
      "Book a denture consultation at our Makati or BGC clinic today.",
  },
  {
    slug: "gum-contouring",
    title: "Gum Contouring",
    categoryLabel: "Cosmetic",
    image: "/images/service-gum-contouring.jpeg",
    imageFit: "cover",
    alt: "Balanced smile after Gum Contouring treatment",
    summary:
      "Gentle gum reshaping to balance uneven gumlines and reveal a more harmonious smile.",
    heroDescription:
      "Reshape excess or uneven gum tissue gently and precisely to create cleaner tooth proportions and a balanced, confident smile.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "Single Visit", label: "Quick In-Clinic Procedure" },
      { value: "Gentle Technique", label: "Local Anesthesia Comfort" },
      { value: "Balanced Smile", label: "Even Gumline Proportions" },
    ],
    optionsTitle: "Gum Contouring Options",
    optionsSubtitle: "Personalized shaping based on your gumline symmetry",
    options: [
      {
        name: "Cosmetic Gum Reshaping",
        description:
          "Refines uneven gum margins across front teeth for balanced smile symmetry.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Gummy Smile Correction",
        description:
          "Gently reveals more natural tooth surface for patients who feel their teeth look short.",
        note: "Pricing upon assessment • Gentle care",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Pre-Veneer Contouring",
        description:
          "Prepares an even gumline foundation prior to crowns or porcelain veneers.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Gum Contouring Process",
    journey: [
      {
        number: "01",
        title: "Gumline Measurement",
        description:
          "Your dentist evaluates tooth-to-gum proportions and marks the ideal symmetrical contour line.",
      },
      {
        number: "02",
        title: "Local Anesthesia",
        description:
          "Gentle local numbing is applied so you stay calm, relaxed, and completely comfortable.",
      },
      {
        number: "03",
        title: "Precision Sculpting",
        description:
          "Excess gum tissue is carefully contoured and smoothed to reveal balanced tooth lengths.",
      },
      {
        number: "04",
        title: "Healing & Check-Up",
        description:
          "You receive gentle oral-care and soft-diet instructions, with healing typically smooth over 1 to 2 weeks.",
      },
    ],
    faqs: [
      {
        question: "Is gum contouring painful?",
        answer:
          "No. Effective local anesthesia is used so the procedure is gentle and comfortable, with mild tenderness during healing.",
      },
      {
        question: "How fast is recovery?",
        answer:
          "Most patients return to normal routines the same or next day, with gums healing smoothly over 1 to 2 weeks.",
      },
    ],
    ctaHeadline: "Reveal a balanced, symmetrical smile.",
    ctaSubtitle:
      "Book a gentle Gum Contouring consultation at our Makati or BGC clinic.",
  },
  {
    slug: "invisalign",
    title: "Invisalign",
    categoryLabel: "Orthodontics",
    image: "/images/service-invisalign.png",
    imageFit: "contain",
    alt: "Smiling patient holding an Invisalign clear aligner",
    summary:
      "Virtually invisible, removable clear aligners custom-engineered for discreet orthodontic care.",
    heroDescription:
      "Straighten your teeth without metal brackets or wires. Invisalign uses a series of smooth, custom-made clear aligners that fit seamlessly into your daily routine.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "Virtually Invisible", label: "Clear Removable Trays" },
      { value: "No Food Limits", label: "Remove to Eat & Brush" },
      { value: "Digital Preview", label: "Planned Step by Step" },
    ],
    optionsTitle: "Invisalign Plans",
    optionsSubtitle: "Clear aligner tiers matched to your alignment goals",
    options: [
      {
        name: "Invisalign Lite",
        description:
          "Designed for mild spacing, minor crowding, or subtle touch-ups after previous braces.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Invisalign Comprehensive",
        description:
          "Complete clear aligner treatment for moderate to complex alignment and bite correction.",
        note: "Pricing upon assessment • Digital plan",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Invisalign Teen",
        description:
          "Custom clear aligners tailored for growing teens with wear-time indicators.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Invisalign Process",
    journey: [
      {
        number: "01",
        title: "Exam & 3D Scan",
        description:
          "We evaluate your bite and capture a digital 3D scan to simulate each stage of tooth movement.",
      },
      {
        number: "02",
        title: "Custom Aligner Delivery",
        description:
          "Your personalized series of clear trays arrives; small tooth-colored attachments are placed if needed.",
      },
      {
        number: "03",
        title: "Daily Wear & Switching",
        description:
          "Wear aligners 20 to 22 hours daily, switching to the next set every 1 to 2 weeks with periodic check-ins.",
      },
      {
        number: "04",
        title: "Clear Retainers",
        description:
          "Once alignment is complete, custom clear retainers preserve your final smile long-term.",
      },
    ],
    faqs: [
      {
        question: "How many hours a day should I wear Invisalign?",
        answer:
          "Aligners should be worn 20 to 22 hours daily, removed only for eating, drinking anything besides water, and brushing.",
      },
      {
        question: "Is Invisalign suitable for complex cases?",
        answer:
          "Many moderate and complex cases can be treated with Invisalign. Your consultation will confirm if clear aligners or braces suit you best.",
      },
    ],
    ctaHeadline: "Straighten your smile discreetly with Invisalign.",
    ctaSubtitle:
      "Schedule an Invisalign assessment at our Makati or BGC clinic today.",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    categoryLabel: "Endodontics",
    image: "/images/service-root-canal.png",
    imageFit: "contain",
    alt: "Dental cross-section models showing Root Canal Treatment",
    summary:
      "Gentle, pain-relieving endodontic therapy to save infected or damaged natural teeth.",
    heroDescription:
      "Relieve persistent toothache and preserve your natural tooth. Our dentists perform gentle, modern root canal therapy focused on comfort and long-term tooth survival.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "Saves Your Tooth", label: "Avoids Extraction" },
      { value: "Painless Care", label: "Effective Local Anesthesia" },
      { value: "Digital X-Ray", label: "Accurate Canal Cleaning" },
    ],
    optionsTitle: "Endodontic Care Options",
    optionsSubtitle: "Targeted therapy based on tooth anatomy and infection",
    options: [
      {
        name: "Anterior Root Canal",
        description:
          "Gentle endodontic treatment for front teeth affected by deep decay or trauma.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Molar Root Canal",
        description:
          "Detailed multi-canal disinfection and sealing for back chewing teeth.",
        note: "Pricing upon assessment • X-ray guided",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Root Canal Retreatment",
        description:
          "Specialized care for previously treated teeth experiencing renewed infection or discomfort.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Root Canal Process",
    journey: [
      {
        number: "01",
        title: "X-Ray & Anesthesia",
        description:
          "Digital X-rays check root shape and infection extent, followed by thorough local anesthesia for a painless visit.",
      },
      {
        number: "02",
        title: "Canal Cleaning & Shaping",
        description:
          "Infected pulp tissue is gently removed, and the inner root canals are disinfected and shaped carefully.",
      },
      {
        number: "03",
        title: "Canal Filling & Sealing",
        description:
          "Clean canals are filled and sealed with biocompatible gutta-percha material to prevent reinfection.",
      },
      {
        number: "04",
        title: "Final Tooth Restoration",
        description:
          "A permanent filling or protective dental crown is placed to restore full biting strength.",
      },
    ],
    faqs: [
      {
        question: "Does a root canal hurt?",
        answer:
          "With modern anesthesia and gentle technique, a root canal feels similar to getting a routine dental filling and relieves the pain of infection.",
      },
      {
        question: "Will I need a crown after a root canal?",
        answer:
          "Back teeth and heavily damaged teeth usually benefit from a protective crown to prevent fractures.",
      },
    ],
    ctaHeadline: "Relieve tooth pain and save your natural tooth.",
    ctaSubtitle:
      "Book an endodontic evaluation at our Makati or BGC clinic today.",
  },
  {
    slug: "tmj-treatment",
    title: "TMJ Treatment",
    categoryLabel: "Jaw & Bite Therapy",
    image: "/images/service-tmj.png",
    imageFit: "contain",
    alt: "Dental articulator used in TMJ Treatment for jaw and bite therapy",
    summary:
      "Hands-on diagnosis and targeted therapy for jaw pain, clicking, clenching, and TMJ dysfunction.",
    heroDescription:
      "Find lasting relief from jaw clicking, facial tension, headaches, or difficulty chewing with personalized TMJ evaluation and bite therapy led by Dr. Donna Harder-Ferraren.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "Root-Cause Focus", label: "Bite & Joint Evaluation" },
      { value: "Non-Invasive", label: "Conservative Therapy First" },
      { value: "Hands-On Care", label: "Personalized Follow-Ups" },
    ],
    optionsTitle: "TMJ Therapy Options",
    optionsSubtitle: "Conservative solutions tailored to your jaw symptoms",
    options: [
      {
        name: "TMJ Diagnostic Evaluation",
        description:
          "Detailed assessment of jaw joint movement, muscle tenderness, bite alignment, and imaging.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Custom TMJ Splint / Nightguard",
        description:
          "Precision-fitted oral appliance designed to decompress the jaw joint and prevent clenching strain.",
        note: "Pricing upon assessment • Custom fitted",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Bite Alignment Therapy",
        description:
          "Long-term occlusal or orthodontic correction when bite imbalance drives chronic TMJ strain.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "TMJ Treatment Process",
    journey: [
      {
        number: "01",
        title: "Joint Exam & Imaging",
        description:
          "We assess jaw clicking, range of motion, muscle tension, bite contact, and CBCT imaging if indicated.",
      },
      {
        number: "02",
        title: "Impressions & Splint Design",
        description:
          "Accurate dental molds and bite records are taken to fabricate your custom TMJ stabilization splint.",
      },
      {
        number: "03",
        title: "Fitting & Calibration",
        description:
          "The appliance is fitted and balanced carefully to decompress the jaw joint and relax strained muscles.",
      },
      {
        number: "04",
        title: "Follow-Up Adjustments",
        description:
          "Periodic check-ins fine-tune bite balance and monitor steady relief of jaw pain and clicking.",
      },
    ],
    faqs: [
      {
        question: "What are common signs of TMJ dysfunction?",
        answer:
          "Jaw clicking or popping, pain while chewing, morning jaw stiffness, frequent headaches, or ear discomfort are common signs.",
      },
      {
        question: "Does TMJ treatment require surgery?",
        answer:
          "Most TMJ cases improve significantly with non-invasive therapy such as custom splints, bite adjustment, and targeted care.",
      },
    ],
    ctaHeadline: "Find relief from jaw pain and tension.",
    ctaSubtitle:
      "Schedule a hands-on TMJ evaluation at our Makati or BGC clinic today.",
  },
  {
    slug: "xray-cbct-panoramic",
    title: "X-Ray - CBCT, Panoramic",
    categoryLabel: "Diagnostics",
    image: "/images/service-xray.png",
    imageFit: "contain",
    alt: "Dentist holding a Panoramic dental X-ray result",
    summary:
      "In-house digital Panoramic X-ray and 3D CBCT imaging for fast, accurate one-stop dental planning.",
    heroDescription:
      "Skip outside imaging centers. Our clinic is equipped with digital Panoramic and 3D CBCT X-ray systems so your dentist can diagnose and plan treatments accurately in one visit.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "In-House Imaging", label: "One-Stop Clinic Convenience" },
      { value: "Low Radiation", label: "Modern Digital Sensors" },
      { value: "Instant Review", label: "Same-Visit Explanation" },
    ],
    optionsTitle: "Diagnostic Imaging Options",
    optionsSubtitle: "Clear digital views tailored to your dental procedure",
    options: [
      {
        name: "Periapical Digital X-Ray",
        description:
          "Focused close-up view of specific teeth and roots to detect cavities, infections, or bone loss.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Appointment",
      },
      {
        name: "Panoramic X-Ray",
        description:
          "Full-mouth wide view showing all teeth, wisdom teeth, sinuses, and jaw joints in one scan.",
        note: "Pricing upon assessment • Same-visit results",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "3D CBCT Scan",
        description:
          "High-resolution 3D imaging essential for dental implants, impacted wisdom teeth, and TMJ evaluation.",
        note: "Pricing upon assessment • Precision 3D",
        ctaLabel: "Book Appointment",
      },
    ],
    journeyTitle: "Dental Imaging Process",
    journey: [
      {
        number: "01",
        title: "Preparation",
        description:
          "Remove eyeglasses, earrings, or metal accessories and wear a protective lead apron.",
      },
      {
        number: "02",
        title: "Alignment",
        description:
          "Our staff positions you comfortably with a sterile bite guide so the scan captures clear angles.",
      },
      {
        number: "03",
        title: "15-Second Digital Scan",
        description:
          "The scanner rotates smoothly around your head in seconds with low radiation and zero discomfort.",
      },
      {
        number: "04",
        title: "Same-Visit Review",
        description:
          "Your dentist reviews the images directly with you on screen to explain findings and next steps.",
      },
    ],
    faqs: [
      {
        question: "Are dental X-rays and CBCT scans safe?",
        answer:
          "Yes. Modern digital systems use very low radiation doses, and protective shielding is always provided.",
      },
      {
        question: "Do I get the results right away?",
        answer:
          "Yes. Digital images appear immediately so your dentist can explain findings during the same appointment.",
      },
    ],
    ctaHeadline: "Fast, accurate diagnostics in one clinic visit.",
    ctaSubtitle:
      "Book a Panoramic X-ray or 3D CBCT scan at our Makati or BGC clinic.",
  },
  {
    slug: "zoom-teeth-whitening",
    title: "Zoom Teeth Whitening",
    categoryLabel: "Cosmetic",
    image: "/images/service-whitening.png",
    imageFit: "contain",
    alt: "Smiling patient after Zoom Teeth Whitening",
    summary:
      "Safe, in-clinic whitening treatment for a noticeably brighter smile in a single visit.",
    heroDescription:
      "Lift years of coffee, tea, and everyday stains safely under dentist supervision. Our in-clinic whitening protocol delivers even, natural-looking brightness with minimal sensitivity.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "45 to 60 Minutes", label: "Single Clinic Session" },
      { value: "Enamel-Safe Gel", label: "Dentist Supervised" },
      { value: "Same-Day Results", label: "Visible Brightness Boost" },
    ],
    optionsTitle: "Whitening Options",
    optionsSubtitle: "Brightening plans matched to your enamel sensitivity",
    options: [
      {
        name: "In-Clinic Zoom Whitening",
        description:
          "Light-activated professional whitening performed in one appointment for noticeable same-day results.",
        note: "Pricing upon assessment • Includes shade check",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Take-Home Whitening Kit",
        description:
          "Custom-fitted trays with dentist-prescribed whitening gel for gradual brightening at home.",
        note: "Pricing upon assessment • Custom trays",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Cleaning + Whitening Combo",
        description:
          "Oral prophylaxis before whitening so the gel works evenly across clean tooth surfaces.",
        note: "Pricing upon assessment • Recommended",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Zoom Whitening Process",
    journey: [
      {
        number: "01",
        title: "Shade Check & Prep",
        description:
          "We record your starting tooth shade, check enamel health, and ensure surfaces are clean.",
      },
      {
        number: "02",
        title: "Gum & Lip Protection",
        description:
          "A gentle cheek retractor and protective gum barrier shield soft tissues before gel application.",
      },
      {
        number: "03",
        title: "LED Light Cycles",
        description:
          "Professional whitening gel is applied and activated with LED light in controlled 15-minute cycles.",
      },
      {
        number: "04",
        title: "Soothing Gel & Aftercare",
        description:
          "Desensitizing gel is applied and you receive a simple 48-hour food and drink guide to preserve results.",
      },
    ],
    faqs: [
      {
        question: "Is Zoom Teeth Whitening safe for enamel?",
        answer:
          "Yes. When performed by a licensed dentist after checking your teeth and gums, professional whitening lifts stains safely.",
      },
      {
        question: "Will my teeth feel sensitive afterward?",
        answer:
          "Some patients experience mild, temporary sensitivity for 24 to 48 hours. We apply desensitizing care and adjust the protocol for sensitive teeth.",
      },
      {
        question: "Do I need dental cleaning before whitening?",
        answer:
          "A recent cleaning is recommended so plaque and tartar do not block the whitening gel from reaching enamel evenly.",
      },
    ],
    ctaHeadline: "Ready for a noticeably brighter smile?",
    ctaSubtitle:
      "Book a Zoom Teeth Whitening visit at our Makati or BGC clinic today.",
  },
  {
    slug: "oral-prophylaxis-cleaning",
    title: "Oral Prophylaxis / Cleaning",
    categoryLabel: "Preventive Care",
    image: "/images/service-prophylaxis.png",
    imageFit: "cover",
    alt: "Dentist performing gentle Oral Prophylaxis dental cleaning",
    summary:
      "Thorough ultrasonic scaling, polishing, and oral exam to keep teeth and gums healthy.",
    heroDescription:
      "Protect your teeth and gums from cavities and gum disease with gentle, thorough ultrasonic scaling and polishing every 6 months.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "30 to 45 Minutes", label: "Typical Visit Duration" },
      { value: "Every 6 Months", label: "Recommended Interval" },
      { value: "Early Prevention", label: "Protects Gums & Enamel" },
    ],
    optionsTitle: "Dental Cleaning Options",
    optionsSubtitle: "Preventive cleaning matched to your plaque and tartar level",
    options: [
      {
        name: "Regular / Moderate Cleaning",
        description:
          "Ultrasonic scaling and prophy polishing to remove everyday plaque, tartar, and light surface stains.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Heavy Cleaning",
        description:
          "Thorough ultrasonic scaling for heavier calculus buildup or tender, inflamed gums.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Mild Cleaning for Kids",
        description:
          "Extra-gentle pediatric cleaning and check-up designed to keep children relaxed and cavity-free.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Oral Prophylaxis Process",
    journey: [
      {
        number: "01",
        title: "Oral Examination",
        description:
          "Your dentist checks teeth, gums, and bite to note tartar buildup, early decay, or gum irritation.",
      },
      {
        number: "02",
        title: "Ultrasonic Scaling",
        description:
          "Gentle ultrasonic instruments loosen and wash away hardened plaque and tartar along the gumline.",
      },
      {
        number: "03",
        title: "Prophy Polishing",
        description:
          "A soft rotating cup with polishing paste smooths tooth enamel and lifts mild coffee or tea stains.",
      },
      {
        number: "04",
        title: "Rinse & Home Care Plan",
        description:
          "Final rinse, flossing check, and practical brushing tips tailored to your teeth and gums.",
      },
    ],
    faqs: [
      {
        question: "How often should I get oral prophylaxis?",
        answer:
          "Most patients should have a professional dental cleaning every 6 months, or every 3 to 4 months if wearing braces or managing gum sensitivity.",
      },
      {
        question: "Does ultrasonic dental cleaning hurt?",
        answer:
          "It is generally gentle and comfortable. Let your dentist know if you have sensitive teeth so power settings can be lowered.",
      },
      {
        question: "Why does cleaning cost depend on assessment?",
        answer:
          "Fees vary based on whether your case is mild, regular, moderate, or heavy buildup, which your dentist checks before starting.",
      },
    ],
    ctaHeadline: "Due for your 6-month dental cleaning?",
    ctaSubtitle:
      "Book a gentle Oral Prophylaxis visit at our Makati or BGC clinic today.",
  },
  {
    slug: "restoration",
    title: "Restoration",
    categoryLabel: "Restorative Care",
    image: "/images/service-restoration.jpeg",
    imageFit: "cover",
    alt: "Before and after tooth-colored dental restoration",
    summary:
      "Tooth-colored composite fillings for small, medium, and large cavities to restore natural function.",
    heroDescription:
      "Repair decayed, chipped, or worn teeth seamlessly with durable tooth-colored composite restorations matched closely to your natural enamel.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "Single Visit", label: "Completed in One Session" },
      { value: "Tooth-Colored", label: "Natural Composite Shade" },
      { value: "Small to Large", label: "Tailored to Cavity Size" },
    ],
    optionsTitle: "Restoration Options",
    optionsSubtitle: "Composite dental fillings based on cavity size and depth",
    options: [
      {
        name: "Small Restoration",
        description:
          "Conservative tooth-colored filling for early-stage surface cavities or minor enamel chips.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Medium Restoration",
        description:
          "Layered composite filling restoring moderate decay while preserving healthy surrounding tooth structure.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "Large Restoration",
        description:
          "Reinforced multi-surface buildup for deeper cavities or larger fractured tooth areas.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Dental Restoration Process",
    journey: [
      {
        number: "01",
        title: "Exam & Shade Match",
        description:
          "Your dentist inspects the cavity depth (with X-ray if needed) and selects a composite shade matching your tooth.",
      },
      {
        number: "02",
        title: "Gentle Decay Removal",
        description:
          "Local numbing is applied for deeper cavities, then decayed enamel is gently cleaned out.",
      },
      {
        number: "03",
        title: "Bonding & Light Curing",
        description:
          "Tooth-colored resin is layered precisely into the tooth and hardened with a curing light.",
      },
      {
        number: "04",
        title: "Bite Check & Polishing",
        description:
          "The filling is shaped to match your natural bite and polished smooth for comfortable chewing.",
      },
    ],
    faqs: [
      {
        question: "Will the dental filling match my natural tooth color?",
        answer:
          "Yes. We use shade-matched composite resin so the restoration blends naturally with your enamel.",
      },
      {
        question: "Is getting a dental restoration painful?",
        answer:
          "Small surface restorations often need no anesthesia, while medium and large cavities are numbed gently so the procedure is painless.",
      },
      {
        question: "How is restoration pricing determined?",
        answer:
          "Pricing depends on whether the cavity is small, medium, or large and how many tooth surfaces are involved.",
      },
    ],
    ctaHeadline: "Treat cavities early and protect your natural teeth.",
    ctaSubtitle:
      "Book a dental restoration visit at our Makati or BGC clinic today.",
  },
  {
    slug: "extraction",
    title: "Extraction",
    categoryLabel: "Oral Surgery",
    image: "/images/service-extraction.png",
    imageFit: "cover",
    alt: "Gentle tooth extraction dental procedure",
    summary:
      "Painless simple tooth extractions and impacted 3rd molar (wisdom tooth) surgery with guided recovery.",
    heroDescription:
      "When a damaged, severely decayed, or impacted tooth needs removal, our dentists perform gentle, painless extractions with clear step-by-step recovery care.",
    leadDoctor: "Dr. Donna Harder-Ferraren • 25+ Years Experience",
    stats: [
      { value: "Painless Care", label: "Effective Local Anesthesia" },
      { value: "Simple & Surgical", label: "Includes Impacted 3rd Molars" },
      { value: "Guided Recovery", label: "Clear Post-Op Support" },
    ],
    optionsTitle: "Extraction Options",
    optionsSubtitle: "Safe removal tailored to tooth position and root complexity",
    options: [
      {
        name: "Front & Premolar Extraction",
        description:
          "Gentle simple extraction for single-rooted front teeth or premolars that cannot be saved.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Consultation",
      },
      {
        name: "Molar Extraction",
        description:
          "Careful multi-rooted back tooth removal performed comfortably under local anesthesia.",
        note: "Pricing upon assessment",
        ctaLabel: "Book Now",
        featured: true,
      },
      {
        name: "3rd Molar (Impacted Wisdom Tooth)",
        description:
          "Surgical removal of impacted or partially erupted wisdom teeth planned with Panoramic or CBCT X-ray.",
        note: "Pricing upon assessment • X-ray guided",
        ctaLabel: "Book Consultation",
      },
    ],
    journeyTitle: "Tooth Extraction Process",
    journey: [
      {
        number: "01",
        title: "Exam & X-Ray Review",
        description:
          "We check the tooth and review digital X-rays to see root shape, bone position, and nearby nerves.",
      },
      {
        number: "02",
        title: "Painless Numbing",
        description:
          "Effective local anesthesia is administered and tested before starting so you feel no sharp pain.",
      },
      {
        number: "03",
        title: "Gentle Tooth Removal",
        description:
          "The tooth is carefully loosened and removed (with sutures placed if surgical wisdom tooth removal is done).",
      },
      {
        number: "04",
        title: "Gauze & Recovery Care",
        description:
          "Sterile gauze controls bleeding, and you leave with clear post-op medication and soft-diet instructions.",
      },
    ],
    faqs: [
      {
        question: "Does tooth extraction hurt?",
        answer:
          "Local anesthesia numbs the area completely so you only feel light pressure, not pain. Our dentists check your comfort at every step.",
      },
      {
        question: "Do I need an X-ray before wisdom tooth surgery?",
        answer:
          "Yes. A Panoramic X-ray or 3D CBCT scan (available in-house) shows exact root and nerve positions for safe surgical removal.",
      },
      {
        question: "How long does recovery take?",
        answer:
          "Simple extractions typically heal comfortably within a few days, while surgical 3rd molar removals usually settle over 5 to 7 days with proper aftercare.",
      },
    ],
    ctaHeadline: "Need a gentle, painless tooth extraction?",
    ctaSubtitle:
      "Schedule an evaluation at our Makati or BGC clinic today.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return allServices.find((service) => service.slug === slug);
}
