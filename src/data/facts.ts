/**
 * The fact bank. Every number on this site comes from here, once.
 *
 * Pages, JSON-LD schema, llms.txt and /api/facts.json all read from this file,
 * so a fact can never drift between the human page and the machine version.
 *
 * RULE: never add a fact here that is not traceable to the live site, to a
 * document Andrew supplied, or to something Andrew stated directly. If a number
 * is needed and unknown, add it with `TODO` and leave the page saying so.
 *
 * Sources pulled 2026-09-09 from the live rlpmg.com WordPress REST API.
 */

export const company = {
  name: 'RL Property Management',
  legalName: 'RL Property Management',
  shortName: 'RLPM',
  founded: 2013,
  url: 'https://rlpmg.com',
  email: 'info@rlpmg.com',
  /**
   * Two lines, two jobs, confirmed by Andrew 2026-09-10. Both belong on the site.
   *  - `phone` is the main office line. Use it for residents, vendors, general
   *    contact, the footer, and the LocalBusiness schema, which should carry the
   *    one number a directory or a map result would show.
   *  - `salesPhone` is the sales line. Use it on owner and investor conversion
   *    surfaces: rent evaluation, consultation, pricing, the investors page.
   * Do not mix them. Attribution depends on the split.
   */
  phone: '(614) 725-3059',
  phoneE164: '+16147253059',
  salesPhone: '(614) 212-6903',
  salesPhoneE164: '+16142126903',
  license: 'Licensed real estate brokerage in the State of Ohio',
  /** Ohio Division of Real Estate license number. Public record, verifiable. */
  licenseNumber: '2015001208',
  officeHoursNote: 'Office hours by appointment only',
  address: {
    street: '750 Cross Pointe Rd STE B',
    city: 'Columbus',
    region: 'OH',
    postalCode: '43230',
    country: 'US',
  },
  /** Publish "700+". Verified against Airtable 2026-09-09: 706 units on active
   *  properties. The rounded claim is accurate and stays true as the count moves. */
  unitsManaged: '700+',
  unitsManagedNumeric: 706,
  activeDoorsVerified: { count: 706, asOf: '2026-09-09', source: 'Airtable Units, Property Is Active' },
  brokerOfRecord: { name: 'Peter Lohmann', title: 'Principal Broker and CEO' },
  /**
   * Headcount, published by RLPM itself in the 2026 Columbus SFR Market Report.
   * The owner/vendor fact pack asks finance to confirm it and to split out how
   * many are in-house maintenance technicians. Until then this is RLPM's own
   * published figure rather than an estimate.
   */
  headcount: { total: 30, asOf: '2026-09-10', techniciansConfirmed: false },
  propertyTypes: 'single-family homes and small multifamily properties',
  /** Google reviews. 591 at 4.4 stars on the Google Business Profile, 2026-11-05;
   *  Andrew asked for "4.4 out of 5, 590+". Publish the rounded-down figure so the
   *  claim does not go stale between updates. */
  reviews: { count: 591, display: '590+', rating: 4.4, asOf: '2026-11-05', platform: 'Google',
    /** The Google Business Profile, by its stable place CID (Maps place 0xc30b874676a14303). */
    url: 'https://maps.google.com/?cid=14054475798847505155' },
  social: {
    youtube: 'https://www.youtube.com/channel/UCLzWGP73xNc-1Wj55M2bUfw',
    instagram: 'https://www.instagram.com/rlpropertymanagement/',
    x: 'https://x.com/RLpmg',
    yelp: 'https://www.yelp.com/biz/rl-property-managment-group-columbus-2',
  },
} as const;

/** Flat monthly management pricing. Per unit, per month. */
export const pricing = {
  currency: 'USD',
  unit: 'per unit, per month',
  leasingFee: 0,
  leaseRenewalFee: 250,
  startupFeeOccupied: 0,
  /**
   * Plan names are deliberately neutral. Renamed from Passive/Standard/Premium
   * on 2026-09-09 at the CIO's direction, so no plan reads as the "better" one.
   * For the same reason there is no "most chosen" badge and no featured styling:
   * three equal plans that differ in one variable, the repair approval limit.
   */
  plans: [
    { id: 'plan-one',   name: 'Plan One',   monthly: 117, repairApprovalLimit: 1500 },
    { id: 'plan-two',   name: 'Plan Two',   monthly: 137, repairApprovalLimit: 750  },
    { id: 'plan-three', name: 'Plan Three', monthly: 184, repairApprovalLimit: 350  },
  ],
  maintenance: {
    inHouseHourly: 84,
    tripCharge: 15,
    rateYear: 2026,
    vendorProjectFeePct: 15,
    vendorProjectFeeAppliesUpTo: 3000,
    vendorProjectFeeCap: 450,
    turnTiers: [
      { upTo: 15000, pct: 15 },
      { upTo: 25000, pct: 10 },
      { upTo: null,  pct: 7.5 },
    ],
  },
  reserves: { min: 350, max: 1500, note: 'per unit, varies by plan' },
  /** After-hours maintenance multipliers, from the Client Handbook. */
  afterHours: { weekdayEveningAndSaturday: 2, sunday: 3 },
  /**
   * The rest of the published fee schedule, from the Client Handbook.
   * These are the charges that can appear on an owner statement. Publishing all
   * of them is the point: it is the thing competitors will not do.
   */
  otherFees: [
    { name: 'Ownership entity change', amount: '$250', note: 'New agreement prepared, plus year-to-date financials for the previous entity.' },
    { name: 'New unit pre-signature inspection', amount: '$300', note: 'Credited toward onboarding if a management agreement is signed.' },
    { name: 'Property photography', amount: '$250 to $450', note: 'New vacant units and units that have had major cosmetic work. Billed at vendor cost plus our standard markup, by property size. Existing photos keep being used at no charge while they still represent the property, and the photos are yours to keep. Effective October 1, 2026.' },
    { name: 'Delinquent tenant setup', amount: '$300', note: 'Applies when taking over an occupied unit whose resident owes more than $300.' },
    { name: 'Turn scope', amount: '$250', note: 'Applies only if you take our turn scope and then have the work done by someone else.' },
    { name: 'Insurance claim oversight', amount: '$1,250', note: 'End to end claim handling. The 15% project management fee is waived on insurance claim work.' },
    { name: 'Early termination', amount: '$450 or $250 per unit', note: '$450 per unit inside the first year, $250 per unit after renewal and mid-term.' },
    { name: 'Appraisal to sale', amount: '$300 per unit', note: 'If we complete a valuation and the property is then sold.' },
    { name: 'Notice posting', amount: 'Labor rate', note: 'No charge to post a 3-day or 30-day notice to vacate.' },
    { name: 'Owner property visit', amount: 'Labor rate', note: 'Key pickup at our office is free.' },
    { name: 'Key copies', amount: '$2.50 each', note: 'We keep two working copies of every unit.' },
    { name: 'Key recovery', amount: 'Labor plus materials', note: 'If a property is handed over without a working key, we contact the resident, collect it, copy it and return the original.' },
    { name: 'Utility setup', amount: '$30 per utility', note: 'Putting service into the owner name between residents, and confirming the incoming resident has moved it into theirs.' },
    { name: 'Utility bill pay', amount: '$10 per bill', note: 'Flat rate for any utility bill we handle and pay on the property\u2019s behalf.' },
    { name: 'Utilities not active on arrival', amount: '$55 per hour', note: 'If our team arrives to inspect a new unit and the utilities are not on as expected.' },
    { name: 'Vacant unit inspection', amount: '$20 each', note: 'Biweekly during the leasing period, weekly in winter.' },
    { name: 'Equipment rental', amount: '$1 to $120 per day', note: 'Heating, drying and air-cleaning equipment. Varies by unit.' },
    { name: 'Lawsuit defense', amount: '$75 per hour', note: 'Time spent on any lawsuit other than a normal eviction.' },
    { name: 'Other activities', amount: '$90 per hour', note: 'Work beyond day-to-day management and not otherwise listed.' },
    { name: 'Annual technology and accounting fee', amount: '$125 per business entity', note: 'Covers annual account and tax reporting.' },
    { name: 'Failure to provide possession', amount: "3 months' rent", note: 'If a unit is not handed over at least 14 days before an executed lease starts.' },
    { name: 'Failure to provide evidence of additional insured', amount: '$20 per unit per month', note: 'Until proof of coverage naming us as additional insured is provided.' },
  ],
  /**
   * Portfolio pricing.
   *
   * Andrew 2026-09-09 originally said do not publish the numbers. Reversed by
   * Andrew 2026-10-06: publish the investor tiers through 39 units, and make 40
   * units and up custom. Publishing the deepest tiers would anchor every large
   * investor's negotiation to the floor, so the top stays a conversation.
   *
   * The discount applies to monthly management only. Prices are rounded to
   * whole dollars, because flat-rate pricing with cents on it reads as a
   * calculation rather than a price.
   */
  portfolioDiscount: {
    offered: true,
    publishNumbers: true,
    /** Unit count at which investor pricing starts. Below this is standard. */
    investorFrom: 5,
    /** Unit count at which pricing becomes custom rather than published. */
    customFrom: 40,
    tiers: [
      { id: '5-9',   min: 5,  max: 9,  pct: 10, label: '5 to 9 units' },
      { id: '10-19', min: 10, max: 19, pct: 15, label: '10 to 19 units' },
      { id: '20-39', min: 20, max: 39, pct: 25, label: '20 to 39 units' },
    ],
    line: 'Investor pricing is published: 10% off monthly management at 5 to 9 units, 15% at 10 to 19, and 25% at 20 to 39. From 40 units, pricing is custom.',
    /** For bullets and key facts, where the full line is too long. */
    short: 'Published investor pricing, up to 25% off, and custom from 40 units',
  },
  prePurchaseInspection: { fee: 300, note: 'waived from the onboarding fee if a management agreement is signed' },
  /**
   * Eviction costs, from the Client Handbook fee schedule (rlpmg.com/client-handbook/).
   * RESOLVED 2026-09-09: the Owner FAQs page said $130 county + $100 attorney = $230.
   * The Client Handbook, which is the client-facing contract-adjacent document,
   * says $123 county + $150 attorney = $273. The handbook wins. The Owner FAQs
   * page on the old site is stale and should not be migrated as written.
   */
  eviction: {
    attorneyFee: 150,          // paid to the eviction attorney, filing plus up to 2 appearances
    /**
     * FRANKLIN COUNTY ONLY. This is the Franklin County Municipal Court
     * "Eviction Complaint" filing fee. Delaware, Fairfield, Licking, Madison,
     * Union and Pickaway courts each set their own, and none of them are known
     * here. Never present this figure as the fee for a non-Franklin market.
     */
    countyFilingFee: 123,
    countyFilingFeeAppliesTo: 'Franklin County',
    /**
     * Filing fees at the other municipal courts in our footprint, pulled from
     * each court's own published schedule on 2026-09-10. These change, so the
     * `verified` date matters as much as the number.
     *
     * Delaware is still open: delawareohio.net refuses automated requests, and
     * I am not going to work around a site's bot policy for a number somebody
     * can get with a phone call. Call the clerk on (740) 203-1550.
     */
    otherCountyFilingFees: [
      { court: 'Licking County Municipal Court', city: 'Newark', fee: 110,
        note: 'Forcible entry and detainer, including regular mail and bailiff service for up to two defendants. Writ of restitution is a further $50.',
        verified: '2026-09-10', source: 'Court cost schedule effective 2025-01-10' },
      { court: 'Fairfield County Municipal Court', city: 'Lancaster', fee: 140,
        note: 'Eviction complaint filing fee.',
        verified: '2026-09-10', source: 'Court eviction packet, rev. 2024-10-24' },
      { court: 'Circleville Municipal Court', city: 'Circleville', fee: 130, eachAdditionalDefendant: 25,
        note: 'New eviction (forcible entry and detainer), one defendant. Each additional defendant is a further $25. Serves all of Pickaway County.',
        verified: '2026-11-05', source: 'Court cost schedule effective 2023-01-01 (circlevillecourt.com/PDFDirectory/filingfees.pdf)' },
      { court: 'Marysville Municipal Court', city: 'Marysville', fee: 125, eachAdditionalDefendant: 25,
        note: 'Eviction filing, one defendant. Each additional defendant is a further $25. No credit cards for civil cases. Serves all of Union County.',
        verified: '2026-11-05', source: 'Court eviction instructions PDF on marysvilleohio.org' },
      { court: 'Delaware Municipal Court', city: 'Delaware', fee: null,
        note: '[SOURCE NEEDED: eviction filing deposit. The court website blocks automated access, so this one needs a call to the clerk.]',
        verified: null, source: null },
    ],
    /**
     * Not a Franklin County quirk. Both the Franklin and Fairfield county
     * courts state it in identical language on their own filing instructions,
     * because it follows from the Ohio rule that an entity cannot represent
     * itself in court. It matters commercially: most investors hold in an LLC,
     * so for them the eviction attorney is not an optional line item.
     */
    entityMustUseAttorney:
      'Only the deeded property owner can file an eviction complaint without an attorney. A corporation, LLC or trust must be represented by an attorney at every stage, including the filing and the court appearance, and a power of attorney does not get around it.',
    hardCostTotal: 273,        // attorney + county, billed to the owner
    rlpmProcessFee: 199,       // paid to RLPM to run the process, up to 2 appearances
    tagAndSetoutFee: 80,       // paid to Franklin County, if required
    setoutFee: 250,            // paid to RLPM, if a setout is required
    typicalTotal: 472,         // 273 hard cost + 199 RLPM, before any setout
    disputeRatePct: 3.5,
  },
  petDamageCoverage: { cap: 4000, note: 'above the security deposit, funded by a monthly pet administration fee; does not apply to service or assistance animals' },
  insuranceRequired: { liabilityMin: 1000000, note: 'Rental Dwelling Policy or Commercial Policy, with RL Property Management listed as an additional insured' },
} as const;

/**
 * The published scorecard.
 *
 * DAYS ON MARKET: set to 20 as a placeholder per Andrew, 2026-09-09.
 * The old site published 11. Actual DOM swings hard week to week (a recent
 * trailing-30 sequence ran 4, 7, 14, 22, 11) and the August-into-September
 * average was 25. A number that volatile cannot be published weekly.
 * See docs/kpi-methodology.md for the recommended fix: publish a trailing
 * 12-month median, define the measure on the page, and refresh monthly.
 */
export const kpis = {
  asOf: '2026-09-01',
  asOfLabel: 'September 2026',
  /** How each metric is measured. Publishing the definition is itself a trust signal. */
  domDefinition: 'Median days from the date a unit is listed to the date a lease is signed, across all units leased in the trailing 12 months.',
  metrics: [
    { id: 'dom',          value: '20',     label: 'Median days on market' },
    { id: 'turn',         value: '12',     label: 'Median days to turn a unit' },
    { id: 'renewal',      value: '72%',    label: 'Lease renewal rate' },
    { id: 'occupancy',    value: '91%',    label: 'Portfolio occupancy' },
    { id: 'avgRent',      value: '$1,653', label: 'Average rent under management' },
    { id: 'repairDays',   value: '6',      label: 'Median days to close a repair' },
    { id: 'collectedBy5', value: '96%',    label: 'Rent collected by the 5th' },
    { id: 'satisfaction', value: '4.3',    label: 'Resident satisfaction, out of 5' },
  ],
} as const;

/**
 * Days on market as a standing claim (Andrew, 2026-12-09): "Market changes week
 * to week and month to month. Other than our scorecard, we're going to leave
 * that off of places on the website unless we want to do an annual average DOM,
 * which would be 14-17 as a healthy range."
 *
 * So the monthly `kpis` DOM figure appears ONLY on the scorecard (the
 * /key-performance-indicators/ page and the homepage scorecard section).
 * Everywhere else that needs a days-on-market number uses this annual range.
 * Calculators default RL's days on market to `high`, the conservative end.
 */
export const domAnnual = {
  low: 14,
  high: 17,
  phrase: '14 to 17 days',
  note: 'Typical annual average days on market across our portfolio',
} as const;

/**
 * The scorecard metrics for any page OTHER than the scorecard itself: the same
 * list with the monthly days-on-market figure swapped for the annual range.
 */
export const kpiMetricsOffScorecard = kpis.metrics.map((m) =>
  m.id === 'dom'
    ? { id: 'dom', value: `${domAnnual.low} to ${domAnnual.high}`, label: 'Days on market, typical annual average' }
    : m,
);

/**
 * The 35 communities we serve (docs/area-page-strategy.md, final page list). `slug` is the URL segment.
 * `existingUrl` marks the seven that already rank on the live site; those keep
 * their exact URLs so their search equity carries over untouched.
 */
/**
 * `county` is what an owner needs in order to know which municipal court hears
 * an eviction and which auditor takes the R.C. 5323.02 filing. Several of these
 * places straddle a county line, and for those the honest answer is that it
 * depends on the parcel. Those entries name every county involved rather than
 * picking one and being wrong for part of the city.
 */
export const areas = [
  { name: 'Columbus',          slug: 'columbus',          county: 'Franklin', region: 'Central Columbus' },
  { name: 'Dublin',            slug: 'dublin',            county: 'Franklin, Delaware and Union', region: 'West' },
  { name: 'Upper Arlington',   slug: 'upper-arlington',   county: 'Franklin', existingUrl: '/property-management-upper-arlington-ohio/', region: 'West' },
  { name: 'Westerville',       slug: 'westerville',       county: 'Franklin and Delaware', existingUrl: '/property-management-westerville-ohio/', region: 'North' },
  { name: 'Worthington',       slug: 'worthington',       county: 'Franklin', existingUrl: '/property-management-worthington-ohio/', region: 'North' },
  { name: 'Gahanna',           slug: 'gahanna',           county: 'Franklin', region: 'East' },
  { name: 'Hilliard',          slug: 'hilliard',          county: 'Franklin', existingUrl: '/property-management-hilliard-ohio/', region: 'West' },
  { name: 'Powell',            slug: 'powell',            county: 'Delaware', existingUrl: '/property-management-powell-ohio/', region: 'North' },
  { name: 'Reynoldsburg',      slug: 'reynoldsburg',      county: 'Franklin, Licking and Fairfield', existingUrl: '/property-management-reynoldsburg-ohio/', region: 'East' },
  { name: 'Canal Winchester',  slug: 'canal-winchester',  county: 'Franklin and Fairfield', existingUrl: '/property-management-canal-winchester/', region: 'South' },
  { name: 'New Albany',        slug: 'new-albany',        county: 'Franklin', region: 'East' },
  { name: 'Bexley',            slug: 'bexley',            county: 'Franklin', region: 'Central Columbus' },
  { name: 'Grove City',        slug: 'grove-city',        county: 'Franklin', region: 'West' },
  { name: 'Pickerington',      slug: 'pickerington',      county: 'Fairfield', region: 'South' },
  { name: 'Clintonville',      slug: 'clintonville',      county: 'Franklin', neighborhoodOf: 'Columbus', region: 'Central Columbus' },
  { name: 'German Village',    slug: 'german-village',    county: 'Franklin', neighborhoodOf: 'Columbus', region: 'Central Columbus' },
  { name: 'Short North',       slug: 'short-north',       county: 'Franklin', neighborhoodOf: 'Columbus', region: 'Central Columbus' },
  { name: 'Grandview Heights', slug: 'grandview-heights', county: 'Franklin', region: 'Central Columbus' },
  { name: 'Blacklick',         slug: 'blacklick',         county: 'Franklin', region: 'East' },
  { name: 'Lewis Center',      slug: 'lewis-center',      county: 'Delaware', region: 'North' },
  { name: 'Galloway',          slug: 'galloway',          county: 'Franklin', region: 'West' },
  { name: 'Groveport',         slug: 'groveport',         county: 'Franklin', region: 'South' },
  { name: 'Whitehall',         slug: 'whitehall',         county: 'Franklin', region: 'Central Columbus' },
  { name: 'Johnstown',         slug: 'johnstown',         county: 'Licking', region: 'North' },
  { name: 'Pataskala',         slug: 'pataskala',         county: 'Licking', region: 'East' },
  { name: 'Delaware',          slug: 'delaware',          county: 'Delaware', region: 'North' },
  { name: 'Marysville',        slug: 'marysville',        county: 'Union', region: 'North' },
  { name: 'Lancaster',         slug: 'lancaster',         county: 'Fairfield', region: 'South' },
  { name: 'Newark',            slug: 'newark',            county: 'Licking', region: 'East' },
  { name: 'London',            slug: 'london',            county: 'Madison', region: 'West' },
  { name: 'Ashville',          slug: 'ashville',          county: 'Pickaway', region: 'South' },
  { name: 'Plain City',        slug: 'plain-city',        county: 'Madison and Union', region: 'West' },
  { name: 'Granville',         slug: 'granville',         county: 'Licking', region: 'East' },
  { name: 'Commercial Point',  slug: 'commercial-point',  county: 'Pickaway', region: 'South' },
  { name: 'South Bloomfield',  slug: 'south-bloomfield',  county: 'Pickaway', region: 'South' },
] as const;

/** The five regions the homepage groups areas into (Andrew, 2026-11-16), in display order. */
export const areaRegions = ['Central Columbus', 'North', 'West', 'East', 'South'] as const;

/**
 * The canonical URL for an area.
 *
 * Three rules, in order:
 *  1. An area that already has a page on the live site keeps that exact URL,
 *     because it already has search equity. Canal Winchester is the odd one out:
 *     it has no `-ohio` suffix and it stays that way.
 *  2. A Columbus neighborhood nests UNDER the Columbus page rather than sitting
 *     as its peer. Clintonville is part of Columbus, so a flat
 *     /property-management-clintonville-ohio/ would compete with the anchor page
 *     instead of reinforcing it.
 *  3. Everything else follows /property-management-<slug>-ohio/.
 */
export const areaUrl = (a: { slug: string; existingUrl?: string; neighborhoodOf?: string }) => {
  if (a.existingUrl) return a.existingUrl;
  if (a.neighborhoodOf === 'Columbus') return `/property-management-columbus-ohio/${a.slug}/`;
  return `/property-management-${a.slug}-ohio/`;
};

export const coreValues = [
  { name: 'Clear communication',   body: 'Every resident request, owner update and internal process is communicated directly and in plain language.' },
  { name: 'Do it in realtime',     body: 'Lease renewals, maintenance scheduling and client updates are handled immediately, not batched for later.' },
  { name: 'Figure it out and get it done', body: 'Urgent repair, resident dispute or owner financial question, we take ownership and see it through.' },
  { name: 'A place for everything', body: 'Every lease, invoice and request is tracked and stored, so nothing gets lost.' },
  { name: 'We lend a hand, always', body: 'We support owners, residents and teammates without being asked twice.' },
  { name: 'Respect clients, residents and each other', body: 'We listen actively, respond promptly, and handle every situation professionally.' },
] as const;

/**
 * Operating commitments from the Client Handbook. These answer objections and
 * they are quotable, which is exactly what an answer engine wants.
 */
/**
 * Rental registration, written once and reused across all 23 area pages.
 *
 * Andrew, 2026-09-10: registration is our job to track, not the owner's to
 * worry about. It only becomes their problem if they self-manage. So these
 * pages state the obligation, then say we handle it, rather than publishing 21
 * perishable per-city claims we would then have to keep current.
 */
export const rentalRegistration = {
  /**
   * State law, but NOT statewide. R.C. 5323.01(E) defines "residential rental
   * property" as property in a county of more than 200,000 people at the last
   * decennial census, so the 5323.02 filing applies only there. In our footprint
   * (2020 census): Franklin 1,323,807 and Delaware 214,124 are covered; Licking
   * 178,519, Fairfield 158,921, Union 62,784, Pickaway 58,539 and Madison 43,824
   * are not. Verified against codes.ohio.gov sections 5323.01 and 5323.02 on
   * 2026-11-05.
   */
  state:
    'In Ohio counties of more than 200,000 people (Franklin and Delaware in our area), Ohio Revised Code 5323.02 requires the owner of residential rental property to file the owner name, address and telephone number with the county auditor, along with the property address and parcel number, within 60 days after the county gives notice of the requirement and again within 60 days of any change. There is no fee. Not filing draws a special assessment under R.C. 5323.99.',
  /** Columbus, passed 2026-04-20, verified against the ordinance coverage. */
  columbus:
    'The City of Columbus added its own citywide registry on April 20, 2026 under City Code Chapter 4515: annual registration with Building and Zoning Services at $15 per unit, capped at $1,500 per complex, and a safety inspection of common areas and building systems every three years. The city has not yet published the portal or the first deadline.',
  /** The reframe. This is the sentence that belongs on every area page. */
  weHandleIt:
    'Keeping up with which registration applies to which address is our job, not yours. Where the county auditor registration applies, we file it as your designated agent during onboarding, we track the municipal programs across the communities we work in, and we handle the filings and renewals. This is one of the obligations that quietly becomes your problem the moment you self-manage.',
} as const;

/**
 * The Property Management Agreement, and what we can say about it publicly.
 * Confirmed by Andrew, 2026-09-10, from the owner/vendor fact pack.
 */
export const pma = {
  minimumTermMonths: 12,
} as const;

/**
 * Vendor onboarding, confirmed by maintenance on 2026-09-10.
 *
 * Three things were asked for and not known: the insurance requirement, the
 * tax paperwork collected before a first payment, and the review timeline.
 * Those are deliberately absent rather than guessed at. Andrew's instruction
 * was to leave off anything we do not have, rather than hedge about it.
 */
export const vendors = {
  /** Trades that must hold a current license. Everything here is contracted out. */
  licensedTrades: ['HVAC', 'plumbing', 'electrical'],
  permits: 'The vendor pulls permits where the job needs them, and we pull them ourselves where that is the faster route.',
  paymentTermsDays: 30,
  invoicing: 'Invoices come in through Meld and Buildium and are reviewed by the office maintenance team.',
  /**
   * Note the scope. This covers RLPM's own employed technicians, who do the
   * work that does not require a trade license. It is not a claim about a
   * subcontractor's own staff.
   */
  backgroundChecks: 'Every RL Property Management technician passes a background check before they are hired.',
} as const;

/**
 * The agent referral program, confirmed by Andrew on 2026-09-10.
 * The fee is paid to the referring agent's brokerage, which is the part that
 * matters legally and the part the old page never said.
 */
export const referral = {
  fee: 1000,
  paidTo: 'the referring agent’s brokerage',
  trigger: 'the referred owner signs and closes',
  paidWithinDays: 30,
  attribution: 'First come, first served, credited per client rather than per door.',
} as const;

export const commitments = [
  { name: 'Owner funds disbursed on the 10th',
    detail: 'Rent is disbursed electronically on the 10th of each month. It takes about 2 to 3 business days to reach your account.' },
  { name: 'Management fees credited after 60 days of vacancy',
    detail: 'If a property has been listed for rent longer than 60 days, we proactively credit management fees back to your account.' },
  { name: 'No trip charge minimum',
    detail: 'There is no minimum charge on maintenance work, and materials are provided at cost.' },
  { name: 'Project management fee waived on insurance claims',
    detail: 'If you hire us to manage a property or casualty insurance claim, the 15% project management fee is waived on that work.' },
  { name: 'Pet damage covered above the deposit',
    detail: 'If an approved pet causes damage beyond normal wear and tear and the cost exceeds the security deposit, we cover the difference up to $4,000.' },
] as const;

/** Rent handling, from the Client Handbook. */
export const rentPolicy = {
  dueDate: 'the 1st',
  practicalWindow: 'the 1st and the 5th',
  lateFeesAfter: 'the 5th',
  ownerDisbursementDay: 10,
  disbursementNote: 'about 2 to 3 business days to appear in your account',
  monthToMonthIncreasePct: 20,
  /** The automatic renewal increase written into the standard RL lease. */
  renewalIncreasePct: 2.5,
} as const;

export const mission =
  'Help property owners be successful with their real estate investments.';

/** Formatting helpers so currency renders identically everywhere. */
export const usd = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

/** Monthly management for a plan after an investor tier discount, whole dollars. */
export const tierPrice = (monthly: number, pct: number) => Math.round(monthly * (1 - pct / 100));

export const priceRange = () => {
  const m = pricing.plans.map((p) => p.monthly);
  return `${usd(Math.min(...m))} to ${usd(Math.max(...m))}`;
};

/**
 * What a typical Columbus manager charges to place a resident, used wherever the
 * site compares our $0 leasing fee against "a typical manager". Andrew, 2026-11-05:
 * treat 75% of one month's rent as the typical standard leasing fee, site-wide.
 * Illustrative of common market practice, never attributed to a named competitor.
 */
export const typicalManager = {
  leasingFeeShare: 0.75,
  leasingFeePhrase: '75% of one month’s rent',
  /** Dollar leasing fee for a given monthly rent, rounded to the nearest $5. */
  leasingFee: (rent: number) => Math.round((rent * 0.75) / 5) * 5,
} as const;
