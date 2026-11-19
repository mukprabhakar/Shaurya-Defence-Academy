/**
 * Cadet handbook.
 *
 * Transcribed from the academy's cadet rulebook, training schedule and hostel
 * handbook. Conduct rules, the weekly routine, the mess menu and the kit
 * checklist are all editable in Admin → Handbook.
 */

export type RuleSeed = {
  group:
    | "Attendance"
    | "Turnout & grooming"
    | "Academics"
    | "Phones & devices"
    | "Hostel & mess"
    | "Zero tolerance"
    | "Weekly routine";
  title: string;
  detail: string;
};

export const handbookRules: RuleSeed[] = [
  {
    group: "Attendance",
    title: "Minimum 90% attendance",
    detail:
      "Cadets must maintain at least 90% attendance in physical training, academic lectures and weekly mock tests to remain eligible for the final test series and the SSB or PET camps.",
  },
  {
    group: "Attendance",
    title: "Zero tolerance for tardiness",
    detail:
      "Reporting late to the parade ground, classroom or dining hall invites extra physical drills — front rolls, push-ups, extra laps — or disciplinary demerit points.",
  },
  {
    group: "Attendance",
    title: "Leave and out-pass procedure",
    detail:
      "Leave is sanctioned only for medical emergencies, family weddings or official competitive examinations. Day-scholars submit a signed parent application; residential cadets obtain a written out-pass from the warden at least 24 hours in advance.",
  },
  {
    group: "Turnout & grooming",
    title: "Mandatory dress code",
    detail:
      "Academy PT kit — tracksuit or t-shirt, shorts, white socks and running shoes — on the ground, and the academy classroom uniform during lectures.",
  },
  {
    group: "Turnout & grooming",
    title: "Haircut and shaving",
    detail:
      "Male cadets keep a neat crew or military haircut and are clean-shaven every morning, except Sikh cadets wearing a neat turban or patka. Female cadets tie hair tightly in a bun or plait with a black hairnet.",
  },
  {
    group: "Turnout & grooming",
    title: "Prohibited items",
    detail:
      "Fancy hairstyles, long nails, nail polish, rings, chains, bracelets, religious threads beyond permissible norms, and tattoos are prohibited.",
  },
  {
    group: "Academics",
    title: "Compulsory weekly tests",
    detail:
      "Weekly OMR or CBT examinations and fortnightly physical trials are mandatory. Absence without prior medical approval from the academy doctor attracts a penalty.",
  },
  {
    group: "Academics",
    title: "Zero cheating policy",
    detail:
      "Using unfair means in a mock test or copying assignments results in immediate suspension and formal intimation to parents.",
  },
  {
    group: "Academics",
    title: "Study hall and library",
    detail:
      "Pin-drop silence is observed during evening self-study. Library books are returned within seven days, unmarked and undamaged.",
  },
  {
    group: "Phones & devices",
    title: "Ground and academic ban",
    detail:
      "Mobile phones, smartwatches, earphones and gaming consoles are strictly banned on the training ground and inside classroom blocks.",
  },
  {
    group: "Phones & devices",
    title: "Hostel deposit rule",
    detail:
      "Residential cadets deposit smartphones with the hostel warden on check-in. Phones are issued on Sundays between 10:00 and 12:00 to speak with parents.",
  },
  {
    group: "Phones & devices",
    title: "Confiscation",
    detail:
      "Any unauthorised phone, SIM card or electronic gadget recovered during a surprise inspection is confiscated until course completion.",
  },
  {
    group: "Hostel & mess",
    title: "Wake-up and lights out",
    detail:
      "Cadets rise at the first whistle — 04:30 — and observe strict silence after lights out at 22:15.",
  },
  {
    group: "Hostel & mess",
    title: "Room and kit inspection",
    detail:
      "Beds made with hospital corners, mosquito nets folded, uniforms hung neatly, and PT and drill shoes polished every morning before 05:00.",
  },
  {
    group: "Hostel & mess",
    title: "Dining hall decorum",
    detail:
      "Arrive in proper dress, maintain queue discipline, and finish all food taken. Outside junk food, carbonated drinks and unapproved protein supplements are banned.",
  },
  {
    group: "Hostel & mess",
    title: "Visitor hours",
    detail:
      "Only parents or guardians registered on the admission form may meet cadets on Sundays between 10:00 and 16:00 in the designated visitor lounge.",
  },
  {
    group: "Zero tolerance",
    title: "Substance abuse",
    detail:
      "Possession, consumption or supply of alcohol, cigarettes, vapes, gutkha, tobacco or any narcotic or performance-enhancing drug.",
  },
  {
    group: "Zero tolerance",
    title: "Ragging and violence",
    detail:
      "Ragging juniors, physical fights, groupism, caste or regional remarks, or disrespect towards instructors, wardens and mess staff.",
  },
  {
    group: "Zero tolerance",
    title: "Property damage and theft",
    detail:
      "Vandalism of academy infrastructure, GTO obstacles or hostel property. Repair costs are deducted from the security deposit.",
  },
  {
    group: "Zero tolerance",
    title: "Unauthorised exit",
    detail:
      "Scaling boundary walls or leaving the campus or hostel premises at any hour without a signed out-pass.",
  },
  {
    group: "Weekly routine",
    title: "Wednesday — mid-week special",
    detail:
      "Dedicated GTO outdoor group tasks — progressive group task, snake race, command task — for officer batches, and timed 1600 m / 5 km speed trials for soldier and police batches.",
  },
  {
    group: "Weekly routine",
    title: "Saturday — test and inspection day",
    detail:
      "Full-length OMR or CBT mock test from 08:30 to 12:30, weekly performance analysis, and the commandant's kit and room inspection.",
  },
  {
    group: "Weekly routine",
    title: "Sunday — rest, laundry and parent connect",
    detail:
      "Late wake-up at 06:30, laundry and room cleaning, phone issuance from 10:00 to 12:00, visitor hours from 10:00 to 16:00, and a motivational defence film in the evening.",
  },
];

export type MessDaySeed = {
  day: string;
  prePT: string;
  breakfast: string;
  lunch: string;
  dinner: string;
};

export const messMenu: MessDaySeed[] = [
  {
    day: "Monday",
    prePT: "Soaked chana or moong sprouts, banana",
    breakfast: "Aloo paratha (2), curd, pickle, milk or tea",
    lunch: "Arhar dal, mix veg, roti, rice, salad",
    dinner: "Chana dal, bhindi or seasonal veg, roti, kheer",
  },
  {
    day: "Tuesday",
    prePT: "Boiled eggs (2) or paneer cubes, apple",
    breakfast: "Poha or upma, jalebi, sprouts, milk",
    lunch: "Rajma masala, jeera rice, roti, boondi raita",
    dinner: "Moong dal, aloo gobhi, roti, rice, salad",
  },
  {
    day: "Wednesday",
    prePT: "Soaked almonds and raisins, seasonal fruit",
    breakfast: "Stuffed gobhi or paneer paratha, curd, tea or milk",
    lunch: "Kadhi pakora, aloo jeera, rice, roti, salad",
    dinner: "Egg curry or matar paneer, dal, roti, rice",
  },
  {
    day: "Thursday",
    prePT: "Sprouts chaat, banana or papaya",
    breakfast: "Idli or vada sambar, coconut chutney, milk",
    lunch: "Chole masala, bhature or puri, rice, green salad",
    dinner: "Masoor dal, lauki or tori sabzi, roti, custard",
  },
  {
    day: "Friday",
    prePT: "Boiled eggs (2) or soya chunks, fruit",
    breakfast: "Daliya, sweet or salted, brown bread and butter, milk",
    lunch: "Dal makhani, seasonal veg, roti, pulao, raita",
    dinner: "Mix dal, aloo matar, roti, rice, halwa",
  },
  {
    day: "Saturday",
    prePT: "Sprouts, lemon water, seasonal fruit",
    breakfast: "Bedmi puri, aloo sabzi, curd, tea or milk",
    lunch: "Khichdi or dal fry, papad, aloo chokha, curd",
    dinner: "Shahi paneer or chicken curry, dal, roti, rice",
  },
  {
    day: "Sunday",
    prePT: "Fruit bowl and milk after the morning run",
    breakfast: "Chole kulche or masala dosa, lassi or tea",
    lunch: "Special veg biryani or pulao, raita, dal, salad",
    dinner: "Light dal, seasonal veg, roti, gulab jamun",
  },
];

export type KitSeed = {
  group: "Training & academic" | "Personal & hostel";
  item: string;
};

export const kitItems: KitSeed[] = [
  { group: "Training & academic", item: "Cushioned running shoes (2 pairs) and white cotton socks (4 pairs)" },
  { group: "Training & academic", item: "Academy PT uniform (2 sets) and classroom uniform (2 sets), issued at campus" },
  { group: "Training & academic", item: "Black formal leather shoes for SSB and interview drills, with shoe polish kit" },
  { group: "Training & academic", item: "Heavy-duty backpack, 1-litre steel water bottle, geometry and stationery kit" },
  { group: "Training & academic", item: "Six spiral registers, highlighters, and UPSC / SSC previous-year question banks" },
  { group: "Personal & hostel", item: "Single bedsheets (2), pillow covers (2), light blanket or quilt for the season" },
  { group: "Personal & hostel", item: "Mosquito net, bath towels (2), bathroom slippers, undergarments (6 sets)" },
  { group: "Personal & hostel", item: "Basic toiletries — soap, toothbrush, paste, shaving kit, comb, hair oil, nail cutter" },
  { group: "Personal & hostel", item: "Two steel locks with duplicate keys, one key deposited with the hostel warden" },
  { group: "Personal & hostel", item: "Prescribed personal medicines with the doctor's prescription, and Aadhaar / ID copies" },
];
