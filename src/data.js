// Everything the 3D scenes and the viewer show. Facts come from the CV and the
// project slides; nothing here is invented.

export const projects = [
  {
    id: 'epd',
    name: 'Process map and fixes for SPED',
    module: 'EPD, CA1 · team presentation',
    summary:
      'SPED sells products, repairs devices and was getting complaints about slow replies, late deliveries and stock-outs. We mapped the order-to-delivery process, scored seven problems on four weighted criteria, and redrew three processes around one Odoo record.',
    slides: [
      { src: 'img/epd-01.webp', alt: 'As-is swimlane map with eight lanes, from customer to planning.', caption: 'The full as-is map, one lane for each department.' },
      { src: 'img/epd-02.webp', alt: 'Swimlane maps of the purchase process and the repair and upgrade process.', caption: 'The purchase and the repair and upgrade processes, traced from the case annex.' },
      { src: 'img/epd-03.webp', alt: 'Swimlane map of planning and procurement.', caption: 'Planning and procurement: weekly sales data feeds a monthly forecast, then purchase orders.' },
      { src: 'img/epd-10.webp', alt: 'Table scoring seven opportunities, top three highlighted.', caption: 'Seven problems scored on evidence, breadth, loyalty and profit. Out-of-stock came top at 4.0 of 5.' },
      { src: 'img/epd-04.webp', alt: 'Before and after maps of the purchase process.', caption: 'Purchase, before and after: from manual orders and separate databases to automated workflows.' },
      { src: 'img/epd-05.webp', alt: 'Slide listing changes to the purchase process.', caption: 'One Odoo record for customer, product and stock, risk-based approval and barcode checks.' },
      { src: 'img/epd-06.webp', alt: 'Before and after maps of the repair and upgrade process.', caption: 'Repair and upgrade: from Excel work orders and many handoffs to digital work orders.' },
      { src: 'img/epd-07.webp', alt: 'Slide listing changes to the repair process.', caption: 'Odoo Repairs replaces Excel, Engineering quotes customers directly, approvals depend on risk.' },
      { src: 'img/epd-08.webp', alt: 'Before and after maps of planning and procurement.', caption: 'Planning: from monthly forecasts and reactive buying to weekly reviews.' },
      { src: 'img/epd-09.webp', alt: 'Slide listing changes to planning.', caption: 'Weekly reviews, safety stock, supplier lead time, reorder points and low-stock alerts.' },
    ],
  },
  {
    id: 'wfp',
    name: 'Food price dashboard',
    module: 'Excel dashboard · World Food Programme data',
    summary:
      'An Excel dashboard on WFP price records for the Philippines: 17 regions, 8 ingredients, 3 dishes. It tells a restaurant when and where to buy each ingredient and which dish no longer makes its margin.',
    slides: [
      { src: 'img/wfp-01.webp', alt: 'Recommendations sheet with filters, answer cards and data checks.', caption: 'Every card follows the filters and says what the data shows, what to do and what to check next month.' },
      { src: 'img/wfp-02.webp', alt: 'Menu pricing dashboard with plate cost charts.', caption: 'Menu pricing: plate cost against a 35% food cost limit for three dishes.' },
      { src: 'img/wfp-03.webp', alt: 'Buying dashboard with seven charts.', caption: 'Buying: which ingredients to lock, when each is cheapest and which region sells it for less.' },
    ],
  },
  {
    id: 'delta',
    name: 'Stock tracking research for MINDS',
    module: 'DELTA, CA1 · client project',
    summary:
      'MINDS wanted stock records it could trust across its locations and events. We coded 427 interview quotes into 7 themes, compared four sites, and turned six insights into one combined solution.',
    slides: [
      { src: 'img/delta-01.webp', alt: 'Slide on research methods: secondary research, client questions and site visits.', caption: 'Secondary research from 13 checked sources, a client briefing and site visits.' },
      { src: 'img/delta-02.webp', alt: 'Slide on the expert interview, content analysis and triangulation.', caption: 'An expert interview, 427 coded quotes, and triangulation that logged 3 contradictions.' },
      { src: 'img/delta-03.webp', alt: 'Slide comparing four sites by how stock is tracked.', caption: 'Four sites compared. The OASIS shop had the highest pain level.' },
    ],
  },
];

export const artworks = [
  {
    src: 'img/art-butterfly.webp', w: 952, h: 535,
    title: 'Butterfly over dark water', stage: 'Finished · digital painting',
    alt: 'A pale glowing butterfly with grey, blue and orange wings over dark navy water patterned with faint spirals.',
  },
  {
    src: 'img/art-landscape.webp', w: 991, h: 699,
    title: 'Valley landscape', stage: 'In progress · line work',
    alt: 'Line drawing of a mountain valley with a winding river, a twisted tree and a large sun.',
  },
  {
    src: 'img/art-brush.webp', w: 873, h: 843,
    title: 'Character with a giant brush', stage: 'In progress · flat colour',
    alt: 'A cat-eared character in a dark hoodie leaning on an oversized paintbrush among crumpled paper.',
  },
];

export const contact = {
  email: 'Tangys.25@ichat.sp.edu.sg',
  linkedin: 'https://www.linkedin.com/in/tang-yan-sheng/',
  bluesky: 'https://bsky.app/profile/bastet-doesart.bsky.social',
};

// The bookshelf. One book per certificate or event.
// To fill a book in: put the files in img/books/<id>/, then list the
// certificates in `certs` and the photos in `photos`, each with a caption. Add
// `wide: true` to landscape pictures, so that two of them share a page. e.g.
//   photos: [{ src: 'img/books/maritime/1.jpg', caption: 'At the M.O.L. booth' }]
// Books with no photos show labelled empty pages.
// Books are shown in A to Z order by title, whatever order they are listed in.
export const shelves = [
  { id: 'experience', label: 'Experiences' },
];

export const books = ([
  { id: 'maritime', shelf: 'experience', title: 'Singapore Maritime Week', year: '2026', color: '#1f4e79', note: 'Industry attendee. Spoke with shipping lines, classification societies and maritime start-ups.',
    photos: [
      { src: 'img/books/maritime/1.webp', caption: "At Singapore Maritime Week 2026" },
    ] },
  { id: 'lex', shelf: 'experience', title: 'LeX Vietnam field research', year: '2026', color: '#7a3b1d', note: 'Two weeks in a sugar-making village near Da Nang, mapping production from cane to product.',
    certs: [
      { src: 'img/books/lex/cert.webp', caption: "Certificate of Completion, Learning Express 2026" },
    ],
    photos: [
      { src: 'img/books/lex/1.webp', caption: "In the village, with one of the people we met" },
      { src: 'img/books/lex/2.webp', caption: "Setting off from Singapore", wide: true },
      { src: 'img/books/lex/3.webp', caption: "Gala dinner at Duy Tan University, Da Nang", wide: true },
      { src: 'img/books/lex/4.webp', caption: "Exploring the old town" },
      { src: 'img/books/lex/5.webp', caption: "Making a friend in the old town" },
      { src: 'img/books/lex/6.webp', caption: "Fan and straw hat on", wide: true },
      { src: 'img/books/lex/7.webp', caption: "The covered bridge", wide: true },
      { src: 'img/books/lex/8.webp', caption: "Yellow walls of the old town" },
      { src: 'img/books/lex/9.webp', caption: "By the river", wide: true },
    ] },
  { id: 'policy', shelf: 'experience', title: 'Youth Policy Competition, 2nd place', year: '2026', color: '#5b1f2e', note: 'Team of four. Youth online safety framework, defended in a live Q&A.',
    certs: [
      { src: 'img/books/policy/cert.webp', caption: "Certificate of Achievement, First Runner-Up" },
    ],
    photos: [
      { src: 'img/books/policy/1.webp', caption: "Award presentation", wide: true },
      { src: 'img/books/policy/2.webp', caption: "The team with our certificate", wide: true },
      { src: 'img/books/policy/3.webp', caption: "Inside the auditorium at NUS" },
      { src: 'img/books/policy/4.webp', caption: "After the prize ceremony", wide: true },
      { src: 'img/books/policy/5.webp', caption: "With the team", wide: true },
      { src: 'img/books/policy/6.webp', caption: "One more with everyone", wide: true },
    ] },
  { id: 'asean', shelf: 'experience', title: 'Youth Model ASEAN, Lao PDR', year: '2026', color: '#24503f', note: 'Delegate for Lao PDR on ASEAN\'s ageing population, plus an AWS industry visit.',
    certs: [
      { src: 'img/books/asean/cert.webp', caption: "Certificate of Participation, Delegate" },
    ],
    photos: [
      { src: 'img/books/asean/1.webp', caption: "Representing Lao PDR in committee", wide: true },
      { src: 'img/books/asean/2.webp', caption: "Our committee", wide: true },
      { src: 'img/books/asean/3.webp', caption: "Dressed for the conference" },
      { src: 'img/books/asean/4.webp', caption: "On stage at the conference" },
      { src: 'img/books/asean/5.webp', caption: "Industry visit to Amazon Web Services", wide: true },
      { src: 'img/books/asean/6.webp', caption: "Inside the AWS office", wide: true },
      { src: 'img/books/asean/7.webp', caption: "At AWS" },
    ] },
  { id: 'mos', shelf: 'experience', title: 'MOS Expert: Excel', year: '2026', color: '#1d6b45', note: 'Microsoft Office Specialist Expert certification, Microsoft 365 Apps.',
    certs: [
      { src: 'img/books/mos/cert.webp', caption: "Microsoft Office Specialist, Excel Expert", wide: true },
    ],
    photos: [] },
  { id: 'vietnamese', shelf: 'experience', title: 'Vietnamese Breakthrough Module', year: '2026', color: '#8a6a1d', note: 'Temasek Polytechnic language module.',
    certs: [
      { src: 'img/books/vietnamese/cert.webp', caption: "Certificate of Completion, Temasek Polytechnic", wide: true },
    ],
    photos: [] },
  { id: 'rpst', shelf: 'experience', title: 'RP and ST Logistics supply chain lab', year: '2025', color: '#3d3f7a', note: 'Industry tour: RFID, IoT dashboards and smart racks for live inventory.',
    photos: [
      { src: 'img/books/rpst/1.webp', caption: "At the RP and ST Logistics Healthcare Supply Chain Lab" },
    ] },
  { id: 'polyforum', shelf: 'experience', title: 'Polytechnic Forum 2026', year: '2026', color: '#1b5c66', note: 'Five days with students from every polytechnic on what success and merit mean in Singapore. Interviewed seniors at an elderly centre and joined a dialogue with the Prime Minister.',
    photos: [
      { src: 'img/books/polyforum/1.webp', caption: "With Prime Minister Lawrence Wong" },
      { src: 'img/books/polyforum/2.webp', caption: "Dialogue session with the Prime Minister" },
      { src: 'img/books/polyforum/3.webp', caption: "Polytechnic Forum 2026", wide: true },
      { src: 'img/books/polyforum/4.webp', caption: "With my group in the main hall", wide: true },
      { src: 'img/books/polyforum/5.webp', caption: "Presenting our ideas", wide: true },
      { src: 'img/books/polyforum/6.webp', caption: "Group discussion", wide: true },
      { src: 'img/books/polyforum/7.webp', caption: "Building our idea in bricks and paper", wide: true },
      { src: 'img/books/polyforum/8.webp', caption: "Group photo by the flip chart", wide: true },
      { src: 'img/books/polyforum/9.webp', caption: "New friends from other polytechnics" },
      { src: 'img/books/polyforum/10.webp', caption: "Between sessions" },
      { src: 'img/books/polyforum/11.webp', caption: "With a fellow SP student" },
    ] },
  { id: 'sylp', shelf: 'experience', title: 'Singapore Young Leaders Programme', year: '2026', color: '#7a2440', note: 'Three-day National Youth Council camp on leading a team: adapting, listening and bringing out the best in others.',
    photos: [
      { src: 'img/books/sylp/1.webp', caption: "Everyone on the programme", wide: true },
      { src: 'img/books/sylp/2.webp', caption: "My group on stage", wide: true },
      { src: 'img/books/sylp/3.webp', caption: "On the ropes" },
      { src: 'img/books/sylp/4.webp', caption: "Group 16" },
      { src: 'img/books/sylp/5.webp', caption: "Outdoors with the group", wide: true },
      { src: 'img/books/sylp/6.webp', caption: "Sunset at camp", wide: true },
      { src: 'img/books/sylp/7.webp', caption: "At the closing ceremony" },
      { src: 'img/books/sylp/8.webp', caption: "Out exploring" },
      { src: 'img/books/sylp/9.webp', caption: "At the mission wall", wide: true },
      { src: 'img/books/sylp/10.webp', caption: "With friends from camp", wide: true },
      { src: 'img/books/sylp/11.webp', caption: "Under the globe", wide: true },
      { src: 'img/books/sylp/12.webp', caption: "Learning with SAVH", wide: true },
      { src: 'img/books/sylp/13.webp', caption: "A quiet minute" },
    ] },
  { id: 'switch', shelf: 'experience', title: 'SWITCH innovation week', year: '2025', color: '#8a2f22', note: 'Singapore Week of Innovation and Technology. Went booth to booth to see where new technology is taking the market.',
    photos: [
      { src: 'img/books/switch/1.webp', caption: "At SWITCH, 31 October 2025" },
    ] },
  { id: 'batam', shelf: 'experience', title: 'Diplomacy lecture, Batam', year: '2025', color: '#2f5a3a', note: 'Lecture by a Singapore Vice Consul on cross-border work and Singapore and Indonesia relations.',
    photos: [
      { src: 'img/books/batam/1.webp', caption: "At the lecture, 2 July 2025", wide: true },
    ] },
  { id: 'portfolio', shelf: 'experience', title: 'Portfolio workshop', year: '2025', color: '#54483a', note: 'Learned who a portfolio is for and why to start early. This site is what came of it.',
    photos: [
      { src: 'img/books/portfolio/1.webp', caption: "At the workshop, 20 June 2025", wide: true },
    ] },
  { id: 'taekwondo', shelf: 'experience', title: 'Taekwondo black belt, 1st Dan', year: '2024', color: '#2a2a30', note: 'Awarded by the Singapore Taekwondo Federation in April 2024.',
    certs: [
      { src: 'img/books/taekwondo/cert.webp', caption: "1st Dan certificate, Singapore Taekwondo Federation", wide: true },
    ],
    photos: [] },
  { id: 'spot', shelf: 'experience', title: 'SPOT Programme and Ambassador', year: '2025', color: '#6b2d6b', note: 'Singapore Polytechnic Outstanding Talent programme; ambassador at SP events.',
    photos: [
      { src: 'img/books/spot/1.webp', caption: "SPOT Ambassador at the SP Open House, 9 January 2026", wide: true },
    ] },
]).sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }));
