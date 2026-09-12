// Bottle-deposit ("bottle bill") state data for the can-drive fundraiser pages.
// Deposit rates, covered containers and return rates sourced from published
// state bottle-bill data (verified September 2026). Rates and program rules
// change — re-verify before major edits.

export interface CanDriveState {
  slug: string;
  name: string;
  abbr: string;
  depositLabel: string;
  depositCents: number;
  containers: string;
  returnRate: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  whyItWorks: string;
  redemption: string[];
  teamNote: string;
  programName: string;
  programBlurb: string;
  bestFor: string[];
}

export const canDriveStates: CanDriveState[] = [
  {
    slug: 'michigan',
    name: 'Michigan',
    abbr: 'MI',
    depositLabel: '10¢',
    depositCents: 10,
    containers: 'Beer, soda, and other carbonated drinks',
    returnRate: '~73% (93% average since 1990 — the highest in the nation)',
    headline: 'Can Drive Fundraiser in Michigan: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in Michigan: Raise $500 in a Weekend',
    metaDescription:
      'Michigan pays 10¢ per can — the highest flat deposit rate in the country. Here is the math, where to redeem, and how a youth sports team turns one weekend into a $500+ fundraiser.',
    whyItWorks:
      'Michigan is the best can-drive state in the United States, full stop. The deposit has been 10 cents since 1976, it covers every beer and soda container, and Michiganders are conditioned to save them. That means the containers are already sitting in garages, and a neighborhood blanket on a Friday night meets a state that actually redeems.',
    redemption: [
      'Michigan has no state-run redemption center network. You return containers to any retailer that sells that type of beverage — and retailers who sell it are required to take it back.',
      'Big chains (Meijer, Kroger, Walmart, Sam\'s Club) run reverse vending machines that count and print a voucher you cash at the register. They are the fastest way to turn a sorted haul into money.',
      'Independent redemption centers still exist in most metro areas. They usually pay the full 10¢ per container, count the load for you, and hand over cash — which is worth it when you are redeeming thousands of containers at once.',
      'Because Michigan is a flat 10¢ with no per-visit cap and no state account system, you can split a large haul across several machines or one redemption center without losing a cent.',
    ],
    programName: 'Retailer + independent redemption centers',
    programBlurb:
      'No state deposit account, no bag tags, no waiting period — Michigan pays cash or store credit immediately at retailer reverse vending machines and independent redemption centers.',
    teamNote:
      'Michigan high school sports teams, booster clubs, youth football and hockey organizations have run can drives for decades — it is a known, accepted ask in this state. Parents understand it, neighbors expect it, and nobody has to sell anything.',
    bestFor: ['Booster clubs', 'Youth football & hockey', 'High school teams'],
  },
  {
    slug: 'oregon',
    name: 'Oregon',
    abbr: 'OR',
    depositLabel: '10¢',
    depositCents: 10,
    containers: 'Beer, soda, water, juice, coffee, tea, and kombucha',
    returnRate: '~87% — the highest redemption rate in the country',
    headline: 'Can Drive Fundraiser in Oregon: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in Oregon: Raise $500 in a Weekend',
    metaDescription:
      'Oregon pays 10¢ per container and redeems 87% of them through BottleDrop. Here is how an Oregon team turns a weekend of bag drops into a $500+ fundraiser.',
    whyItWorks:
      'Oregon invented the bottle bill in 1971 and now runs the widest container list in the country — water, juice, coffee, tea, and kombucha all carry a deposit. At 10 cents each and an 87% return rate, containers are the most reliably available "raw material" of any state, and the BottleDrop system was practically designed for group fundraising.',
    redemption: [
      'Oregon\'s redemption runs through BottleDrop, operated by the Oregon Beverage Recycling Cooperative. You pick up free green BottleDrop bags and blue bag tags, fill them at home, and drop them at a BottleDrop Center or a participating retailer.',
      'You never stand at a machine counting. Drop the bag, and the count lands in your BottleDrop account within a couple of days — which is why a single parent can process hundreds of containers.',
      'BottleDrop Centers have a per-visit container limit (roughly 144 containers for the self-serve bag drop), so a big drive is spread across a few trips and a few volunteers.',
      'BottleDrop Give is the piece teams should know about: it routes your redemption balance straight to a school, team, or nonprofit account instead of to you personally. It is the cleanest paper trail you will ever have for a fundraiser.',
    ],
    programName: 'BottleDrop (Oregon Beverage Recycling Cooperative)',
    programBlurb:
      'Bag it at home, tag it, drop it. BottleDrop counts the containers and credits the haul — and BottleDrop Give sends it directly to your team or school account.',
    teamNote:
      'Oregon team moms often find that BottleDrop Give is the entire fundraiser: the bag drop does the asking, the account does the counting, and the money lands with a receipt.',
    bestFor: ['BottleDrop Give accounts', 'Schools & PTAs', 'Youth soccer & track'],
  },
  {
    slug: 'connecticut',
    name: 'Connecticut',
    abbr: 'CT',
    depositLabel: '10¢',
    depositCents: 10,
    containers: 'Beer, soda, water, tea, hard cider, and coffee',
    returnRate: '~50% — the largest upside of any 10¢ state',
    headline: 'Can Drive Fundraiser in Connecticut: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in Connecticut: Raise $500 in a Weekend',
    metaDescription:
      'Connecticut doubled its deposit to 10¢ in January 2024 and expanded to water, tea, cider and coffee. Here is the math and the redemption play for a CT team fundraiser.',
    whyItWorks:
      'Connecticut doubled its deposit from 5¢ to 10¢ in January 2024 and expanded the container list at the same time — an instant doubling of the value of every can in every garage. The return rate is still only around 50%, which means half the containers people pay deposits on never make it back. That gap is exactly what a weekend can drive harvests.',
    redemption: [
      'Connecticut returns by the container or by the bag. You can redeem at any retailer that sells the beverage, at reverse vending machines in grocery stores, or at independent redemption centers that count bulk loads.',
      'The state\'s bottle bill expanded in 2024 to cover water, tea, hard cider, and coffee in addition to beer and soda — so the container pool is wider than most families realize when they start saving.',
      'Connecticut has been actively cracking down on cross-border deposit fraud. Containers must have been purchased in Connecticut, and out-of-state loads are increasingly refused or reported at redemption points.',
      'Practically, that means a CT can drive should collect from Connecticut households only. A local neighborhood blanket does that naturally — and it protects your team from a load getting rejected after all the work.',
    ],
    programName: 'In-store reverse vending + redemption centers',
    programBlurb:
      'No state-run bag system — but Connecticut has dense grocery-store reverse vending and independent centers that will count a bulk load for you.',
    teamNote:
      'With a doubled deposit and half the state\'s containers still going unredeemed, Connecticut is one of the highest-upside can-drive states that most teams have not caught onto yet.',
    bestFor: ['Booster clubs', 'School teams', 'Bands & clubs'],
  },
  {
    slug: 'california',
    name: 'California',
    abbr: 'CA',
    depositLabel: '5¢ / 10¢',
    depositCents: 5,
    containers: 'Most beverages — 5¢ under 24 oz, 10¢ at 24 oz and over',
    returnRate: '~59%',
    headline: 'Can Drive Fundraiser in California: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in California: Raise $500 in a Weekend',
    metaDescription:
      'California\'s CRV pays 5¢ per container — 10¢ on 24 oz and up. Here is the math, how to redeem at certified recycling centers, and how a CA team runs a weekend can drive.',
    whyItWorks:
      'California has the largest bottle-bill market in the country, and the CRV (California Redemption Value) surcharge is on the receipt of almost everything in the beverage aisle. Nearly 40% of containers never get returned, so the volume available is enormous. You collect 5¢ on standard containers and 10¢ on anything 24 ounces and up — so a load heavy on sports drinks, large sodas, and water bottles pays double.',
    redemption: [
      'CRV containers are redeemed at certified recycling centers and at reverse vending machines in grocery stores and other retail locations. Certified centers are where you take a bulk load, because they weigh or count it and pay out on the spot.',
      'Today\'s CRV rate is 5¢ for containers under 24 ounces and 10¢ for 24 ounces and over. Sorting by size before you get there is worth real money on a big haul.',
      'Never put CRV containers in curbside recycling if you want the deposit — putting a container in the blue bin forfeits the CRV entirely. It goes to the recycling centre\'s revenue instead of your team.',
      'Redeeming more than 50 containers in a day means you need the containers to have originated from California households, so a local drive is both easier and safer than importing a load.',
    ],
    programName: 'CRV — certified recycling centers',
    programBlurb:
      'Take the sorted load to a certified recycling center and get paid by weight or count on the spot. Reverse vending machines in stores handle smaller batches.',
    teamNote:
      'In California, the smart play is size-sorted: pull out the 24 oz and larger sports drink and soda bottles, because each one is worth double the standard 5¢ container.',
    bestFor: ['High schools', 'Club sports', 'Large-volume drives'],
  },
  {
    slug: 'new-york',
    name: 'New York',
    abbr: 'NY',
    depositLabel: '5¢',
    depositCents: 5,
    containers: 'Beer, soda, water, and wine coolers',
    returnRate: '~64%',
    headline: 'Can Drive Fundraiser in New York: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in New York: Raise $500 in a Weekend',
    metaDescription:
      'New York pays 5¢ per container and 2,000 cans = $100. Here is how NY teams run a weekend can drive, where to redeem, and what pending legislation could change.',
    whyItWorks:
      'New York pays a 5¢ deposit on beer, soda, water, and wine coolers — which means 2,000 containers to hit $100, and 10,000 to hit $500. That sounds like a lot until you price the volume: a single large trash bag holds 200–300 containers. Three full bags is roughly $35–45, and a neighborhood blanket fills a garage. New York also has one of the most active container-collecting cultures in the country, so the habit is already established in donors\' homes.',
    redemption: [
      'New York redeems at any retailer that sells the beverage, at in-store reverse vending machines, and at independent redemption centers that take bulk loads — the fastest route for a large drive.',
      'Retailers must accept returns of the container types they sell, but they can cap how many they take per person per day, which is why a big haul usually goes to a redemption center instead of the corner store.',
      'New York legislation to raise the deposit to 10¢ and expand the container list has been active for several years. If it passes, the same drive that raises $500 today raises $1,000 — worth watching if your team runs one every season.',
      'Because the deposit is only 5¢, the money in a New York can drive comes from volume, not from value per can. That makes the drop-and-collect model far more important than sorting.',
    ],
    programName: 'Retailer returns + independent redemption centers',
    programBlurb:
      'No state-run bag system. Bulk loads go to independent redemption centers; smaller batches go through grocery store reverse vending machines.',
    teamNote:
      'The pitch to a New York donor is simple and true: 2,000 cans pays $100, and the bag goes on the porch either way. Volume is the whole game.',
    bestFor: ['Team moms', 'Youth sports', 'Neighborhood drives'],
  },
  {
    slug: 'maine',
    name: 'Maine',
    abbr: 'ME',
    depositLabel: '5¢ (15¢ wine & liquor)',
    depositCents: 5,
    containers: 'Beer, soda, water, juice, and wine — 15¢ on wine and liquor bottles',
    returnRate: '~77%',
    headline: 'Can Drive Fundraiser in Maine: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in Maine: Raise $500 in a Weekend',
    metaDescription:
      'Maine\'s CLYNK system lets you bag containers at home and drop them at the store — the count is done for you. Here is how Maine teams turn that into a weekend fundraiser.',
    whyItWorks:
      'Maine is a 5¢ state, but it has the best redemption infrastructure for a fundraiser in the country: CLYNK. Maine also pays 15¢ on wine and liquor bottles, which is triple the standard rate, and those bottles show up in household recycling at every graduation party, wedding, and holiday. Maine households are already in the CLYNK habit, so a drive here is less "please save cans" and more "tag your bag for us."',
    redemption: [
      'CLYNK lets you bag containers at home, seal the bag with a CLYNK tag, and drop it at a participating store — most commonly Hannaford — where the machine scans, counts, and credits the bag automatically.',
      'You never touch the containers again after bagging them, and you never stand at a reverse vending machine. The count lands in the CLYNK account linked to that tag.',
      'CLYNK for Causes is the part that matters for a team: it sets up a fundraising account so the redemption value from any tagged bag goes to your organization instead of an individual.',
      'Watch the wine and liquor bottles — Maine pays 15¢ on those, triple the standard rate. A single post-wedding or graduation-season collection can outperform a whole month of cans.',
    ],
    programName: 'CLYNK (bag-and-tag drop at participating stores)',
    programBlurb:
      'Bag at home, seal with a CLYNK tag, drop at the store. The machine counts it and credits the account — including a CLYNK for Causes fundraiser account.',
    teamNote:
      'Ask for the wine and liquor bottles specifically. In Maine, one 15¢ bottle is worth three cans, and they pile up in every pantry after a busy summer.',
    bestFor: ['CLYNK for Causes', 'Community teams', 'Graduation-season drives'],
  },
  {
    slug: 'massachusetts',
    name: 'Massachusetts',
    abbr: 'MA',
    depositLabel: '5¢',
    depositCents: 5,
    containers: 'Beer, soda, malt beverages, and water',
    returnRate: '~47% — the most unclaimed deposits in the region',
    headline: 'Can Drive Fundraiser in Massachusetts: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in Massachusetts: Raise $500 in a Weekend',
    metaDescription:
      'Massachusetts pays 5¢ per container and returns only 47% of them — the biggest pool of unclaimed deposits in New England. Here is how a MA team runs the weekend drive.',
    whyItWorks:
      'Massachusetts has the lowest return rate of any bottle-bill state — around 47%. That means more than half of every deposit paid in the state never gets claimed. For a team, that is not a problem, it is inventory: the containers are in garages and basements, uncollected because nobody bothered. A 5¢ deposit also keeps the price of the fundraiser low for donors, who are giving away something they were never going to redeem.',
    redemption: [
      'Massachusetts retailers that sell the beverage must accept returned containers, though many cap how many they take from one person in a day. Grocery-store reverse vending machines are the standard route for household volumes.',
      'Independent redemption centers handle bulk loads and are the practical destination after a weekend drive — they count the haul and pay out on the spot.',
      'The container list covers carbonated beverages, beer, malt beverages, and water. Non-carbonated drinks like iced tea and juice are not covered, so keep them out of the load — they will be refused or counted as zero.',
      'Legislation to expand the bottle bill to non-carbonated drinks and raise the deposit has been introduced repeatedly. If Massachusetts joins the 10¢ states, every can your team collects doubles in value.',
    ],
    programName: 'Retailer returns + independent redemption centers',
    programBlurb:
      'Standard New England setup — grocery reverse vending for everyday volumes, redemption centers for the bulk load at the end of a drive.',
    teamNote:
      'Massachusetts is the "nobody else is doing it" state: the deposits are already paid, half are never claimed, and a weekend of neighborhood bags collects what the state left on the table.',
    bestFor: ['Booster clubs', 'Youth hockey & soccer', 'Schools'],
  },
  {
    slug: 'vermont',
    name: 'Vermont',
    abbr: 'VT',
    depositLabel: '5¢ (15¢ liquor)',
    depositCents: 5,
    containers: 'Beer, soda, malt beverages — 15¢ on liquor bottles',
    returnRate: '~72%',
    headline: 'Can Drive Fundraiser in Vermont: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in Vermont: Raise $500 in a Weekend',
    metaDescription:
      'Vermont passed the first bottle bill in the nation in 1953 and still redeems 72% of containers. Here is how a Vermont team turns that habit into a weekend fundraiser.',
    whyItWorks:
      'Vermont passed the very first bottle bill in the country in 1953, and generations of habit came with it — the state redeems about 72% of its containers, well above the national average. Vermont also pays 15¢ on liquor bottles, triple the standard rate. In a small state with tight communities, a team\'s can drive is a familiar, socially accepted ask rather than a novelty.',
    redemption: [
      'Vermont redeems through in-store returns and a network of redemption centers, which is where a bulk haul from a weekend drive should go.',
      'The standard deposit is 5¢, with 15¢ on liquor bottles — and the expanded container list has been pulling in more non-carbonated beverages in recent years, so expect water and juice bottles in the mix.',
      'Small state, short distances: routes are compact, which means a single car can blank a whole neighborhood and be back in under an hour.',
      'Because Vermont communities are tight, a well-run drive with a clear thank-you card can become an annual fixture — the same streets, the same donors, every season.',
    ],
    programName: 'In-store returns + redemption centers',
    programBlurb:
      'Compact state, short routes, dependable redemption. Liquor bottles at 15¢ are the highest-value item in the load.',
    teamNote:
      'Vermont drives work best as a neighborhood fixture: the same five streets, the same weekend every season, and a thank-you card that locks in next year\'s haul.',
    bestFor: ['Small-town teams', 'Youth leagues', 'Repeat annual drives'],
  },
  {
    slug: 'iowa',
    name: 'Iowa',
    abbr: 'IA',
    depositLabel: '5¢',
    depositCents: 5,
    containers: 'Beer, soda, water, and wine coolers',
    returnRate: '~61%',
    headline: 'Can Drive Fundraiser in Iowa: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in Iowa: Raise $500 in a Weekend',
    metaDescription:
      'Iowa\'s bottle bill pays 5¢ and requires retailers to take returns. Here is how an Iowa sports team runs a weekend can drive and where to redeem the haul.',
    whyItWorks:
      'Iowa has required retailers to accept returns of the containers they sell since 1979, which means redemption is genuinely convenient — a real advantage when you are collecting thousands of containers. The state redeems about 61%, so a solid share of deposits is still unclaimed. In a rural state where teams travel in packs and communities are tight, a blanket-a-neighborhood drive is both quick and expected.',
    redemption: [
      'Iowa law requires retailers to accept empty containers of the types they sell, subject to limits — so store-level returns are always an option for smaller batches.',
      'Redemption centers handle bulk loads and are the right destination at the end of a drive. They count the haul and pay out immediately.',
      'The covered list is beer, soda, water, and wine coolers. Keep non-covered containers out of the load so the count is clean.',
      'Iowa\'s rural geography works in your favour: population is concentrated in towns, so a small number of streets produces a large share of the haul.',
    ],
    programName: 'Retailer returns (required) + redemption centers',
    programBlurb:
      'Retailers must take back what they sell, and redemption centers handle the bulk. Straightforward, low-friction redemption.',
    teamNote:
      'For Iowa teams, the harvest is local and dense — a couple of streets per car, all within a few minutes of the school.',
    bestFor: ['Rural teams', 'Booster clubs', 'FFA & school clubs'],
  },
  {
    slug: 'hawaii',
    name: 'Hawaii',
    abbr: 'HI',
    depositLabel: '5¢',
    depositCents: 5,
    containers: 'Most beverages including juice, tea, coffee, and sports drinks',
    returnRate: '~70%',
    headline: 'Can Drive Fundraiser in Hawaii: How to Raise $500 in a Weekend',
    metaTitle: 'Can Drive Fundraiser in Hawaii: Raise $500 in a Weekend',
    metaDescription:
      'Hawaii\'s HI-5 program charges a 5¢ deposit on most beverages — including juice, tea, coffee and sports drinks. Here is how a Hawaii team runs a weekend can drive.',
    whyItWorks:
      'Hawaii\'s HI-5 program applies a 5¢ deposit to the widest beverage list in the country — juice, tea, coffee, and sports drinks included, not just beer and soda. That breadth matters for a team: the container pool is enormous and includes the drinks families actually buy in volume. With about 70% redemption and an island-sized supply chain that ships almost everything in, containers are everywhere.',
    redemption: [
      'Hawaii redeems through HI-5 redemption centers and reverse vending machines, which are the practical destinations after a drive.',
      'The 5¢ deposit applies to all container sizes under HI-5, so there is no size sorting — a simpler drive than California\'s two-tier system.',
      'Because the covered list is broad, expect juice and tea containers in the haul along with the usual soda and beer. That is money most teams would otherwise leave in the bin.',
      'Island logistics mean fewer redemption locations per square mile than the mainland, so plan the route to the nearest HI-5 center before you collect — not after.',
    ],
    programName: 'HI-5 redemption centers',
    programBlurb:
      'Widest beverage coverage in the country and a flat 5¢ on every size — but fewer redemption locations, so route planning matters more.',
    teamNote:
      'On the islands the drive has to be planned around the redemption center, not the other way around. Pick the HI-5 site, then draw the neighborhoods around it.',
    bestFor: ['Island leagues', 'Schools', 'High-volume neighborhood drives'],
  },
];

export const cansFor = (cents: number, dollars: number) =>
  Math.round((dollars * 100) / cents);
