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
// To fill a book in: put the files in img/books/<id>/, then set `cover` to the
// certificate image (or leave it null for a plain cloth cover) and list the
// photos with a caption each, e.g.
//   photos: [{ src: 'img/books/maritime/1.jpg', caption: 'At the M.O.L. booth' }]
// Books with no photos show labelled empty pages.
// Books are shown in A to Z order by title, whatever order they are listed in.
export const shelves = [
  { id: 'experience', label: 'Experiences' },
];

export const books = ([
  { id: 'maritime', shelf: 'experience', title: 'Singapore Maritime Week', year: '2026', color: '#1f4e79', cover: null, note: 'Industry attendee. Spoke with shipping lines, classification societies and maritime start-ups.', photos: [] },
  { id: 'lex', shelf: 'experience', title: 'LeX Vietnam field research', year: '2026', color: '#7a3b1d', cover: null, note: 'Two weeks in a sugar-making village near Da Nang, mapping production from cane to product.', photos: [] },
  { id: 'policy', shelf: 'experience', title: 'Youth Policy Competition, 2nd place', year: '2026', color: '#5b1f2e', cover: null, note: 'Team of four. Youth online safety framework, defended in a live Q&A.', photos: [] },
  { id: 'asean', shelf: 'experience', title: 'Youth Model ASEAN, Lao PDR', year: '2026', color: '#24503f', cover: null, note: 'Delegate for Lao PDR on ASEAN\'s ageing population, plus an AWS industry visit.', photos: [] },
  { id: 'mos', shelf: 'experience', title: 'MOS Expert: Excel', year: '2026', color: '#1d6b45', cover: null, note: 'Microsoft Office Specialist Expert certification, Microsoft 365 Apps.', photos: [] },
  { id: 'vietnamese', shelf: 'experience', title: 'Vietnamese Breakthrough Module', year: '2026', color: '#8a6a1d', cover: null, note: 'Temasek Polytechnic language module.', photos: [] },
  { id: 'rpst', shelf: 'experience', title: 'RP and ST Logistics supply chain lab', year: '2025', color: '#3d3f7a', cover: null, note: 'Industry tour: RFID, IoT dashboards and smart racks for live inventory.', photos: [] },
  { id: 'spot', shelf: 'experience', title: 'SPOT Programme and Ambassador', year: '2025', color: '#6b2d6b', cover: null, note: 'Singapore Polytechnic Outstanding Talent programme; ambassador at SP events.', photos: [] },
]).sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }));
