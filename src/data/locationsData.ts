// src/data/locationsData.ts
// Location landing pages: the clinic is in Hampton Hill; these pages serve
// patients searching from nearby towns.

export interface LocationInfo {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  travelNote: string;
  nearbyAreas: string[];
}

export const locationsData: LocationInfo[] = [
  {
    slug: "teddington",
    name: "Teddington",
    seoTitle: "Physiotherapy in Teddington | Physio Clinic — Body First UK",
    seoDescription:
      "Looking for a physiotherapist in Teddington? Body First UK is minutes away in Hampton Hill — HCPC-registered physios, from £65, evening & Sunday hours. Book now.",
    intro: [
      "If you're looking for a physiotherapist in Teddington, Body First UK is just a few minutes away in Hampton Hill — a short drive over Teddington Lock or down the High Street. Our clinic offers expert physiotherapy, sports massage, shockwave therapy and dry needling, with appointments from 9am to 8pm on weekdays and on Sunday mornings and afternoons.",
      "We treat the conditions Teddington patients come to us with every week: back pain and sciatica, running and rugby injuries from Bushy Park and the local clubs, shoulder and knee pain, and rehabilitation after surgery. Every treatment plan starts with a thorough assessment, so we treat the cause of your pain — not just the symptoms.",
    ],
    travelNote:
      "From Teddington town centre we're around 5 minutes by car via Park Road and Hampton Hill High Street, or a short bus ride (routes 285, R68 and 33 stop nearby). Free and metered parking is available around Hampton Hill High Street.",
    nearbyAreas: ["Teddington", "Hampton Wick", "Fulwell", "Strawberry Hill", "Hampton Hill"],
  },
  {
    slug: "twickenham",
    name: "Twickenham",
    seoTitle: "Physiotherapy in Twickenham | Physio Clinic — Body First UK",
    seoDescription:
      "Physiotherapy for Twickenham patients at Body First UK, Hampton Hill — sports injuries, back pain, shockwave therapy from £65. HCPC-registered. Book online today.",
    intro: [
      "Body First UK welcomes many patients from Twickenham, just across the river in Hampton Hill. Whether it's a rugby injury from the local clubs, pain from training for the London Marathon, or a stiff neck from desk work, our HCPC-registered physiotherapists will assess you properly and build a recovery plan around your goals.",
      "Our services include hands-on physiotherapy, sports massage, shockwave therapy for stubborn tendon pain, dry needling, and foot scan & gait analysis for runners. We are registered with all major insurers including Bupa, AXA, Aviva and Vitality, and treatment starts from £65 with transparent pricing.",
    ],
    travelNote:
      "From Twickenham we're about 10 minutes by car via the A316 or through Strawberry Hill and Fulwell. Buses 33 and R70 stop close to the clinic, and Hampton station (a short walk away) connects to Twickenham in minutes.",
    nearbyAreas: ["Twickenham", "Strawberry Hill", "Whitton", "St Margarets", "Fulwell"],
  },
  {
    slug: "hampton",
    name: "Hampton",
    seoTitle: "Physiotherapy in Hampton | Physio Clinic — Body First UK",
    seoDescription:
      "Your local physiotherapy clinic for Hampton — Body First UK in Hampton Hill. Back pain, sports injuries, post-surgery rehab from £65. Book online or call today.",
    intro: [
      "Body First UK is the local physiotherapy clinic for Hampton residents — we're based right next door in Hampton Hill, at 38 High Street. Our team treats back and neck pain, joint problems, sports injuries and post-surgical rehabilitation, combining hands-on treatment with exercise programmes that fit real life.",
      "With weekday appointments until 8pm and Sunday opening, it's easy to fit treatment around work and family. We're HCPC and CSP registered, accept all major health insurance, and publish our prices openly — treatment starts from £65 with no hidden costs.",
    ],
    travelNote:
      "From Hampton village we're 3–4 minutes by car up Hampton Hill, or a short ride on the 111 or R68 bus. Hampton station is close by, and there's parking around the High Street.",
    nearbyAreas: ["Hampton", "Hampton Hill", "Hampton Court", "Hampton Wick", "Hanworth"],
  },
  {
    slug: "fulwell",
    name: "Fulwell",
    seoTitle: "Physiotherapy in Fulwell | Physio Clinic — Body First UK",
    seoDescription:
      "Physiotherapy near Fulwell at Body First UK, Hampton Hill — minutes from Fulwell station. Sports injuries, back pain & rehab from £65. Book your assessment today.",
    intro: [
      "Living in Fulwell? Your nearest physiotherapy clinic is Body First UK in Hampton Hill — a few minutes' walk or drive from Fulwell station. We help local patients recover from sports injuries, manage back, neck and joint pain, and get back to the activities they love, from Bushy Park runs to weekend football.",
      "Your first appointment includes a full assessment and a clear treatment plan. Alongside physiotherapy we offer sports massage, dry needling, shockwave therapy, ultrasound therapy and lymphatic drainage, all under one roof, with evening and Sunday appointments available.",
    ],
    travelNote:
      "We're roughly half a mile from Fulwell station — an easy walk down Wellington Road, or 2 minutes by car. The 33, 481 and R70 buses also stop nearby on Hampton Hill High Street.",
    nearbyAreas: ["Fulwell", "Hampton Hill", "Teddington", "Twickenham", "Hampton"],
  },
  {
    slug: "sunbury",
    name: "Sunbury",
    seoTitle: "Physiotherapy in Sunbury | Physio Clinic — Body First UK",
    seoDescription:
      "Physiotherapy for Sunbury-on-Thames patients at Body First UK, Hampton Hill. Expert physio, shockwave & sports massage from £65. Easy drive via the A308. Book now.",
    intro: [
      "Patients from Sunbury-on-Thames choose Body First UK in Hampton Hill for physiotherapy that goes beyond a quick rub and a sheet of exercises. Our clinicians take time to find the root cause of your problem — whether it's back pain, a running injury, a frozen shoulder or recovery after surgery — and agree a plan with measurable progress.",
      "The clinic offers physiotherapy, osteopathy, sports massage, shockwave therapy, dry needling and gait analysis, with appointments until 8pm on weekdays and on Sundays. We're registered with Bupa, AXA, Aviva, Vitality and other major insurers, and self-pay treatment starts from £65.",
    ],
    travelNote:
      "From Sunbury we're about 10–12 minutes by car via the A308 through Hampton. Kempton Park and Sunbury Cross are on the way, and there's parking around Hampton Hill High Street when you arrive.",
    nearbyAreas: ["Sunbury-on-Thames", "Kempton Park", "Hampton", "Ashford", "Shepperton"],
  },
  {
    slug: "kingston",
    name: "Kingston upon Thames",
    seoTitle: "Physiotherapy in Kingston upon Thames | Body First UK",
    seoDescription:
      "Physiotherapy for Kingston upon Thames patients at Body First UK, Hampton Hill — back pain, sports injuries & rehab from £65. HCPC-registered physios. Book now.",
    intro: [
      "Many of our patients travel from Kingston upon Thames to Body First UK in Hampton Hill for physiotherapy with a proper assessment and a plan that progresses — not the same treatment repeated every visit. We treat back and neck pain, running and gym injuries, shoulder and knee problems, and post-surgical rehabilitation.",
      "Alongside hands-on physiotherapy we offer sports massage, shockwave therapy, dry needling, osteopathy and foot scan & gait analysis — popular with Kingston's many runners and cyclists along the Thames towpath. We accept Bupa, AXA, Aviva, Vitality and other major insurers, and self-pay treatment starts from £65.",
    ],
    travelNote:
      "From Kingston town centre we're about 15 minutes by car via the A308 past Hampton Court Palace, or by train to Hampton station via Teddington. The 111 bus from Kingston also stops near the clinic.",
    nearbyAreas: ["Kingston upon Thames", "Hampton Wick", "Teddington", "New Malden", "Surbiton"],
  },
  {
    slug: "molesey",
    name: "Molesey",
    seoTitle: "Physiotherapy in Molesey | Physio Clinic — Body First UK",
    seoDescription:
      "Looking for a physiotherapist in East or West Molesey? Body First UK is just over Hampton Court Bridge — expert physio from £65, evenings & Sundays. Book today.",
    intro: [
      "Body First UK is just over Hampton Court Bridge from Molesey — one of the closest physiotherapy clinics for East and West Molesey residents. We help patients with back pain and sciatica, sports injuries from the local cricket, football and rowing clubs, joint pain, and rehabilitation after operations.",
      "Your first visit includes a full assessment and honest advice about what will help, how many sessions you're likely to need, and what you can do at home to speed things up. Evening appointments until 8pm and Sunday opening make it easy to fit treatment around work.",
    ],
    travelNote:
      "From East Molesey we're around 5 minutes by car across Hampton Court Bridge and along the A308; from West Molesey about 10 minutes via Hampton. The 411 and 461 buses stop on Hampton Hill High Street.",
    nearbyAreas: ["East Molesey", "West Molesey", "Hampton Court", "Hampton", "Thames Ditton"],
  },
  {
    slug: "esher",
    name: "Esher",
    seoTitle: "Physiotherapy in Esher | Physio Clinic — Body First UK",
    seoDescription:
      "Physiotherapy for Esher patients at Body First UK, Hampton Hill — sports injuries, back pain, shockwave therapy from £65. HCPC-registered. Book online today.",
    intro: [
      "Patients from Esher choose Body First UK in Hampton Hill for thorough, evidence-based physiotherapy. We regularly treat golf and tennis injuries from Esher's clubs, running injuries, back and neck pain, and longer-standing problems like tendon pain — where our shockwave therapy service can help when standard treatment has stalled.",
      "Every plan is built around your goals, whether that's getting back on the golf course, training without pain, or simply sleeping comfortably again. We're registered with all major insurers and publish our prices openly, with treatment from £65.",
    ],
    travelNote:
      "From Esher High Street we're about 15 minutes by car via Hampton Court and the A308. Esher station connects to Hampton Court station, a short bus or taxi ride from the clinic.",
    nearbyAreas: ["Esher", "Claygate", "Hinchley Wood", "East Molesey", "Thames Ditton"],
  },
  {
    slug: "epsom",
    name: "Epsom",
    seoTitle: "Physiotherapy in Epsom | Physio Clinic — Body First UK",
    seoDescription:
      "Worth the trip from Epsom: Body First UK in Hampton Hill offers expert physiotherapy, shockwave therapy & gait analysis from £65. HCPC-registered. Book online.",
    intro: [
      "Some of our Epsom patients first come to Body First UK for a specific service — shockwave therapy for stubborn tendon pain, or foot scan & gait analysis for running injuries — and stay for the quality of care. Our Hampton Hill clinic combines hands-on physiotherapy with honest advice and measurable progress at every session.",
      "We treat back and neck pain, sports injuries, joint problems and post-surgical rehabilitation, and we're registered with Bupa, AXA, Aviva, Vitality and other major insurers. With weekday appointments until 8pm, an after-work visit from Epsom is straightforward.",
    ],
    travelNote:
      "From Epsom we're around 25 minutes by car via the A240 and A308 through Kingston and Hampton Court. Epsom station trains run to Raynes Park and Wimbledon, where you can connect towards Hampton Court and Hampton.",
    nearbyAreas: ["Epsom", "Ewell", "Stoneleigh", "Ashtead", "Chessington"],
  },
  {
    slug: "whitton",
    name: "Whitton",
    seoTitle: "Physiotherapy in Whitton | Physio Clinic — Body First UK",
    seoDescription:
      "Physiotherapy for Whitton patients at Body First UK, Hampton Hill — minutes away. Back pain, sports injuries & rehab from £65. HCPC-registered. Book online today.",
    intro: [
      "Whitton is one of the closest communities to our Hampton Hill clinic — Body First UK is a few minutes away on the High Street. We treat Whitton patients for back and neck pain, running and rugby injuries, shoulder and knee problems, and rehabilitation after surgery, always starting with a thorough assessment.",
      "As well as physiotherapy we offer sports massage, dry needling, shockwave therapy, osteopathy and foot scan & gait analysis under one roof. With appointments until 8pm on weekdays and Sunday opening, treatment fits around work and family life — and prices start from £65, published openly.",
    ],
    travelNote:
      "From Whitton we're about 5 minutes by car via Nelson Road and Hampton Hill, or a short ride on the 481 or H22 bus. Whitton station is close to the A316 for an easy drive over.",
    nearbyAreas: ["Whitton", "Twickenham", "Fulwell", "Hampton Hill", "Hounslow"],
  },
  {
    slug: "hounslow",
    name: "Hounslow",
    seoTitle: "Physiotherapy in Hounslow | Physio Clinic — Body First UK",
    seoDescription:
      "Physiotherapy for Hounslow patients at Body First UK, Hampton Hill — expert physio, shockwave & sports massage from £65. HCPC-registered, all insurers. Book now.",
    intro: [
      "Patients from Hounslow come to Body First UK in Hampton Hill for physiotherapy that starts with listening: a full assessment, a clear explanation of what's causing your pain, and a treatment plan with measurable progress. We treat back pain and sciatica, sports injuries, joint and muscle pain, and post-surgical rehabilitation.",
      "The clinic brings together physiotherapy, osteopathy, sports massage, shockwave therapy, dry needling and gait analysis, so your care isn't limited to one approach. We're registered with Bupa, AXA, Aviva, Vitality and other major insurers, and self-pay treatment starts from £65.",
    ],
    travelNote:
      "From Hounslow town centre we're around 12–15 minutes by car via the A314 through Hanworth, or the 111 bus runs from Hounslow towards Hampton and stops near the clinic.",
    nearbyAreas: ["Hounslow", "Hanworth", "Whitton", "Isleworth", "Feltham"],
  },
  {
    slug: "hanworth",
    name: "Hanworth",
    seoTitle: "Physiotherapy in Hanworth | Physio Clinic — Body First UK",
    seoDescription:
      "Physiotherapy for Hanworth patients at Body First UK, Hampton Hill — just down the road. Back pain, sports injuries & shockwave from £65. Book online today.",
    intro: [
      "Hanworth is right on our doorstep — Body First UK in Hampton Hill is just down Hampton Road West. We look after Hanworth patients with back and neck pain, sports and gym injuries, shoulder, hip and knee problems, and structured rehabilitation after surgery or fractures.",
      "Your treatment can combine physiotherapy with sports massage, dry needling, shockwave therapy, osteopathy and foot scan & gait analysis, all in one clinic. Evening appointments run until 8pm Monday to Friday and we're open Sundays too, with clear self-pay prices from £65 and cover from all major insurers.",
    ],
    travelNote:
      "From Hanworth we're about 5 minutes by car via Hampton Road West (A312) into Hampton Hill, or a short hop on the 111 or 285 bus. Free and paid parking is available near the High Street.",
    nearbyAreas: ["Hanworth", "Feltham", "Hampton", "Sunbury", "Hounslow"],
  },
];

export const findLocationBySlug = (slug: string): LocationInfo | undefined =>
  locationsData.find((l) => l.slug === slug);
