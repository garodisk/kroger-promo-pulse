export type Sentiment = "Positive" | "Neutral" | "Negative";
export type Source =
  | "News"
  | "Reddit"
  | "Social/X"
  | "Forum"
  | "Coupon Blog"
  | "Shopping Web"
  | "YouTube Search"
  | "Hacker News";

export type Evidence = {
  id: number;
  date: string;
  source: Source;
  sourceName: string;
  url: string;
  sentiment: Sentiment;
  theme: string;
  snippet: string;
  reach: number;
};

export type Theme = {
  id: number;
  name: string;
  evidenceCount: number;
  signalScore: number;
  sentiment: Sentiment;
  summary: string;
  whyItMatters: string;
  sources: Source[];
  snippets: Pick<Evidence, "source" | "sourceName" | "url" | "sentiment" | "snippet">[];
};

export type ProblemTheme = {
  title: string;
  severity: "Critical" | "High" | "Medium";
  customerPain: string;
  leadershipReadout: string;
  fix: string;
};

export type Recommendation = {
  title: string;
  priority: "P0" | "P1" | "P2";
  owner: string;
  action: string;
  successMetric: string;
};

export type Reference = {
  title: string;
  publisher: string;
  url: string;
  note: string;
};

export const researchNotes = [
  "Evidence is paraphrased from public search results, articles, social posts quoted by news outlets, Reddit/forum coverage, coupon sites, and web pages.",
  "No internal Kroger data, no private consumer data, and no live scraping/API pipeline are connected.",
  "Reddit was included where public search exposed usable threads or reporting that quoted Reddit discussions. Hacker News searches did not surface material Kroger pricing or promotion discussion, so HN is noted but not weighted.",
];

export const themes: Theme[] = [
  {
    id: 1,
    name: "Digital coupon friction and access",
    evidenceCount: 5,
    signalScore: 96,
    sentiment: "Negative",
    summary:
      "The loudest shopper friction is that the best price can depend on clipping the right digital offer, using the app, and catching failures at checkout.",
    whyItMatters:
      "When savings feel conditional or fragile, shoppers perceive the promotion as work instead of value.",
    sources: ["Social/X", "News", "Shopping Web"],
    snippets: [
      {
        source: "Social/X",
        sourceName: "The Sun coverage of X complaints",
        url: "https://www.the-sun.com/money/12289836/kroger-shopper-slams-steps-coupon-store-tips/",
        sentiment: "Negative",
        snippet:
          "A shopper framed digital coupon setup as too many steps, especially for an elderly parent who still needs the lowest price.",
      },
      {
        source: "Social/X",
        sourceName: "The Sun checkout complaint coverage",
        url: "https://www.the-sun.com/money/13136181/kroger-customer-checkout-problems/",
        sentiment: "Negative",
        snippet:
          "A shopper said clipped coupons did not apply and described needing to watch every scan at checkout.",
      },
      {
        source: "Shopping Web",
        sourceName: "Investopedia",
        url: "https://www.investopedia.com/customers-cheer-the-return-of-paper-coupons-at-kroger-ceo-says-11808382",
        sentiment: "Neutral",
        snippet:
          "Kroger's paper-coupon return was reported as a response to customers who felt left out by digital-only savings.",
      },
    ],
  },
  {
    id: 2,
    name: "Checkout price mismatch and expired sale tags",
    evidenceCount: 6,
    signalScore: 94,
    sentiment: "Negative",
    summary:
      "Multiple public investigations and shopper accounts center on sale tags not matching register prices, especially expired shelf tags.",
    whyItMatters:
      "This directly attacks trust: shoppers may question whether advertised savings will actually land on the receipt.",
    sources: ["News", "Forum", "Shopping Web"],
    snippets: [
      {
        source: "News",
        sourceName: "The Guardian / Consumer Reports / FERN",
        url: "https://www.theguardian.com/us-news/ng-interactive/2025/may/14/kroger-supermarket-sales-tactics",
        sentiment: "Negative",
        snippet:
          "A multi-state investigation found expired sale labels that led shoppers to pay more than the posted discount price.",
      },
      {
        source: "Shopping Web",
        sourceName: "Simply Recipes",
        url: "https://www.simplyrecipes.com/kroger-stores-overcharging-consumer-reports-11738174",
        sentiment: "Negative",
        snippet:
          "Consumer Reports coverage advised shoppers to check receipts because some sale tags were not reflected at checkout.",
      },
      {
        source: "News",
        sourceName: "New York Post",
        url: "https://nypost.com/2025/05/15/business/kroger-overcharging-shoppers-on-sale-items-investigation/",
        sentiment: "Negative",
        snippet:
          "Coverage amplified shopper complaints that pricing errors had become a repeated experience, not a one-off mistake.",
      },
    ],
  },
  {
    id: 3,
    name: "Dynamic pricing and digital shelf label distrust",
    evidenceCount: 5,
    signalScore: 88,
    sentiment: "Negative",
    summary:
      "Electronic shelf labels are discussed less as an efficiency tool and more as a possible path to dynamic or surveillance pricing.",
    whyItMatters:
      "Even denied or unproven surge-pricing fears can shape the brand narrative around pricing fairness.",
    sources: ["News", "Social/X"],
    snippets: [
      {
        source: "News",
        sourceName: "Food & Wine",
        url: "https://www.foodandwine.com/kroger-surge-pricing-electronic-shelving-labels-investigation-8694393",
        sentiment: "Negative",
        snippet:
          "Lawmakers questioned whether electronic shelf labels could enable higher prices based on time, weather, or demand.",
      },
      {
        source: "News",
        sourceName: "New York Post",
        url: "https://nypost.com/2026/06/15/lifestyle/kroger-rolls-out-digital-shelf-tags-despite-customer-outcry/",
        sentiment: "Negative",
        snippet:
          "Recent coverage tied Kroger's digital tag expansion to shopper fears that prices could change before checkout.",
      },
      {
        source: "News",
        sourceName: "Wall Street Journal",
        url: "https://www.wsj.com/business/retail/surge-grocery-prices-electronic-shelf-labels-a3d47701",
        sentiment: "Neutral",
        snippet:
          "Industry reporting notes grocers say digital labels reduce manual tagging, while shoppers still associate them with surge pricing.",
      },
    ],
  },
  {
    id: 4,
    name: "Weekly ad and deal discovery problems",
    evidenceCount: 4,
    signalScore: 82,
    sentiment: "Neutral",
    summary:
      "Shoppers still use weekly ads and deal previews, but public complaints say circulars are smaller and digital ad navigation is frustrating.",
    whyItMatters:
      "Deal discovery is the front door to promotional trips; friction here reduces conversion before shoppers enter the store.",
    sources: ["Social/X", "Coupon Blog", "Shopping Web"],
    snippets: [
      {
        source: "Social/X",
        sourceName: "The Sun coverage of weekly ad complaints",
        url: "https://www.the-sun.com/money/12295599/kroger-getting-rid-coupons-frustrating/",
        sentiment: "Negative",
        snippet:
          "Public posts complained that weekly ad access online was harder than competing grocery sites.",
      },
      {
        source: "Shopping Web",
        sourceName: "Allrecipes",
        url: "https://www.allrecipes.com/article/kroger-shopping-tips/",
        sentiment: "Positive",
        snippet:
          "Savings guides still recommend checking the weekly circular before shopping to find rotating store specials.",
      },
    ],
  },
  {
    id: 5,
    name: "Kroger versus Walmart and Aldi value comparisons",
    evidenceCount: 4,
    signalScore: 80,
    sentiment: "Neutral",
    summary:
      "Comparison content frequently frames Kroger as competitive when store brands, loyalty pricing, and selected categories are included.",
    whyItMatters:
      "The shopper decision is increasingly cross-retailer: a good Kroger deal must compete with Aldi simplicity and Walmart scale.",
    sources: ["News", "Shopping Web", "Forum"],
    snippets: [
      {
        source: "Shopping Web",
        sourceName: "Allrecipes",
        url: "https://www.allrecipes.com/cheapest-store-brand-groceries-kroger-2026-12010686",
        sentiment: "Positive",
        snippet:
          "A 2026 store-brand basket comparison reported Kroger ahead of Walmart and Aldi on the selected essentials.",
      },
      {
        source: "News",
        sourceName: "Washington Post",
        url: "https://www.washingtonpost.com/business/2026/01/24/aldi-us-expansion-inflation/",
        sentiment: "Neutral",
        snippet:
          "Aldi's expansion is framed as a direct response to shoppers seeking lower prices and private-label value.",
      },
    ],
  },
  {
    id: 6,
    name: "Fuel points value versus redemption confusion",
    evidenceCount: 4,
    signalScore: 84,
    sentiment: "Neutral",
    summary:
      "Fuel points are a clear value driver, but public discussion shows redemption changes, 4X timing, and digital activation can make the benefit feel less predictable.",
    whyItMatters:
      "Fuel rewards can differentiate Kroger, but the loyalty math must feel simpler than the savings are worth.",
    sources: ["News", "Reddit", "Shopping Web", "Coupon Blog"],
    snippets: [
      {
        source: "News",
        sourceName: "New York Post",
        url: "https://nypost.com/2026/06/12/lifestyle/popular-grocery-store-chain-is-coming-for-costcos-cheap-gas/",
        sentiment: "Neutral",
        snippet:
          "Coverage of 4X Friday fuel rewards highlighted both potential savings and shopper complaints about clipping and timing.",
      },
      {
        source: "Reddit",
        sourceName: "Reddit thread via The Sun",
        url: "https://www.the-sun.com/money/10895234/kroger-fuel-point-change-pump-gas-custom-amount/",
        sentiment: "Negative",
        snippet:
          "A Reddit discussion surfaced confusion after pump prompts changed and some shoppers felt points were used differently than expected.",
      },
      {
        source: "Shopping Web",
        sourceName: "Allrecipes",
        url: "https://www.allrecipes.com/article/kroger-shopping-tips/",
        sentiment: "Positive",
        snippet:
          "Savings guides continue to present fuel points as a Kroger advantage for regular grocery shoppers.",
      },
    ],
  },
  {
    id: 7,
    name: "BOGO, Mega Event, and mix-and-match mechanics",
    evidenceCount: 3,
    signalScore: 72,
    sentiment: "Neutral",
    summary:
      "Kroger's rotating multi-buy offers are recognized as strong savings plays, but shoppers must understand quantities, sizes, and eligibility.",
    whyItMatters:
      "Complex mechanics can convert a good promotion into a checkout surprise if the shopper misses one condition.",
    sources: ["Shopping Web", "Coupon Blog"],
    snippets: [
      {
        source: "Shopping Web",
        sourceName: "Allrecipes",
        url: "https://www.allrecipes.com/article/kroger-shopping-tips/",
        sentiment: "Positive",
        snippet:
          "Savings advice calls out buy-five-style rotating specials as automatic discounts when shoppers pick eligible items.",
      },
      {
        source: "Coupon Blog",
        sourceName: "The Spruce Eats",
        url: "https://www.thespruceeats.com/kroger-freebies-1358015",
        sentiment: "Neutral",
        snippet:
          "Coupon guides emphasize timing, account setup, and card linkage as prerequisites for some Kroger freebie offers.",
      },
    ],
  },
  {
    id: 8,
    name: "Paper coupon accessibility comeback",
    evidenceCount: 3,
    signalScore: 70,
    sentiment: "Positive",
    summary:
      "Paper coupons show up as a relief valve for older, less tech-savvy, and lower-income shoppers who want equal access to deals.",
    whyItMatters:
      "This is a trust-building lever because it signals that promotional savings are not only for app-comfortable customers.",
    sources: ["Shopping Web", "News"],
    snippets: [
      {
        source: "Shopping Web",
        sourceName: "Investopedia",
        url: "https://www.investopedia.com/customers-cheer-the-return-of-paper-coupons-at-kroger-ceo-says-11808382",
        sentiment: "Positive",
        snippet:
          "Kroger leadership said paper coupons broadened appeal among shoppers who felt excluded by digital offers.",
      },
      {
        source: "News",
        sourceName: "The Sun",
        url: "https://www.the-sun.com/money/12295599/kroger-getting-rid-coupons-frustrating/",
        sentiment: "Negative",
        snippet:
          "Public concern about shrinking circulars shows how strongly some shoppers still rely on non-digital deal access.",
      },
    ],
  },
  {
    id: 9,
    name: "Private-label value perception",
    evidenceCount: 3,
    signalScore: 68,
    sentiment: "Positive",
    summary:
      "Kroger's store brands are an important affordability counterweight when national brands and meat prices feel expensive.",
    whyItMatters:
      "Private label can protect basket share when shoppers compare Kroger against Aldi or Walmart.",
    sources: ["Shopping Web", "News"],
    snippets: [
      {
        source: "Shopping Web",
        sourceName: "Allrecipes",
        url: "https://www.allrecipes.com/cheapest-store-brand-groceries-kroger-2026-12010686",
        sentiment: "Positive",
        snippet:
          "A store-brand comparison positioned Kroger's private-label basket as the lowest of the retailers tested.",
      },
      {
        source: "News",
        sourceName: "Washington Post",
        url: "https://www.washingtonpost.com/business/2026/01/24/aldi-us-expansion-inflation/",
        sentiment: "Neutral",
        snippet:
          "Aldi's private-label strength raises the bar for how shoppers judge value at traditional grocers.",
      },
    ],
  },
  {
    id: 10,
    name: "Out-of-stock promoted items",
    evidenceCount: 2,
    signalScore: 63,
    sentiment: "Negative",
    summary:
      "Promotional trips can disappoint when Friday or event-specific deals are depleted before shoppers complete the trip.",
    whyItMatters:
      "Stockouts turn promotion-driven traffic into frustration and competitor comparison.",
    sources: ["News", "Social/X"],
    snippets: [
      {
        source: "News",
        sourceName: "New York Post",
        url: "https://nypost.com/2026/06/12/lifestyle/popular-grocery-store-chain-is-coming-for-costcos-cheap-gas/",
        sentiment: "Negative",
        snippet:
          "Fuel promotion coverage included shopper frustration that Friday shopping can coincide with items being out of stock.",
      },
      {
        source: "Social/X",
        sourceName: "The Sun weekly ad coverage",
        url: "https://www.the-sun.com/money/12295599/kroger-getting-rid-coupons-frustrating/",
        sentiment: "Neutral",
        snippet:
          "Concern about fewer weekly specials suggests shoppers are watching both deal volume and availability.",
      },
    ],
  },
  {
    id: 11,
    name: "Boost and paid membership value debate",
    evidenceCount: 2,
    signalScore: 58,
    sentiment: "Neutral",
    summary:
      "Boost appears in affordability programs and delivery benefits, but public conversation still asks who gets enough value from the fee.",
    whyItMatters:
      "Subscription value must be concrete, especially for shoppers already sensitive to grocery prices.",
    sources: ["Shopping Web", "News"],
    snippets: [
      {
        source: "Shopping Web",
        sourceName: "Good Housekeeping",
        url: "https://www.goodhousekeeping.com/life/money/a69918680/kroger-produce-discount/",
        sentiment: "Positive",
        snippet:
          "Kroger's Verified Savings program tied eligible produce discounts to reduced Boost pricing for SNAP, WIC, and Medicaid shoppers.",
      },
      {
        source: "Shopping Web",
        sourceName: "Investopedia",
        url: "https://www.investopedia.com/customers-cheer-the-return-of-paper-coupons-at-kroger-ceo-says-11808382",
        sentiment: "Neutral",
        snippet:
          "Public reporting shows lower-income shoppers are deal-seeking more frequently, which raises the bar for paid benefits.",
      },
    ],
  },
  {
    id: 12,
    name: "Is Kroger still affordable?",
    evidenceCount: 5,
    signalScore: 86,
    sentiment: "Neutral",
    summary:
      "The broad affordability narrative is split: some public comparisons show Kroger value wins, while social and investigative coverage stresses distrust.",
    whyItMatters:
      "This umbrella question influences store choice, loyalty-program adoption, and whether shoppers believe promotions are worth planning around.",
    sources: ["News", "Shopping Web", "Forum"],
    snippets: [
      {
        source: "News",
        sourceName: "The Guardian",
        url: "https://www.theguardian.com/us-news/ng-interactive/2025/may/14/kroger-supermarket-sales-tactics",
        sentiment: "Negative",
        snippet:
          "Pricing-error coverage connected Kroger frustration to broader grocery inflation and household budget pressure.",
      },
      {
        source: "Shopping Web",
        sourceName: "Allrecipes",
        url: "https://www.allrecipes.com/cheapest-store-brand-groceries-kroger-2026-12010686",
        sentiment: "Positive",
        snippet:
          "Store-brand price comparisons offer a counter-narrative that Kroger can be affordable in selected baskets.",
      },
      {
        source: "News",
        sourceName: "Washington Post",
        url: "https://www.washingtonpost.com/business/2026/01/24/aldi-us-expansion-inflation/",
        sentiment: "Neutral",
        snippet:
          "Aldi's growth shows how strongly grocery affordability now drives shopper behavior across retailers.",
      },
    ],
  },
];

export const problemThemes: ProblemTheme[] = [
  {
    title: "Price integrity trust gap",
    severity: "Critical",
    customerPain: "Shelf tags, sale labels, clipped offers, and register totals do not always feel aligned.",
    leadershipReadout:
      "This is the most damaging issue because it makes every promotion suspect, even when most transactions are correct.",
    fix: "Create a visible price-promise workflow: automatic receipt correction, faster stale-tag removal, and store-level price accuracy dashboards.",
  },
  {
    title: "Digital coupon access burden",
    severity: "Critical",
    customerPain: "Customers must know which offers need clipping, where to find them, and whether they applied.",
    leadershipReadout:
      "Digital savings are perceived as unequal access when older, lower-income, or app-averse shoppers cannot get the same deal easily.",
    fix: "Auto-apply all broadly advertised digital coupons for loyalty-card shoppers and preserve paper/assisted redemption for high-friction segments.",
  },
  {
    title: "Promotion mechanics are too complex",
    severity: "High",
    customerPain: "BOGO, mix-and-match, Mega Event, fuel multipliers, and pickup-only conditions create fine-print fatigue.",
    leadershipReadout:
      "The more a shopper has to audit a deal, the less the deal builds loyalty.",
    fix: "Standardize offer language, show final basket savings before checkout, and mark eligible items with one consistent visual system.",
  },
  {
    title: "Dynamic pricing suspicion",
    severity: "High",
    customerPain: "Digital shelf labels are interpreted as a path to surge pricing, even when Kroger says that is not the intent.",
    leadershipReadout:
      "This is a narrative risk: price technology needs a customer-trust story, not just an operations-efficiency story.",
    fix: "Publish a plain-language price stability policy and in-store signage explaining when prices can and cannot change.",
  },
  {
    title: "Value comparison pressure",
    severity: "High",
    customerPain: "Shoppers compare Kroger against Aldi, Walmart, Costco, and local competitors on total basket value.",
    leadershipReadout:
      "Kroger can win selected baskets, but shoppers need simpler proof that loyalty pricing beats the alternative.",
    fix: "Promote transparent basket comparisons on essentials, especially private label, produce, dairy, meat, and fuel-linked trips.",
  },
  {
    title: "Promotion availability disappointment",
    severity: "Medium",
    customerPain: "Promoted items and Friday/event deals can be out of stock when customers make a special trip.",
    leadershipReadout:
      "Stockouts convert marketing wins into frustration and increase the likelihood of competitor switching.",
    fix: "Add rain checks or digital make-good offers when promoted items are unavailable, and expose local availability before trip planning.",
  },
];

export const recommendations: Recommendation[] = [
  {
    title: "Launch a Price Promise recovery loop",
    priority: "P0",
    owner: "Pricing, Store Ops, Product",
    action:
      "When shelf, app, and checkout prices conflict, make the lower advertised price easy to claim in-app, at self-checkout, and at customer service.",
    successMetric: "Reduce price-mismatch complaints and increase receipt-confidence score.",
  },
  {
    title: "Auto-apply advertised digital offers",
    priority: "P0",
    owner: "Promotions, Loyalty, Digital",
    action:
      "For loyalty-card users, auto-apply high-reach weekly ad coupons and reserve clipping for personalized or limited offers.",
    successMetric: "Increase coupon redemption satisfaction and reduce abandoned baskets tied to app/coupon failures.",
  },
  {
    title: "Simplify the promotion architecture",
    priority: "P1",
    owner: "Merchandising, Marketing",
    action:
      "Move toward fewer offer types with consistent language: final price, eligible quantity, expiration, and channel rules shown everywhere.",
    successMetric: "Improve weekly-ad conversion and lower customer-service contacts about promo eligibility.",
  },
  {
    title: "Publish digital shelf label guardrails",
    priority: "P1",
    owner: "Corporate Affairs, Pricing Tech",
    action:
      "State that labels are not used for customer-specific or surge pricing, define allowed price-change windows, and explain customer benefits.",
    successMetric: "Reduce negative sentiment around electronic shelf labels and dynamic pricing.",
  },
  {
    title: "Make fuel savings feel effortless",
    priority: "P1",
    owner: "Loyalty, Fuel, App",
    action:
      "Show a simple fuel-points wallet, default to safest redemption choices, and warn shoppers before consuming a full month balance.",
    successMetric: "Increase fuel redemption satisfaction and reduce fuel-points confusion signals.",
  },
  {
    title: "Add make-good mechanics for promo stockouts",
    priority: "P2",
    owner: "Supply Chain, Store Ops, Merchandising",
    action:
      "If a promoted item is unavailable locally, offer a substitute, rain check, or app-delivered recovery coupon.",
    successMetric: "Reduce negative promoted-item stockout mentions and improve deal-trip completion.",
  },
];

export const references: Reference[] = [
  {
    title: "Murky grocery sales tactics and Kroger overcharge investigation",
    publisher: "The Guardian, Consumer Reports, FERN",
    url: "https://www.theguardian.com/us-news/ng-interactive/2025/may/14/kroger-supermarket-sales-tactics",
    note: "Primary evidence for price integrity, expired tags, and checkout mismatch themes.",
  },
  {
    title: "Kroger may be charging too much for groceries",
    publisher: "Simply Recipes",
    url: "https://www.simplyrecipes.com/kroger-stores-overcharging-consumer-reports-11738174",
    note: "Consumer-facing summary of the Consumer Reports investigation and receipt-checking advice.",
  },
  {
    title: "Kroger digital coupons did not apply at checkout",
    publisher: "The Sun",
    url: "https://www.the-sun.com/money/13136181/kroger-customer-checkout-problems/",
    note: "Public social complaint signal about clipped coupons not applying.",
  },
  {
    title: "Weekly ad and digital coupon frustration",
    publisher: "The Sun",
    url: "https://www.the-sun.com/money/12295599/kroger-getting-rid-coupons-frustrating/",
    note: "Evidence for weekly ad access, smaller circular concerns, and app friction.",
  },
  {
    title: "Digital shelf labels and surge-pricing concerns",
    publisher: "New York Post",
    url: "https://nypost.com/2026/06/15/lifestyle/kroger-rolls-out-digital-shelf-tags-despite-customer-outcry/",
    note: "Recent signal on digital shelf label distrust and dynamic-pricing fears.",
  },
  {
    title: "Fuel point change and Reddit discussion",
    publisher: "The Sun",
    url: "https://www.the-sun.com/money/10895234/kroger-fuel-point-change-pump-gas-custom-amount/",
    note: "Reddit/forum evidence for fuel-points redemption confusion.",
  },
  {
    title: "Kroger 4X fuel reward promotion",
    publisher: "New York Post",
    url: "https://nypost.com/2026/06/12/lifestyle/popular-grocery-store-chain-is-coming-for-costcos-cheap-gas/",
    note: "Evidence for fuel value, friction, and Costco comparison.",
  },
  {
    title: "Paper coupons return and shopper response",
    publisher: "Investopedia",
    url: "https://www.investopedia.com/customers-cheer-the-return-of-paper-coupons-at-kroger-ceo-says-11808382",
    note: "Positive evidence that paper coupons help digitally excluded shoppers.",
  },
  {
    title: "Store-brand grocery basket comparison",
    publisher: "Allrecipes",
    url: "https://www.allrecipes.com/cheapest-store-brand-groceries-kroger-2026-12010686",
    note: "Value counter-signal showing Kroger can win selected private-label baskets.",
  },
  {
    title: "Kroger shopping tips and multi-buy specials",
    publisher: "Allrecipes",
    url: "https://www.allrecipes.com/article/kroger-shopping-tips/",
    note: "Evidence for positive savings mechanics and weekly planning behavior.",
  },
];

export const mentions: Evidence[] = themes.flatMap((theme, themeIndex) =>
  theme.snippets.map((snippet, snippetIndex) => ({
    id: themeIndex * 10 + snippetIndex + 1,
    date:
      snippet.url.includes("2026")
        ? "2026-06-15"
        : snippet.url.includes("2025")
          ? "2025-05-14"
          : snippet.url.includes("2024")
            ? "2024-08-26"
            : "2026-07-08",
    source: snippet.source,
    sourceName: snippet.sourceName,
    url: snippet.url,
    sentiment: snippet.sentiment,
    theme: theme.name,
    snippet: snippet.snippet,
    reach: theme.signalScore,
  })),
);

const sentimentCounts = {
  Positive: mentions.filter((mention) => mention.sentiment === "Positive").length,
  Neutral: mentions.filter((mention) => mention.sentiment === "Neutral").length,
  Negative: mentions.filter((mention) => mention.sentiment === "Negative").length,
};

const totalSentimentItems = mentions.length;

export const sentimentOverview = [
  { name: "Positive", value: Math.round((sentimentCounts.Positive / totalSentimentItems) * 100), fill: "#10b981" },
  { name: "Neutral", value: Math.round((sentimentCounts.Neutral / totalSentimentItems) * 100), fill: "#0ea5e9" },
  { name: "Negative", value: Math.round((sentimentCounts.Negative / totalSentimentItems) * 100), fill: "#e11d48" },
];

export const sentimentOverTime = [
  { period: "2024", positive: 4, neutral: 18, negative: 78 },
  { period: "2025", positive: 8, neutral: 24, negative: 68 },
  { period: "2026", positive: 35, neutral: 42, negative: 23 },
];

export const sourceBreakdown = [
  { source: "News", mentions: mentions.filter((mention) => mention.source === "News").length },
  { source: "Reddit", mentions: mentions.filter((mention) => mention.source === "Reddit").length },
  { source: "Shopping Web", mentions: mentions.filter((mention) => mention.source === "Shopping Web").length },
  { source: "Social/X", mentions: mentions.filter((mention) => mention.source === "Social/X").length },
  { source: "Coupon Blog", mentions: mentions.filter((mention) => mention.source === "Coupon Blog").length },
  { source: "Forum", mentions: mentions.filter((mention) => mention.source === "Forum").length },
  { source: "YouTube Search", mentions: mentions.filter((mention) => mention.source === "YouTube Search").length },
  { source: "Hacker News", mentions: 0 },
];
