let configuredPlatformName = "Nitross";
const initialServerPath = window.location.pathname;

const defaultCategories = [
  { id: "category-entrepreneurship", name: "Entrepreneurship", slug: "entrepreneurship", description: "Practical guidance for starting, building, and growing a business.", color: "mint", seoTitle: "Entrepreneurship Guides and Business Insights", metaDescription: "Learn how to validate ideas, build durable companies, and grow as an entrepreneur." },
  { id: "category-ai", name: "AI & Automation", slug: "ai", description: "Artificial intelligence, automation, tools, workflows, and practical business adoption.", color: "blue", seoTitle: "AI and Automation for Business", metaDescription: "Explore practical AI tools, automation workflows, governance, and startup applications." },
  { id: "category-startups", name: "Startups", slug: "startups", description: "Startup strategy, company building, product decisions, and sustainable growth.", color: "rose", seoTitle: "Startup Strategy, Ideas and Growth", metaDescription: "Read startup strategy, growth, company-building, and founder insights." },
  { id: "category-marketing", name: "Marketing", slug: "marketing", description: "Positioning, customer acquisition, brand strategy, and business growth.", color: "mint", seoTitle: "Marketing Strategy and Business Growth", metaDescription: "Discover practical marketing, positioning, customer acquisition, and distribution strategies." },
  { id: "category-sales", name: "Sales", slug: "sales", description: "Sales systems, compensation, pipeline management, and revenue operations.", color: "blue", seoTitle: "Sales Strategy and Revenue Operations", metaDescription: "Build better sales systems, compensation plans, pipelines, and revenue operations." },
  { id: "category-finance", name: "Finance", slug: "finance", description: "Cash flow, profitability, financial planning, and business economics.", color: "blue", seoTitle: "Startup and Business Finance", metaDescription: "Understand startup finance, cash flow, profitability, planning, and financial operations." },
  { id: "category-funding", name: "Funding", slug: "funding", description: "Equity, debt, fundraising strategy, investor readiness, and capital structure.", color: "rose", seoTitle: "Startup Funding and Capital", metaDescription: "Explore equity, debt, fundraising strategy, investor readiness, and startup capital." },
  { id: "category-operations", name: "Operations", slug: "operations", description: "Processes, teams, metrics, and operating systems for growing companies.", color: "amber", seoTitle: "Business Operations and Systems", metaDescription: "Improve business processes, team operations, metrics, and systems for sustainable growth." },
  { id: "category-compliance", name: "Compliance", slug: "compliance", description: "Regulation, tax, governance, contracts, and compliance for Indian businesses.", color: "amber", seoTitle: "Business Compliance in India", metaDescription: "Navigate regulation, tax, governance, contracts, and compliance for Indian businesses." },
  { id: "category-ecommerce", name: "Ecommerce", slug: "ecommerce", description: "Online retail, marketplaces, conversion, fulfilment, and ecommerce operations.", color: "mint", seoTitle: "Ecommerce Strategy and Operations", metaDescription: "Grow an ecommerce business through better marketplaces, conversion, fulfilment, and operations." },
  { id: "category-exports", name: "Exports", slug: "exports", description: "Export markets, trade finance, logistics, insurance, and cross-border compliance.", color: "blue", seoTitle: "Export Business Guides for India", metaDescription: "Learn export markets, trade finance, logistics, insurance, and cross-border compliance." },
  { id: "category-business-ideas", name: "Business Ideas", slug: "business-ideas", description: "Opportunity research, validation, business models, and execution playbooks.", color: "rose", seoTitle: "Business Ideas and Validation Guides", metaDescription: "Find and validate practical business ideas with market research and execution playbooks." },
  { id: "category-technology", name: "Technology", slug: "technology", description: "Software, infrastructure, product technology, and digital transformation.", color: "amber", seoTitle: "Business Technology and Software", metaDescription: "Explore software, infrastructure, product technology, and digital transformation." },
  { id: "category-case-studies", name: "Case Studies", slug: "case-studies", description: "Detailed lessons from founders, companies, markets, and business decisions.", color: "mint", seoTitle: "Business and Startup Case Studies", metaDescription: "Learn from detailed founder, company, market, and business decision case studies." },
  { id: "category-design", name: "Design", slug: "design", description: "Product design, user experience, systems, and creative operations.", color: "amber", seoTitle: "Design and User Experience", metaDescription: "Explore product design, user experience, systems thinking, and creative operations." },
  { id: "category-india", name: "India", slug: "india", description: "Indian entrepreneurship, businesses, markets, policy, and technology.", color: "mint", seoTitle: "Indian Business and Entrepreneurship", metaDescription: "Read insights about Indian entrepreneurship, business, markets, policy, and technology." },
  { id: "category-money", name: "Money", slug: "money", description: "Personal finance, business models, investing, and sustainable revenue.", color: "blue", seoTitle: "Money, Business Models and Revenue", metaDescription: "Learn about personal finance, business models, investing, and sustainable revenue." },
  { id: "category-culture", name: "Culture", slug: "culture", description: "Media, communities, habits, and the ideas shaping modern life.", color: "rose", seoTitle: "Culture, Media, and Communities", metaDescription: "Explore media, communities, habits, and ideas shaping modern culture." },
];

const defaultStories = [
  {
    slug: "inside-the-new-reader-economy",
    title: "Inside the new reader economy",
    dek: "How paid communities, editorial trust, and slower feeds are changing digital publishing.",
    author: "Meera Iyer",
    role: "Editor, Market Notes",
    topic: "Marketing",
    readTime: "8 min read",
    claps: 1840,
    comments: 64,
    premium: true,
    color: "mint",
    revenue: 18450,
    reads: 21800,
    tags: ["publishing", "memberships", "audience", "strategy"],
  },
  {
    slug: "building-a-practical-ai-content-desk",
    title: "Building a practical AI content desk",
    dek: "A workflow for research, drafts, edits, audits, and brand voice without losing editorial judgment.",
    author: "Arjun Rao",
    role: "Product Writer",
    topic: "AI",
    readTime: "6 min read",
    claps: 920,
    comments: 31,
    premium: false,
    ads: true,
    earning: true,
    color: "blue",
    revenue: 7200,
    reads: 14600,
    tags: ["artificial intelligence", "workflow", "content", "productivity"],
  },
  {
    slug: "why-small-publications-win-loyalty",
    title: "Why small publications win loyalty",
    dek: "Niche editorial rooms are beating generic feeds with voice, cadence, and useful curation.",
    author: "Naina Kapoor",
    role: "Publication Owner",
    topic: "Startups",
    readTime: "5 min read",
    claps: 1320,
    comments: 42,
    premium: true,
    color: "rose",
    revenue: 12980,
    reads: 17400,
    tags: ["community", "publishing", "loyalty", "growth"],
  },
  {
    slug: "the-clean-dashboard-test",
    title: "The clean dashboard test",
    dek: "The fastest admin panels are not the ones with fewer features. They are the ones with fewer surprises.",
    author: "Dev Shah",
    role: "UX Engineer",
    topic: "Design",
    readTime: "7 min read",
    claps: 760,
    comments: 18,
    premium: false,
    color: "amber",
    revenue: 4200,
    reads: 9800,
    tags: ["user experience", "dashboards", "product design", "systems"],
  },
  {
    slug: "the-indian-creator-business-stack",
    title: "The Indian creator business stack",
    dek: "A practical map of memberships, UPI payments, newsletters, communities, and sustainable audience revenue.",
    author: "Kavya Menon",
    role: "Creator Economy Analyst",
    topic: "India",
    readTime: "7 min read",
    claps: 1160,
    comments: 38,
    premium: false,
    color: "mint",
    revenue: 9400,
    reads: 15800,
    tags: ["india", "creators", "payments", "business"],
  },
  {
    slug: "a-calm-system-for-personal-finance",
    title: "A calm system for personal finance",
    dek: "How to replace scattered money habits with a simple monthly operating system that is easy to maintain.",
    author: "Rohan Sen",
    role: "Independent Advisor",
    topic: "Money",
    readTime: "9 min read",
    claps: 1480,
    comments: 55,
    premium: true,
    color: "blue",
    revenue: 16700,
    reads: 19600,
    tags: ["personal finance", "habits", "planning", "money"],
  },
  {
    slug: "what-communities-remember",
    title: "What communities remember",
    dek: "The rituals, language, and shared references that turn an audience into a culture people want to revisit.",
    author: "Zoya Khan",
    role: "Culture Researcher",
    topic: "Culture",
    readTime: "6 min read",
    claps: 880,
    comments: 29,
    premium: false,
    color: "rose",
    revenue: 6100,
    reads: 12100,
    tags: ["community", "media", "culture", "identity"],
  },
  {
    slug: "designing-ai-products-people-trust",
    title: "Designing AI products people trust",
    dek: "Useful patterns for confidence, control, explanations, and graceful failure in AI-assisted experiences.",
    author: "Leena Bose",
    role: "Product Designer",
    topic: "Design",
    readTime: "8 min read",
    claps: 1730,
    comments: 47,
    premium: true,
    color: "amber",
    revenue: 15100,
    reads: 20400,
    tags: ["artificial intelligence", "trust", "user experience", "product design"],
  },
  {
    slug: "the-seo-brief-that-writers-use",
    title: "The SEO brief writers actually use",
    dek: "A compact research format that balances search intent, editorial voice, evidence, and a genuinely useful angle.",
    author: "Ishita Verma",
    role: "Editorial Strategist",
    topic: "Marketing",
    readTime: "5 min read",
    claps: 1040,
    comments: 24,
    premium: false,
    color: "mint",
    revenue: 7900,
    reads: 13900,
    tags: ["seo", "content strategy", "writing", "research"],
  },
  {
    slug: "from-side-project-to-small-company",
    title: "From side project to small company",
    dek: "The operating decisions that matter when a useful weekend project begins attracting customers and expectations.",
    author: "Kabir Malhotra",
    role: "Founder",
    topic: "Startups",
    readTime: "7 min read",
    claps: 1260,
    comments: 41,
    premium: true,
    color: "rose",
    revenue: 13700,
    reads: 16900,
    tags: ["founders", "operations", "growth", "business"],
  },
  {
    slug: "small-language-models-at-work",
    title: "Where small language models fit at work",
    dek: "Why focused models can be faster, cheaper, and easier to govern for narrow business workflows.",
    author: "Arjun Rao",
    role: "Product Writer",
    topic: "AI",
    readTime: "6 min read",
    claps: 970,
    comments: 33,
    premium: false,
    color: "blue",
    revenue: 8300,
    reads: 15100,
    tags: ["artificial intelligence", "business", "automation", "governance"],
  },
  {
    slug: "the-new-shape-of-indian-internet-culture",
    title: "The new shape of Indian internet culture",
    dek: "Regional language creators, private communities, and new formats are changing who gets to shape online taste.",
    author: "Aditi Nair",
    role: "Media Researcher",
    topic: "India",
    readTime: "8 min read",
    claps: 1390,
    comments: 52,
    premium: false,
    color: "amber",
    revenue: 11200,
    reads: 18300,
    tags: ["india", "culture", "creators", "media"],
  },
];

const defaultStoryBody = [
  "The next generation of publishing platforms will be measured by the quality of attention they create. Readers want strong editorial signals, fast pages, clear membership value, and fewer noisy interruptions.",
  "For writers, the platform has to make the exchange visible: member read time, saves, comments, conversion bonuses, publication edits, and payout timing. For teams, moderation and advertising need to live inside the same operating room instead of scattered tools.",
  "{{siteName}} models those loops directly. A story can be free, ad-supported, member-only, or shared through a friend link. Staff roles can review submissions, publish newsletters, approve ads, and manage comments without touching payment settings.",
  "The result is a calm reading surface with a serious business engine behind it: subscriptions in INR, multiple payment processors, revenue analytics, and writer payouts shaped by genuine member engagement.",
];

const defaultProfiles = {
  "meera-iyer": { name: "Meera Iyer", bio: "Editor and researcher covering audience strategy, publishing economics, and sustainable media.", expertise: ["Publishing", "Memberships", "Audience strategy"], followers: 18400, badge: "Editor", website: "https://example.com/meera", social: "@meeraedits", publication: "Market Notes" },
  "arjun-rao": { name: "Arjun Rao", bio: "Product writer translating artificial intelligence and software systems into useful working practices.", expertise: ["Artificial intelligence", "Productivity", "Software"], followers: 12600, badge: "Top writer", website: "https://example.com/arjun", social: "@arjunwrites", publication: "Practical AI" },
  "naina-kapoor": { name: "Naina Kapoor", bio: "Independent publication owner writing about niche media, startups, and durable reader communities.", expertise: ["Startups", "Community", "Publishing"], followers: 9700, badge: "Publication owner", website: "https://example.com/naina", social: "@nainak", publication: "Small Rooms" },
  "dev-shah": { name: "Dev Shah", bio: "UX engineer focused on calm operational tools, accessible interfaces, and design systems.", expertise: ["Product design", "UX engineering", "Design systems"], followers: 8300, badge: "Design specialist", website: "https://example.com/dev", social: "@devdesigns", publication: "Useful Interfaces" },
  "kavya-menon": { name: "Kavya Menon", bio: "Analyst studying creator businesses, payments, and digital publishing across India.", expertise: ["Creator economy", "India", "Payments"], followers: 11200, badge: "Industry analyst", website: "https://example.com/kavya", social: "@kavyamenon", publication: "India Creator Brief" },
  "rohan-sen": { name: "Rohan Sen", bio: "Independent financial educator building simple systems for thoughtful personal finance.", expertise: ["Personal finance", "Planning", "Habits"], followers: 15100, badge: "Finance educator", website: "https://example.com/rohan", social: "@rohansen", publication: "Calm Money" },
  "zoya-khan": { name: "Zoya Khan", bio: "Culture researcher exploring media, identity, community rituals, and online behavior.", expertise: ["Culture", "Communities", "Media"], followers: 7800, badge: "Researcher", website: "https://example.com/zoya", social: "@zoyak", publication: "Shared References" },
  "leena-bose": { name: "Leena Bose", bio: "Product designer working on trustworthy AI experiences and human-centered systems.", expertise: ["AI design", "Trust", "User experience"], followers: 13300, badge: "Top designer", website: "https://example.com/leena", social: "@leenabose", publication: "Human Systems" },
  "ishita-verma": { name: "Ishita Verma", bio: "Editorial strategist helping expert-led teams create useful search-driven content.", expertise: ["SEO", "Editorial strategy", "Research"], followers: 6900, badge: "SEO specialist", website: "https://example.com/ishita", social: "@ishitaverma", publication: "Search With Taste" },
  "kabir-malhotra": { name: "Kabir Malhotra", bio: "Founder writing about the operational transition from side project to small company.", expertise: ["Founders", "Operations", "Growth"], followers: 10400, badge: "Founder", website: "https://example.com/kabir", social: "@kabirm", publication: "Small Company Notes" },
  "aditi-nair": { name: "Aditi Nair", bio: "Media researcher following regional creators and the changing shape of Indian internet culture.", expertise: ["India", "Media", "Internet culture"], followers: 8900, badge: "Media researcher", website: "https://example.com/aditi", social: "@aditinair", publication: "New Internet India" },
};

const defaultCuratedLists = [
  { id: "editors-picks", name: "Editor's Picks", description: "Strong reporting and practical ideas selected by the {{siteName}} editorial desk.", owner: "{{siteName}} Editors", followers: 32400, slugs: ["inside-the-new-reader-economy", "designing-ai-products-people-trust", "the-new-shape-of-indian-internet-culture"] },
  { id: "build-better-products", name: "Build Better Products", description: "Design, AI, operations, and product thinking for teams making useful software.", owner: "Leena Bose", followers: 11700, slugs: ["building-a-practical-ai-content-desk", "the-clean-dashboard-test", "designing-ai-products-people-trust", "small-language-models-at-work"] },
  { id: "independent-growth", name: "Independent Growth", description: "A focused collection for founders, creators, and small publications.", owner: "Naina Kapoor", followers: 9400, slugs: ["why-small-publications-win-loyalty", "the-indian-creator-business-stack", "the-seo-brief-that-writers-use", "from-side-project-to-small-company"] },
];

const defaultComments = {
  "building-a-practical-ai-content-desk": [
    { id: "comment-ai-1", parentId: "", author: "Sara Ali", role: "reader", text: "The distinction between assistance and editorial judgment is exactly right. The audit step is the part most teams skip.", likes: 18, likedBy: [], pinned: true, writerReply: false, reported: false, createdAt: "2026-06-09T09:30:00.000Z", editedAt: "" },
    { id: "comment-ai-2", parentId: "comment-ai-1", author: "Arjun Rao", role: "writer", text: "@Sara Ali absolutely. A fast draft is useful only when the review process is equally deliberate.", likes: 11, likedBy: [], pinned: false, writerReply: true, reported: false, createdAt: "2026-06-09T10:15:00.000Z", editedAt: "" },
    { id: "comment-ai-3", parentId: "", author: "Dev Shah", role: "subscriber", text: "I would love a follow-up showing how this workflow changes for a two-person content team.", likes: 7, likedBy: [], pinned: false, writerReply: false, reported: false, createdAt: "2026-06-10T07:45:00.000Z", editedAt: "" },
  ],
};

function slugifyName(value) {
  return String(value || "reader").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const reservedProfileRoutes = new Set(["about", "admin", "administrator", "api", "auth", "billing", "blog", "category", "checkout", "dashboard", "help", "lists", "login", "logout", "me", "moderator", "notifications", "pricing", "privacy", "privacy-policy", "publications", "publication-invites", "root", "search", "security", "settings", "signup", "stories", "support", "terms", "write"]);

function cleanProfileRouteSlug(path = state.path) {
  const slug = decodeURIComponent(String(path || "").replace(/^\/+|\/+$/g, "")).toLowerCase();
  if (!slug || slug.includes("/") || reservedProfileRoutes.has(slug)) return "";
  return /^[a-z0-9_-]{3,30}$/.test(slug) ? slug : "";
}

const defaultPlanFeatureCatalog = [
  { key: "content.paid_articles.read", name: "Member-only stories", category: "Reading", valueType: "quota", description: "Read paid and member-only articles." },
  { key: "content.translations.use", name: "Article translations", category: "Reading", valueType: "boolean", description: "Translate unlocked stories into supported languages." },
  { key: "experience.audio_listening", name: "Listen to stories", category: "Reading", valueType: "boolean", description: "Use the built-in spoken article player." },
  { key: "experience.ad_free", name: "Ad-free reading", category: "Reading", valueType: "boolean", description: "Hide advertising placements throughout the reading experience." },
  { key: "community.following.use", name: "Follow writers and publications", category: "Community", valueType: "boolean", description: "Build a followed-writer and publication list." },
  { key: "personalization.recommendations.use", name: "Personalized recommendations", category: "Personalization", valueType: "boolean", description: "Receive a feed tuned to reading activity and interests." },
  { key: "library.reading.use", name: "Saved stories and reading history", category: "Personalization", valueType: "boolean", description: "Sync bookmarks, history, and reading progress." },
  { key: "business.contacts.reveal", name: "Business contact reveals", category: "Business network", valueType: "quota", description: "Reveal verified contact details for business profiles." },
  { key: "resources.included.access", name: "Included premium resources", category: "Resources", valueType: "scope", description: "Access selected or eligible paid resources without a separate purchase." },
  { key: "creator.publishing.use", name: "Author publishing tools", category: "Creator tools", valueType: "boolean", description: "Create drafts and submit stories for editorial review." },
  { key: "creator.analytics.view", name: "Creator analytics", category: "Creator tools", valueType: "boolean", description: "View story reach, engagement, and performance data." },
  { key: "creator.earnings.use", name: "Earnings and payouts", category: "Creator tools", valueType: "boolean", description: "View earnings and configure payout details." },
  { key: "support.priority", name: "Priority support", category: "Support", valueType: "boolean", description: "Mark support requests for priority member handling." },
];

function defaultPlanCapabilities(selectedKeys, contactLimit, resourceMode = "denied") {
  const selected = new Set(selectedKeys);
  return Object.fromEntries(defaultPlanFeatureCatalog.map((feature) => {
    let value = { mode: selected.has(feature.key) ? "allowed" : "denied", limit: null, period: "subscription_cycle", scope: {} };
    if (feature.key === "content.paid_articles.read") value = { ...value, mode: selected.has(feature.key) ? "unlimited" : "denied" };
    if (feature.key === "business.contacts.reveal") value = { ...value, mode: selected.has(feature.key) ? "quota" : "denied", limit: selected.has(feature.key) ? contactLimit : null, period: "month" };
    if (feature.key === "resources.included.access") value = { ...value, mode: selected.has(feature.key) ? "allowed" : "denied", scope: { kind: resourceMode, resourceIds: [] } };
    return [feature.key, value];
  }));
}

const starterFeatureKeys = ["content.paid_articles.read", "content.translations.use", "experience.audio_listening", "community.following.use", "personalization.recommendations.use", "library.reading.use", "business.contacts.reveal", "creator.publishing.use", "creator.analytics.view", "creator.earnings.use"];
const annualFeatureKeys = [...starterFeatureKeys, "experience.ad_free", "support.priority"];
const patronFeatureKeys = [...annualFeatureKeys, "resources.included.access"];

const defaultPlans = [
  {
    id: "starter",
    name: "Reader",
    price: 299,
    period: "month",
    prices: { month: 299, year: 2499 },
    note: "Unlimited member stories",
    features: ["Member-only stories", "Article translations", "Listen to stories", "Personalized recommendations"],
    featureKeys: starterFeatureKeys,
    capabilities: defaultPlanCapabilities(starterFeatureKeys, 5),
  },
  {
    id: "annual",
    name: "Plus",
    price: 499,
    period: "month",
    prices: { month: 499, year: 3999 },
    note: "Best for regular readers",
    features: ["Everything in Reader", "Ad-free reading", "Priority support", "25 contact reveals monthly"],
    featureKeys: annualFeatureKeys,
    capabilities: defaultPlanCapabilities(annualFeatureKeys, 25),
  },
  {
    id: "patron",
    name: "Patron",
    price: 699,
    period: "month",
    prices: { month: 699, year: 4999 },
    note: "Support writers directly",
    features: ["Everything in Annual Plus", "Included premium resources", "100 contact reveals monthly", "Priority support"],
    featureKeys: patronFeatureKeys,
    capabilities: defaultPlanCapabilities(patronFeatureKeys, 100, "all_eligible"),
  },
];

const gateways = [
  { name: "Razorpay", type: "Cards, UPI, NetBanking" },
  { name: "Stripe", type: "Cards and wallets" },
  { name: "PayPal", type: "International wallets" },
  { name: "UPI Direct", type: "QR and intent" },
];

const paymentGateways = [
  {
    id: "razorpay",
    name: "Razorpay",
    type: "Cards, UPI, wallets",
    fields: [["key_id", "Key ID"], ["key_secret", "Key secret"], ["webhook_secret", "Webhook secret"]],
    serverNote: "Create and verify orders on your backend before opening Checkout.",
  },
  {
    id: "paypal",
    name: "PayPal",
    type: "PayPal wallet, cards",
    fields: [["client_id", "Client ID"], ["client_secret", "Client secret"], ["webhook_id", "Webhook ID"], ["environment", "Environment (sandbox or production)"]],
    serverNote: "Use the client ID in the JS SDK and create/capture orders on your backend.",
  },
  {
    id: "payu",
    name: "PayU",
    type: "Cards, UPI, netbanking",
    fields: [["merchant_key", "Merchant key"], ["salt", "Salt"], ["environment", "Environment (test or production)"]],
    serverNote: "Generate hashes with Salt on your backend. Do not expose Salt in production frontend code.",
  },
  {
    id: "cashfree",
    name: "Cashfree Payments",
    type: "Hosted checkout, UPI",
    fields: [["client_id", "Client ID"], ["client_secret", "Client secret"], ["webhook_secret", "Webhook secret"], ["environment", "Environment (sandbox or production)"]],
    serverNote: "Create an order/session server-side, then load the Cashfree web checkout.",
  },
];

const serviceProviders = [
  { id: "openai", name: "OpenAI", note: "Used for article translation and editorial AI features.", fields: [["api_key", "API key"], ["model", "Model (optional)"], ["api_url", "Responses API URL (optional)"]] },
  { id: "email", name: "Email delivery", note: "Transactional email service endpoint and bearer key.", fields: [["api_url", "API URL"], ["api_key", "API key"]] },
  { id: "push", name: "Web push", note: "Use VAPID keys or a hosted push API.", fields: [["vapid_public_key", "VAPID public key"], ["vapid_private_key", "VAPID private key"], ["api_url", "Push API URL (optional)"], ["api_key", "Push API key (optional)"]] },
  { id: "geoip", name: "IP intelligence", note: "Location checks used for payment availability rules.", fields: [["api_url", "API URL"], ["api_key", "API key"]] },
  { id: "mcp", name: "MCP publishing", note: "Secure token and optional publishing identity.", fields: [["api_token", "API token"], ["user_email", "Admin or writer email (optional)"]] },
  { id: "google", name: "Google login", note: "OAuth credentials for Google sign-in.", fields: [["client_id", "Client ID"], ["client_secret", "Client secret"]] },
  { id: "facebook", name: "Facebook login", note: "OAuth credentials for Facebook sign-in.", fields: [["app_id", "App ID"], ["app_secret", "App secret"]] },
];

const navigationDestinations = [
  ["Home", "/"], ["Resources", "/resources"], ["Business Network", "/business-network"],
  ["Membership", "/pricing"], ["Dashboard", "/dashboard"], ["About us", "/about"], ["Contact us", "/contact"],
  ["Support", "/support"], ["Security", "/security"], ["Terms", "/terms"], ["Privacy", "/privacy"],
  ["Search", "/search"], ["Become an author", "/become-author"], ["Write", "/write"], ["Notifications", "/notifications"], ["Account", "/me"],
];

const defaultNavigationMenus = {
  header: [["Topics", "/"], ["Resources", "/resources"], ["Business Network", "/business-network"], ["Membership", "/pricing"], ["Dashboard", "/dashboard"]],
  footer: [["About us", "/about"], ["Contact us", "/contact"], ["Terms", "/terms"], ["Privacy", "/privacy"], ["Security", "/security"], ["Resources", "/resources"], ["Support", "/support"]],
};

function availableNavigationDestinations() {
  return [
    ...navigationDestinations,
    ...state.categories.map((category) => [`Topic: ${category.name}`, `/topics/${category.slug}`]),
    ...state.publications.filter((publication) => publication.status === "active").map((publication) => [`Publication: ${publication.name}`, `/publications/${publication.slug}`]),
  ];
}

const supportedCurrencies = [
  { code: "INR", symbol: "INR", label: "Indian Rupee" },
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "British Pound" },
  { code: "AED", symbol: "AED", label: "UAE Dirham" },
  { code: "SGD", symbol: "S$", label: "Singapore Dollar" },
  { code: "AUD", symbol: "A$", label: "Australian Dollar" },
  { code: "CAD", symbol: "C$", label: "Canadian Dollar" },
];

const roleMap = {
  reader: ["Read free stories", "Follow topics", "Save lists"],
  subscriber: ["Unlock paywalled stories", "Ad-free mode", "Friend links"],
  writer: ["Publish stories", "Join write to earn", "View earnings"],
  moderator: ["Review reports", "Approve comments", "Manage queues"],
  admin: ["Manage users", "Subscriptions", "Ads", "Platform settings"],
};

function loadSavedSlugs() {
  try {
    const stored = JSON.parse(localStorage.getItem("inkriver-read-later") || "null");
    return Array.isArray(stored) ? stored : ["inside-the-new-reader-economy"];
  } catch {
    return ["inside-the-new-reader-economy"];
  }
}

function persistSavedSlugs() {
  localStorage.setItem("inkriver-read-later", JSON.stringify([...state.saved]));
  persistUserDocument("saved", [...state.saved]);
}

function loadCurrentUser() {
  return null;
}

function persistCurrentUser() {
  localStorage.removeItem("inkriver-current-user");
}

function recommendationProfileKey(user) {
  const identity = user?.email?.trim().toLowerCase() || "guest";
  return `inkriver-recommendation-profile:${identity}`;
}

function emptyRecommendationProfile() {
  return {
    version: 1,
    selectedInterests: [],
    topicScores: {},
    tagScores: {},
    authorScores: {},
    storyScores: {},
    hiddenStories: [],
    activity: [],
    completedOnboarding: false,
    updatedAt: "",
  };
}

function loadRecommendationProfile(user) {
  try {
    return {
      ...emptyRecommendationProfile(),
      ...JSON.parse(localStorage.getItem(recommendationProfileKey(user)) || "{}"),
    };
  } catch {
    return emptyRecommendationProfile();
  }
}

function persistRecommendationProfile() {
  state.recommendation.updatedAt = new Date().toISOString();
  localStorage.setItem(recommendationProfileKey(state.user), JSON.stringify(state.recommendation));
  persistUserDocument("recommendation-profile", state.recommendation);
}

function readerDataKey(type, user = state?.user) {
  const identity = user?.email?.trim().toLowerCase() || "guest";
  return `inkriver-${type}:${identity}`;
}

function loadReaderData(type, fallback, user = initialUser) {
  try {
    const value = JSON.parse(localStorage.getItem(readerDataKey(type, user)) || "null");
    return value && typeof value === "object" ? value : fallback;
  } catch {
    return fallback;
  }
}

function emptyFollowing() {
  return { writers: [], publications: [], topics: [], tags: [], lists: [] };
}

function persistFollowing() {
  localStorage.setItem(readerDataKey("following"), JSON.stringify(state.following));
  persistUserDocument("following", state.following);
}

function persistReadingHistory() {
  localStorage.setItem(readerDataKey("reading-history"), JSON.stringify(state.readingHistory));
  persistUserDocument("reading-history", state.readingHistory);
}

function persistPollResponses() {
  localStorage.setItem(readerDataKey("interactive-responses"), JSON.stringify(state.pollResponses));
  persistUserDocument("interactive-responses", state.pollResponses);
}

function loadComments() {
  return {};
}

function persistComments() {
  localStorage.setItem("inkriver-comments", JSON.stringify(state.commentsByStory));
}

function loadGatewaySettings() {
  return { fxApiKey: "", cashfreeEnvironment: "sandbox", googleLoginEnabled: true, facebookLoginEnabled: true, paymentGatewayEnabled: {}, navigationMenus: structuredClone(defaultNavigationMenus), contactEmail: "", socialProfiles: {} };
}

function persistGatewaySettings() {
  persistAdminDocument("platform-settings", {
    googleLoginEnabled: state.gatewaySettings.googleLoginEnabled !== false,
    facebookLoginEnabled: state.gatewaySettings.facebookLoginEnabled !== false,
    paymentGatewayEnabled: state.gatewaySettings.paymentGatewayEnabled || {},
    navigationMenus: state.gatewaySettings.navigationMenus || defaultNavigationMenus,
    cashfreeEnvironment: state.gatewaySettings.cashfreeEnvironment || "sandbox",
    translationLanguages: state.translationLanguages,
    socialProfiles: state.gatewaySettings.socialProfiles || {},
    contactEmail: state.gatewaySettings.contactEmail || "",
  });
}

function clientLocationHints() {
  return {
    locale: navigator.language || "",
    languages: Array.isArray(navigator.languages) ? navigator.languages : [],
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
    currency: state.currency || "INR",
  };
}

function paypalRestrictedForCurrentUser() {
  if (state.user?.role === "admin") return false;
  if (state.paymentPolicy?.paypalIndiaRestriction?.restricted) return true;
  const hints = clientLocationHints();
  const localeIndia = String(hints.locale || "").toLowerCase().endsWith("-in");
  const languagesIndia = hints.languages.some((language) => String(language || "").toLowerCase().endsWith("-in") || String(language || "").toLowerCase() === "hi");
  const timezoneIndia = ["Asia/Kolkata", "Asia/Calcutta"].includes(hints.timezone);
  return localeIndia || languagesIndia || timezoneIndia;
}

function visiblePaymentGateways() {
  return paymentGateways.filter((gateway) => state.gatewaySettings.paymentGatewayEnabled?.[gateway.id] !== false && (gateway.id !== "paypal" || !paypalRestrictedForCurrentUser()));
}

function pricingGatewayLogo(gateway) {
  const marks = {
    razorpay: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M24.8 5.5 13.6 21.1h7.5L15.2 34.5h7.4L32.4 17H25l7.4-11.5Z" fill="#2b84ea"/><path d="M13.6 21.1h7.5l3.7-5.3h-7.4Z" fill="#0b4aa2"/></svg>`,
    paypal: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12.4 7h11.2c6.1 0 8.7 3.1 7.7 8.2-1.1 5.7-5.3 8.5-11.5 8.5h-3.1L15 33H8.9Z" fill="#003087"/><path d="M18 12.5h9.2c5.4 0 7.5 2.8 6.6 7.2-1 5.1-4.7 7.7-10.2 7.7h-3.2L19.1 33h-5.7Z" fill="#009cde" opacity=".9"/></svg>`,
    payu: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="#8cc63f"/><path d="M12 14h5v8.2c0 2.1 1 3.1 3 3.1s3-1 3-3.1V14h5v8.6c0 5-3 7.7-8 7.7s-8-2.7-8-7.7Z" fill="#fff"/><path d="M24.5 10.5h7v7" fill="none" stroke="#00a9a5" stroke-width="3" stroke-linecap="round"/></svg>`,
    cashfree: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 34 12v16l-14 8-14-8V12Z" fill="#6936d3"/><path d="m13 21 6-8h8l-6 7h6l-6 8h-8l6-7Z" fill="#63e6c8"/></svg>`,
  };
  return `<div class="gateway-brand-lockup" role="img" aria-label="${escapeHtml(gateway.name)} logo"><span class="gateway-brand-mark gateway-brand-${escapeHtml(gateway.id)}">${marks[gateway.id] || icon("card", 28)}</span><strong>${escapeHtml(gateway.name)}</strong></div>`;
}

const alwaysFreeFeatures = new Set(["content.ai_insights.use", "content.interactive.use", "community.comments.write"]);

function featureEnabled(key, fallback = true) {
  return state.featureFlags[key] === undefined ? fallback : Boolean(state.featureFlags[key]);
}

function hasPlanFeature(key) {
  return alwaysFreeFeatures.has(key) || Boolean(state.entitlements?.[key]?.allowed);
}

function planFeatureUpgradeTemplate(title, description = "Choose a plan that includes this feature to continue.") {
  return `<div class="plan-feature-gate">${icon("lock", 18)}<span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(description)}</small></span><button class="secondary-button" data-route="/pricing">View plans</button></div>`;
}

function requestPlanFeatureUpgrade(label) {
  state.paymentMessage = `${label} is not included in your current plan.`;
  setRoute("/pricing");
}

function featureDisabledMessage(label) {
  return `<div class="empty-state">${escapeHtml(label)} is currently disabled by an administrator.</div>`;
}

function safeJson(value, fallback = null) {
  try {
    return typeof value === "string" ? JSON.parse(value) : (value ?? fallback);
  } catch {
    return fallback;
  }
}

function normalizePlanPricing(plan) {
  const legacyPrice = Math.max(1, Number(plan?.price || 0));
  const legacyPeriod = plan?.period === "year" ? "year" : "month";
  const legacyDefaults = {
    starter: { price: 299, period: "month", prices: { month: 299, year: 2499 } },
    annual: { price: 2499, period: "year", prices: { month: 499, year: 3999 } },
    patron: { price: 4999, period: "year", prices: { month: 699, year: 4999 } },
  };
  const legacyMatch = legacyDefaults[plan?.id];
  const known = legacyMatch && legacyMatch.price === legacyPrice && legacyMatch.period === legacyPeriod ? legacyMatch.prices : null;
  const configured = plan?.prices || {};
  const month = Math.max(1, Number(configured.month || known?.month || (legacyPeriod === "year" ? Math.ceil(legacyPrice / 10) : legacyPrice)));
  const year = Math.max(1, Number(configured.year || known?.year || (legacyPeriod === "year" ? legacyPrice : Math.round(legacyPrice * 10))));
  return {
    ...plan,
    name: plan?.id === "annual" && plan?.name === "Annual Plus" ? "Plus" : plan.name,
    price: month,
    period: "month",
    prices: { month, year },
  };
}

function planOffer(plan, period = state.pricingBillingPeriod) {
  const normalized = normalizePlanPricing(plan);
  const billingPeriod = period === "month" ? "month" : "year";
  return { ...normalized, price: normalized.prices[billingPeriod], period: billingPeriod };
}

function loadSubscriptionPlans() {
  return defaultPlans.map(normalizePlanPricing);
}

function persistSubscriptionPlans() {
  persistAdminDocument("plans", state.plans);
}

function loadCategories() {
  return defaultCategories;
}

function persistCategories() {
  persistAdminDocument("categories", state.categories);
}

function categoryNames() {
  return state.categories.map((category) => category.name);
}

function topicRoute(topic) {
  const normalized = slugifyCategory(topic);
  const category = state.categories.find((item) => item.name.toLowerCase() === String(topic || "").toLowerCase() || item.slug === normalized || (normalized === "ai-automation" && item.slug === "ai"));
  return `/topics/${category?.slug || normalized}`;
}

function emptyCategoryForm() {
  return {
    id: "",
    name: "",
    slug: "",
    description: "",
    color: "mint",
    seoTitle: "",
    metaDescription: "",
  };
}

function slugifyCategory(value) {
  const base = String(value || "category").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  let slug = base || `category-${Date.now()}`;
  let counter = 2;
  while (state?.categories?.some((category) => category.slug === slug && category.id !== state.editingCategoryId)) {
    slug = `${base}-${counter}`;
    counter += 1;
  }
  return slug;
}

function populateCategoryForm(category) {
  state.editingCategoryId = category.id;
  state.categoryForm = { ...category };
  state.categoryMessage = `Editing ${category.name}`;
  render();
}

function saveCategoryFromForm() {
  const name = state.categoryForm.name.trim();
  if (!name) {
    state.categoryMessage = "Category name is required.";
    render();
    return;
  }
  const previous = state.categories.find((category) => category.id === state.editingCategoryId);
  const nextCategory = {
    id: state.editingCategoryId || `category-${Date.now()}`,
    name,
    slug: slugifyCategory(state.categoryForm.slug || name),
    description: state.categoryForm.description.trim(),
    color: state.categoryForm.color || "mint",
    seoTitle: state.categoryForm.seoTitle.trim() || `${name} Articles and Insights`,
    metaDescription: state.categoryForm.metaDescription.trim() || state.categoryForm.description.trim(),
  };
  if (previous) {
    state.categories = state.categories.map((category) => (category.id === previous.id ? nextCategory : category));
    if (previous.name !== nextCategory.name) {
      state.stories = state.stories.map((story) => (story.topic === previous.name ? { ...story, topic: nextCategory.name } : story));
      if (state.activeTopic === previous.name) state.activeTopic = nextCategory.name;
      persistBlogs();
    }
    state.categoryMessage = `${nextCategory.name} updated.`;
  } else {
    state.categories = [...state.categories, nextCategory];
    state.categoryMessage = `${nextCategory.name} created.`;
  }
  state.editingCategoryId = "";
  state.categoryForm = emptyCategoryForm();
  persistCategories();
  render();
}

function deleteCategory(categoryId) {
  if (state.categories.length <= 1) {
    state.categoryMessage = "At least one blog category is required.";
    render();
    return;
  }
  const removed = state.categories.find((category) => category.id === categoryId);
  const fallback = state.categories.find((category) => category.id !== categoryId);
  state.categories = state.categories.filter((category) => category.id !== categoryId);
  if (removed && fallback) {
    state.stories = state.stories.map((story) => (story.topic === removed.name ? { ...story, topic: fallback.name } : story));
    if (state.activeTopic === removed.name) state.activeTopic = "For you";
    if (state.blogForm.topic === removed.name) state.blogForm.topic = fallback.name;
    persistBlogs();
  }
  if (state.editingCategoryId === categoryId) {
    state.editingCategoryId = "";
    state.categoryForm = emptyCategoryForm();
  }
  state.categoryMessage = `${removed?.name || "Category"} deleted. Assigned posts moved to ${fallback?.name || "another category"}.`;
  persistCategories();
  render();
}

function defaultPostSeo(story = {}) {
  return {
    focusKeyphrase: "",
    additionalKeyphrases: "",
    seoTitle: story.title || "",
    metaDescription: story.dek || "",
    canonicalUrl: "",
    robotsIndex: true,
    robotsFollow: true,
    maxSnippet: -1,
    maxImagePreview: "large",
    maxVideoPreview: -1,
    cornerstone: false,
    schemaPageType: "WebPage",
    schemaArticleType: "Article",
    breadcrumbTitle: story.title || "",
    socialTitle: story.title || "",
    socialDescription: story.dek || "",
    socialImage: story.imageUrl || "",
  };
}

const defaultSiteSeo = {
  siteTitle: "Nitross",
  tagline: "Learn. Build. Grow.",
  titleSeparator: "-",
  homepageSeoTitle: "Nitross | Entrepreneurship, Startups, AI and Business Growth",
  homepageMetaDescription: "Learn entrepreneurship, discover startup insights, explore founder and company profiles, and use practical resources to build and grow your business.",
  representationType: "organization",
  organizationName: "Nitross",
  alternateName: "",
  organizationLogo: "",
  personName: "",
  defaultSocialImage: "",
  facebookPage: "",
  xProfile: "",
  linkedinPage: "",
  postTitleTemplate: "%%title%% %%sep%% %%sitename%%",
  postDescriptionTemplate: "%%excerpt%%",
  categoryTitleTemplate: "%%term_title%% %%sep%% %%sitename%%",
  categoryDescriptionTemplate: "Stories filed under %%term_title%%.",
  indexPosts: true,
  indexCategories: true,
  indexTags: false,
  indexAuthorArchives: true,
  indexDateArchives: false,
  enableXmlSitemap: true,
  sitemapPosts: true,
  sitemapPages: true,
  sitemapCategories: true,
  sitemapTags: false,
  enableBreadcrumbs: true,
  breadcrumbSeparator: "/",
  breadcrumbHomeLabel: "Home",
  googleVerification: "",
  bingVerification: "",
  pinterestVerification: "",
  yandexVerification: "",
  robotsTxt: "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /dashboard/\nDisallow: /api/\n\nSitemap: https://nitross.com/sitemap.xml",
  rssBefore: "",
  rssAfter: "This article first appeared on %%BLOGLINK%%. Read the original: %%POSTLINK%%.",
  defaultPageSchema: "WebPage",
  defaultArticleSchema: "Article",
  enableSeoAnalysis: true,
  enableReadabilityAnalysis: true,
  enableCornerstone: true,
  enableOpenGraph: true,
  enableSchema: true,
  enableLlmsTxt: false,
};

function loadSiteSeo() {
  return { ...defaultSiteSeo };
}

function persistSiteSeo() {
  persistAdminDocument("site-seo", state.siteSeo);
}

function normalizeStory(story, index = 0) {
  const accessLocked = Boolean(story.accessLocked ?? (story.premium && !story.contentHtml && !(Array.isArray(story.body) && story.body.length)));
  const body = accessLocked ? [] : (Array.isArray(story.body) && story.body.length ? story.body : configuredStoryBody());
  const generatedTags = `${story.title || ""} ${story.dek || ""}`
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 4)
    .slice(0, 5);
  return {
    ...story,
    claps: 0,
    comments: 0,
    reads: 0,
    revenue: 0,
    id: story.id || `blog-${index + 1}`,
    status: story.status || "published",
    imageUrl: story.imageUrl || "",
    tags: Array.isArray(story.tags) && story.tags.length ? story.tags : generatedTags,
    publication: story.publication || defaultProfiles[slugifyName(story.author)]?.publication || story.role || "InkRiver",
    publishedAt: story.publishedAt || new Date(Date.UTC(2026, 4, Math.max(1, 28 - index))).toISOString(),
    accessLocked,
    interactiveBlocks: !accessLocked && Array.isArray(story.interactiveBlocks) && story.interactiveBlocks.length
      ? story.interactiveBlocks
      : (accessLocked ? [] : defaultInteractiveBlocks(story.slug)),
    body,
    contentHtml: accessLocked ? "" : (story.contentHtml || body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")),
    seo: { ...defaultPostSeo(story), ...(story.seo || {}) },
  };
}

function defaultInteractiveBlocks(slug) {
  if (slug === "building-a-practical-ai-content-desk") {
    return [{ id: "poll-ai-workflow", type: "poll", question: "Where would AI help your editorial workflow most?", options: ["Research", "First drafts", "Editing", "Distribution"], multiple: false }];
  }
  if (slug === "the-clean-dashboard-test") {
    return [{ id: "quiz-dashboard", type: "quiz", question: "Which change usually improves an operational dashboard first?", options: ["More charts", "Clearer hierarchy", "More colors", "More navigation"], correctIndex: 1, explanation: "Clear hierarchy reduces scanning effort before additional data or controls are introduced." }];
  }
  if (slug === "the-seo-brief-that-writers-use") {
    return [{ id: "survey-reader-value", type: "survey", question: "What makes a paid publication worth renewing?", options: ["Original reporting", "Practical guidance", "Community access", "Supporting writers"], multiple: true }];
  }
  return [];
}

function loadBlogs() {
  return defaultStories.map(normalizeStory);
}

function persistBlogs() {
  persistAdminDocument("stories", state.stories);
}

async function uploadBlogImage(file, mode = "featured") {
  if (!file) return;
  const inline = mode === "inline";
  state.mediaMessage = inline ? "Uploading inline image..." : "Uploading image...";
  render();
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("altText", state.blogForm.title || file.name);
    const response = await fetch("/api/admin/media", {
      method: "POST",
      body: formData,
      credentials: "same-origin",
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.message || "Image upload failed.");
    state.mediaAssets = [payload.asset, ...state.mediaAssets.filter((asset) => asset.id !== payload.asset.id)];
    if (inline) {
      state.blogForm.contentHtml += `<figure><img src="${escapeHtml(payload.asset.url)}" alt="${escapeHtml(state.blogForm.title || file.name)}" loading="lazy" decoding="async" /></figure><p><br></p>`;
      state.adminModal = { type: "", fields: {} };
      state.userMessage = "Inline image uploaded and inserted.";
      state.mediaMessage = "";
    } else {
      state.blogForm.imageUrl = payload.asset.url;
      state.blogForm.seo.socialImage = state.blogForm.seo.socialImage || payload.asset.url;
      state.mediaMessage = "Image uploaded and attached to this post.";
    }
  } catch (error) {
    state.mediaMessage = error.message;
  }
  render();
}

function publishedStories() {
  return state.stories.filter((story) => story.status === "published");
}

function siteName() {
  configuredPlatformName = String(state.siteSeo?.siteTitle || configuredPlatformName || "Nitross").trim() || "Nitross";
  return configuredPlatformName;
}

function siteInitials() {
  return siteName().split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase() || "IR";
}

function displayPublicationName(name) {
  return !name || name === "InkRiver" ? siteName() : name;
}

function configuredSiteText(value = "") {
  return String(value || "").replaceAll("{{siteName}}", configuredPlatformName).replaceAll("InkRiver", configuredPlatformName);
}

function configuredStoryBody() {
  return defaultStoryBody.map(configuredSiteText);
}

function numberedPaginationTemplate(current, totalPages, dataAttribute, label) {
  if (totalPages <= 1) return "";
  const pages = totalPages <= 7
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : [1, current > 4 ? "start-ellipsis" : null, current - 1, current, current + 1, current < totalPages - 3 ? "end-ellipsis" : null, totalPages]
      .filter((value, index, values) => value && (typeof value === "string" || (value > 1 && value < totalPages) || value === 1 || value === totalPages) && values.indexOf(value) === index);
  return `<nav class="business-pagination content-pagination" aria-label="${escapeHtml(label)}">
    <button type="button" ${dataAttribute}="${current - 1}" aria-label="Previous page" ${current <= 1 ? "disabled" : ""}>${icon("chevronLeft", 14)}<span>Previous</span></button>
    <div>${pages.map((page) => typeof page === "string" ? `<span class="business-page-ellipsis" aria-hidden="true">…</span>` : `<button type="button" ${dataAttribute}="${page}" aria-label="Page ${page}" ${page === current ? `class="active" aria-current="page"` : ""}>${page}</button>`).join("")}</div>
    <button type="button" ${dataAttribute}="${current + 1}" aria-label="Next page" ${current >= totalPages ? "disabled" : ""}><span>Next</span>${icon("chevronRight", 14)}</button>
  </nav>`;
}

function emptyBlogForm() {
  return {
    id: "",
    title: "",
    slug: "",
    dek: "",
    author: "",
    role: "",
    topic: "Marketing",
    readTime: "5 min read",
    premium: false,
    color: "mint",
    imageUrl: "",
    tagsText: "",
    publication: "",
    scheduledAt: "",
    interactiveBlocks: [],
    body: configuredStoryBody().join("\n\n"),
    contentHtml: configuredStoryBody().map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join(""),
    seo: defaultPostSeo(),
  };
}

function slugifyBlogSlug(title) {
  const base = (title || "story").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  let slug = base || `story-${Date.now()}`;
  let counter = 2;
  while (state?.stories?.some((story) => story.slug === slug && story.id !== state.editingBlogId)) {
    slug = `${base}-${counter}`;
    counter += 1;
  }
  return slug;
}

function populateBlogForm(story) {
  state.editingBlogId = story.id;
  state.blogForm = {
    ...story,
    body: story.body.join("\n\n"),
    contentHtml: story.contentHtml || story.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join(""),
    tagsText: (story.tags || []).join(", "),
    publication: story.publication || story.role || "InkRiver",
    scheduledAt: story.scheduledAt || "",
    interactiveBlocks: structuredClone(story.interactiveBlocks || []),
    seo: { ...defaultPostSeo(story), ...(story.seo || {}) },
  };
  state.blogMessage = `Editing ${story.title}`;
  loadDraftNotes(story.slug);
  setRoute(`/admin/blogs/edit/${story.id}`);
}

async function loadDraftNotes(slug = state.blogForm.slug) {
  if (!slug || !state.user || !["admin", "moderator", "writer"].includes(state.user.role)) {
    state.draftNotes = [];
    return;
  }
  try {
    const payload = await apiRequest(`/api/stories/${encodeURIComponent(slug)}/collaboration-notes`);
    state.draftNotes = payload.notes || [];
  } catch (error) {
    state.blogMessage = error.message;
  }
}

function saveBlogFromForm(status = "published") {
  const invalidInteractiveField = document.querySelector("[data-interactive-field]:invalid");
  if (invalidInteractiveField) { invalidInteractiveField.reportValidity(); return; }
  const title = state.blogForm.title.trim();
  if (!title) {
    state.blogMessage = "Blog title is required.";
    render();
    return;
  }
  const nextSlug = slugifyBlogSlug(state.blogForm.slug || title);
  const contentHtml = sanitizeRichHtml(state.blogForm.contentHtml || "");
  const body = richTextParagraphs(contentHtml);
  const previous = state.stories.find((story) => story.id === state.editingBlogId);
  const nextBlog = {
    id: state.editingBlogId || `blog-${Date.now()}`,
    slug: nextSlug,
    title,
    dek: state.blogForm.dek.trim() || "A concise editorial summary for this story.",
    author: state.blogForm.author.trim() || `${siteName()} Editor`,
    role: state.blogForm.role.trim() || "Editorial desk",
    topic: state.blogForm.topic || "Marketing",
    tags: state.blogForm.tagsText ? state.blogForm.tagsText.split(",").map((tag) => tag.trim()).filter(Boolean) : (previous?.tags || []),
    publication: state.blogForm.publication.trim() || siteName(),
    scheduledAt: status === "scheduled" ? (state.blogForm.scheduledAt || new Date().toISOString()) : "",
    publishedAt: previous?.publishedAt || new Date().toISOString(),
    interactiveBlocks: state.blogForm.interactiveBlocks || [],
    readTime: state.blogForm.readTime.trim() || "5 min read",
    claps: previous?.claps || 0,
    comments: previous?.comments || 0,
    premium: Boolean(state.blogForm.premium),
    color: state.blogForm.color || "mint",
    revenue: previous?.revenue || 0,
    reads: previous?.reads || 0,
    status,
    imageUrl: state.blogForm.imageUrl.trim(),
    body: body.length ? body : configuredStoryBody(),
    contentHtml: contentHtml || configuredStoryBody().map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join(""),
    seo: {
      ...defaultPostSeo({ title, dek: state.blogForm.dek, imageUrl: state.blogForm.imageUrl }),
      ...state.blogForm.seo,
      seoTitle: state.blogForm.seo.seoTitle.trim() || title,
      metaDescription: state.blogForm.seo.metaDescription.trim() || state.blogForm.dek.trim(),
      breadcrumbTitle: state.blogForm.seo.breadcrumbTitle.trim() || title,
      socialTitle: state.blogForm.seo.socialTitle.trim() || title,
      socialDescription: state.blogForm.seo.socialDescription.trim() || state.blogForm.dek.trim(),
    },
  };
  if (previous && previous.slug !== nextBlog.slug) {
    state.claps[nextBlog.slug] = state.claps[previous.slug] || previous.claps || 0;
    delete state.claps[previous.slug];
    if (state.saved.has(previous.slug)) {
      state.saved.delete(previous.slug);
      state.saved.add(nextBlog.slug);
      persistSavedSlugs();
    }
  } else {
    state.claps[nextBlog.slug] = state.claps[nextBlog.slug] || nextBlog.claps || 0;
  }
  if (state.editingBlogId) {
    state.stories = state.stories.map((story) => (story.id === state.editingBlogId ? nextBlog : story));
    state.blogMessage = `${nextBlog.title} saved as ${status}.`;
  } else {
    state.stories = [nextBlog, ...state.stories];
    state.blogMessage = `${nextBlog.title} created as ${status}.`;
  }
  state.editingBlogId = "";
  state.blogForm = emptyBlogForm();
  persistBlogs();
  setRoute("/admin/blogs");
}

function deleteBlog(blogId) {
  const removed = state.stories.find((story) => story.id === blogId);
  state.stories = state.stories.filter((story) => story.id !== blogId);
  if (removed) {
    delete state.claps[removed.slug];
    state.saved.delete(removed.slug);
    persistSavedSlugs();
  }
  if (state.editingBlogId === blogId) {
    state.editingBlogId = "";
    state.blogForm = emptyBlogForm();
  }
  state.blogMessage = `${removed?.title || "Blog"} deleted.`;
  persistBlogs();
  setRoute("/admin/blogs");
}

async function saveWriterStory(status) {
  const invalidInteractiveField = document.querySelector("[data-interactive-field]:invalid");
  if (invalidInteractiveField) { invalidInteractiveField.reportValidity(); return; }
  if (!state.user || !["writer", "admin"].includes(state.user.role)) {
    state.draftMessage = "A writer or administrator account is required to publish.";
    render();
    return;
  }
  try {
    if (!["draft", "review"].includes(status)) status = "review";
    const contentHtml = sanitizeRichHtml(state.blogForm.contentHtml || "");
    const paragraphs = richTextParagraphs(contentHtml);
    const payload = await apiRequest("/api/stories", {
      method: "POST",
      body: JSON.stringify({
        id: state.editingBlogId || undefined,
        updateSlug: state.editingBlogId ? state.blogForm.slug : undefined,
        title: state.blogForm.title,
        slug: state.blogForm.slug,
        dek: state.blogForm.dek,
        publication: state.blogForm.publication || siteName(),
        topic: state.blogForm.topic,
        tags: state.blogForm.tagsText.split(",").map((tag) => tag.trim()).filter(Boolean),
        readTime: state.blogForm.readTime,
        premium: state.blogForm.premium,
        ads: state.blogForm.ads,
        earning: state.blogForm.earning,
        color: state.blogForm.color,
        imageUrl: state.blogForm.imageUrl,
        interactiveBlocks: state.blogForm.interactiveBlocks,
        seo: state.blogForm.seo,
        status,
        body: paragraphs,
        contentHtml,
      }),
    });
    state.stories = [normalizeStory(payload.story), ...state.stories.filter((story) => story.id !== payload.story.id)];
    state.claps[payload.story.slug] = Number(state.claps[payload.story.slug] || payload.story.claps || 0);
    state.editingBlogId = payload.story.id;
    state.blogForm = {
      ...payload.story,
      body: (payload.story.body || []).join("\n\n"),
      contentHtml: payload.story.contentHtml || "",
      tagsText: (payload.story.tags || []).join(", "),
      interactiveBlocks: structuredClone(payload.story.interactiveBlocks || []),
      seo: { ...defaultPostSeo(payload.story), ...(payload.story.seo || {}) },
    };
    state.blogMessage = status === "review" ? `${payload.story.title} submitted for editorial review.` : `${payload.story.title} saved as a draft.`;
    render();
  } catch (error) {
    state.blogMessage = error.message;
    render();
  }
}

async function toggleStoryLike(slug) {
  if (!state.user) {
    state.authMode = "login";
    state.loginMessage = "Sign in to like stories and keep your reactions synced.";
    state.loginOpen = true;
    render();
    return;
  }
  if (state.likeBusy.has(slug)) return;
  const wasLiked = state.likedStories.has(slug);
  const previousCount = Number(state.claps[slug] || 0);
  wasLiked ? state.likedStories.delete(slug) : state.likedStories.add(slug);
  state.claps[slug] = Math.max(0, previousCount + (wasLiked ? -1 : 1));
  state.likeBusy.add(slug);
  render();
  try {
    const payload = await apiRequest(`/api/stories/${encodeURIComponent(slug)}/like`, { method: "POST", body: "{}" });
    payload.liked ? state.likedStories.add(slug) : state.likedStories.delete(slug);
    state.claps[slug] = Number(payload.count || 0);
    const story = state.stories.find((item) => item.slug === slug);
    if (story) recordRecommendationActivity(story, payload.liked ? "clap" : "unlike");
  } catch (error) {
    wasLiked ? state.likedStories.add(slug) : state.likedStories.delete(slug);
    state.claps[slug] = previousCount;
    state.userMessage = error.message;
  } finally {
    state.likeBusy.delete(slug);
    render();
  }
}

function setBlogStatus(blogId, status) {
  const allowed = ["draft", "review", "approved", "scheduled", "published"];
  if (!allowed.includes(status)) return;
  const blog = state.stories.find((story) => story.id === blogId);
  if (status === "scheduled") {
    openAdminModal("scheduleStatus", { blogId, scheduledAt: blog?.scheduledAt || new Date().toISOString().slice(0, 16) });
    return;
  }
  const scheduledAt = "";
  state.stories = state.stories.map((story) => (story.id === blogId ? { ...story, status, scheduledAt: scheduledAt || story.scheduledAt || "" } : story));
  state.blogMessage = `${blog?.title || "Blog"} moved to ${status}.`;
  persistBlogs();
  render();
}

const initialStories = loadBlogs();
const initialCategories = loadCategories();
const initialUser = null;
const initialRecommendation = loadRecommendationProfile(initialUser);
const initialFollowing = loadReaderData("following", emptyFollowing(), initialUser);
const initialReadingHistory = loadReaderData("reading-history", [], initialUser);
const initialPollResponses = loadReaderData("interactive-responses", {}, initialUser);

function emptyPlanForm() {
  return {
    id: "",
    name: "",
    monthlyPrice: 299,
    annualPrice: 2499,
    note: "",
    featureKeys: [],
    paidArticleMode: "unlimited",
    paidArticleLimit: 20,
    contactMode: "quota",
    contactLimit: 5,
    resourceMode: "denied",
    resourceIds: "",
  };
}

function emptyPublicationForm() {
  return { id: "", name: "", slug: "", description: "", logoUrl: "", status: "active" };
}

function emptyAdminCreateUserForm() {
  return {
    name: "",
    username: "",
    email: "",
    temporaryPassword: "",
    role: "reader",
    status: "active",
    subscription: "Free",
    emailVerified: "yes",
    headline: "",
    bio: "",
    website: "",
    location: "",
    expertiseText: "",
    x: "",
    linkedin: "",
    facebook: "",
    instagram: "",
    youtube: "",
  };
}

function populatePublicationForm(publication) {
  state.editingPublicationId = publication.id || publication.slug;
  state.publicationForm = {
    id: publication.id || "",
    name: publication.name || "",
    slug: publication.slug || "",
    description: publication.description || "",
    logoUrl: publication.logoUrl || "",
    status: publication.status || "active",
  };
  state.userMessage = `Editing ${publication.name}`;
  render();
}

function slugifyPlanId(name) {
  const base = (name || "plan").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  let slug = base || `plan-${Date.now()}`;
  let counter = 2;
  while (state?.plans?.some((plan) => plan.id === slug && plan.id !== state.editingPlanId)) {
    slug = `${base}-${counter}`;
    counter += 1;
  }
  return slug;
}

function configuredPlanFeatureKeys(plan) {
  const available = new Set(state.planFeatureCatalog.map((feature) => feature.key));
  if (Array.isArray(plan.featureKeys)) return [...new Set(plan.featureKeys.filter((key) => available.has(key)))];
  const configured = state.planFeatureCatalog.filter((feature) => ["allowed", "quota", "unlimited"].includes(plan.capabilities?.[feature.key]?.mode)).map((feature) => feature.key);
  const legacyDefault = (defaultPlans.find((candidate) => candidate.id === plan.id)?.featureKeys || []).filter((key) => available.has(key));
  return [...new Set([...configured, ...legacyDefault])];
}

function planFormFromPlan(plan) {
  const pricedPlan = normalizePlanPricing(plan);
  const capabilities = plan.capabilities || {};
  const articles = capabilities["content.paid_articles.read"] || { mode: "unlimited", limit: 20 };
  const contacts = capabilities["business.contacts.reveal"] || { mode: "quota", limit: 5 };
  const resources = capabilities["resources.included.access"] || { mode: "denied", scope: { resourceIds: [] } };
  return {
    ...pricedPlan,
    monthlyPrice: pricedPlan.prices.month,
    annualPrice: pricedPlan.prices.year,
    featureKeys: configuredPlanFeatureKeys(plan),
    paidArticleMode: ["quota", "unlimited"].includes(articles.mode) ? articles.mode : "unlimited",
    paidArticleLimit: Number(articles.limit || 20),
    contactMode: ["quota", "unlimited"].includes(contacts.mode) ? contacts.mode : "quota",
    contactLimit: Number(contacts.limit || 5),
    resourceMode: resources.mode === "denied" ? "denied" : (["all_eligible", "all_published"].includes(resources.scope?.kind) ? resources.scope.kind : "selected"),
    resourceIds: (resources.scope?.resourceIds || []).join(", "),
  };
}

function populatePlanForm(plan) {
  state.editingPlanId = plan.id;
  state.planForm = planFormFromPlan(plan);
  state.planMessage = `Editing ${plan.name}`;
  setRoute(`/admin/pricing/edit/${encodeURIComponent(plan.id)}`);
}

function savePlanFromForm() {
  const name = state.planForm.name.trim();
  const monthlyPrice = Number(state.planForm.monthlyPrice);
  const annualPrice = Number(state.planForm.annualPrice);
  const planId = state.editingPlanId || slugifyPlanId(name);
  const selectedFeatures = new Set(state.planForm.featureKeys || []);
  if (!name || !Number.isFinite(monthlyPrice) || monthlyPrice <= 0 || !Number.isFinite(annualPrice) || annualPrice <= 0) {
    state.planMessage = "Plan name plus valid monthly and annual INR prices are required.";
    render();
    window.setTimeout(() => document.getElementById(!name ? "planName" : (!Number.isFinite(monthlyPrice) || monthlyPrice <= 0 ? "planMonthlyPrice" : "planAnnualPrice"))?.focus(), 0);
    return;
  }
  if (!state.editingPlanId && state.plans.some((plan) => plan.id === planId)) {
    state.planMessage = "A plan with this name already exists. Edit the existing plan or choose a different name.";
    render();
    window.setTimeout(() => document.getElementById("planName")?.focus(), 0);
    return;
  }
  if ((selectedFeatures.has("content.paid_articles.read") && state.planForm.paidArticleMode === "quota" && Number(state.planForm.paidArticleLimit) < 1)
      || (selectedFeatures.has("business.contacts.reveal") && state.planForm.contactMode === "quota" && Number(state.planForm.contactLimit) < 1)) {
    state.planMessage = "Selected quota features require a limit of at least 1.";
    render();
    return;
  }
  const nextPlan = {
    id: planId,
    name,
    price: monthlyPrice,
    period: "month",
    prices: { month: monthlyPrice, year: annualPrice },
    note: state.planForm.note.trim() || "Custom membership package",
    featureKeys: [...new Set(state.planForm.featureKeys || [])],
    features: state.planFeatureCatalog.filter((feature) => (state.planForm.featureKeys || []).includes(feature.key)).map((feature) => feature.name),
    capabilities: Object.fromEntries(state.planFeatureCatalog.map((feature) => [feature.key, { mode: (state.planForm.featureKeys || []).includes(feature.key) ? "allowed" : "denied", limit: null, period: "subscription_cycle", scope: {} }])),
  };
  nextPlan.capabilities["content.paid_articles.read"] = { mode: nextPlan.featureKeys.includes("content.paid_articles.read") ? state.planForm.paidArticleMode : "denied", limit: state.planForm.paidArticleMode === "quota" ? Number(state.planForm.paidArticleLimit) : null, period: "subscription_cycle", scope: {} };
  nextPlan.capabilities["business.contacts.reveal"] = { mode: nextPlan.featureKeys.includes("business.contacts.reveal") ? state.planForm.contactMode : "denied", limit: state.planForm.contactMode === "quota" ? Number(state.planForm.contactLimit) : null, period: "month", scope: {} };
  nextPlan.capabilities["resources.included.access"] = { mode: nextPlan.featureKeys.includes("resources.included.access") && state.planForm.resourceMode !== "denied" ? "allowed" : "denied", limit: null, period: "subscription_cycle", scope: ["all_eligible", "all_published"].includes(state.planForm.resourceMode) ? { kind: state.planForm.resourceMode } : { kind: "selected", resourceIds: state.planForm.resourceIds.split(",").map((id) => id.trim()).filter(Boolean) } };
  if (!nextPlan.featureKeys.length) {
    state.planMessage = "Select at least one feature before saving this plan.";
    render();
    window.setTimeout(() => document.querySelector("[data-plan-feature]")?.focus(), 0);
    return;
  }
  if (state.editingPlanId) {
    state.plans = state.plans.map((plan) => (plan.id === state.editingPlanId ? nextPlan : plan));
    state.planMessage = `${nextPlan.name} updated.`;
  } else {
    state.plans = [...state.plans, nextPlan];
    state.planMessage = `${nextPlan.name} created.`;
  }
  state.editingPlanId = "";
  state.planForm = emptyPlanForm();
  persistSubscriptionPlans();
  setRoute("/admin/pricing");
}

function deletePlan(planId) {
  if (state.plans.length <= 1) {
    state.planMessage = "At least one subscription package is required.";
    render();
    return;
  }
  const removed = state.plans.find((plan) => plan.id === planId);
  state.plans = state.plans.filter((plan) => plan.id !== planId);
  if (state.editingPlanId === planId) {
    state.editingPlanId = "";
    state.planForm = emptyPlanForm();
  }
  if (state.checkoutPlan?.id === planId) state.checkoutPlan = null;
  state.planMessage = `${removed?.name || "Package"} deleted.`;
  persistSubscriptionPlans();
  setRoute("/admin/pricing");
}

function filteredUsers() {
  const query = state.userSearch.trim().toLowerCase();
  if (!query) return state.users;
  return state.users.filter((user) => [user.id, user.name, user.email].some((value) => value.toLowerCase().includes(query)));
}

function subscriptionOptions() {
  return ["Free", "Staff", ...state.plans.map((plan) => plan.name)];
}

async function apiRequest(path, options = {}) {
  const headers = options.body instanceof FormData ? { ...(options.headers || {}) } : { "Content-Type": "application/json", ...(options.headers || {}) };
  const response = await fetch(path, {
    credentials: "same-origin",
    headers,
    ...options,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || "The request could not be completed.");
    error.code = payload.error || "REQUEST_FAILED";
    error.status = response.status;
    throw error;
  }
  return payload;
}

const pendingDocumentSyncs = new Map();

function persistUserDocument(key, value) {
  if (!state?.user) return;
  window.clearTimeout(pendingDocumentSyncs.get(`user:${key}`));
  pendingDocumentSyncs.set(`user:${key}`, window.setTimeout(() => {
    apiRequest(`/api/me/documents/${encodeURIComponent(key)}`, {
      method: "PUT",
      body: JSON.stringify({ value }),
    }).catch((error) => {
      state.userMessage = `Could not sync ${key}: ${error.message}`;
    });
  }, 250));
}

function persistAdminDocument(key, value) {
  if (state?.user?.role !== "admin") return;
  window.clearTimeout(pendingDocumentSyncs.get(`admin:${key}`));
  pendingDocumentSyncs.set(`admin:${key}`, window.setTimeout(() => {
    apiRequest(`/api/admin/documents/${encodeURIComponent(key)}`, {
      method: "PUT",
      body: JSON.stringify({ value }),
    }).catch((error) => {
      state.userMessage = `Could not save ${key}: ${error.message}`;
    });
  }, 250));
}

function recordServerEvent(type, storySlug = "", value = null, metadata = {}) {
  const body = JSON.stringify({ type, storySlug, value, metadata });
  apiRequest("/api/events", {
    method: "POST",
    body,
  }).catch(() => {
    navigator.serviceWorker?.controller?.postMessage({
      type: "QUEUE_REQUEST",
      payload: {
        url: "/api/events",
        options: { method: "POST", headers: { "Content-Type": "application/json" }, body, credentials: "same-origin" },
      },
    });
  });
}

async function hydratePlatformState() {
  const payload = await apiRequest(`/api/platform/bootstrap?fresh=${Date.now()}`);
  const documents = payload.documents || {};
  const userDocuments = payload.userDocuments || {};
  if (payload.providerPreferences) state.gatewaySettings = { ...state.gatewaySettings, ...payload.providerPreferences };
  if (Array.isArray(documents.stories) && documents.stories.length) {
    state.stories = documents.stories.map((story, index) => ({
      ...normalizeStory(story, index),
      ...(payload.storyStats?.[story.slug] || {}),
    }));
    state.claps = Object.fromEntries(state.stories.map((story) => [story.slug, story.claps || 0]));
  }
  state.likedStories = new Set(payload.likedStorySlugs || []);
  if (Array.isArray(documents.categories) && documents.categories.length) state.categories = documents.categories;
  if (Array.isArray(documents.plans) && documents.plans.length) state.plans = documents.plans.map(normalizePlanPricing);
  state.translations = payload.translations || {};
  state.articleInsights = payload.articleInsights || {};
  state.entitlements = payload.entitlements || {};
  state.activeSubscription = payload.activeSubscription || null;
  if (Array.isArray(payload.planFeatureCatalog) && payload.planFeatureCatalog.length) state.planFeatureCatalog = payload.planFeatureCatalog;
  if (state.user && !hasPlanFeature("library.reading.use")) {
    state.saved = new Set();
    state.readingHistory = [];
  }
  if (state.user && !hasPlanFeature("community.following.use")) state.following = emptyFollowing();
  if (state.user && !hasPlanFeature("content.interactive.use")) state.pollResponses = {};
  if (state.user) state.isMember = Boolean(state.activeSubscription);
  if (Array.isArray(payload.translationLanguages)) state.translationLanguages = payload.translationLanguages;
  if (documents["site-seo-public"]) state.siteSeo = { ...state.siteSeo, ...documents["site-seo-public"] };
  if (documents["site-seo"]) state.siteSeo = { ...state.siteSeo, ...documents["site-seo"] };
  configuredPlatformName = String(state.siteSeo.siteTitle || configuredPlatformName).trim() || "Nitross";
  if (documents["creator-tools"]) {
    state.creatorTools = { ...state.creatorTools, ...documents["creator-tools"] };
    state.creatorTools.segments = (state.creatorTools.segments || []).map((segment) => ({ ...segment, size: 0 }));
  }
  if (documents.operations) state.operations = { ...state.operations, ...documents.operations };
  if (documents["platform-settings"]) state.gatewaySettings = { ...state.gatewaySettings, ...documents["platform-settings"] };
  if (Array.isArray(documents["platform-settings"]?.translationLanguages)) state.translationLanguages = documents["platform-settings"].translationLanguages;
  if (state.user) {
    if (Array.isArray(userDocuments.saved)) state.saved = new Set(userDocuments.saved);
    if (userDocuments.following) state.following = { ...emptyFollowing(), ...userDocuments.following };
    if (Array.isArray(userDocuments["reading-history"])) state.readingHistory = userDocuments["reading-history"];
    if (userDocuments["interactive-responses"]) state.pollResponses = userDocuments["interactive-responses"];
    if (userDocuments["recommendation-profile"]) {
      state.recommendation = { ...emptyRecommendationProfile(), ...userDocuments["recommendation-profile"] };
      state.onboardingSelection = new Set(state.recommendation.selectedInterests);
    }
    if (userDocuments.preferences) {
      state.preferences = {
        ...state.preferences,
        ...userDocuments.preferences,
        communication: { ...state.preferences.communication, ...(userDocuments.preferences.communication || {}) },
      };
    }
    if (state.cookieConsent.decided) {
      state.preferences.cookies = { ...state.cookieConsent.categories, essential: true };
      state.preferences.tracking = Boolean(state.cookieConsent.categories.analytics);
      state.preferences.personalized = Boolean(state.cookieConsent.categories.personalization);
    } else {
      state.preferences.cookies = { essential: true, analytics: false, personalization: false, advertising: false };
      state.preferences.tracking = false;
      state.preferences.personalized = false;
    }
    const accountLoads = [];
    if (state.authorIntent && state.isMember && !["writer", "admin"].includes(state.user.role)) {
      accountLoads.push(requestAuthorAccess(false));
    } else if (state.authorIntent && !state.isMember) {
      state.authorMessage = "Author path saved. Choose a paid subscription to activate writer access and earning tools.";
    }
    await Promise.all(accountLoads);
  }
  state.providerStatus = payload.providers || state.providerStatus;
  state.featureFlags = payload.featureFlags || {};
  state.paymentPolicy = payload.paymentPolicy || state.paymentPolicy;
  state.pushPublicKey = payload.pushPublicKey || "";
  state.socialAccounts = payload.socialAccounts || [];
  state.deletionRequest = payload.deletionRequest || null;
  const oauthResult = new URLSearchParams(window.location.search).get("oauth");
  if (oauthResult) {
    if (oauthResult === "connected") {
      state.userMessage = "Connected account added successfully.";
      state.dashboardSection = "profile";
    } else if (oauthResult === "already_linked") {
      state.userMessage = "That provider account is already connected to another profile.";
      state.dashboardSection = "profile";
    } else if (oauthResult === "success") {
      state.userMessage = "Signed in successfully.";
    }
    window.history.replaceState({}, "", window.location.pathname);
  }
  state.adCampaigns = payload.ads || state.adCampaigns;
  const secondaryLoads = [];
  if (state.user || state.path.startsWith("/publications")) secondaryLoads.push(loadPlatformAddons());
  await Promise.all(secondaryLoads);
  if (state.user?.role === "admin") {
    if (!Array.isArray(documents.stories) || !documents.stories.length) persistAdminDocument("stories", state.stories);
    if (!Array.isArray(documents.categories) || !documents.categories.length) persistAdminDocument("categories", state.categories);
    if (!Array.isArray(documents.plans) || !documents.plans.length) persistAdminDocument("plans", state.plans);
    if (!documents["site-seo-public"]) persistAdminDocument("site-seo", state.siteSeo);
    persistAdminDocument("creator-tools", state.creatorTools);
    persistAdminDocument("operations", state.operations);
  }
}

async function loadAdminCommerceData() {
  if (state.user?.role !== "admin") return;
  try {
    const [ads, discounts, payouts, credentials] = await Promise.all([
      apiRequest("/api/admin/ads"),
      apiRequest("/api/admin/discounts"),
      apiRequest("/api/admin/payouts"),
      apiRequest("/api/admin/provider-credentials"),
    ]);
    state.adCampaigns = ads.campaigns || state.adCampaigns;
    state.discounts = discounts.discounts || [];
    state.adminPayouts = payouts.payouts || [];
    state.payoutAccounts = payouts.accounts || [];
    state.providerCredentials = credentials.credentials || [];
    state.providerStatus = credentials.providers || state.providerStatus;
  } catch (error) {
    state.userMessage = error.message;
  }
}

async function loadProductionSuite() {
  if (state.user?.role !== "admin") return;
  try {
    const payload = await apiRequest("/api/admin/production-suite");
    state.productionSuite = { ...state.productionSuite, ...payload };
    state.productionSuite.taxSettings = { ...state.productionSuite.taxSettings, ...(payload.taxSettings || {}) };
  } catch (error) {
    state.userMessage = error.message;
  }
}

async function loadPlatformAddons(loadAdminExtras = false) {
  try {
    const publications = await apiRequest("/api/publications");
    state.publications = publications.publications || [];
  } catch {}
  if (!state.user) return;
  try {
    const [notifications, invoices, pwa] = await Promise.all([
      apiRequest("/api/me/notifications"),
      apiRequest("/api/me/invoices"),
      apiRequest("/api/me/pwa/settings"),
    ]);
    state.notifications = notifications.notifications || [];
    state.unreadNotifications = notifications.unread || 0;
    state.invoices = invoices.invoices || [];
    state.pwaSettings = { ...state.pwaSettings, ...(pwa.settings || {}) };
  } catch (error) {
    state.userMessage = error.message;
  }
  if (loadAdminExtras && state.user.role === "admin") {
    try {
      const [seo, dictionary, permissions] = await Promise.all([
        apiRequest("/api/admin/seo/artifacts"),
        apiRequest("/api/admin/moderation/dictionary"),
        apiRequest("/api/admin/permissions"),
      ]);
      state.seoArtifacts = seo.artifacts || [];
      state.moderationDictionary = dictionary.terms || [];
      state.adminPermissions = permissions.permissions || [];
    } catch {}
  }
}

async function loadSecuritySettings() {
  if (!state.user) return;
  try {
    const payload = await apiRequest("/api/me/security");
    state.securitySettings = {
      emailVerified: Boolean(payload.emailVerified),
      twoFactorEnabled: Boolean(payload.twoFactorEnabled),
      loginAlertsEnabled: Boolean(payload.loginAlertsEnabled),
      passkeys: payload.passkeys || [],
    };
    state.user = { ...state.user, emailVerified: Boolean(payload.emailVerified) };
  } catch (error) {
    state.securityMessage = error.message;
  }
}

async function loadSecuritySessions() {
  if (!state.user) return;
  try {
    const payload = await apiRequest("/api/me/sessions");
    state.currentSessionId = payload.currentSessionId || "";
    state.securitySessions = payload.sessions || [];
  } catch (error) {
    state.securityMessage = error.message;
  }
}

async function loadSupportTickets() {
  if (!state.user) return;
  try {
    const payload = await apiRequest("/api/support/tickets");
    state.operations.tickets = (payload.tickets || []).map((ticket) => ({
      id: ticket.id,
      subject: ticket.subject,
      category: ticket.category,
      priority: ticket.priority,
      status: ticket.status,
      owner: ticket.owner,
      details: ticket.details || "",
      requesterName: ticket.requesterName || "",
      requesterEmail: ticket.requesterEmail || "",
      age: new Date(ticket.updatedAt || ticket.createdAt || ticket.created_at).toLocaleString(),
    }));
    if (state.supportSelectedTicketId && !state.operations.tickets.some((ticket) => ticket.id === state.supportSelectedTicketId)) {
      state.supportSelectedTicketId = "";
      state.supportTicketDetail = null;
    }
  } catch (error) {
    state.supportMessage = error.message;
  }
}

async function loadSupportTicketDetail(ticketId) {
  const payload = await apiRequest(`/api/support/tickets/${encodeURIComponent(ticketId)}`);
  state.supportSelectedTicketId = ticketId;
  state.supportTicketDetail = payload;
  state.supportReply = {
    body: "",
    visibility: "public",
    status: payload.ticket?.status || "Open",
    priority: payload.ticket?.priority || "Normal",
    owner: payload.ticket?.owner || "Support",
  };
}

async function submitSupportTicket() {
  const form = new FormData();
  Object.entries(state.supportTicketForm).forEach(([key, value]) => form.append(key, value || ""));
  const fileInput = document.getElementById("supportTicketFiles");
  [...(fileInput?.files || [])].forEach((file) => form.append("attachments[]", file));
  const payload = await apiRequest("/api/support/tickets", { method: "POST", body: form });
  state.supportCreating = false;
  state.supportTicketForm = { subject: "", category: "Account", priority: "Normal", details: "" };
  await loadSupportTickets();
  await loadSupportTicketDetail(payload.ticket.id);
  state.supportMessage = "Support ticket created.";
}

async function submitSupportReply() {
  if (!state.supportSelectedTicketId) return;
  const form = new FormData();
  form.append("body", state.supportReply.body || "");
  form.append("visibility", state.supportReply.visibility || "public");
  const fileInput = document.getElementById("supportReplyFiles");
  [...(fileInput?.files || [])].forEach((file) => form.append("attachments[]", file));
  await apiRequest(`/api/support/tickets/${encodeURIComponent(state.supportSelectedTicketId)}/messages`, { method: "POST", body: form });
  await loadSupportTickets();
  await loadSupportTicketDetail(state.supportSelectedTicketId);
  state.supportMessage = "Reply added.";
}

async function updateSupportTicketStatus() {
  if (!state.supportSelectedTicketId) return;
  const payload = await apiRequest(`/api/support/tickets/${encodeURIComponent(state.supportSelectedTicketId)}`, {
    method: "PATCH",
    body: JSON.stringify({ status: state.supportReply.status, priority: state.supportReply.priority, owner: state.supportReply.owner }),
  });
  await loadSupportTickets();
  await loadSupportTicketDetail(payload.ticket.id);
  state.supportMessage = "Ticket updated.";
}

async function loadCreatorAnalytics() {
  if (!["writer", "admin"].includes(state.user?.role)) return;
  try {
    state.creatorAnalytics = await apiRequest("/api/me/creator-analytics");
  } catch (error) {
    state.userMessage = error.message;
  }
}

async function loadWriterPayouts() {
  if (!["writer", "admin"].includes(state.user?.role)) return;
  try {
    const payload = await apiRequest("/api/me/payouts");
    state.payoutAccount = payload.account;
    state.payoutSummary = {
      availableAmount: payload.availableAmount || 0,
      availableTips: payload.availableTips || [],
      payouts: payload.payouts || [],
    };
  } catch (error) {
    state.userMessage = error.message;
  }
}

async function loadAdminOperationalData() {
  if (!["moderator", "admin"].includes(state.user?.role)) return;
  try {
    const [moderation, analytics, recommendationStatus] = await Promise.all([
      apiRequest("/api/admin/moderation"),
      state.user.role === "admin" ? apiRequest("/api/admin/analytics") : Promise.resolve(null),
      state.user.role === "admin" ? apiRequest("/api/admin/recommendations/status") : Promise.resolve(null),
    ]);
    if (analytics) state.adminAnalytics = analytics;
    if (recommendationStatus) state.adminRecommendationStatus = recommendationStatus;
    state.operations.moderation = (moderation.cases || []).map((item) => ({
      id: item.id,
      kind: item.kind,
      target: item.target_type,
      subject: item.subject,
      risk: item.risk,
      status: item.status,
      assignee: item.assignee_name || "Unassigned",
      evidence: JSON.parse(item.evidence_json || "[]"),
    }));
  } catch (error) {
    state.userMessage = error.message;
  }
}

async function loadMediaAssets() {
  if (state.user?.role !== "admin") return;
  try {
    const payload = await apiRequest("/api/admin/media");
    state.mediaAssets = payload.assets || [];
  } catch (error) {
    state.mediaMessage = error.message;
  }
}

async function loadRecommendationFeed() {
  if (!state.user || !state.preferences.personalized || !hasPlanFeature("personalization.recommendations.use")) return;
  try {
    const payload = await apiRequest("/api/recommendations/feed?limit=48");
    state.serverRecommendations = payload.feed || [];
    state.serverRecommendationMap = Object.fromEntries(state.serverRecommendations.map((item) => [item.storySlug, item]));
    state.recommendationModel = payload.profile || state.recommendationModel;
  } catch (error) {
    state.recommendationMessage = `Server recommendations unavailable: ${error.message}`;
  }
}

async function sendRecommendationFeedback(type, story, metadata = {}) {
  if (!state.user || !story || !hasPlanFeature("personalization.recommendations.use")) return;
  try {
    const payload = await apiRequest("/api/recommendations/feedback", {
      method: "POST",
      body: JSON.stringify({
        type,
        storySlug: story.slug,
        metadata: { topic: story.topic, author: story.author, tags: story.tags || [], ...metadata },
      }),
    });
    state.serverRecommendations = payload.feed || state.serverRecommendations;
    state.serverRecommendationMap = Object.fromEntries(state.serverRecommendations.map((item) => [item.storySlug, item]));
    if (payload.training) state.recommendationModel = { ...state.recommendationModel, signalsCount: payload.training.signals, lastTrainedAt: payload.training.trainedAt, modelVersion: payload.training.modelVersion };
  } catch {
    // Local scoring remains available if the recommendation service is unreachable.
  }
}

async function loadAdminUsers() {
  if (state.user?.role !== "admin") return;
  try {
    const payload = await apiRequest(`/api/admin/users?q=${encodeURIComponent(state.userSearch)}`);
    state.users = payload.users;
  } catch (error) {
    state.userMessage = error.message;
  }
  render();
}

async function updateUser(userId, patch) {
  try {
    const payload = await apiRequest(`/api/admin/users/${encodeURIComponent(userId)}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    state.users = state.users.map((user) => (user.id === userId ? payload.user : user));
    state.userMessage = `${payload.user.name} updated.`;
  } catch (error) {
    state.userMessage = error.message;
  }
  render();
}

async function deleteUser(userId) {
  const removed = state.users.find((user) => user.id === userId);
  try {
    await apiRequest(`/api/admin/users/${encodeURIComponent(userId)}`, { method: "DELETE" });
    state.users = state.users.filter((user) => user.id !== userId);
    state.userMessage = `${removed?.name || "User"} deleted.`;
  } catch (error) {
    state.userMessage = error.message;
  }
  render();
}

async function submitAdminCreateUser() {
  state.adminCreateUserMessage = "";
  const formData = new FormData();
  Object.entries(state.adminCreateUserForm).forEach(([key, value]) => {
    formData.append(key === "temporaryPassword" ? "password" : key, value ?? "");
  });
  formData.set("emailVerified", state.adminCreateUserForm.emailVerified === "yes" ? "1" : "0");
  const file = document.getElementById("adminUserAvatar")?.files?.[0];
  if (file) formData.append("avatar", file);
  try {
    const payload = await apiRequest("/api/admin/users", {
      method: "POST",
      body: formData,
    });
    state.users = [payload.user, ...state.users.filter((user) => user.id !== payload.user.id)];
    state.adminCreateUserForm = emptyAdminCreateUserForm();
    state.adminCreateUserMessage = `User created: ${payload.user.email}`;
    state.userMessage = state.adminCreateUserMessage;
    setRoute("/admin/users");
  } catch (error) {
    state.adminCreateUserMessage = error.message;
    render();
  }
}

const creatorSeed = {
  calendarView: "calendar",
  calendarItems: [
    { id: "cal-1", title: "Creator economy field guide", type: "Post", status: "Scheduled", date: "2026-06-12", owner: "Meera Iyer", channel: "Web" },
    { id: "cal-2", title: "Friday member briefing", type: "Newsletter", status: "Review", date: "2026-06-13", owner: "Arjun Rao", channel: "Email" },
    { id: "cal-3", title: "AI desk launch campaign", type: "Campaign", status: "Draft", date: "2026-06-15", owner: "Kavya Menon", channel: "Social" },
    { id: "cal-4", title: "Design systems interview", type: "Post", status: "Scheduled", date: "2026-06-18", owner: "Dev Shah", channel: "Web" },
    { id: "cal-5", title: "Member renewal sequence", type: "Campaign", status: "Approved", date: "2026-06-20", owner: "Naina Kapoor", channel: "Email" },
  ],
  segments: [
    { id: "seg-1", name: "Highly engaged AI readers", rules: "Interest is AI · 3+ completions in 30 days", size: 0, channel: "Draft" },
    { id: "seg-2", name: "At-risk annual members", rules: "Annual plan · No visit in 21 days", size: 0, channel: "Draft" },
    { id: "seg-3", name: "India creator prospects", rules: "Location India · Source organic · Free plan", size: 0, channel: "Draft" },
  ],
  tipCommission: 8,
  tipsEnabled: true,
};

const operationsSeed = {
  moderation: [
    { id: "MOD-2048", kind: "Misinformation", target: "Post", subject: "Unsupported health claim in productivity story", risk: "High", status: "Open", assignee: "Sara Ali" },
    { id: "MOD-2047", kind: "Harassment", target: "Comment", subject: "Repeated personal attacks in discussion", risk: "High", status: "Investigating", assignee: "Dev Shah" },
    { id: "MOD-2046", kind: "Spam", target: "Profile", subject: "Automated affiliate-link account", risk: "Medium", status: "Queued", assignee: "Unassigned" },
    { id: "MOD-2045", kind: "Plagiarism", target: "Post", subject: "Likely copied reporting from external publisher", risk: "High", status: "Evidence requested", assignee: "Sara Ali" },
  ],
  copyright: [
    { id: "COPY-318", title: "Copied interview transcript", claimant: "Northline Media", match: 87, status: "Admin review", evidence: 4 },
    { id: "COPY-317", title: "Reused market chart", claimant: "Data Ledger", match: 64, status: "Counter-notice", evidence: 2 },
    { id: "COPY-316", title: "Syndicated essay", claimant: "Author supplied license", match: 92, status: "Resolved", evidence: 3 },
  ],
  tickets: [
    { id: "TKT-8821", subject: "Annual payment charged twice", category: "Payment", priority: "Urgent", status: "Open", age: "18 min", owner: "Billing" },
    { id: "TKT-8820", subject: "Cannot access gifted membership", category: "Subscription", priority: "High", status: "Waiting", age: "1 hr", owner: "Support" },
    { id: "TKT-8819", subject: "Publication verification request", category: "Account", priority: "Normal", status: "In progress", age: "3 hr", owner: "Trust" },
  ],
};

function loadProductState(key, fallback) {
  return structuredClone(fallback);
}

function persistProductState(key, value) {
  if (key === "preferences") persistUserDocument("preferences", value);
  if (["creator-tools", "operations"].includes(key)) persistAdminDocument(key, value);
}

const initialCreatorTools = loadProductState("creator-tools", creatorSeed);
const initialOperations = loadProductState("operations", operationsSeed);
const defaultCommunicationPreferences = {
  emailNewsletters: true,
  productUpdates: true,
  profileActivity: true,
  commentReplies: true,
  newFollowers: true,
};
const initialPreferences = loadProductState("preferences", {
  focusMode: false,
  fontFamily: "serif",
  textScale: 100,
  tracking: false,
  personalized: false,
  cookies: { essential: true, analytics: false, personalization: false, advertising: false },
  locale: "en-IN",
  speechRate: 1,
  communication: defaultCommunicationPreferences,
});
initialPreferences.communication = { ...defaultCommunicationPreferences, ...(initialPreferences.communication || {}) };
initialPreferences.cookies = { analytics: false, personalization: false, advertising: false, ...(initialPreferences.cookies || {}), essential: true };

const cookieConsentVersion = "2026-11-09-global-2";
function loadCookieConsent() {
  try {
    const stored = JSON.parse(localStorage.getItem("nitross-cookie-consent") || "null");
    if (stored?.version === cookieConsentVersion && stored?.categories) return stored;
  } catch {}
  return { version: cookieConsentVersion, decided: false, savedAt: "", categories: { essential: true, analytics: false, personalization: false, advertising: false } };
}

const initialCookieConsent = loadCookieConsent();
if (initialCookieConsent.decided) {
  initialPreferences.cookies = { ...initialPreferences.cookies, ...initialCookieConsent.categories, essential: true };
} else {
  initialPreferences.cookies = { essential: true, analytics: false, personalization: false, advertising: false };
  initialPreferences.tracking = false;
  initialPreferences.personalized = false;
}

const state = {
  path: window.location.pathname,
  theme: localStorage.getItem("inkriver-theme") || "day",
  query: "",
  activeTopic: "For you",
  saved: new Set(loadSavedSlugs()),
  stories: initialStories,
  translations: {},
  translationBusy: "",
  translationMessage: "",
  articleInsights: {},
  articleInsightBusy: new Set(),
  articleInsightAttempted: new Set(),
  articleInsightMessages: {},
  translationLanguages: [
    { locale: "hi-IN", language: "Hindi" },
    { locale: "es-ES", language: "Spanish" },
    { locale: "ar-SA", language: "Arabic" },
  ],
  mediaAssets: [],
  mediaMessage: "",
  resetToken: new URLSearchParams(window.location.search).get("reset_token") || "",
  resetPassword: "",
  categories: initialCategories,
  claps: Object.fromEntries(initialStories.map((story) => [story.slug, story.claps])),
  likedStories: new Set(),
  likeBusy: new Set(),
  homePage: 1,
  role: "subscriber",
  isMember: false,
  user: initialUser,
  loginOpen: false,
  loginMessage: "",
  authMode: "login",
  authStep: "credentials",
  authForm: { name: "", email: "", password: "", twoFactorCode: "", rememberMe: false },
  authPasswordVisible: false,
  authBusy: false,
  authReturnTo: sessionStorage.getItem("nitross-auth-return") || "",
  pendingBusinessListing: sessionStorage.getItem("inkriver-business-listing-intent") === "1",
  authorIntent: sessionStorage.getItem("inkriver-author-intent") === "1",
  authorMessage: "",
  sessionReady: false,
  onboardingOpen: Boolean(initialUser && !initialRecommendation.completedOnboarding),
  onboardingStep: "interests",
  onboardingSelection: new Set(initialRecommendation.selectedInterests),
  onboardingMessage: "",
  recommendation: initialRecommendation,
  recommendationMessage: "",
  articleSession: null,
  following: initialFollowing,
  readingHistory: Array.isArray(initialReadingHistory) ? initialReadingHistory : [],
  historyQuery: "",
  dashboardSection: "overview",
  pollResponses: initialPollResponses,
  commentsByStory: loadComments(),
  commentSort: "top",
  commentDraft: "",
  commentReplyTo: "",
  commentEditId: "",
  pendingResumeSlug: "",
  searchOpen: false,
  searchFilters: { topic: "all", author: "all", access: "all", maxMinutes: "all", sort: "relevance" },
  serverSearchResults: [],
  serverSearchSuggestions: [],
  serverSearchKey: "",
  searchStatus: "",
  searchTimer: 0,
  checkoutPlan: null,
  checkoutStep: 1,
  checkoutTermsAccepted: false,
  copiedShare: "",
  paymentMessage: "",
  resources: [],
  resourceCategories: [],
  resourceLibrary: [],
  resourceOrders: [],
  selectedResource: null,
  resourceFilters: { q: "", category: "", type: "", price: "", sort: "recent" },
  resourceMessage: "",
  resourceBusy: false,
  resourceCheckout: null,
  adminResources: [],
  adminResourceDetail: null,
  resourceEditor: emptyResourceEditor(),
  gatewaySettingsSaved: false,
  providerStatus: {
    payments: { razorpay: false, paypal: false, payu: false, cashfree: false },
    social: { google: false, facebook: false },
    ai: false,
    email: false,
    push: false,
    geoip: false,
    mcp: false,
  },
  paymentPolicy: { paypalIndiaRestriction: { restricted: false, adminExempt: false, signals: [] } },
  pushPublicKey: "",
  socialAccounts: [],
  deletionRequest: null,
  adCampaigns: [],
  observedAds: new Set(),
  discounts: [],
  adminPayouts: [],
  payoutAccounts: [],
  payoutAccount: null,
  payoutSummary: { availableAmount: 0, availableTips: [], payouts: [] },
  providerCredentials: [],
  providerTestMessage: "",
  publications: [],
  notifications: [],
  unreadNotifications: 0,
  notificationOpen: false,
  invoices: [],
  seoArtifacts: [],
  moderationDictionary: [],
  adminPermissions: [],
  pwaSettings: { offlineSavedArticles: true, backgroundSync: true, pushDigest: true },
  editingPublicationId: "",
  publicationForm: emptyPublicationForm(),
  checkoutDiscountCode: "",
  checkoutDiscount: null,
  gateway: "razorpay",
  currency: localStorage.getItem("inkriver-currency") || "INR",
  rates: { INR: 1 },
  rateStatus: "Using INR base prices",
  rateUpdatedAt: "",
  gatewaySettings: loadGatewaySettings(),
  siteSeo: loadSiteSeo(),
  siteSeoMessage: "",
  plans: loadSubscriptionPlans(),
  pricingBillingPeriod: "year",
  cookieConsent: initialCookieConsent,
  cookieConsentOpen: !initialCookieConsent.decided,
  cookiePreferencesOpen: false,
  cookieDraft: { ...initialCookieConsent.categories },
  planFeatureCatalog: defaultPlanFeatureCatalog,
  planFeatureSearch: "",
  users: [],
  adminAnalytics: { eventCounts: [], storyCounts: [], dailyEvents: [], revenueByStory: [], revenue: 0, activeSubscriptions: 0, tickets: [], moderation: [] },
  adminRecommendationStatus: { profiles: 0, signals: 0, scores: 0, lastTrainedAt: "" },
  creatorAnalytics: { stories: [], eventRows: [], commentRows: [], tipRows: [] },
  productionSuite: {
    emailTemplates: [], newsletters: [], featureFlags: [], taxSettings: { gstin: "", taxRate: 18, invoicePrefix: "INV" },
    seoAudit: [], editorialAssignments: [], imports: [], abandonedCheckouts: [], jobs: [], installer: {}, deployment: {}, newsletterLinks: {}, newsletterSuppressions: 0,
  },
  productionCleanupSelected: { deployment: new Set(), jobs: new Set(), imports: new Set(), checkout: new Set() },
  featureFlags: {},
  productionForms: {
    newsletter: { title: "", subject: "", contentHtml: "", audience: "all", scheduledAt: "" },
    emailTemplate: { key: "", subject: "", body: "", enabled: true },
    featureFlag: { key: "", description: "", enabled: true, rolloutPercent: 100, rolesText: "", startsAt: "", endsAt: "", environment: "all" },
    assignment: { storySlug: "", assigneeUserId: "", role: "editor", dueAt: "", priority: "Normal", notes: "" },
    import: { sourceType: "json", content: "", duplicateMode: "skip", defaultStatus: "draft", defaultAuthor: "", defaultTopic: "" },
    deployment: { branch: "" },
  },
  installerStep: "server",
  importPreview: null,
  adminModal: { type: "", fields: {} },
  adminCreateUserForm: emptyAdminCreateUserForm(),
  adminCreateUserMessage: "",
  accountForm: { name: "", email: "", username: "", headline: null, bio: null, website: null, location: null, expertise: null, socialLinks: {}, currentPassword: "", newPassword: "", confirmPassword: "" },
  profileSaving: false,
  userSearch: "",
  userMessage: "",
  securitySessions: [],
  securitySettings: { emailVerified: false, twoFactorEnabled: false, loginAlertsEnabled: false, passkeys: [] },
  currentSessionId: "",
  editingBlogId: "",
  blogForm: emptyBlogForm(),
  blogMessage: "",
  adminBlogQuery: "",
  adminBlogStatus: "all",
  adminBlogPage: 1,
  draftNotes: [],
  draftNoteBody: "",
  draftNoteType: "comment",
  editingCategoryId: "",
  categoryForm: emptyCategoryForm(),
  categoryMessage: "",
  editingPlanId: "",
  planForm: emptyPlanForm(),
  planMessage: "",
  mobileOpen: false,
  draft: {
    title: "A better launch plan for expert-led newsletters",
    subtitle: "What to publish before, during, and after your first paid issue.",
    body: "Start with a sharp promise, then show the reader a clear path. Add examples, context, and a strong closing note.",
    topic: "Marketing",
    paywalled: true,
    ads: true,
    earning: true,
  },
  draftPreview: false,
  draftMessage: "",
  queue: [
    { title: "Comment flagged for personal attack", status: "Open", priority: "High" },
    { title: "Story submitted to Growth Weekly", status: "Review", priority: "Medium" },
    { title: "Ad creative waiting for approval", status: "Open", priority: "Low" },
  ],
  creatorTools: initialCreatorTools,
  operations: initialOperations,
  preferences: initialPreferences,
  aiPanel: "assistant",
  aiResult: "",
  aiReviewResults: {},
  aiRunning: false,
  recommendationPanel: "",
  serverRecommendations: [],
  serverRecommendationMap: {},
  recommendationModel: { signalsCount: 0, lastTrainedAt: "", modelVersion: 0 },
  tipStory: "",
  tipAmount: 200,
  tipMessage: "",
  segmentQuery: "",
  opsFilter: "all",
  supportMessage: "",
  supportCreating: false,
  supportSelectedTicketId: "",
  supportTicketDetail: null,
  routeDataLoading: false,
  supportTicketForm: { subject: "", category: "Account", priority: "Normal", details: "" },
  supportReply: { body: "", visibility: "public", status: "Open", priority: "Normal", owner: "Support" },
  businessNetwork: { type: "companies", profiles: [], industries: [], q: "", industry: "", page: 1, perPage: 12, total: 0, totalPages: 1, loaded: false, loading: window.location.pathname === "/business-network" },
  businessProfile: null,
  businessProfileLoading: false,
  businessProfileMessage: "",
  myBusinessProfiles: { companies: [], founders: [] },
  businessEditorType: "",
  businessEditingId: "",
  businessEditingAdmin: false,
  businessImageUploading: false,
  businessSaving: false,
  businessForm: {},
  businessLinkQuery: "",
  businessLinkSuggestions: [],
  businessOverlay: { type: "", profileType: "", profileId: "", profileName: "", message: "" },
  businessSubmissionResult: null,
  businessAdmin: { profiles: [], submissions: [], claims: [], suggestions: [], industries: [], counts: { profiles: 0, submissions: 0, claims: 0, suggestions: 0 }, pagination: { page: 1, perPage: 12, total: 0, totalPages: 1 }, loaded: false },
  businessAdminView: "profiles",
  businessAdminFilters: { q: "", profileType: "all", industry: "", status: "", page: 1 },
  businessAdminLoading: false,
  businessMessage: "",
  privacyMessage: "",
  securityMessage: "",
  calendarMessage: "",
  speechActive: false,
};

const recommendationSignals = {
  open: 1,
  read_midpoint: 2,
  read_complete: 4,
  long_read: 3,
  clap: 3,
  unlike: -3,
  save: 6,
  unsave: -4,
  share: 3,
  not_interested: -9,
  more_like_this: 9,
  less_like_this: -9,
  hide_topic: -14,
};

function addScore(scoreMap, key, amount) {
  if (!key || !Number.isFinite(amount)) return;
  scoreMap[key] = Math.max(-30, Math.min(60, Number(scoreMap[key] || 0) + amount));
}

function storyTags(story) {
  return [...new Set([story.topic, ...(story.tags || [])].filter(Boolean))];
}

function recordRecommendationActivity(story, type) {
  if (state.user && !hasPlanFeature("personalization.recommendations.use")) return;
  if (!story || !recommendationSignals[type]) return;
  const weight = recommendationSignals[type];
  addScore(state.recommendation.topicScores, story.topic, weight);
  addScore(state.recommendation.authorScores, story.author, weight * 0.45);
  addScore(state.recommendation.storyScores, story.slug, weight);
  storyTags(story).forEach((tag) => addScore(state.recommendation.tagScores, tag, weight * 0.6));

  if (type === "not_interested") {
    state.recommendation.hiddenStories = [...new Set([...state.recommendation.hiddenStories, story.slug])];
  } else if (weight > 0) {
    state.recommendation.hiddenStories = state.recommendation.hiddenStories.filter((slug) => slug !== story.slug);
  }

  state.recommendation.activity = [
    {
      id: `${Date.now()}-${type}-${story.slug}`,
      type,
      slug: story.slug,
      title: story.title,
      topic: story.topic,
      at: new Date().toISOString(),
    },
    ...state.recommendation.activity,
  ].slice(0, 80);
  persistRecommendationProfile();
  if (state.user) sendRecommendationFeedback(type, story);
  else recordServerEvent(type, story.slug, null, { topic: story.topic, author: story.author, tags: story.tags || [] });
}

function updateInterestPreference(topic, enabled, source = "dashboard") {
  const selected = new Set(state.recommendation.selectedInterests);
  if (enabled) selected.add(topic);
  else selected.delete(topic);
  state.recommendation.selectedInterests = [...selected];
  addScore(state.recommendation.topicScores, topic, enabled ? 8 : -8);
  state.recommendation.activity = [
    {
      id: `${Date.now()}-interest-${topic}`,
      type: enabled ? "interest_added" : "interest_removed",
      title: topic,
      topic,
      source,
      at: new Date().toISOString(),
    },
    ...state.recommendation.activity,
  ].slice(0, 80);
  state.onboardingSelection = new Set(state.recommendation.selectedInterests);
  persistRecommendationProfile();
  if (state.user) {
    apiRequest("/api/recommendations/feedback", {
      method: "POST",
      body: JSON.stringify({ type: enabled ? "interest_added" : "interest_removed", storySlug: "", metadata: { topic, source } }),
    }).then((payload) => {
      state.serverRecommendations = payload.feed || state.serverRecommendations;
      state.serverRecommendationMap = Object.fromEntries(state.serverRecommendations.map((item) => [item.storySlug, item]));
      render();
    }).catch(() => {});
  } else recordServerEvent(enabled ? "interest_added" : "interest_removed", "", null, { topic, source });
}

function resetRecommendationProfile() {
  const completedOnboarding = Boolean(state.user);
  state.recommendation = {
    ...emptyRecommendationProfile(),
    completedOnboarding,
  };
  state.onboardingSelection = new Set();
  state.recommendationMessage = "Recommendation history cleared. Choose interests to rebuild your feed.";
  state.serverRecommendations = [];
  state.serverRecommendationMap = {};
  persistRecommendationProfile();
  if (state.user) {
    apiRequest("/api/recommendations/feedback", {
      method: "POST",
      body: JSON.stringify({ type: "reset_recommendations", storySlug: "", metadata: { reset: true } }),
    }).then(() => loadRecommendationFeed()).catch(() => {});
  }
}

function recommendationScore(story) {
  if (state.serverRecommendationMap[story.slug]) return Number(state.serverRecommendationMap[story.slug].score || 0);
  const selectedBoost = state.recommendation.selectedInterests.includes(story.topic) ? 28 : 0;
  const topicScore = Number(state.recommendation.topicScores[story.topic] || 0) * 2.4;
  const tagScore = storyTags(story).reduce((total, tag) => total + Number(state.recommendation.tagScores[tag] || 0), 0) * 0.55;
  const authorScore = Number(state.recommendation.authorScores[story.author] || 0) * 0.8;
  const storyScore = Number(state.recommendation.storyScores[story.slug] || 0) * 1.2;
  const popularity = Math.log10(Math.max(10, story.reads || 10)) * 2 + Math.log10(Math.max(10, state.claps[story.slug] || story.claps || 10));
  const discovery = story.slug.split("").reduce((total, char) => total + char.charCodeAt(0), 0) % 7;
  return selectedBoost + topicScore + tagScore + authorScore + storyScore + followedStoryBoost(story) + popularity + discovery;
}

function recommendationReason(story) {
  if (state.serverRecommendationMap[story.slug]?.reason) return state.serverRecommendationMap[story.slug].reason;
  if (isFollowing("writers", story.author)) return `New from ${story.author}, whom you follow`;
  if (isFollowing("publications", story.publication)) return `From ${story.publication}, which you follow`;
  if (isFollowing("topics", story.topic)) return `Because you follow ${story.topic}`;
  const followedTag = (story.tags || []).find((tag) => isFollowing("tags", tag));
  if (followedTag) return `Matched to the tag ${followedTag}`;
  if (state.recommendation.selectedInterests.includes(story.topic)) return `Because ${story.topic} is one of your interests`;
  if (Number(state.recommendation.topicScores[story.topic] || 0) >= 4) return `More from ${story.topic}, based on your reading`;
  const strongestTag = storyTags(story)
    .filter((tag) => tag !== story.topic)
    .sort((a, b) => Number(state.recommendation.tagScores[b] || 0) - Number(state.recommendation.tagScores[a] || 0))[0];
  if (strongestTag && Number(state.recommendation.tagScores[strongestTag] || 0) >= 3) return `Matched to your interest in ${strongestTag}`;
  return "Recommended from reader engagement";
}

function topRecommendationInterests(limit = 4) {
  return state.categories
    .map((category) => ({
      name: category.name,
      score: Number(state.recommendation.topicScores[category.name] || 0)
        + (state.recommendation.selectedInterests.includes(category.name) ? 12 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function hasPersonalizationSignals() {
  return state.recommendation.selectedInterests.length > 0 || state.recommendation.activity.length > 0;
}

function relatedStories(story, limit = 3) {
  return publishedStories()
    .filter((candidate) => candidate.slug !== story.slug && !state.recommendation.hiddenStories.includes(candidate.slug))
    .sort((a, b) => {
      const aTopic = a.topic === story.topic ? 12 : 0;
      const bTopic = b.topic === story.topic ? 12 : 0;
      return recommendationScore(b) + bTopic - recommendationScore(a) - aTopic;
    })
    .slice(0, limit);
}

function recommendationActivityLabel(activity) {
  const labels = {
    open: "Opened",
    read_midpoint: "Read halfway",
    read_complete: "Read deeply",
    long_read: "Spent time reading",
    clap: "Liked",
    unlike: "Removed like",
    save: "Saved",
    unsave: "Removed save",
    share: "Shared",
    not_interested: "Asked to show less",
    interest_added: "Added interest",
    interest_removed: "Removed interest",
  };
  return labels[activity.type] || "Interacted with";
}

function beginArticleSession(story) {
  if (!story || state.articleSession?.slug === story.slug) return;
  finalizeArticleSession();
  state.articleSession = {
    slug: story.slug,
    startedAt: Date.now(),
    midpoint: false,
    complete: false,
  };
  upsertReadingHistory(story, { openedAt: state.readingHistory.find((entry) => entry.slug === story.slug)?.openedAt || new Date().toISOString() });
  recordRecommendationActivity(story, "open");
  loadStoryComments(story.slug).then(() => {
    if (state.path.includes(`/stories/${story.slug}`)) render();
  });
}

function finalizeArticleSession() {
  if (!state.articleSession) return;
  const story = state.stories.find((item) => item.slug === state.articleSession.slug);
  const elapsed = Date.now() - state.articleSession.startedAt;
  if (story && elapsed >= 45000) recordRecommendationActivity(story, "long_read");
  state.articleSession = null;
}

function trackArticleDepth() {
  if (!state.articleSession) return;
  const article = document.querySelector(".article-page");
  const story = state.stories.find((item) => item.slug === state.articleSession.slug);
  if (!article || !story) return;
  const rect = article.getBoundingClientRect();
  const articleTop = window.scrollY + rect.top;
  const readableDistance = Math.max(article.offsetHeight - window.innerHeight, 1);
  const progress = Math.max(0, Math.min(1, (window.scrollY - articleTop) / readableDistance));
  const historyEntry = state.readingHistory.find((entry) => entry.slug === story.slug);
  const nextProgress = Math.max(historyEntry?.progress || 0, Math.round(progress * 100));
  const nextPosition = Math.max(0, Math.round(window.scrollY - articleTop));
  upsertReadingHistory(story, { progress: nextProgress, position: nextPosition, completed: nextProgress >= 80 });
  const progressBar = document.getElementById("articleProgressBar");
  if (progressBar) progressBar.style.width = `${nextProgress}%`;
  if (progress >= 0.4 && !state.articleSession.midpoint) {
    state.articleSession.midpoint = true;
    recordRecommendationActivity(story, "read_midpoint");
  }
  if (progress >= 0.8 && !state.articleSession.complete) {
    state.articleSession.complete = true;
    recordRecommendationActivity(story, "read_complete");
  }
}

function isFollowing(type, value) {
  return state.following[type]?.includes(value) || false;
}

function toggleFollow(type, value) {
  if (!hasPlanFeature("community.following.use")) return requestPlanFeatureUpgrade("Following writers and publications");
  if (!state.following[type] || !value) return;
  const following = new Set(state.following[type]);
  const wasFollowing = following.has(value);
  wasFollowing ? following.delete(value) : following.add(value);
  state.following[type] = [...following];
  persistFollowing();
  recordServerEvent(wasFollowing ? "unfollow" : "follow", "", null, { type, value });
}

function followLabel(type, value) {
  return isFollowing(type, value) ? "Following" : "Follow";
}

function followedStoryBoost(story) {
  let score = 0;
  if (isFollowing("writers", story.author)) score += 45;
  if (isFollowing("publications", story.publication)) score += 34;
  if (isFollowing("topics", story.topic)) score += 30;
  score += (story.tags || []).filter((tag) => isFollowing("tags", tag)).length * 20;
  score += publicCuratedLists().filter((list) => isFollowing("lists", list.id) && list.slugs.includes(story.slug)).length * 25;
  return score;
}

function upsertReadingHistory(story, patch = {}) {
  if (!story) return;
  const existing = state.readingHistory.find((entry) => entry.slug === story.slug);
  const entry = {
    slug: story.slug,
    title: story.title,
    topic: story.topic,
    author: story.author,
    readTime: story.readTime,
    progress: 0,
    position: 0,
    completed: false,
    openedAt: new Date().toISOString(),
    ...existing,
    ...patch,
    lastReadAt: new Date().toISOString(),
  };
  state.readingHistory = [entry, ...state.readingHistory.filter((item) => item.slug !== story.slug)].slice(0, 120);
  persistReadingHistory();
}

function removeHistoryEntry(slug) {
  state.readingHistory = state.readingHistory.filter((entry) => entry.slug !== slug);
  persistReadingHistory();
}

function filteredHistory() {
  const query = state.historyQuery.trim().toLowerCase();
  return state.readingHistory.filter((entry) => !query || `${entry.title} ${entry.author} ${entry.topic}`.toLowerCase().includes(query));
}

function continueReadingEntries(limit = 4) {
  return state.readingHistory.filter((entry) => entry.progress > 0 && entry.progress < 80).slice(0, limit);
}

function parseReadMinutes(story) {
  return Number.parseInt(story.readTime, 10) || 5;
}

function fullTextForStory(story) {
  return `${story.title} ${story.dek} ${story.author} ${story.publication} ${story.topic} ${(story.tags || []).join(" ")} ${(story.body || []).join(" ")}`.toLowerCase();
}

function searchScore(story, query) {
  if (!query) return recommendationScore(story);
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const title = story.title.toLowerCase();
  const dek = story.dek.toLowerCase();
  const full = fullTextForStory(story);
  return terms.reduce((score, term) => score + (title.includes(term) ? 12 : 0) + (dek.includes(term) ? 6 : 0) + (full.includes(term) ? 2 : 0), 0);
}

function advancedSearchResults() {
  const query = state.query.trim().toLowerCase();
  const filters = state.searchFilters;
  const key = searchRequestKey();
  if (state.serverSearchKey === key) {
    const localBySlug = new Map(publishedStories().map((story) => [story.slug, story]));
    return state.serverSearchResults.map((result) => ({ ...(localBySlug.get(result.slug) || {}), ...result })).filter((story) => story.slug);
  }
  const results = publishedStories().filter((story) => {
    if (query && !fullTextForStory(story).includes(query)) return false;
    if (filters.topic !== "all" && story.topic !== filters.topic) return false;
    if (filters.author !== "all" && story.author !== filters.author) return false;
    if (filters.access === "free" && story.premium) return false;
    if (filters.access === "premium" && !story.premium) return false;
    if (filters.maxMinutes !== "all" && parseReadMinutes(story) > Number(filters.maxMinutes)) return false;
    return true;
  });
  return results.sort((a, b) => {
    if (filters.sort === "popular") return (b.reads + state.claps[b.slug]) - (a.reads + state.claps[a.slug]);
    if (filters.sort === "newest") return new Date(b.publishedAt) - new Date(a.publishedAt);
    if (filters.sort === "shortest") return parseReadMinutes(a) - parseReadMinutes(b);
    return searchScore(b, query) - searchScore(a, query);
  });
}

function searchSuggestions() {
  const query = state.query.trim().toLowerCase();
  if (query.length < 2) return [];
  if (state.serverSearchSuggestions.length) return state.serverSearchSuggestions;
  const storySuggestions = publishedStories()
    .filter((story) => fullTextForStory(story).includes(query))
    .slice(0, 5)
    .map((story) => ({ type: "Story", label: story.title, meta: `${story.author} · ${story.topic}`, route: `/stories/${story.slug}` }));
  const writerSuggestions = Object.entries(publicProfiles())
    .filter(([, profile]) => `${profile.name} ${profile.expertise.join(" ")}`.toLowerCase().includes(query))
    .slice(0, 3)
    .map(([slug, profile]) => ({ type: "Writer", label: profile.name, meta: profile.expertise[0], route: `/${slug}` }));
  return [...storySuggestions, ...writerSuggestions].slice(0, 7);
}

function searchRequestKey() {
  const params = new URLSearchParams({
    q: state.query.trim(),
    topic: state.searchFilters.topic,
    author: state.searchFilters.author,
    access: state.searchFilters.access,
    maxMinutes: state.searchFilters.maxMinutes,
    sort: state.searchFilters.sort,
  });
  return params.toString();
}

function scheduleServerSearch(includeSuggestions = false) {
  window.clearTimeout(state.searchTimer);
  state.searchTimer = window.setTimeout(() => runServerSearch(includeSuggestions), 220);
}

async function runServerSearch(includeSuggestions = false) {
  const key = searchRequestKey();
  state.searchStatus = "Searching index...";
  try {
    const payload = await apiRequest(`/api/search?${key}`);
    if (searchRequestKey() !== key) return;
    state.serverSearchResults = payload.results || [];
    state.serverSearchKey = key;
    state.searchStatus = "SQLite full-text index";
    if (includeSuggestions && state.query.trim().length >= 2) {
      const suggestions = await apiRequest(`/api/search/suggest?q=${encodeURIComponent(state.query.trim())}`);
      state.serverSearchSuggestions = suggestions.suggestions || [];
    }
  } catch (error) {
    if (state.serverSearchKey === key) state.serverSearchKey = "";
    state.searchStatus = `Local fallback: ${error.message}`;
  }
  render();
}

function userProfileFromUser(user, fallbackSlug = "") {
  const socialLinks = user.socialLinks || {};
  const expertise = Array.isArray(user.expertise) && user.expertise.length
    ? user.expertise
    : state.recommendation.selectedInterests?.length && user.id === state.user?.id
      ? state.recommendation.selectedInterests
      : [user.role === "writer" ? "Writing" : "Reading", "Publishing"];
  return {
    slug: user.username || fallbackSlug || slugifyName(user.name),
    name: user.name,
    bio: user.bio || user.headline || `${siteName()} ${user.role || "reader"} profile.`,
    expertise: expertise.slice(0, 5),
    followers: Math.max(0, Object.values(state.following || {}).reduce((sum, items) => sum + (Array.isArray(items) ? items.length : 0), 0)),
    badge: user.role === "admin" ? "Administrator" : user.role === "moderator" ? "Moderator" : user.role === "writer" ? "Writer" : "Reader",
    website: user.website || "",
    social: user.username ? user.username : "",
    socialLinks,
    publication: user.headline || user.location || siteName(),
    avatarUrl: user.avatarUrl || "",
    location: user.location || "",
  };
}

function publicProfiles() {
  const profiles = { ...defaultProfiles };
  state.users
    .filter((user) => user.username)
    .forEach((user) => {
      profiles[user.username] = userProfileFromUser(user, user.username);
    });
  if (state.user?.username) profiles[state.user.username] = userProfileFromUser(state.user, state.user.username);
  publishedStories().forEach((story) => {
    const slug = slugifyName(story.author);
    const existing = profiles[slug] || {};
    const expertise = [...new Set([...(existing.expertise || []), story.topic, ...(story.tags || [])].filter(Boolean))].slice(0, 5);
    profiles[slug] = {
      slug,
      name: story.author,
      bio: existing.bio || `Writer covering ${String(story.topic || "publishing").toLowerCase()} and related ideas.`,
      expertise,
      followers: Math.max(Number(existing.followers || 0), Number(story.reads || 0) + Number(story.claps || 0), 100),
      badge: existing.badge || (story.authorUserId ? "Verified writer" : "Writer"),
      website: existing.website || "",
      social: existing.social || "",
      socialLinks: existing.socialLinks || {},
      publication: displayPublicationName(story.publication || existing.publication),
      avatarUrl: existing.avatarUrl || "",
      location: existing.location || "",
    };
  });
  return profiles;
}

function publicCuratedLists() {
  const byTopic = publishedStories().reduce((groups, story) => {
    const topic = story.topic || "Featured";
    (groups[topic] ||= []).push(story);
    return groups;
  }, {});
  const dynamic = Object.entries(byTopic).map(([topic, stories]) => ({
    id: `topic-${slugifyName(topic)}`,
    name: `${topic} essentials`,
    owner: displayPublicationName(stories[0]?.publication),
    description: `A live reading list generated from published ${topic.toLowerCase()} stories.`,
    slugs: stories.slice(0, 8).map((story) => story.slug),
    followers: Math.max(100, stories.reduce((sum, story) => sum + Number(story.reads || 0), 0)),
  }));
  const seen = new Set();
  return [...dynamic, ...defaultCuratedLists].map((list) => ({
    ...list,
    owner: configuredSiteText(list.owner),
    description: configuredSiteText(list.description),
  })).filter((list) => {
    if (seen.has(list.id)) return false;
    seen.add(list.id);
    return list.slugs.some((slug) => state.stories.some((story) => story.slug === slug && story.status === "published"));
  });
}

function profileForSlug(slug) {
  if (state.user?.username && state.user.username.toLowerCase() === String(slug || "").toLowerCase()) {
    return userProfileFromUser(state.user, state.user.username);
  }
  const profiles = publicProfiles();
  if (profiles[slug]) return { slug, ...profiles[slug] };
  const story = publishedStories().find((item) => slugifyName(item.author) === slug);
  return story ? { slug, name: story.author, bio: `Writer covering ${story.topic.toLowerCase()} and related ideas.`, expertise: [story.topic, ...(story.tags || []).slice(0, 2)], followers: 1200, badge: "Writer", website: "", social: "", publication: story.publication } : null;
}

function currentCommentAuthor() {
  return state.user?.name || "Guest Reader";
}

function storyComments(storySlug) {
  const comments = [...(state.commentsByStory[storySlug] || [])];
  return comments.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (state.commentSort === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
    return b.likes - a.likes;
  });
}

async function loadStoryComments(storySlug) {
  try {
    const payload = await apiRequest(`/api/stories/${encodeURIComponent(storySlug)}/comments`);
    state.commentsByStory[storySlug] = payload.comments || [];
  } catch {
    // Keep the current on-screen state if the service is temporarily unavailable.
  }
}

async function saveComment(storySlug) {
  if (!hasPlanFeature("community.comments.write")) return requestPlanFeatureUpgrade("Comments and replies");
  const text = state.commentDraft.trim();
  if (!text) return;
  if (!state.user) {
    state.loginOpen = true;
    state.loginMessage = "Sign in to join the discussion.";
    return;
  }
  const comments = state.commentsByStory[storySlug] || [];
  try {
    const payload = state.commentEditId
      ? await apiRequest(`/api/comments/${encodeURIComponent(state.commentEditId)}`, {
        method: "PATCH",
        body: JSON.stringify({ text }),
      })
      : await apiRequest(`/api/stories/${encodeURIComponent(storySlug)}/comments`, {
        method: "POST",
        body: JSON.stringify({ text, parentId: state.commentReplyTo || null }),
      });
    state.commentsByStory[storySlug] = payload.comments || comments;
  } catch (error) {
    state.userMessage = error.message;
    return;
  }
  state.commentDraft = "";
  state.commentReplyTo = "";
  state.commentEditId = "";
}

function formatINR(value) {
  return `INR ${value.toLocaleString("en-IN")}`;
}

function activeCurrency() {
  return supportedCurrencies.find((currency) => currency.code === state.currency) || supportedCurrencies[0];
}

function convertedAmount(inrAmount) {
  const rate = state.rates[state.currency] || 1;
  return inrAmount * rate;
}

function formatMoneyFromINR(inrAmount) {
  const currency = activeCurrency();
  const amount = convertedAmount(inrAmount);
  const fractionDigits = currency.code === "INR" ? 0 : 2;
  return `${currency.symbol} ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function safeImageUrl(value) {
  const url = String(value || "").trim();
  if (/^https?:\/\//i.test(url) || /^\/uploads\//i.test(url) || /^data:image\/(png|jpe?g|gif|webp);base64,/i.test(url)) return url;
  return "";
}

let routeDataRequestSequence = 0;

async function loadRouteData(path = state.path, dashboardSection = state.dashboardSection) {
  const requestSequence = ++routeDataRequestSequence;
  const tasks = [];
  const add = (task) => tasks.push(task);
  const resourceRoute = path.startsWith("/resources") || (path.startsWith("/dashboard") && dashboardSection === "resources") || path.startsWith("/admin/resources");

  if (resourceRoute) {
    const resources = loadResources();
    add(resources);
    if (state.user) add(resources.then(() => loadResourceLibrary()));
    if (path.startsWith("/admin/resources")) add(loadAdminResources());
  }
  if (path.startsWith("/security") || (path.startsWith("/dashboard") && dashboardSection === "security")) {
    add(loadSecuritySessions());
    add(loadSecuritySettings());
  }
  if (path.startsWith("/support") || path.startsWith("/admin/support") || (path.startsWith("/dashboard") && dashboardSection === "support")) add(loadSupportTickets());
  if (path.startsWith("/dashboard") && ["stories", "analytics", "earnings"].includes(dashboardSection) && ["writer", "admin"].includes(state.user?.role)) {
    add(loadCreatorAnalytics());
    add(loadWriterPayouts());
  }
  if (path.startsWith("/admin/creator")) {
    add(loadCreatorAnalytics());
    add(loadWriterPayouts());
    add(loadAdminOperationalData());
    add(loadAdminCommerceData());
  }
  if (path === "/admin") {
    add(loadAdminOperationalData());
    add(loadAdminUsers());
  }
  if (path.startsWith("/admin/moderation") || path.startsWith("/admin/copyright")) {
    add(loadAdminOperationalData());
    add(loadPlatformAddons(true));
  }
  if (path.startsWith("/admin/settings")) {
    add(loadAdminCommerceData());
    add(loadProductionSuite());
  }
  if (path.startsWith("/admin/pricing")) add(loadAdminOperationalData());
  if (path.startsWith("/admin/production") || path.startsWith("/admin/health")) add(loadProductionSuite());
  if (path.startsWith("/admin/security")) add(loadProductionSuite());
  if (path.startsWith("/admin/seo")) add(loadPlatformAddons(true));
  if (path.startsWith("/admin/users")) add(loadAdminUsers());
  if (path.startsWith("/admin/blogs") || path === "/write") add(loadMediaAssets());

  if (!tasks.length) {
    state.routeDataLoading = false;
    return;
  }
  const loadingTimer = window.setTimeout(() => {
    if (requestSequence !== routeDataRequestSequence) return;
    state.routeDataLoading = true;
    render();
  }, 300);
  try {
    await Promise.all(tasks);
  } finally {
    window.clearTimeout(loadingTimer);
    if (requestSequence === routeDataRequestSequence) {
      state.routeDataLoading = false;
      render();
    }
  }
}

function publicProfileLinkUrl(value, network = "") {
  const input = String(value || "").trim();
  if (!input) return "";
  if (/^https?:\/\/[^\s]+$/i.test(input)) return input;
  const handle = input.replace(/^@/, "").replace(/^\/+|\/+$/g, "");
  if (!/^[a-z0-9._-]+$/i.test(handle)) return "";
  const bases = {
    x: "https://x.com/",
    linkedin: "https://www.linkedin.com/in/",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/@",
    github: "https://github.com/",
  };
  return bases[network] ? `${bases[network]}${handle}` : "";
}

function sanitizeRichHtml(value) {
  const template = document.createElement("template");
  template.innerHTML = String(value || "");
  const allowedTags = new Set(["P", "BR", "H2", "H3", "H4", "STRONG", "B", "EM", "I", "U", "S", "BLOCKQUOTE", "A", "IMG", "UL", "OL", "LI", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "HR"]);
  const allowedAttributes = {
    A: new Set(["href", "target", "rel"]),
    IMG: new Set(["src", "alt"]),
    TH: new Set(["colspan", "rowspan"]),
    TD: new Set(["colspan", "rowspan"]),
  };
  [...template.content.querySelectorAll("*")].forEach((element) => {
    if (!allowedTags.has(element.tagName)) {
      element.replaceWith(...element.childNodes);
      return;
    }
    [...element.attributes].forEach((attribute) => {
      if (!allowedAttributes[element.tagName]?.has(attribute.name)) element.removeAttribute(attribute.name);
    });
    if (element.tagName === "A") {
      const href = element.getAttribute("href") || "";
      if (!/^(https?:|mailto:|\/|#)/i.test(href)) element.removeAttribute("href");
      element.setAttribute("rel", "noopener noreferrer");
    }
    if (element.tagName === "IMG") {
      const src = safeImageUrl(element.getAttribute("src"));
      if (!src) element.remove();
      else element.setAttribute("src", src);
    }
  });
  return template.innerHTML.trim();
}

function richTextParagraphs(value) {
  const container = document.createElement("div");
  container.innerHTML = sanitizeRichHtml(value);
  return [...container.querySelectorAll("p, h2, h3, h4, blockquote, li")]
    .map((element) => element.textContent.trim())
    .filter(Boolean);
}

function storyContentHtml(story, locked) {
  const sanitized = sanitizeRichHtml(story.contentHtml || story.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join(""));
  if (!locked) return sanitized;
  const container = document.createElement("div");
  container.innerHTML = sanitized;
  return [...container.children].slice(0, 2).map((element) => element.outerHTML).join("");
}

function currentArticleLocale() {
  return state.preferences.locale === "en-IN" ? "" : state.preferences.locale;
}

function translatedStory(story) {
  const locale = currentArticleLocale();
  const translation = locale ? state.translations?.[story.slug]?.[locale] : null;
  if (!translation || translation.status === "failed") return story;
  return {
    ...story,
    title: translation.title || story.title,
    dek: translation.dek || story.dek,
    body: Array.isArray(translation.body) && translation.body.length ? translation.body : story.body,
    contentHtml: translation.contentHtml || story.contentHtml,
    seo: { ...(story.seo || {}), ...(translation.seo || {}) },
    translatedFrom: story.title,
    translatedLocale: locale,
  };
}

function translationStatusLabel(story) {
  const locale = currentArticleLocale();
  if (!locale) return "";
  const labels = Object.fromEntries(state.translationLanguages.map((item) => [item.locale, item.language]));
  if (state.translationBusy === `${story.slug}:${locale}`) return `Translating this article into ${labels[locale] || locale}…`;
  if (state.translationMessage) return state.translationMessage;
  return state.translations?.[story.slug]?.[locale]
    ? `Showing ${labels[locale] || locale} translation`
    : `${labels[locale] || locale} translation is not cached yet.`;
}

function translationStatusTemplate(story) {
  const label = translationStatusLabel(story);
  if (!label) return "";
  const locale = currentArticleLocale();
  const canRetry = locale && !state.translationBusy && !state.translations?.[story.slug]?.[locale];
  return `<div class="translation-status" role="status" aria-live="polite"><span>${escapeHtml(label)}</span>${canRetry ? `<button class="secondary-button" data-translate-story="${escapeHtml(story.slug)}" data-translate-locale="${escapeHtml(locale)}">Retry translation</button>` : ""}</div>`;
}

async function selectArticleLanguage(story, locale) {
  if (locale !== "en-IN" && !hasPlanFeature("content.translations.use")) return requestPlanFeatureUpgrade("Article translations");
  state.preferences.locale = locale;
  state.translationMessage = "";
  persistProductState("preferences", state.preferences);
  if (locale === "en-IN" || state.translations?.[story.slug]?.[locale]) {
    render();
    return;
  }
  state.translationBusy = `${story.slug}:${locale}`;
  render();
  try {
    const payload = await apiRequest(`/api/stories/${encodeURIComponent(story.slug)}/translations/${encodeURIComponent(locale)}`, { method: "POST", body: "{}" });
    state.translations[story.slug] ||= {};
    state.translations[story.slug][locale] = payload.translation;
    state.translationMessage = "";
  } catch (error) {
    state.translationMessage = error.message;
  } finally {
    state.translationBusy = "";
    render();
  }
}

function readerLanguageOptions() {
  return [{ locale: "en-IN", language: "English" }, ...state.translationLanguages]
    .filter((item, index, list) => item.locale && list.findIndex((candidate) => candidate.locale === item.locale) === index);
}

function postSeoScore() {
  const form = state.blogForm;
  const seo = form.seo;
  const contentText = richTextParagraphs(form.contentHtml || "").join(" ");
  const phrase = seo.focusKeyphrase.trim().toLowerCase();
  const checks = [
    Boolean(phrase),
    Boolean(seo.seoTitle.trim()),
    seo.seoTitle.trim().length >= 30 && seo.seoTitle.trim().length <= 60,
    seo.metaDescription.trim().length >= 120 && seo.metaDescription.trim().length <= 160,
    Boolean(form.slug.trim()),
    phrase ? form.title.toLowerCase().includes(phrase) : false,
    phrase ? seo.metaDescription.toLowerCase().includes(phrase) : false,
    phrase ? contentText.toLowerCase().includes(phrase) : false,
    Boolean(form.imageUrl || seo.socialImage),
    contentText.split(/\s+/).filter(Boolean).length >= 200,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function rateLine() {
  if (state.currency === "INR") return "Base currency: INR";
  const rate = state.rates[state.currency];
  return rate ? `1 INR = ${rate.toFixed(4)} ${state.currency}` : state.rateStatus;
}

async function fetchCurrencyRates() {
  state.rateStatus = "Updating live rates...";
  render();
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/INR", { cache: "no-store" });
    const data = await response.json();
    if (!response.ok || !data.rates) throw new Error("Rate API unavailable");
    state.rates = { INR: 1, ...data.rates };
    state.rateUpdatedAt = data.time_last_update_utc || new Date().toUTCString();
    state.rateStatus = "Live rates updated";
  } catch {
    state.rates = { INR: 1, USD: 0.012, EUR: 0.011, GBP: 0.0095, AED: 0.044, SGD: 0.015, AUD: 0.018, CAD: 0.016 };
    state.rateUpdatedAt = "Fallback estimate";
    state.rateStatus = "Live rates unavailable. Showing fallback estimates.";
  }
  render();
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function urlBase64ToUint8Array(value) {
  const padding = "=".repeat((4 - value.length % 4) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
}

function arrayBufferToBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let value = "";
  bytes.forEach((byte) => { value += String.fromCharCode(byte); });
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function enablePushNotifications() {
  if (!state.user) {
    state.loginOpen = true;
    state.loginMessage = "Sign in before enabling notifications.";
    render();
    return;
  }
  if (!state.providerStatus.push || !state.pushPublicKey) {
    state.userMessage = "Push notifications are not configured on the server.";
    render();
    return;
  }
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") throw new Error("Notification permission was not granted.");
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(state.pushPublicKey),
    });
    await apiRequest("/api/me/push-subscriptions", {
      method: "POST",
      body: JSON.stringify(subscription.toJSON()),
    });
    state.userMessage = "Push notifications enabled on this device.";
  } catch (error) {
    state.userMessage = error.message;
  }
  render();
}

async function startGatewayPayment(plan, purchase = {}) {
  const gateways = visiblePaymentGateways();
  const gateway = gateways.find((item) => item.id === state.gateway) || gateways[0];
  if (!state.user) {
    state.checkoutPlan = null;
    state.loginOpen = true;
    state.loginMessage = "Sign in before purchasing a membership.";
    render();
    return;
  }
  if (!state.providerStatus.payments[gateway.id]) {
    state.paymentMessage = `${gateway.name} is not configured on the server. Add its environment credentials before accepting payments.`;
    render();
    return;
  }
  state.paymentMessage = `Creating a secure ${gateway.name} order...`;
  render();
  try {
    const order = await apiRequest("/api/payments/orders", {
      method: "POST",
      body: JSON.stringify({
        provider: gateway.id,
        amount: Math.round(convertedAmount(plan.price) * 100),
        currency: state.currency,
        clientHints: clientLocationHints(),
        discountCode: state.checkoutDiscountCode,
        purpose: purchase.purpose || `${plan.name} membership`,
        metadata: { planId: plan.id, period: plan.period, ...(purchase.metadata || purchase) },
      }),
    });
    if (gateway.id === "razorpay") {
      await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      const checkout = new window.Razorpay({
        key: order.checkout.key,
        ...(order.checkout.subscriptionId ? { subscription_id: order.checkout.subscriptionId } : { order_id: order.checkout.orderId }),
        name: siteName(),
        description: `${plan.name} membership`,
        prefill: { name: state.user.name, email: state.user.email },
        theme: { color: "#1a7f48" },
        handler: async (result) => {
          try {
            const verified = await apiRequest("/api/payments/razorpay/verify", {
              method: "POST",
              body: JSON.stringify({ paymentId: order.paymentId, ...result }),
            });
            if (purchase.metadata?.kind !== "gift") applyAuthenticatedUser(verified.user, false);
            if (state.authorIntent && purchase.metadata?.kind !== "gift") await requestAuthorAccess(false);
            state.checkoutPlan = null;
            state.paymentMessage = purchase.metadata?.kind === "gift"
              ? "Payment verified. The gift membership is scheduled."
              : state.authorIntent ? "Payment verified. Membership is active and writer access is being enabled." : "Payment verified. Membership is active.";
            setRoute("/dashboard");
          } catch (error) {
            state.paymentMessage = error.message;
            render();
          }
        },
      });
      checkout.open();
      state.paymentMessage = "Complete payment in the secure Razorpay window.";
      render();
      return;
    }
    if (gateway.id === "paypal" && order.checkout.approveUrl) {
      window.location.assign(order.checkout.approveUrl);
      return;
    }
    if (gateway.id === "cashfree" && order.checkout.paymentSessionId) {
      await loadScript("https://sdk.cashfree.com/js/v3/cashfree.js");
      const cashfree = window.Cashfree({ mode: state.gatewaySettings.cashfreeEnvironment === "production" ? "production" : "sandbox" });
      await cashfree.checkout({ paymentSessionId: order.checkout.paymentSessionId, redirectTarget: "_self" });
      return;
    }
    if (gateway.id === "payu" && order.checkout.action) {
      const form = document.createElement("form");
      form.method = "POST";
      form.action = order.checkout.action;
      Object.entries(order.checkout.fields).forEach(([name, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
      return;
    }
    state.paymentMessage = `${gateway.name} did not return a usable checkout session.`;
    render();
  } catch (error) {
    state.paymentMessage = error.message;
    render();
  }
}

async function startTipPayment(story) {
  const gateways = visiblePaymentGateways();
  const gateway = gateways.find((item) => item.id === state.gateway) || gateways[0];
  if (!state.user) {
    state.loginOpen = true;
    state.loginMessage = "Sign in before sending a tip.";
    render();
    return;
  }
  if (!state.providerStatus.payments[gateway.id]) {
    state.tipMessage = `${gateway.name} is not configured on the server.`;
    render();
    return;
  }
  try {
    const order = await apiRequest("/api/payments/orders", {
      method: "POST",
      body: JSON.stringify({
        provider: gateway.id,
        amount: Math.round(convertedAmount(state.tipAmount) * 100),
        currency: state.currency,
        clientHints: clientLocationHints(),
        purpose: `Tip for ${story.title}`,
        metadata: {
          kind: "tip",
          storySlug: story.slug,
          writerName: story.author,
          commission: state.creatorTools.tipCommission,
        },
      }),
    });
    if (gateway.id === "razorpay") {
      await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      const checkout = new window.Razorpay({
        key: order.checkout.key,
        order_id: order.checkout.orderId,
        name: siteName(),
        description: `Tip for ${story.author}`,
        prefill: { name: state.user.name, email: state.user.email },
        theme: { color: "#1a7f48" },
        handler: async (result) => {
          try {
            await apiRequest("/api/payments/razorpay/verify", {
              method: "POST",
              body: JSON.stringify({ paymentId: order.paymentId, ...result }),
            });
            state.tipMessage = `${formatMoneyFromINR(state.tipAmount)} tip paid to ${story.author}.`;
          } catch (error) {
            state.tipMessage = error.message;
          }
          render();
        },
      });
      checkout.open();
      return;
    }
    if (gateway.id === "paypal" && order.checkout.approveUrl) window.location.assign(order.checkout.approveUrl);
    else if (gateway.id === "cashfree" && order.checkout.paymentSessionId) {
      await loadScript("https://sdk.cashfree.com/js/v3/cashfree.js");
      await window.Cashfree({ mode: state.gatewaySettings.cashfreeEnvironment === "production" ? "production" : "sandbox" })
        .checkout({ paymentSessionId: order.checkout.paymentSessionId, redirectTarget: "_self" });
    } else if (gateway.id === "payu" && order.checkout.action) {
      const form = document.createElement("form");
      form.method = "POST";
      form.action = order.checkout.action;
      Object.entries(order.checkout.fields).forEach(([name, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
    }
  } catch (error) {
    state.tipMessage = error.message;
    render();
  }
}

function enabledSocialProviders() {
  if (!featureEnabled("social_login")) return [];
  return [
    state.gatewaySettings.googleLoginEnabled !== false && { id: "google", name: "Google", appField: "googleClientId" },
    state.gatewaySettings.facebookLoginEnabled !== false && { id: "facebook", name: "Facebook", appField: "facebookAppId" },
  ].filter(Boolean);
}

async function socialLogin(providerId) {
  if (!state.providerStatus.social[providerId]) {
    state.loginMessage = `${providerId === "google" ? "Google" : "Facebook"} login is not configured on the server.`;
    render();
    return;
  }
  window.location.assign(`/api/auth/oauth/${providerId}/start`);
}

function applyAuthenticatedUser(user, newAccount = false) {
  state.user = user;
  state.role = user.role;
  state.dashboardSection = "overview";
  state.isMember = !["Free", "Staff"].includes(user.subscription);
  state.recommendation = loadRecommendationProfile(state.user);
  state.following = loadReaderData("following", emptyFollowing(), state.user);
  state.readingHistory = loadReaderData("reading-history", [], state.user);
  state.pollResponses = loadReaderData("interactive-responses", {}, state.user);
  state.onboardingSelection = new Set(state.recommendation.selectedInterests);
  state.onboardingOpen = newAccount && !state.recommendation.completedOnboarding;
  state.loginOpen = false;
  state.authStep = "credentials";
  state.authForm = { name: "", email: "", password: "", twoFactorCode: "", rememberMe: false };
}

function continueBusinessListingIntent() {
  state.pendingBusinessListing = false;
  sessionStorage.removeItem("inkriver-business-listing-intent");
  state.onboardingOpen = false;
  state.dashboardSection = "business";
  state.businessEditorType = "";
  state.businessMessage = "";
  setRoute("/dashboard");
}

async function submitAuthentication() {
  const registering = state.authMode === "register";
  state.authBusy = true;
  state.loginMessage = "";
  render();
  try {
    const payload = await apiRequest(`/api/auth/${registering ? "register" : "login"}`, {
      method: "POST",
      body: JSON.stringify({ ...state.authForm, authorIntent: state.authorIntent }),
    });
    applyAuthenticatedUser(payload.user, registering);
    if (state.authorIntent) await requestAuthorAccess(false);
    await hydratePlatformState();
    await loadRecommendationFeed();
    state.loginMessage = registering ? "Account created securely." : "Signed in successfully.";
    if (payload.user.role === "admin") await loadAdminUsers();
    if (state.pendingBusinessListing) continueBusinessListingIntent();
    else if (sessionStorage.getItem("inkriver-resource-return")) { const returnTo = sessionStorage.getItem("inkriver-resource-return"); sessionStorage.removeItem("inkriver-resource-return"); state.onboardingOpen = false; setRoute(returnTo); }
    else if (state.authReturnTo) {
      const returnTo = state.authReturnTo;
      state.authReturnTo = "";
      sessionStorage.removeItem("nitross-auth-return");
      state.onboardingOpen = false;
      if (returnTo === "/support") {
        state.dashboardSection = "support";
        setRoute("/dashboard");
      } else {
        setRoute(returnTo);
      }
    }
    else if (!state.onboardingOpen) setRoute(payload.user.role === "admin" ? "/admin" : "/dashboard");
    else render();
  } catch (error) {
    if (!registering && error.code === "TWO_FACTOR_REQUIRED") {
      state.authStep = "two-factor";
      state.loginMessage = "Enter the code from your authenticator app or use a recovery code.";
      state.loginOpen = true;
      render();
      return;
    }
    state.loginMessage = error.message;
    state.loginOpen = true;
    render();
  } finally {
    state.authBusy = false;
    if (state.loginOpen) render();
  }
}

function socialProviderLogo(provider) {
  if (provider === "google") {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.5-.2-2.2H12v4.3h5.4a4.6 4.6 0 0 1-2 3v2.8h3.3c1.9-1.8 2.9-4.4 2.9-7.9Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.8c-.9.6-2.1 1-3.4 1a5.9 5.9 0 0 1-5.5-4.1H3.1v2.9A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.5 13.7a6 6 0 0 1 0-3.4v-2.9H3.1a10 10 0 0 0 0 9.2l3.4-2.9Z"/><path fill="#EA4335" d="M12 6.2c1.5 0 2.8.5 3.9 1.5l2.9-2.9A9.8 9.8 0 0 0 3.1 7.4l3.4 2.9A5.9 5.9 0 0 1 12 6.2Z"/></svg>`;
  }
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.3c0-3 1.8-4.7 4.6-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"/><path fill="#fff" d="m16.8 15.5.5-3.5h-3.4V9.7c0-1 .5-1.9 2-1.9h1.5v-3s-1.4-.2-2.7-.2c-2.8 0-4.6 1.7-4.6 4.7V12h-3v3.5h3v8.4a12.2 12.2 0 0 0 3.8 0v-8.4h2.9Z"/></svg>`;
}

async function requestAuthorAccess(showRender = true) {
  if (!state.user) {
    state.authorIntent = true;
    sessionStorage.setItem("inkriver-author-intent", "1");
    state.authMode = "register";
    state.loginOpen = true;
    state.loginMessage = "Create or sign in to continue the author path. A paid membership is required before writer access is enabled.";
    if (showRender) render();
    return;
  }
  state.authorIntent = true;
  sessionStorage.setItem("inkriver-author-intent", "1");
  try {
    const payload = await apiRequest("/api/me/author-intent", { method: "POST", body: "{}" });
    if (payload.user) {
      state.user = payload.user;
      state.role = payload.user.role;
      state.isMember = !["Free", "Staff"].includes(payload.user.subscription);
    }
    state.authorMessage = payload.needsSubscription
      ? "Author path saved. Choose a paid subscription to activate writer access and earning tools."
      : "Author access is active. Your writer studio is ready.";
    if (!payload.needsSubscription) {
      state.authorIntent = false;
      sessionStorage.removeItem("inkriver-author-intent");
    }
  } catch (error) {
    state.authorMessage = error.message;
  }
  if (showRender) render();
}

async function loginWithPasskey() {
  if (!window.PublicKeyCredential || !navigator.credentials?.get) {
    state.loginMessage = "This browser does not support passkey sign-in.";
    render();
    return;
  }
  const email = (state.authForm.email || document.getElementById("authEmail")?.value || "").trim();
  if (!email) {
    state.loginMessage = "Enter your email address before using a passkey.";
    render();
    return;
  }
  state.authBusy = true;
  state.loginMessage = "";
  render();
  try {
    const options = await apiRequest("/api/auth/passkeys/challenge", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge: urlBase64ToUint8Array(options.challenge),
        rpId: options.rpId && options.rpId !== "localhost" ? options.rpId : undefined,
        allowCredentials: (options.allowCredentials || []).map((credential) => ({
          type: credential.type || "public-key",
          id: urlBase64ToUint8Array(credential.id),
          transports: credential.transports?.length ? credential.transports : undefined,
        })),
        timeout: options.timeout || 60000,
        userVerification: options.userVerification || "preferred",
      },
    });
    const payload = await apiRequest("/api/auth/passkeys/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        credentialId: assertion.id,
        rawId: arrayBufferToBase64Url(assertion.rawId),
        clientDataJSON: arrayBufferToBase64Url(assertion.response.clientDataJSON),
        authenticatorData: arrayBufferToBase64Url(assertion.response.authenticatorData),
        signature: arrayBufferToBase64Url(assertion.response.signature),
        userHandle: assertion.response.userHandle ? arrayBufferToBase64Url(assertion.response.userHandle) : "",
      }),
    });
    applyAuthenticatedUser(payload.user, false);
    await hydratePlatformState();
    await loadRecommendationFeed();
    if (payload.user.role === "admin") await loadAdminUsers();
    state.authBusy = false;
    setRoute(payload.user.role === "admin" ? "/admin" : "/dashboard");
  } catch (error) {
    state.loginMessage = error.message;
    state.loginOpen = true;
    render();
  } finally {
    state.authBusy = false;
  }
}

async function requestPasswordReset() {
  const email = state.authForm.email;
  if (!email?.trim()) {
    state.loginOpen = true;
    state.loginMessage = "Enter your email address first, then request the reset link.";
    render();
    return;
  }
  state.authBusy = true;
  state.loginMessage = "";
  render();
  try {
    const payload = await apiRequest("/api/auth/password/forgot", {
      method: "POST",
      body: JSON.stringify({ email: email.trim() }),
    });
    state.loginMessage = payload.resetUrl
      ? `Reset link created: ${payload.resetUrl}`
      : "If that email exists, a password reset link has been sent.";
  } catch (error) {
    state.loginMessage = error.message;
  } finally {
    state.authBusy = false;
    state.loginOpen = true;
    render();
  }
}

async function submitPasswordReset() {
  state.authBusy = true;
  state.loginMessage = "";
  render();
  try {
    await apiRequest("/api/auth/password/reset", {
      method: "POST",
      body: JSON.stringify({ token: state.resetToken, password: state.resetPassword }),
    });
    state.resetToken = "";
    state.resetPassword = "";
    state.authMode = "login";
    state.loginOpen = true;
    state.loginMessage = "Password updated. Sign in with your new password.";
    window.history.replaceState({}, "", "/");
  } catch (error) {
    state.loginMessage = error.message;
  } finally {
    state.authBusy = false;
    render();
  }
}

async function logoutUser() {
  try {
    await apiRequest("/api/auth/logout", { method: "POST", body: "{}" });
  } catch {
    // Clear local state even if the session already expired.
  }
  finalizeArticleSession();
  state.user = null;
  state.role = "reader";
  state.users = [];
  state.recommendation = loadRecommendationProfile(null);
  state.following = loadReaderData("following", emptyFollowing(), null);
  state.readingHistory = loadReaderData("reading-history", [], null);
  state.pollResponses = loadReaderData("interactive-responses", {}, null);
  state.serverRecommendations = [];
  state.serverRecommendationMap = {};
  state.recommendationModel = { signalsCount: 0, lastTrainedAt: "", modelVersion: 0 };
  state.onboardingSelection = new Set(state.recommendation.selectedInterests);
  state.loginMessage = "Signed out.";
  state.loginOpen = false;
  setRoute("/");
}

function storyUrl(story) {
  return `${window.location.origin}/stories/${story.slug}`;
}

function shareUrls(story) {
  const url = encodeURIComponent(storyUrl(story));
  const title = encodeURIComponent(story.title);
  const text = encodeURIComponent(story.dek);
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    whatsapp: `https://wa.me/?text=${title}%20${url}`,
    x: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
    mail: `mailto:?subject=${title}&body=${text}%0A%0A${url}`,
  };
}

function icon(name, size = 17) {
  const paths = {
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.8-3.8"></path>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M13.7 21a2 2 0 0 1-3.4 0"></path>',
    menu: '<path d="M4 6h16"></path><path d="M4 12h16"></path><path d="M4 18h16"></path>',
    close: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    pen: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"></path>',
    comment: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"></path>',
    bookmark: '<path d="M19 21 12 17 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"></path>',
    share: '<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="m8.6 10.8 6.8-4.6"></path><path d="m8.6 13.2 6.8 4.6"></path>',
    link: '<path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"></path><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"></path>',
    check: '<path d="m20 6-11 11-5-5"></path>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"></path><path d="M3 21v-5h5"></path><path d="M3 12A9 9 0 0 1 18.4 5.6L21 8"></path><path d="M21 3v5h-5"></path>',
    spark: '<path d="M12 3 14 9l6 3-6 3-2 6-2-6-6-3 6-3Z"></path>',
    trend: '<path d="m3 17 6-6 4 4 7-8"></path><path d="M14 7h6v6"></path>',
    money: '<circle cx="12" cy="12" r="9"></circle><path d="M8 12h8"></path><path d="M12 8v8"></path>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 10h18"></path>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.9"></path><path d="M16 3.1a4 4 0 0 1 0 7.8"></path>',
    chart: '<path d="M3 3v18h18"></path><rect x="7" y="12" width="3" height="5"></rect><rect x="12" y="8" width="3" height="9"></rect><rect x="17" y="5" width="3" height="12"></rect>',
    gauge: '<path d="M12 14l4-4"></path><path d="M3.3 19a9 9 0 1 1 17.4 0"></path>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path><path d="m9 12 2 2 4-4"></path>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle>',
    filter: '<path d="M4 4h16l-6 7v6l-4 2v-8Z"></path>',
    play: '<path d="m8 5 11 7-11 7Z"></path>',
    sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>',
    moon: '<path d="M20.9 15.2A8.6 8.6 0 0 1 8.8 3.1 8.6 8.6 0 1 0 20.9 15.2Z"></path>',
    upload: '<path d="M12 16V4"></path><path d="m7 9 5-5 5 5"></path><path d="M5 20h14"></path>',
    chevronLeft: '<path d="m15 18-6-6 6-6"></path>',
    chevronRight: '<path d="m9 18 6-6-6-6"></path>',
    moreVertical: '<circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="19" r="1"></circle>',
  };
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.spark}</svg>`;
}

function setRoute(to) {
  const checkoutRoute = to.startsWith("/checkout/");
  if ((to === "/security" || to === "/support" || checkoutRoute) && !state.user) {
    state.authReturnTo = to;
    sessionStorage.setItem("nitross-auth-return", to);
    state.authMode = "login";
    state.authStep = "credentials";
    state.loginMessage = checkoutRoute
      ? "Sign in or create an account first. We’ll bring you back to secure checkout with your selected plan."
      : to === "/security"
        ? "Sign in to manage your account security."
        : "Sign in to contact support or track a request.";
    state.loginOpen = false;
    window.history.pushState({}, "", "/login");
    state.path = "/login";
    state.mobileOpen = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
    return;
  }
  if (to === "/support" && state.user) {
    state.dashboardSection = "support";
    to = "/dashboard";
  }
  if ((to.startsWith("/dashboard") || to === "/me" || to === "/notifications") && !state.user) {
    state.authMode = "login";
    state.loginMessage = "Sign in to open your dashboard.";
    state.loginOpen = true;
    render();
    return;
  }
  const businessStaffRoute = to.startsWith("/admin/business-network") && state.user?.role === "moderator";
  if (to.startsWith("/admin") && state.user?.role !== "admin" && !businessStaffRoute) {
    state.userMessage = "Administrator access is required.";
    if (!state.user) {
      state.authMode = "login";
      state.loginOpen = true;
      state.loginMessage = "Sign in with an administrator account.";
      render();
    } else {
      setRoute("/dashboard");
    }
    return;
  }
  if (state.articleSession && !to.includes(`/stories/${state.articleSession.slug}`)) finalizeArticleSession();
  if (to === "/admin/blogs/new") {
    state.editingBlogId = "";
    state.blogForm = emptyBlogForm();
    state.blogForm.publication = siteName();
    state.blogMessage = "";
  }
  if (to === "/write" && state.path !== "/write") {
    state.editingBlogId = "";
    state.blogForm = emptyBlogForm();
    state.blogForm.author = state.user?.name || "";
    state.blogForm.role = "Writer";
    state.blogForm.publication = siteName();
    state.blogMessage = "";
    state.mediaMessage = "";
  }
  if (to === "/admin/users/new") {
    state.adminCreateUserForm = emptyAdminCreateUserForm();
    state.adminCreateUserMessage = "";
  }
  if (to === "/") {
    state.activeTopic = "For you";
    state.homePage = 1;
  }
  if (to.startsWith("/topics/")) {
    const category = state.categories.find((item) => `/topics/${item.slug}` === to);
    if (category) state.activeTopic = category.name;
    state.homePage = 1;
  }
  window.history.pushState({}, "", to);
  state.path = to;
  state.mobileOpen = false;
  state.notificationOpen = false;
  state.loginOpen = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
  if (to.startsWith("/search")) runServerSearch(false);
  if (to === "/business-network") loadBusinessNetwork();
  if (to.startsWith("/companies/") || to.startsWith("/founders/")) loadBusinessProfileRoute();
  if (to.startsWith("/admin/business-network")) loadBusinessAdmin();
  if (to.startsWith("/dashboard") && state.dashboardSection === "business") loadMyBusinessProfiles();
  loadRouteData(to).catch((error) => {
    state.userMessage = `Route data could not be loaded: ${error.message}`;
    render();
  });
}

function filteredStories(topic = state.activeTopic) {
  const query = state.query.toLowerCase();
  const matches = publishedStories().filter((story) => {
    const matchesTopic = topic === "For you" || story.topic === topic;
    return matchesTopic && `${story.title} ${story.dek} ${story.author} ${story.topic}`.toLowerCase().includes(query);
  });
  if (topic !== "For you" || query) return query ? matches : rotatingCategoryStories(matches, topic);
  if (state.user && !hasPlanFeature("personalization.recommendations.use")) return rotatingCategoryStories(matches, topic);
  if (state.serverRecommendations.length) {
    const bySlug = new Map(matches.map((story) => [story.slug, story]));
    const ranked = state.serverRecommendations
      .map((item) => bySlug.get(item.storySlug))
      .filter(Boolean)
      .filter((story) => !state.recommendation.hiddenStories.includes(story.slug));
    const rankedSlugs = new Set(ranked.map((story) => story.slug));
    return [...ranked, ...matches.filter((story) => !rankedSlugs.has(story.slug) && !state.recommendation.hiddenStories.includes(story.slug))]
      .slice(0, matches.length);
  }
  const relevantMatches = state.recommendation.selectedInterests.length
    ? matches.filter((story) => (
      state.recommendation.selectedInterests.includes(story.topic)
      || Number(state.recommendation.topicScores[story.topic] || 0) >= 4
      || storyTags(story).some((tag) => Number(state.recommendation.tagScores[tag] || 0) >= 3)
    ))
    : matches;
  return (relevantMatches.length ? relevantMatches : matches)
    .filter((story) => !state.recommendation.hiddenStories.includes(story.slug))
    .sort((a, b) => recommendationScore(b) - recommendationScore(a));
}

function rotatingCategoryStories(stories, topic) {
  let visitorId = localStorage.getItem("inkriver-feed-visitor");
  if (!visitorId) {
    visitorId = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;
    localStorage.setItem("inkriver-feed-visitor", visitorId);
  }
  const refreshWindow = Math.floor(Date.now() / (4 * 60 * 60 * 1000));
  const audienceKey = state.user?.id || visitorId;
  const score = (slug) => {
    const value = `${audienceKey}|${topic}|${refreshWindow}|${slug}`;
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  };
  return [...stories].sort((a, b) => score(a.slug) - score(b.slug));
}

function emptyBusinessForm(type = "company") {
  if (type === "company") {
    return {
      name: "", legal_name: "", slug: "", tagline: "", description: "", mission: "", vision: "",
      founded_on: "", industry: "", industries: "", company_type: "", business_model: "",
      operating_status: "Operating", funding_stage: "", funding_total: "", employee_range: "",
      revenue_range: "", headquarters: "", city: "", state_region: "", country: "India",
      website: "", linkedin_url: "", x_url: "", facebook_url: "", logo_url: "", cover_url: "",
      products: "", technologies: "", markets: "", keywords: "", milestones: "",
      contact_name: "", contact_role: "", contact_email: "", contact_phone: "", contact_address: "",
      seo_title: "", meta_description: "", canonical_url: "", robots_index: true, social_title: "", social_description: "", social_image_url: "",
      status: "published", verified: false, links: [],
    };
  }
  return {
    full_name: "", slug: "", headline: "", biography: "", founder_story: "", location: "",
    seo_title: "", meta_description: "", canonical_url: "", robots_index: true, social_title: "", social_description: "", social_image_url: "",
    city: "", state_region: "", country: "India", website: "", linkedin_url: "", x_url: "",
    image_url: "", expertise: "", education: "", achievements: "", languages: "",
    contact_email: "", contact_phone: "", status: "published", verified: false, links: [],
  };
}

function commaValue(value) {
  return Array.isArray(value) ? value.join(", ") : String(value || "");
}

function profileToBusinessForm(profile, type) {
  const form = { ...emptyBusinessForm(type), ...profile };
  const listFields = type === "company"
    ? ["industries", "products", "technologies", "markets", "keywords", "milestones"]
    : ["expertise", "education", "achievements", "languages"];
  listFields.forEach((field) => { form[field] = commaValue(profile[field]); });
  form.links = type === "company"
    ? (profile.people || []).map((item) => ({ id: item.person_id, name: item.full_name, meta: item.headline, roleTitle: item.role_title, isFounder: item.is_founder, isCurrent: item.is_current }))
    : (profile.companies || []).map((item) => ({ id: item.company_id, name: item.name, meta: item.industry, roleTitle: item.role_title, isFounder: item.is_founder, isCurrent: item.is_current }));
  return form;
}

let businessNetworkRequestSequence = 0;
let businessNetworkAbortController = null;

async function loadBusinessNetwork() {
  const requestSequence = ++businessNetworkRequestSequence;
  businessNetworkAbortController?.abort();
  const controller = new AbortController();
  businessNetworkAbortController = controller;
  const request = {
    type: state.businessNetwork.type,
    q: state.businessNetwork.q,
    industry: state.businessNetwork.industry,
    page: state.businessNetwork.page || 1,
  };
  state.businessNetwork.loading = true;
  state.businessMessage = "";
  render();
  try {
    const params = new URLSearchParams({ type: request.type });
    if (request.q) params.set("q", request.q);
    if (request.industry && request.type === "companies") params.set("industry", request.industry);
    params.set("page", String(request.page));
    const payload = await apiRequest(`/api/business-network?${params}`, { signal: controller.signal });
    if (requestSequence !== businessNetworkRequestSequence) return;
    state.businessNetwork.profiles = payload.profiles || [];
    state.businessNetwork.industries = payload.industries || [];
    state.businessNetwork.page = Number(payload.pagination?.page || 1);
    state.businessNetwork.perPage = Number(payload.pagination?.perPage || 12);
    state.businessNetwork.total = Number(payload.pagination?.total || 0);
    state.businessNetwork.totalPages = Number(payload.pagination?.totalPages || 1);
    state.businessNetwork.loaded = true;
  } catch (error) {
    if (requestSequence === businessNetworkRequestSequence && error.name !== "AbortError") state.businessMessage = error.message;
  } finally {
    if (requestSequence === businessNetworkRequestSequence) {
      state.businessNetwork.loading = false;
      render();
    }
  }
}

async function loadBusinessProfileRoute() {
  const parts = state.path.split("/").filter(Boolean);
  if (!["companies", "founders"].includes(parts[0]) || !parts[1]) return;
  state.businessProfileLoading = true;
  state.businessProfile = null;
  render();
  try {
    const payload = await apiRequest(`/api/${parts[0]}/${encodeURIComponent(parts[1])}`);
    state.businessProfile = { ...payload.profile, contactAccess: Boolean(payload.contactAccess) };
  } catch (error) {
    state.businessProfileMessage = error.message;
  } finally {
    state.businessProfileLoading = false;
    render();
  }
}

async function loadMyBusinessProfiles() {
  if (!state.user) return;
  try {
    const [companies, founders] = await Promise.all([apiRequest("/api/me/companies"), apiRequest("/api/me/founders")]);
    state.myBusinessProfiles = { companies: companies.profiles || [], founders: founders.profiles || [] };
  } catch (error) {
    state.businessMessage = error.message;
  }
  render();
}

async function loadBusinessAdmin() {
  if (!["admin", "moderator"].includes(state.user?.role)) return;
  if (state.businessAdminLoading) return;
  state.businessAdminLoading = true;
  render();
  try {
    const params = new URLSearchParams({ view: state.businessAdminView });
    if (["profiles", "submissions"].includes(state.businessAdminView)) {
      const filters = state.businessAdminFilters;
      params.set("page", String(filters.page || 1));
      if (filters.q) params.set("q", filters.q);
      if (filters.profileType !== "all") params.set("profileType", filters.profileType);
      if (filters.industry) params.set("industry", filters.industry);
      if (filters.status) params.set("status", filters.status);
    }
    const payload = await apiRequest(`/api/admin/business-network?${params}`);
    state.businessAdmin = {
      ...state.businessAdmin,
      ...payload,
      profiles: payload.profiles || [],
      submissions: payload.submissions || [],
      claims: payload.claims || [],
      suggestions: payload.suggestions || [],
      loaded: true,
    };
    if (payload.pagination) state.businessAdminFilters.page = Number(payload.pagination.page || 1);
  } catch (error) {
    state.businessMessage = error.message;
  } finally {
    state.businessAdminLoading = false;
    render();
  }
}

function businessAvatar(profile, type, className = "") {
  const image = type === "company" ? profile.logo_url : profile.image_url;
  const name = type === "company" ? profile.name : profile.full_name;
  const imageLabel = type === "company" ? `${name || "Company"} logo` : `Photo of ${name || "founder"}`;
  return `<span class="business-avatar ${type} ${className}">${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(imageLabel)}" loading="lazy" decoding="async" />` : `<b>${escapeHtml((name || "?").slice(0, 2).toUpperCase())}</b>`}</span>`;
}

function businessProfileRoute(profile, type) {
  return `/${type === "company" ? "companies" : "founders"}/${profile.slug}`;
}

function businessNetworkCard(profile, type) {
  const company = type === "company";
  const name = company ? profile.name : profile.full_name;
  const meta = company ? profile.industry : profile.headline;
  const location = company ? (profile.headquarters || [profile.city, profile.country].filter(Boolean).join(", ")) : (profile.location || [profile.city, profile.country].filter(Boolean).join(", "));
  return `
    <button class="business-card" data-route="${businessProfileRoute(profile, type)}">
      <span class="business-card-top">${businessAvatar(profile, type)}<span class="business-badges">${profile.verified ? `<i class="verified-badge">${icon("check", 12)}Verified</i>` : ""}${company && profile.operating_status ? `<i>${escapeHtml(profile.operating_status)}</i>` : ""}</span></span>
      <span class="business-card-copy"><strong>${escapeHtml(name)}</strong><small>${escapeHtml(meta || (company ? "Company" : "Founder"))}</small><p>${escapeHtml((company ? profile.tagline || profile.description : profile.biography || profile.headline) || "Profile details coming soon.")}</p></span>
      <span class="business-card-foot"><i>${icon("gauge", 14)}${escapeHtml(location || "Location not listed")}</i><em>View profile ${icon("link", 13)}</em></span>
    </button>`;
}

function businessPaginationTemplate() {
  const current = state.businessNetwork.page;
  const totalPages = state.businessNetwork.totalPages;
  if (totalPages <= 1) return "";
  const pages = totalPages <= 7
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : [1, current > 4 ? "start-ellipsis" : null, current - 1, current, current + 1, current < totalPages - 3 ? "end-ellipsis" : null, totalPages]
      .filter((value, index, values) => value && (typeof value === "string" || (value > 1 && value < totalPages) || value === 1 || value === totalPages) && values.indexOf(value) === index);
  return `<nav class="business-pagination" aria-label="Business network pages">
    <button type="button" data-business-page="${current - 1}" aria-label="Previous page" ${current <= 1 ? "disabled" : ""}>${icon("chevronLeft", 14)}<span>Previous</span></button>
    <div>${pages.map((page) => typeof page === "string"
      ? `<span class="business-page-ellipsis" aria-hidden="true">…</span>`
      : `<button type="button" data-business-page="${page}" aria-label="Page ${page}" ${page === current ? `class="active" aria-current="page"` : ""}>${page}</button>`).join("")}</div>
    <button type="button" data-business-page="${current + 1}" aria-label="Next page" ${current >= totalPages ? "disabled" : ""}><span>Next</span>${icon("chevronRight", 14)}</button>
  </nav>`;
}

function businessListingCtaTemplate() {
  return `<section class="business-listing-cta" aria-labelledby="businessListingCtaTitle">
    <span class="business-cta-orbit orbit-one" aria-hidden="true"></span>
    <span class="business-cta-orbit orbit-two" aria-hidden="true"></span>
    <div class="business-cta-icon" aria-hidden="true">${icon("gauge", 26)}</div>
    <div class="business-cta-copy">
      <span>Join the ${escapeHtml(siteName())} Business Network</span>
      <h2 id="businessListingCtaTitle">Put your business story where the right people can find it.</h2>
      <p>Create a trusted company or founder profile, connect your leadership graph, and manage every detail from one dashboard.</p>
      <div><i>${icon("check", 13)}Discoverable profile</i><i>${icon("check", 13)}Linked founders & companies</i><i>${icon("check", 13)}Private member contacts</i></div>
    </div>
    <button type="button" class="business-cta-button" data-action="list-business-profile">List your profile ${icon("chevronRight", 16)}</button>
  </section>`;
}

function businessNetworkTemplate() {
  const type = state.businessNetwork.type === "founders" ? "person" : "company";
  const profiles = state.businessNetwork.profiles;
  return `
    <main class="business-network-page">
      <section class="business-network-hero">
        <span class="eyebrow">${escapeHtml(siteName())} Business Network</span>
        <h1>Discover the people and companies building what’s next.</h1>
        <p>Explore verified organizations, founding teams, operating milestones, markets, technologies, and member-only contact channels.</p>
        <div class="business-network-search">${icon("search", 20)}<input id="businessNetworkSearch" value="${escapeHtml(state.businessNetwork.q)}" placeholder="Search companies, founders, sectors, or keywords" /><button class="primary-button" data-action="search-business-network">Search</button></div>
        <div class="capsule-toggle" role="tablist" aria-label="Business profile type">
          <button role="tab" aria-selected="${type === "company"}" class="${type === "company" ? "active" : ""}" data-business-type="companies">${icon("gauge", 15)}Companies</button>
          <button role="tab" aria-selected="${type === "person"}" class="${type === "person" ? "active" : ""}" data-business-type="founders">${icon("users", 15)}Founders</button>
        </div>
      </section>
      <section class="business-network-body">
        <div id="businessResults" class="business-results-head"><div><strong>${state.businessNetwork.total}</strong><span>${type === "company" ? "companies" : "founders"} in the network</span></div>${type === "company" ? `<label><span>Industry</span><select id="businessIndustryFilter"><option value="">All industries</option>${state.businessNetwork.industries.map((industry) => `<option value="${escapeHtml(industry)}" ${state.businessNetwork.industry === industry ? "selected" : ""}>${escapeHtml(industry)}</option>`).join("")}</select></label>` : ""}${state.user ? `<button class="secondary-button" data-dashboard-business="${type}">${icon("pen", 15)}Create ${type === "company" ? "company" : "founder"} profile</button>` : `<button class="secondary-button" data-action="list-business-profile">${icon("lock", 15)}Sign in to list a profile</button>`}</div>
        ${state.businessMessage ? `<div class="form-message">${escapeHtml(state.businessMessage)}</div>` : ""}
        <div class="business-card-grid">${state.businessNetwork.loading ? `<div class="empty-state">Loading the business network…</div>` : profiles.length ? profiles.map((profile) => businessNetworkCard(profile, type)).join("") : `<div class="business-empty"><span>${icon("search", 28)}</span><h2>No profiles found</h2><p>Try a broader search or be the first to add a profile in this sector.</p></div>`}</div>
        ${state.businessNetwork.loading ? "" : businessPaginationTemplate()}
        ${businessListingCtaTemplate()}
      </section>
    </main>`;
}

function businessContactPanel(profile) {
  if (!profile.contactLocked) {
    const rows = [
      ["Contact person", [profile.contact_name, profile.contact_role].filter(Boolean).join(" · ")],
      ["Email", profile.contact_email],
      ["Phone", profile.contact_phone],
      ["Address", profile.contact_address],
    ].filter(([, value]) => value);
    return `<div class="business-contact-panel unlocked"><div class="panel-title">${icon("card")}<h2>Direct contact</h2></div>${rows.length ? rows.map(([label, value]) => `<div><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("") : `<div class="empty-state">No direct contact details have been added.</div>`}</div>`;
  }
  return `<div class="business-contact-panel locked"><span>${icon("lock", 24)}</span><h2>Plan-controlled contact details</h2><p>${profile.contactAccess ? "Reveal this profile using your monthly contact allowance." : "Choose a plan that includes business contact reveals."}</p>${state.user && profile.contactAccess ? `<button class="primary-button" data-business-contact-reveal="${escapeHtml(profile.id)}">Reveal contact details</button>` : `<button class="primary-button" data-route="/pricing">View membership plans</button>`}</div>`;
}

function businessClaimActions(profile, type) {
  return `<div class="business-profile-actions">
    ${!profile.claimed ? `<button class="secondary-button" data-business-claim="${profile.id}" data-business-profile-type="${type}" data-business-profile-name="${escapeHtml(type === "company" ? profile.name : profile.full_name)}">${icon("shield", 15)}Claim this profile</button>` : `<span class="claimed-label">${icon("check", 14)}Claimed profile</span>`}
    ${profile.canManage ? `<button class="primary-button" data-business-edit="${profile.id}" data-business-profile-type="${type}">${icon("pen", 15)}Manage profile</button>` : ""}
  </div>`;
}

function businessProfileLinks(profile, company) {
  const links = [
    !company && { label: "Website", url: publicProfileLinkUrl(profile.website) },
    { label: "LinkedIn", url: publicProfileLinkUrl(profile.linkedin_url, "linkedin") },
    { label: "X", url: publicProfileLinkUrl(profile.x_url, "x") },
    company && { label: "Facebook", url: publicProfileLinkUrl(profile.facebook_url, "facebook") },
  ].filter((link) => link?.url);
  if (!links.length) return "";
  const name = company ? profile.name : profile.full_name;
  return `<nav class="business-profile-links" aria-label="${escapeHtml(name)} links">${links.map((link) => `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${icon("link", 14)}${escapeHtml(link.label)}</a>`).join("")}</nav>`;
}

function businessFounderNarrative(profile) {
  const sections = [
    profile.biography && { label: "About", title: "Biography", body: profile.biography },
    profile.founder_story && { label: "Founder story", title: "The journey so far", body: profile.founder_story },
  ].filter(Boolean);
  if (!sections.length) return `<section class="business-story-block"><span>Biography</span><h2>About the founder</h2><p>This founder has not shared their biography yet.</p></section>`;
  return sections.map((section) => `<section class="business-story-block"><span>${section.label}</span><h2>${section.title}</h2><p>${escapeHtml(section.body)}</p></section>`).join("");
}

function businessProfilePageTemplate() {
  if (state.businessProfileLoading) return `<main class="business-profile-page"><div class="empty-state">Loading profile…</div></main>`;
  const profile = state.businessProfile;
  if (!profile) return `<main class="business-profile-page"><div class="business-empty"><h1>Profile unavailable</h1><p>${escapeHtml(state.businessProfileMessage || "This profile may be unpublished or no longer available.")}</p><button class="secondary-button" data-route="/business-network">Return to Business Network</button></div></main>`;
  const company = state.path.startsWith("/companies/");
  const type = company ? "company" : "person";
  const name = company ? profile.name : profile.full_name;
  const links = company ? profile.people || [] : profile.companies || [];
  return `
    <main class="business-profile-page">
      <button class="back-link" data-route="/business-network">${icon("link", 14)}Back to Business Network</button>
      <section class="business-profile-hero">
        ${businessAvatar(profile, type, "large")}
        <div class="business-profile-identity"><div class="business-badges">${company && profile.industry ? `<i>${escapeHtml(profile.industry)}</i>` : `<i>Founder profile</i>`}${profile.verified ? `<i class="verified-badge">${icon("check", 12)}Verified</i>` : ""}</div><h1>${escapeHtml(name)}</h1><p>${escapeHtml(company ? profile.tagline || profile.description : profile.headline || profile.biography)}</p>${businessProfileLinks(profile, company)}${businessClaimActions(profile, type)}</div>
        ${company && profile.website ? `<a class="primary-button" href="${escapeHtml(profile.website)}" target="_blank" rel="noopener noreferrer">Visit website ${icon("link", 14)}</a>` : ""}
      </section>
      <section class="business-profile-layout">
        <div class="business-profile-main">
          ${company ? `
            ${profile.description ? `<section class="business-story-block"><span>About</span><h2>Company overview</h2><p>${escapeHtml(profile.description)}</p></section>` : ""}
            ${(profile.mission || profile.vision) ? `<section class="business-split-story"><article><span>Mission</span><p>${escapeHtml(profile.mission || "Not provided")}</p></article><article><span>Vision</span><p>${escapeHtml(profile.vision || "Not provided")}</p></article></section>` : ""}
          ` : businessFounderNarrative(profile)}
          <section class="business-linked-section"><div class="section-heading"><div><span>${company ? "Leadership" : "Portfolio"}</span><h2>${company ? "Founders & key people" : "Companies built and led"}</h2></div></div><div class="business-linked-grid">${links.length ? links.map((link) => {
            const linked = company ? { ...link, full_name: link.full_name, image_url: link.image_url } : { ...link, name: link.name, logo_url: link.logo_url };
            const linkedType = company ? "person" : "company";
            return `<button data-route="/${company ? "founders" : "companies"}/${link.slug}">${businessAvatar(linked, linkedType)}<span><strong>${escapeHtml(company ? link.full_name : link.name)}</strong><small>${escapeHtml(link.role_title || (company ? link.headline : link.tagline) || "")}</small></span>${icon("link", 15)}</button>`;
          }).join("") : `<div class="empty-state">No linked ${company ? "people" : "companies"} yet.</div>`}</div></section>
          <section class="business-detail-cloud">${(company ? [
            ["Products", profile.products], ["Technologies", profile.technologies], ["Markets", profile.markets], ["Keywords", profile.keywords], ["Milestones", profile.milestones],
          ] : [["Expertise", profile.expertise], ["Education", profile.education], ["Achievements", profile.achievements], ["Languages", profile.languages]]).filter(([, values]) => values?.length).map(([label, values]) => `<div><h3>${label}</h3><p>${values.map((value) => `<span>${escapeHtml(value)}</span>`).join("")}</p></div>`).join("")}</section>
        </div>
        <aside class="business-profile-rail">
          <section class="business-vitals"><div class="panel-title">${icon("gauge")}<h2>Profile details</h2></div>${(company ? [
            ["Founded", profile.founded_on], ["Industry", profile.industry], ["Company type", profile.company_type], ["Business model", profile.business_model], ["Stage", profile.funding_stage], ["Funding", profile.funding_total], ["Team size", profile.employee_range], ["Revenue", profile.revenue_range], ["Headquarters", profile.headquarters || [profile.city, profile.country].filter(Boolean).join(", ")], ["Status", profile.operating_status],
          ] : [["Location", profile.location || [profile.city, profile.country].filter(Boolean).join(", ")], ["Headline", profile.headline], ["Member since", profile.created_at ? new Date(profile.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : ""], ["Verification", profile.verified ? "Verified" : "Unverified"]]).filter(([, value]) => value).map(([label, value]) => `<div><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("")}</section>
          ${businessContactPanel(profile)}
        </aside>
      </section>
      <div class="suggest-change-link">Something outdated? <button data-business-suggest="${profile.id}" data-business-profile-type="${type}" data-business-profile-name="${escapeHtml(name)}">Suggest a change</button></div>
      ${businessListingCtaTemplate()}
    </main>`;
}

function businessLinkedProfilesEditor(type) {
  const links = state.businessForm.links || [];
  const target = type === "company" ? "founder" : "company";
  return `<section class="business-form-section"><div class="business-form-section-head"><div><span>Connected profiles</span><h3>Link ${target === "founder" ? "founders and key people" : "companies"}</h3></div><p>Start typing a name and choose the accurate existing profile.</p></div>
    <label class="business-link-search">${icon("search", 16)}<input id="businessLinkSearch" value="${escapeHtml(state.businessLinkQuery)}" placeholder="Search ${target} profiles by name" autocomplete="off" /></label>
    ${state.businessLinkSuggestions.length ? `<div class="business-link-suggestions">${state.businessLinkSuggestions.map((item) => `<button type="button" data-add-business-link="${item.id}" data-link-name="${escapeHtml(item.name)}" data-link-meta="${escapeHtml(item.meta || "")}"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.meta || target)}</span>${icon("link", 14)}</button>`).join("")}</div>` : ""}
    <div class="business-selected-links">${links.map((link, index) => `<div><span><strong>${escapeHtml(link.name)}</strong><small>${escapeHtml(link.meta || "")}</small></span><label><span>Role</span><input data-business-link-role="${index}" value="${escapeHtml(link.roleTitle || "Founder")}" /></label><label class="check-row"><input type="checkbox" data-business-link-founder="${index}" ${link.isFounder !== false ? "checked" : ""} /><span>Founder</span></label><button type="button" class="icon-button" data-remove-business-link="${index}" aria-label="Remove link">${icon("close", 15)}</button></div>`).join("") || `<div class="empty-state">No profiles linked yet.</div>`}</div>
  </section>`;
}

function businessFormField(key, label, type = "text", placeholder = "") {
  const value = state.businessForm[key] ?? "";
  if (type === "textarea") return `<label class="wide"><span>${label}</span><textarea data-business-field="${key}" placeholder="${escapeHtml(placeholder)}">${escapeHtml(value)}</textarea></label>`;
  return `<label><span>${label}</span><input type="${type}" data-business-field="${key}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" /></label>`;
}

function businessProfileImageEditor(type) {
  const company = type === "company";
  const imageKey = company ? "logo_url" : "image_url";
  const image = state.businessForm[imageKey] || "";
  const name = company ? state.businessForm.name : state.businessForm.full_name;
  return `<div class="business-image-editor">
    <div class="business-image-preview ${company ? "company" : "person"}">
      ${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(company ? `${name || "Company"} logo preview` : `Photo preview for ${name || "founder"}`)}" />` : `<span>${icon(company ? "gauge" : "users", 28)}<small>${company ? "Logo" : "Photo"}</small></span>`}
    </div>
    <div class="business-image-controls">
      <div><strong>${company ? "Company logo" : "Founder profile photo"}</strong><p>${company ? "Use a square logo with a clean background." : "Use a clear, recent square headshot."} JPG, PNG, WebP, or GIF up to 4 MB.</p></div>
      <div class="business-image-actions">
        <label class="secondary-button business-image-upload ${state.businessImageUploading ? "disabled" : ""}">${icon("upload", 15)}${state.businessImageUploading ? "Uploading…" : image ? "Replace image" : "Upload image"}<input id="businessProfileImageFile" type="file" accept="image/png,image/jpeg,image/gif,image/webp" ${state.businessImageUploading ? "disabled" : ""} /></label>
        ${image ? `<button type="button" class="secondary-button" data-action="remove-business-profile-image">${icon("close", 14)}Remove</button>` : ""}
      </div>
      <label class="business-image-url"><span>Or use an image URL</span><input type="url" data-business-field="${imageKey}" value="${escapeHtml(image)}" placeholder="https://example.com/${company ? "logo.png" : "photo.jpg"}" /></label>
    </div>
  </div>`;
}

async function uploadBusinessProfileImage(file) {
  if (!file) return;
  const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
  if (!allowed.has(file.type)) {
    state.businessMessage = "Use a JPG, PNG, WebP, or GIF image.";
    render();
    return;
  }
  if (file.size > 4 * 1024 * 1024) {
    state.businessMessage = "Profile images must be 4 MB or smaller.";
    render();
    return;
  }
  state.businessImageUploading = true;
  state.businessMessage = "Uploading profile image…";
  render();
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("profileType", state.businessEditorType === "company" ? "company" : "founder");
    const payload = await apiRequest("/api/business-network/media", { method: "POST", body: formData });
    const imageKey = state.businessEditorType === "company" ? "logo_url" : "image_url";
    state.businessForm[imageKey] = payload.url;
    state.businessMessage = `${state.businessEditorType === "company" ? "Company logo" : "Founder photo"} uploaded. Submit the profile when you are ready for review.`;
  } catch (error) {
    state.businessMessage = error.message;
  } finally {
    state.businessImageUploading = false;
    render();
  }
}

function businessEditorTemplate(type) {
  const company = type === "company";
  const staffEditor = state.businessEditingAdmin;
  return `<form id="businessProfileForm" class="business-profile-form">
    <div class="business-editor-head"><div><span>${state.businessEditingId ? "Editing" : "New profile"}</span><h2>${state.businessEditingId ? "Update" : "Create"} ${company ? "company" : "founder"} profile</h2><p>Complete profiles are easier to discover and verify.</p></div><button type="button" class="icon-button" data-action="close-business-editor" aria-label="Close editor">${icon("close", 17)}</button></div>
    <section class="business-form-section"><div class="business-form-section-head"><div><span>Identity</span><h3>Core profile</h3></div></div>${businessProfileImageEditor(type)}<div class="business-form-grid">
      ${company ? businessFormField("name", "Company name") + businessFormField("legal_name", "Legal name") + businessFormField("tagline", "One-line pitch") + businessFormField("founded_on", "Foundation date", "date") + businessFormField("industry", "Primary industry") + businessFormField("company_type", "Company type", "text", "Private, public, nonprofit…") : businessFormField("full_name", "Full name") + businessFormField("headline", "Professional headline") + businessFormField("location", "Location")}
      ${businessFormField(company ? "description" : "biography", company ? "Company overview" : "Biography", "textarea")}
      ${businessFormField(company ? "mission" : "founder_story", company ? "Mission" : "Founder story", "textarea")}
      ${company ? businessFormField("vision", "Vision", "textarea") : ""}
    </div></section>
    ${company ? `<section class="business-form-section"><div class="business-form-section-head"><div><span>Business intelligence</span><h3>Scale, stage, and market</h3></div></div><div class="business-form-grid">${businessFormField("business_model", "Business model")}${businessFormField("operating_status", "Operating status")}${businessFormField("funding_stage", "Funding stage")}${businessFormField("funding_total", "Total funding")}${businessFormField("employee_range", "Team size")}${businessFormField("revenue_range", "Revenue range")}${businessFormField("products", "Products (comma separated)")}${businessFormField("technologies", "Technologies")}${businessFormField("markets", "Markets")}${businessFormField("keywords", "Keywords")}${businessFormField("milestones", "Milestones")}</div></section>` : `<section class="business-form-section"><div class="business-form-section-head"><div><span>Background</span><h3>Expertise and achievements</h3></div></div><div class="business-form-grid">${businessFormField("expertise", "Expertise (comma separated)")}${businessFormField("education", "Education")}${businessFormField("achievements", "Achievements")}${businessFormField("languages", "Languages")}</div></section>`}
    <section class="business-form-section"><div class="business-form-section-head"><div><span>Location & links</span><h3>Where to find ${company ? "the business" : "this founder"}</h3></div></div><div class="business-form-grid">${company ? businessFormField("headquarters", "Headquarters") : ""}${businessFormField("city", "City")}${businessFormField("state_region", "State / region")}${businessFormField("country", "Country")}${businessFormField("website", "Website", "url")}${businessFormField("linkedin_url", "LinkedIn URL", "url")}${businessFormField("x_url", "X / Twitter URL", "url")}${company ? businessFormField("facebook_url", "Facebook URL", "url") : ""}</div></section>
    <section class="business-form-section"><div class="business-form-section-head"><div><span>Search & social</span><h3>Profile discovery</h3></div><p>Leave fields blank to use automatic profile metadata.</p></div><div class="business-form-grid">${businessFormField("seo_title", "SEO title")}${businessFormField("meta_description", "Meta description", "textarea")}${businessFormField("canonical_url", "Canonical URL", "url")}${businessFormField("social_title", "Social title")}${businessFormField("social_description", "Social description", "textarea")}${businessFormField("social_image_url", "Social image URL", "url")}</div><label class="toggle-row"><input type="checkbox" data-business-checkbox="robots_index" ${state.businessForm.robots_index !== false ? "checked" : ""} /><span>Allow search engines to index this profile</span></label></section>
    ${businessLinkedProfilesEditor(type)}
    <section class="business-form-section private-section"><div class="business-form-section-head"><div><span>${icon("lock", 14)}Private contact data</span><h3>Subscriber-only contact details</h3></div><p>These fields are never shown to public visitors.</p></div><div class="business-form-grid">${company ? businessFormField("contact_name", "Contact person") + businessFormField("contact_role", "Contact role") : ""}${businessFormField("contact_email", "Contact email", "email")}${businessFormField("contact_phone", "Contact number", "tel")}${company ? businessFormField("contact_address", "Contact address", "textarea") : ""}</div></section>
    <div class="business-form-actions"><span>${escapeHtml(state.businessMessage || (staffEditor ? "You can update this profile later." : "Your profile will stay private until an admin or moderator approves it."))}</span><button type="button" class="secondary-button" data-action="close-business-editor">Cancel</button><button class="primary-button" type="submit" ${state.businessSaving ? "disabled" : ""}>${icon("check", 15)}${state.businessSaving ? (staffEditor ? "Saving…" : "Submitting…") : staffEditor ? `Save ${company ? "company" : "founder"} profile` : "Submit for approval"}</button></div>
  </form>`;
}

async function revealBusinessContact(profileId) {
  if (!state.user) { openLogin(false); return; }
  const collection = state.path.startsWith('/companies/') ? 'companies' : 'founders';
  try {
    const payload = await apiRequest(`/api/${collection}/${encodeURIComponent(profileId)}/contact-reveal`, { method: 'POST', body: '{}' });
    state.businessProfile = { ...state.businessProfile, ...(payload.contact || {}), contactLocked: false, contactUsage: payload.usage || null };
    state.businessProfileMessage = payload.usage?.remaining == null ? 'Contact details unlocked.' : `Contact details unlocked. ${payload.usage.remaining} reveals remain this month.`;
  } catch (error) {
    state.businessProfileMessage = error.message;
  }
  render();
}

async function unlockPaidStory(slug) {
  if (!state.user) { openLogin(false); return; }
  try {
    const payload = await apiRequest(`/api/stories/${encodeURIComponent(slug)}/unlock`, { method: 'POST', body: '{}' });
    state.stories = state.stories.map((story) => story.slug === slug ? { ...story, ...payload.story, accessLocked: false } : story);
    if (payload.translations) state.translations[slug] = payload.translations;
    state.userMessage = payload.usage?.remaining == null ? 'Paid article unlocked.' : `Article unlocked. ${payload.usage.remaining} paid article unlocks remain.`;
  } catch (error) {
    state.userMessage = error.message;
  }
  render();
}

function businessWorkspaceTemplate() {
  if (state.businessEditorType) return businessEditorTemplate(state.businessEditorType);
  const cards = (profiles, type) => profiles.length ? profiles.map((profile) => `<article class="managed-business-card">${businessAvatar(profile, type)}<span><strong>${escapeHtml(type === "company" ? profile.name : profile.full_name)}</strong><small>${escapeHtml((type === "company" ? profile.industry : profile.headline) || "Profile")}</small><i class="status-pill">${escapeHtml(profile.status === "draft" ? "Awaiting review" : profile.status === "rejected" ? "Rejected" : profile.status === "unpublished" ? "Unpublished" : profile.status)}</i></span>${profile.status === "published" ? `<button class="secondary-button" data-route="${businessProfileRoute(profile, type)}">View</button>` : ""}<button class="secondary-button" data-business-edit="${profile.id}" data-business-profile-type="${type}">Edit</button></article>`).join("") : `<div class="empty-state">No ${type === "company" ? "company" : "founder"} profiles under your account yet.</div>`;
  return `<section class="business-workspace-intro"><div><span class="eyebrow">Business Network</span><h2>Build your organization graph</h2><p>Create accurate, linked profiles for your companies, founders, and key people. Contact details remain member-only.</p></div><div><button class="primary-button" data-action="create-company-profile">${icon("gauge", 15)}Add company</button><button class="secondary-button" data-action="create-founder-profile">${icon("users", 15)}Add founder</button></div></section>
    ${state.businessMessage ? `<div class="form-message">${escapeHtml(state.businessMessage)}</div>` : ""}
    <section class="member-two-column"><div class="work-panel"><div class="panel-title">${icon("gauge")}<h2>My companies</h2></div><div class="managed-business-list">${cards(state.myBusinessProfiles.companies, "company")}</div></div><div class="work-panel"><div class="panel-title">${icon("users")}<h2>My founder profiles</h2></div><div class="managed-business-list">${cards(state.myBusinessProfiles.founders, "person")}</div></div></section>`;
}

function businessSubmissionSuccessTemplate() {
  const result = state.businessSubmissionResult || {};
  return `<main class="submission-success-page"><section class="submission-success-card"><span class="submission-success-icon">${icon("check", 30)}</span><span class="eyebrow">Submission received</span><h1>Your ${escapeHtml(result.type === "person" ? "founder" : "company")} profile is ready for review.</h1><p><strong>${escapeHtml(result.name || "Your profile")}</strong> is private for now. It will become available on the Business Network after an admin or moderator reviews and approves it.</p><p>We’ll notify you from the bell in the header when the profile is approved or rejected.</p><div><button class="primary-button" data-route="/dashboard" data-dashboard-section="business">Return to business profiles</button><button class="secondary-button" data-route="/business-network">Browse the Business Network</button></div></section></main>`;
}

function businessOverlayTemplate() {
  const overlay = state.businessOverlay;
  const claim = overlay.type === "claim";
  return `<div class="modal-backdrop" data-action="close-business-overlay"><section class="business-overlay" role="dialog" aria-modal="true" aria-labelledby="businessOverlayTitle" data-stop-propagation><button class="modal-close" data-action="close-business-overlay" aria-label="Close">${icon("close")}</button><span class="eyebrow">${claim ? "Ownership verification" : "Community correction"}</span><h2 id="businessOverlayTitle">${claim ? "Claim" : "Suggest a change to"} ${escapeHtml(overlay.profileName)}</h2><p>${claim ? "Tell the review team how you are connected to this profile. Once approved, you can manage it from your dashboard." : "Share the correction and where possible include the exact replacement information. We’ll email you after review."}</p>
    <form id="${claim ? "businessClaimForm" : "businessSuggestionForm"}" class="business-overlay-form">
      <label><span>Your name</span><input name="name" value="${escapeHtml(state.user?.name || "")}" required /></label><label><span>Email address</span><input name="email" type="email" value="${escapeHtml(state.user?.email || "")}" required /></label>
      ${claim ? `<label><span>Your role</span><input name="role" placeholder="Founder, director, authorized representative…" required /></label><label><span>Proof URL (optional)</span><input name="proofUrl" type="url" placeholder="Company website or professional profile" /></label><label class="wide business-proof-file"><span>Photo, screenshot, or document (optional)</span><input name="proofFile" type="file" accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" /><small>JPG, PNG, WebP, GIF, or PDF · up to 10 MB. Only admins and moderators can open this file.</small></label><label class="wide"><span>Verification details</span><textarea name="evidence" placeholder="Explain how the team can verify your relationship." required minlength="10"></textarea></label>` : `<label class="wide"><span>What should change?</span><textarea name="summary" placeholder="Describe the current information and the accurate replacement." required minlength="10"></textarea></label>`}
      ${overlay.message ? `<div class="form-message wide">${escapeHtml(overlay.message)}</div>` : ""}<button class="primary-button wide" type="submit">${icon("check", 15)}Submit for review</button>
  </form></section></div>`;
}

function businessAdminPaginationTemplate() {
  const pagination = state.businessAdmin.pagination || {};
  const current = Number(pagination.page || 1);
  const totalPages = Number(pagination.totalPages || 1);
  if (totalPages <= 1) return "";
  const pages = totalPages <= 7
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : [1, current > 4 ? "start-ellipsis" : null, current - 1, current, current + 1, current < totalPages - 3 ? "end-ellipsis" : null, totalPages]
      .filter((value, index, values) => value && (typeof value === "string" || (value > 1 && value < totalPages) || value === 1 || value === totalPages) && values.indexOf(value) === index);
  return `<nav class="business-pagination business-admin-pagination" aria-label="Admin business profile pages">
    <button type="button" data-business-admin-page="${current - 1}" aria-label="Previous page" ${current <= 1 ? "disabled" : ""}>${icon("chevronLeft", 14)}<span>Previous</span></button>
    <div>${pages.map((page) => typeof page === "string"
      ? `<span class="business-page-ellipsis" aria-hidden="true">…</span>`
      : `<button type="button" data-business-admin-page="${page}" aria-label="Page ${page}" ${page === current ? `class="active" aria-current="page"` : ""}>${page}</button>`).join("")}</div>
    <button type="button" data-business-admin-page="${current + 1}" aria-label="Next page" ${current >= totalPages ? "disabled" : ""}><span>Next</span>${icon("chevronRight", 14)}</button>
  </nav>`;
}

function businessAdminProfileRow(profile, index, total) {
  const type = profile.profile_type === "company" ? "company" : "person";
  const avatarProfile = type === "company"
    ? { name: profile.display_name, logo_url: profile.profile_image }
    : { full_name: profile.display_name, image_url: profile.profile_image };
  const actionDirection = index >= total - 2 ? "open-up" : "";
  return `<div class="business-admin-profile-row" role="row">
    <div class="business-admin-profile-name" role="cell">${businessAvatar(avatarProfile, type)}<span><strong>${escapeHtml(profile.display_name)}</strong><small>${escapeHtml(profile.meta || (type === "company" ? "Company profile" : "Founder profile"))}</small></span></div>
    <div role="cell" data-label="Type"><span class="business-type-pill ${type}">${icon(type === "company" ? "gauge" : "users", 13)}${type === "company" ? "Company" : "Founder"}</span></div>
    <div role="cell" data-label="Status"><span class="status-pill status-${escapeHtml(profile.status)}">${escapeHtml(profile.status)}</span></div>
    <div role="cell" data-label="Ownership"><span class="business-owner-state">${profile.claimed ? `${icon("check", 13)}Claimed` : "Unclaimed"}</span></div>
    <div role="cell" data-label="Updated"><time datetime="${escapeHtml(profile.updated_at)}">${new Date(profile.updated_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time></div>
    <div class="business-admin-action-cell" role="cell">
      <details class="business-row-action-menu ${actionDirection}">
        <summary aria-label="Actions for ${escapeHtml(profile.display_name)}">${icon("moreVertical", 20)}</summary>
        <div role="menu">
          <button type="button" role="menuitem" data-route="${businessProfileRoute(profile, type)}">${icon("eye", 15)}View profile</button>
          <button type="button" role="menuitem" data-business-edit="${profile.id}" data-business-profile-type="${type}">${icon("pen", 15)}Edit profile</button>
          <button type="button" role="menuitem" data-business-admin-status="${profile.id}" data-business-profile-type="${type}" data-next-status="${profile.status === "published" ? "unpublished" : "published"}>${icon(profile.status === "published" ? "lock" : "eye", 15)}${profile.status === "published" ? "Unpublish" : "Publish"}</button>
          <button type="button" role="menuitem" class="danger-link" data-business-admin-delete="${profile.id}" data-business-profile-type="${type}">${icon("close", 15)}Delete profile</button>
        </div>
      </details>
    </div>
  </div>`;
}

function businessSubmissionRow(profile) {
  const type = profile.profile_type === "company" ? "company" : "person";
  const avatarProfile = type === "company"
    ? { name: profile.display_name, logo_url: profile.profile_image }
    : { full_name: profile.display_name, image_url: profile.profile_image };
  return `<article class="business-submission-card">
    <div class="business-submission-profile">${businessAvatar(avatarProfile, type)}<span><i class="status-pill">Awaiting review</i><strong>${escapeHtml(profile.display_name)}</strong><small>${escapeHtml(profile.meta || (type === "company" ? "Company profile" : "Founder profile"))}</small></span></div>
    <div class="business-submission-meta"><span>${icon(type === "company" ? "gauge" : "users", 14)}${type === "company" ? "Company" : "Founder"}</span><time datetime="${escapeHtml(profile.updated_at)}">Submitted ${new Date(profile.updated_at).toLocaleString("en-IN")}</time></div>
    <div class="business-review-actions"><button class="secondary-button" data-business-submission-review="${profile.id}" data-business-profile-type="${type}" data-review-status="rejected">${icon("close", 14)}Reject</button><button class="primary-button" data-business-submission-review="${profile.id}" data-business-profile-type="${type}" data-review-status="approved">${icon("check", 14)}Approve</button></div>
  </article>`;
}

function adminBusinessNetworkTemplate() {
  if (state.businessEditorType && state.businessEditingAdmin) {
    return adminShellTemplate(
      state.businessEditingId ? "Edit business profile" : "Create business profile",
      "Complete the public profile, private contact record, and linked founder/company relationships.",
      businessEditorTemplate(state.businessEditorType),
      `<button class="secondary-button" data-action="close-business-editor">${icon("close", 15)}Back to profiles</button>`,
    );
  }
  const data = state.businessAdmin;
  const view = state.businessAdminView;
  const profileRows = data.profiles || [];
  const submissions = data.submissions || [];
  const queue = view === "claims" ? data.claims || [] : data.suggestions || [];
  const counts = data.counts || { profiles: 0, submissions: 0, claims: 0, suggestions: 0 };
  const filters = state.businessAdminFilters;
  const content = `<section class="business-admin-tabs"><button class="${view === "profiles" ? "active" : ""}" data-business-admin-view="profiles">Profiles <span>${counts.profiles || 0}</span></button><button class="${view === "submissions" ? "active" : ""}" data-business-admin-view="submissions">New submissions <span>${counts.submissions || 0}</span></button><button class="${view === "claims" ? "active" : ""}" data-business-admin-view="claims">Claims <span>${counts.claims || 0}</span></button><button class="${view === "suggestions" ? "active" : ""}" data-business-admin-view="suggestions">Suggested changes <span>${counts.suggestions || 0}</span></button></section>
    ${state.businessMessage ? `<div class="form-message" role="status">${escapeHtml(state.businessMessage)}</div>` : ""}
    ${["profiles", "submissions"].includes(view) ? `<section class="business-admin-directory" aria-busy="${state.businessAdminLoading}">
      <div class="business-admin-directory-head"><div><span>Profile management</span><h2>Company and founder profiles</h2><p>${Number(data.pagination?.total || 0).toLocaleString("en-IN")} matching profiles · 12 per page</p></div></div>
      <form id="businessAdminSearchForm" class="business-admin-filters">
        <label class="business-admin-search"><span>Search by name</span><div>${icon("search", 16)}<input id="businessAdminSearch" value="${escapeHtml(filters.q)}" placeholder="Search company or founder name" /></div></label>
        <label><span>Profile type</span><select id="businessAdminTypeFilter"><option value="all" ${filters.profileType === "all" ? "selected" : ""}>All profiles</option><option value="company" ${filters.profileType === "company" ? "selected" : ""}>Companies</option><option value="person" ${filters.profileType === "person" ? "selected" : ""}>Founders</option></select></label>
        <label><span>Industry</span><select id="businessAdminIndustryFilter" ${filters.profileType === "person" ? "disabled" : ""}><option value="">All industries</option>${(data.industries || []).map((industry) => `<option value="${escapeHtml(industry)}" ${filters.industry === industry ? "selected" : ""}>${escapeHtml(industry)}</option>`).join("")}</select></label>
        ${view === "profiles" ? `<label><span>Status</span><select id="businessAdminStatusFilter"><option value="">All statuses</option>${["published", "unpublished"].map((status) => `<option value="${status}" ${filters.status === status ? "selected" : ""}>${status[0].toUpperCase() + status.slice(1)}</option>`).join("")}</select></label>` : ""}
        <button class="primary-button" type="submit">${icon("search", 15)}Search</button>
        <button class="secondary-button" type="button" data-action="clear-business-admin-filters">Reset</button>
      </form>
      ${state.businessAdminLoading ? `<div class="business-admin-loading" role="status">Loading business profiles…</div>` : view === "submissions" ? `<div class="business-submission-list">${submissions.map((profile) => businessSubmissionRow(profile)).join("") || `<div class="empty-state">No new profile submissions are waiting for review.</div>`}</div>` : profileRows.length ? `<div class="business-admin-profile-table" role="table" aria-label="Company and founder profiles">
        <div class="business-admin-profile-header" role="row"><span role="columnheader">Profile</span><span role="columnheader">Type</span><span role="columnheader">Status</span><span role="columnheader">Ownership</span><span role="columnheader">Updated</span><span role="columnheader">Actions</span></div>
        ${profileRows.map((profile, index) => businessAdminProfileRow(profile, index, profileRows.length)).join("")}
      </div>` : `<div class="business-admin-no-results"><span>${icon("search", 24)}</span><h3>No matching profiles</h3><p>Try a different name, profile type, industry, or status.</p><button class="secondary-button" data-action="clear-business-admin-filters">Clear filters</button></div>`}
      ${state.businessAdminLoading ? "" : businessAdminPaginationTemplate()}
    </section>` : `<section class="business-review-list">${state.businessAdminLoading ? `<div class="business-admin-loading" role="status">Loading review queue…</div>` : queue.map((item) => `<article><div class="business-review-head"><span><i class="status-pill">${escapeHtml(item.status)}</i><small>${new Date(item.created_at).toLocaleString("en-IN")}</small></span><strong>${escapeHtml(view === "claims" ? item.claimant_name : item.submitter_name)}</strong><a href="mailto:${escapeHtml(view === "claims" ? item.claimant_email : item.submitter_email)}">${escapeHtml(view === "claims" ? item.claimant_email : item.submitter_email)}</a></div><div class="business-review-body"><span>${escapeHtml(item.profile_type)} profile</span><p>${escapeHtml(view === "claims" ? item.evidence || item.claimant_role : item.summary)}</p>${view === "claims" && item.proof_url ? `<a href="${escapeHtml(item.proof_url)}" target="_blank" rel="noopener noreferrer">Open proof link</a>` : ""}</div>${item.status === "pending" ? `<div class="business-review-actions"><button class="secondary-button" data-business-review="${item.id}" data-review-kind="${view}" data-review-status="rejected">${icon("close", 14)}Reject</button><button class="primary-button" data-business-review="${item.id}" data-review-kind="${view}" data-review-status="approved">${icon("check", 14)}Approve${view === "suggestions" ? " suggestion" : ""}</button></div>` : ""}</article>`).join("") || `<div class="empty-state">No ${view === "claims" ? "profile claims" : "suggested changes"} yet.</div>`}</section>`}`;
  return adminShellTemplate("Business network", "Manage profiles, ownership claims, private contact data, and community-suggested corrections.", content, `<div class="member-header-actions"><button class="secondary-button" data-route="/business-network">${icon("eye", 15)}View network</button><button class="secondary-button" data-action="create-founder-profile">${icon("users", 15)}Add founder</button><button class="primary-button" data-action="create-company-profile">${icon("gauge", 15)}Add company</button></div>`);
}

async function saveBusinessProfile() {
  if (state.businessSaving) return;
  const type = state.businessEditorType;
  const listFields = type === "company"
    ? ["industries", "products", "technologies", "markets", "keywords", "milestones"]
    : ["expertise", "education", "achievements", "languages"];
  const payload = { ...state.businessForm };
  listFields.forEach((field) => { payload[field] = businessCleanFrontendList(payload[field]); });
  if (type === "company") {
    payload.people = (payload.links || []).map((item) => ({ personId: item.id, roleTitle: item.roleTitle || "Founder", isFounder: item.isFounder !== false, isCurrent: item.isCurrent !== false }));
  } else {
    payload.companies = (payload.links || []).map((item) => ({ companyId: item.id, roleTitle: item.roleTitle || "Founder", isFounder: item.isFounder !== false, isCurrent: item.isCurrent !== false }));
  }
  delete payload.links;
  state.businessSaving = true;
  state.businessMessage = state.businessEditingAdmin ? "Saving profile…" : "Submitting profile for approval…";
  render();
  try {
    const plural = type === "company" ? "companies" : "founders";
    const path = state.businessEditingId
      ? state.businessEditingAdmin
        ? `/api/admin/business-network/${plural}/${encodeURIComponent(state.businessEditingId)}`
        : `/api/me/${plural}/${encodeURIComponent(state.businessEditingId)}`
      : `/api/me/${plural}`;
    const response = await apiRequest(path, { method: state.businessEditingId ? "PATCH" : "POST", body: JSON.stringify(payload) });
    const returnToAdmin = state.businessEditingAdmin;
    state.businessEditorType = "";
    state.businessEditingId = "";
    state.businessEditingAdmin = false;
    if (returnToAdmin) {
      state.businessMessage = `${type === "company" ? "Company" : "Founder"} profile saved.`;
      await loadBusinessAdmin();
      setRoute("/admin/business-network");
    } else {
      await loadMyBusinessProfiles();
      state.businessSubmissionResult = {
        type,
        name: type === "company" ? response.profile.name : response.profile.full_name,
      };
      state.businessMessage = "";
      setRoute("/business-network/submission-success");
    }
  } catch (error) {
    state.businessMessage = error.message;
    render();
  } finally {
    state.businessSaving = false;
    if (state.businessEditorType) render();
  }
}

function businessCleanFrontendList(value) {
  return Array.isArray(value) ? value : String(value || "").split(/[\n,]+/).map((item) => item.trim()).filter(Boolean);
}

async function submitBusinessOverlay(form, claim) {
  const overlay = state.businessOverlay;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const payload = { ...data, profileType: overlay.profileType, profileId: overlay.profileId };
  overlay.message = "Submitting for review…";
  render();
  try {
    if (claim) {
      formData.set("profileType", overlay.profileType);
      formData.set("profileId", overlay.profileId);
      await apiRequest('/api/business-network/claims', { method: 'POST', body: formData });
    } else {
      await apiRequest('/api/business-network/suggestions', { method: 'POST', body: JSON.stringify(payload) });
    }
    state.businessOverlay = { type: "", profileType: "", profileId: "", profileName: "", message: "" };
    state.businessProfileMessage = claim ? "Your claim is awaiting staff review." : "Thank you. Your suggestion is awaiting review.";
    render();
  } catch (error) {
    state.businessOverlay.message = error.message;
    render();
  }
}

function notFoundTemplate() {
  return `<main class="not-found-page">
    <section class="not-found-card">
      <div class="not-found-art" aria-hidden="true"><span>4</span><div class="missing-page-orbit"><i></i><b>${icon("pen", 30)}</b></div><span>4</span><div class="not-found-river"><i></i><i></i><i></i></div></div>
      <span class="eyebrow">A small editorial detour</span>
      <h1>This page wandered off mid-sentence.</h1>
      <p>It may have been moved, unpublished, or simply decided it needed one more draft. The rest of ${escapeHtml(siteName())} is still flowing normally.</p>
      <button class="primary-button not-found-home" data-route="/">${icon("chevronLeft", 16)}Return to home</button>
      <small>Error 404 · No pages were harmed in the making of this message.</small>
    </section>
  </main>`;
}

function selectedStoryForCurrentRoute() {
  const publicStory = state.stories.find((story) => story.status === "published" && state.path === `/stories/${story.slug}`);
  if (publicStory) return publicStory;
  if (state.user?.role !== "admin" || !state.path.startsWith("/admin/blogs/preview/")) return null;
  const slug = decodeURIComponent(state.path.slice("/admin/blogs/preview/".length));
  return state.stories.find((story) => story.slug === slug) || null;
}

function appTemplate() {
  const selectedStory = selectedStoryForCurrentRoute();
  const selectedCategory = state.categories.find((category) => state.path === `/topics/${category.slug}`);
  const selectedProfile = cleanProfileRouteSlug(state.path) ? profileForSlug(cleanProfileRouteSlug(state.path)) : null;
  const selectedList = state.path.startsWith("/lists/") ? publicCuratedLists().find((list) => list.id === state.path.split("/").pop()) : null;
  const selectedPublication = state.path.startsWith("/publications/") ? state.publications.find((publication) => publication.slug === decodeURIComponent(state.path.split("/").pop() || "")) : null;
  const inviteToken = state.path.startsWith("/publication-invites/") ? decodeURIComponent(state.path.split("/").pop() || "") : "";
  const selectedResource = state.path.startsWith("/resources/") ? state.resources.find((resource) => resource.slug === decodeURIComponent(state.path.split("/").pop() || "")) || state.selectedResource : null;
  if (state.path === "/login" || state.path === "/register") {
    return `<div class="app-shell auth-route-shell">${authPageTemplate()}${cookieConsentTemplate()}</div>`;
  }
  if (state.path.startsWith("/checkout/")) {
    return `<div class="app-shell checkout-route-shell">${checkoutPageTemplate()}${cookieConsentTemplate()}</div>`;
  }
  return `
    <div class="app-shell">
      ${headerTemplate()}
      ${state.routeDataLoading ? `<div class="route-loading-bar" role="status" aria-label="Loading page data"><span></span></div>` : ""}
      ${
        selectedStory
          ? storyPageTemplate(selectedStory)
          : state.path.startsWith("/resources/")
            ? resourceDetailTemplate(selectedResource)
          : state.path === "/resources"
            ? resourcesMarketplaceTemplate()
          : inviteToken
            ? publicationInviteTemplate(inviteToken)
          : selectedProfile
            ? profileTemplate(selectedProfile)
          : selectedList
            ? curatedListTemplate(selectedList)
          : selectedPublication
            ? publicationTemplate(selectedPublication)
          : selectedCategory
            ? homeTemplate(selectedCategory)
          : state.path.startsWith("/companies/") || state.path.startsWith("/founders/")
            ? businessProfilePageTemplate()
          : state.path === "/business-network/submission-success"
            ? businessSubmissionSuccessTemplate()
          : state.path.startsWith("/business-network")
            ? businessNetworkTemplate()
          : state.path === "/notifications"
            ? notificationsPageTemplate()
          : state.path === "/me"
            ? readerProfileTemplate()
          : state.path.startsWith("/search")
            ? searchPageTemplate()
          : state.path === "/privacy-policy"
            ? publicPrivacyPolicyTemplate()
          : state.path.startsWith("/privacy")
            ? privacyCenterTemplate()
          : state.path.startsWith("/security")
            ? securityCenterTemplate()
          : state.path.startsWith("/support")
            ? supportCenterTemplate()
          : state.path.startsWith("/about")
            ? aboutPageTemplate()
          : state.path.startsWith("/contact")
            ? contactPageTemplate()
          : state.path.startsWith("/terms")
            ? termsPageTemplate()
          : state.path.startsWith("/admin")
            ? adminRouteTemplate()
            : state.path.startsWith("/dashboard")
              ? dashboardTemplate()
            : state.path.startsWith("/become-author")
                ? becomeAuthorTemplate()
              : state.path.startsWith("/write")
                ? ["writer", "admin"].includes(state.user?.role) ? writeTemplate() : becomeAuthorTemplate()
                : state.path.startsWith("/pricing")
                  ? pricingTemplate()
                  : state.path === "/"
                    ? homeTemplate()
                    : notFoundTemplate()
      }
      ${footerTemplate()}
      ${state.resourceCheckout ? resourceCheckoutTemplate(state.resourceCheckout) : ""}
      ${state.adminResourceDetail ? adminResourceDetailTemplate(state.adminResourceDetail) : ""}
      ${state.loginOpen ? loginTemplate() : ""}
      ${state.onboardingOpen ? onboardingTemplate() : ""}
      ${state.adminModal.type ? adminModalTemplate() : ""}
      ${state.businessOverlay.type ? businessOverlayTemplate() : ""}
      ${cookieConsentTemplate()}
    </div>
  `;
}

function adminRouteTemplate() {
  const businessModerator = state.path.startsWith("/admin/business-network") && state.user?.role === "moderator";
  if (state.user?.role !== "admin" && !businessModerator) return accessDeniedTemplate("Administrator access is required.");
  if (state.path.startsWith("/admin/business-network")) return adminBusinessNetworkTemplate();
  if (state.path === "/admin/resources/new") { if (state.resourceEditor.id) state.resourceEditor = emptyResourceEditor(); return adminResourceEditorTemplate(); }
  if (state.path.startsWith("/admin/resources/edit/")) return adminResourceEditorTemplate();
  if (state.path.startsWith("/admin/resources")) return adminResourcesTemplate();
  if (state.path === "/admin/blogs/new") {
    if (state.editingBlogId) {
      state.editingBlogId = "";
      state.blogForm = emptyBlogForm();
    }
    return blogEditorPageTemplate();
  }
  if (state.path.startsWith("/admin/blogs/edit/")) {
    const blogId = decodeURIComponent(state.path.split("/").pop() || "");
    const blog = state.stories.find((story) => story.id === blogId);
    if (blog && state.editingBlogId !== blog.id) {
      state.editingBlogId = blog.id;
      state.blogForm = {
        ...blog,
        body: blog.body.join("\n\n"),
        contentHtml: blog.contentHtml || blog.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join(""),
        tagsText: (blog.tags || []).join(", "),
        publication: displayPublicationName(blog.publication || blog.role),
        interactiveBlocks: structuredClone(blog.interactiveBlocks || []),
        seo: { ...defaultPostSeo(blog), ...(blog.seo || {}) },
      };
    }
    return blogEditorPageTemplate();
  }
  if (state.path.startsWith("/admin/blogs/categories")) return adminCategoriesTemplate();
  if (state.path.startsWith("/admin/blogs")) return adminBlogsTemplate();
  if (state.path === "/admin/users/new") return adminCreateUserTemplate();
  if (state.path.startsWith("/admin/users")) return adminUsersTemplate();
  if (state.path === "/admin/pricing/new" || state.path.startsWith("/admin/pricing/edit/")) return adminPlanEditorTemplate();
  if (state.path.startsWith("/admin/pricing")) return adminPricingTemplate();
  if (state.path.startsWith("/admin/settings")) return adminSettingsTemplate();
  if (state.path.startsWith("/admin/seo/audit")) return adminSeoAuditTemplate();
  if (state.path.startsWith("/admin/seo")) return adminSeoTemplate();
  if (state.path.startsWith("/admin/creator")) return creatorStudioTemplate();
  if (state.path.startsWith("/admin/moderation")) return moderationCenterTemplate();
  if (state.path.startsWith("/admin/copyright")) return copyrightCenterTemplate();
  if (state.path.startsWith("/admin/support")) return adminSupportTemplate();
  if (state.path.startsWith("/admin/production")) return productionSuiteTemplate();
  if (state.path.startsWith("/admin/health")) return platformHealthTemplate();
  if (state.path.startsWith("/admin/security")) return adminSecurityTemplate();
  return adminTemplate();
}

function notificationItemsTemplate(limit = 5) {
  const items = state.notifications.slice(0, limit);
  return items.map((item) => `<button class="notification-item ${item.read_at ? "" : "unread"}" data-notification-id="${escapeHtml(item.id)}" data-notification-route="${escapeHtml(item.url || "/dashboard")}"><span class="notification-item-icon">${icon(item.type?.startsWith("business") ? "gauge" : "bell", 16)}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.body || item.type)}</small><time datetime="${escapeHtml(item.created_at)}">${new Date(item.created_at).toLocaleString("en-IN")}</time></span>${item.read_at ? "" : `<i aria-label="Unread notification"></i>`}</button>`).join("") || `<div class="notification-empty">You’re all caught up.</div>`;
}

function emptyResourceEditor() {
  return { id: "", slug: "", name: "", shortDescription: "", description: "", category: "General", type: "file", accessKind: "download", thumbnailUrl: "", previewImagesText: "", tagsText: "", includesText: "", instructions: "", audience: "", version: "1.0", priceType: "free", regularPrice: 0, discountedPrice: "", currency: "INR", externalUrl: "", sampleUrl: "", status: "draft", accessDisabled: false, singleUseLinks: false, downloadLimitPerHour: 20, releaseNotes: "", seoTitle: "", metaDescription: "", canonicalUrl: "", robotsIndex: true, socialTitle: "", socialDescription: "", socialImageUrl: "" };
}

async function loadResources() {
  try {
    const payload = await apiRequest("/api/resources");
    state.resources = payload.resources || [];
    state.resourceCategories = payload.categories || [];
    const slug = state.path.startsWith("/resources/") ? decodeURIComponent(state.path.split("/").filter(Boolean).pop() || "") : "";
    state.selectedResource = slug ? state.resources.find((item) => item.slug === slug) || null : null;
  } catch (error) {
    state.resourceMessage = error.message;
  }
}

async function loadResourceLibrary() {
  if (!state.user) return;
  try {
    const [library, orders] = await Promise.all([apiRequest("/api/me/resources"), apiRequest("/api/me/resource-orders")]);
    state.resourceLibrary = library.resources || [];
    state.resourceOrders = orders.orders || [];
    const owned = new Map(state.resourceLibrary.map((item) => [item.id, item]));
    state.resources = state.resources.map((item) => owned.has(item.id) ? { ...item, ...owned.get(item.id), owned: true } : item);
    if (state.selectedResource && owned.has(state.selectedResource.id)) state.selectedResource = { ...state.selectedResource, ...owned.get(state.selectedResource.id), owned: true };
  } catch (error) {
    state.resourceMessage = error.message;
  }
}

async function loadAdminResources() {
  if (state.user?.role !== "admin") return;
  try {
    const payload = await apiRequest("/api/admin/resources");
    state.adminResources = payload.resources || [];
  } catch (error) {
    state.resourceMessage = error.message;
  }
}

function resourceMoney(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 2 }).format(Number(amount || 0) / 100);
}

function resourcePrimaryLabel(resource) {
  return { download: "Download", view: "View resource", watch: "Watch", copy: "View & copy", open: resource.type === "app" ? "Access app" : "Open resource" }[resource.accessKind] || "Access resource";
}

function filteredResources() {
  const f = state.resourceFilters;
  const q = f.q.trim().toLowerCase();
  const items = state.resources.filter((item) => (!q || `${item.name} ${item.shortDescription} ${item.category} ${item.type} ${(item.tags || []).join(" ")}`.toLowerCase().includes(q)) && (!f.category || item.category === f.category) && (!f.type || item.type === f.type) && (!f.price || item.priceType === f.price));
  return items.sort((a, b) => f.sort === "az" ? a.name.localeCompare(b.name) : f.sort === "price-low" ? a.price - b.price : new Date(b.updatedAt) - new Date(a.updatedAt));
}

function resourceCardTemplate(resource) {
  const price = resource.priceType === "free" ? "Free" : resourceMoney(resource.price, resource.currency);
  return `<article class="resource-card">
    <button class="resource-card-media" data-route="/resources/${escapeHtml(resource.slug)}" aria-label="View ${escapeHtml(resource.name)}">${resource.thumbnailUrl ? `<img src="${escapeHtml(resource.thumbnailUrl)}" alt="" loading="lazy" decoding="async" />` : `<span>${icon(resource.accessKind === "watch" ? "play" : resource.accessKind === "download" ? "upload" : "spark", 30)}</span>`}<i>${escapeHtml(resource.type)}</i></button>
    <div class="resource-card-body"><div class="resource-card-meta"><span>${escapeHtml(resource.category)}</span><b class="${resource.priceType}">${price}</b></div><h2><button data-route="/resources/${escapeHtml(resource.slug)}">${escapeHtml(resource.name)}</button></h2><p>${escapeHtml(resource.shortDescription)}</p><div class="resource-card-foot"><small>Version ${escapeHtml(resource.version)} · Updated ${new Date(resource.updatedAt).toLocaleDateString("en-IN")}</small>${resource.owned ? `<button class="secondary-button" data-resource-access="${resource.id}">${resourcePrimaryLabel(resource)}</button>` : `<button class="primary-button" data-route="/resources/${escapeHtml(resource.slug)}">View details</button>`}</div></div>
  </article>`;
}

function resourcesMarketplaceTemplate() {
  const items = filteredResources();
  const types = [...new Set(state.resources.map((item) => item.type))].sort();
  return `<main class="resources-page"><section class="resources-hero"><span class="eyebrow">Resources Marketplace</span><h1>Practical resources for better work.</h1><p>Discover templates, prompts, guides, tools, and downloadable files. Sign in once to keep every free claim and purchase in your personal library.</p><div class="resources-trust"><span>${icon("lock", 16)}Protected account access</span><span>${icon("check", 16)}Free and paid resources</span><span>${icon("upload", 16)}Latest versions included</span></div></section>
    <section class="resource-filter-bar" aria-label="Resource filters"><label class="resource-search">${icon("search", 17)}<input id="resourceSearch" value="${escapeHtml(state.resourceFilters.q)}" placeholder="Search resources" /></label><label><span class="sr-only">Category</span><select id="resourceCategoryFilter"><option value="">All categories</option>${state.resourceCategories.map((category) => `<option ${state.resourceFilters.category === category ? "selected" : ""}>${escapeHtml(category)}</option>`).join("")}</select></label><label><span class="sr-only">Type</span><select id="resourceTypeFilter"><option value="">All formats</option>${types.map((type) => `<option ${state.resourceFilters.type === type ? "selected" : ""}>${escapeHtml(type)}</option>`).join("")}</select></label><label><span class="sr-only">Price</span><select id="resourcePriceFilter"><option value="">Free & paid</option><option value="free" ${state.resourceFilters.price === "free" ? "selected" : ""}>Free</option><option value="paid" ${state.resourceFilters.price === "paid" ? "selected" : ""}>Paid</option></select></label><label><span class="sr-only">Sort</span><select id="resourceSort"><option value="recent">Recently updated</option><option value="az" ${state.resourceFilters.sort === "az" ? "selected" : ""}>A–Z</option><option value="price-low" ${state.resourceFilters.sort === "price-low" ? "selected" : ""}>Price: low to high</option></select></label></section>
    ${state.resourceMessage ? `<div class="payment-message" role="status">${escapeHtml(state.resourceMessage)}</div>` : ""}<section class="resource-results-head"><div><h2>${items.length} resources</h2><p>Files remain private until your account is authorized.</p></div>${state.user ? `<button class="secondary-button" data-route="/dashboard" data-dashboard-section="resources">${icon("bookmark", 15)}My Resources</button>` : ""}</section><section class="resource-grid">${items.map(resourceCardTemplate).join("") || `<div class="resource-empty"><span>${icon("search", 25)}</span><h2>No resources found</h2><p>Try clearing a filter or using a broader search.</p></div>`}</section></main>`;
}

function resourceDetailTemplate(resource) {
  if (!resource) return `<main class="resources-page"><div class="resource-empty"><h1>Resource unavailable</h1><p>This resource may be unpublished or no longer available.</p><button class="secondary-button" data-route="/resources">Browse resources</button></div></main>`;
  const price = resource.priceType === "free" ? "Free" : resourceMoney(resource.price, resource.currency);
  const discounted = resource.priceType === "paid" && resource.discountedPrice !== null && resource.discountedPrice < resource.regularPrice;
  const ownershipCta = resource.owned ? `<button class="primary-button wide-button" data-resource-access="${resource.id}">${icon(resource.accessKind === "download" ? "upload" : "play", 16)}${resourcePrimaryLabel(resource)}</button><span class="resource-owned-note">${icon("check", 14)}Already in your library</span>` : `<button class="primary-button wide-button" data-resource-acquire="${resource.id}">${resource.priceType === "free" ? "Get free resource" : "Buy now"}</button><small>Login required · Added to My Resources</small>`;
  const cta = `${resource.sampleUrl ? `<a class="secondary-button wide-button resource-sample-button" href="${escapeHtml(resource.sampleUrl)}" target="_blank" rel="noopener noreferrer">${icon("eye", 16)}View demo / sample</a>` : ""}${ownershipCta}`;
  return `<main class="resource-detail-page"><button class="back-link" data-route="/resources">${icon("chevronLeft", 14)}Back to marketplace</button><section class="resource-detail-hero"><div class="resource-detail-gallery">${resource.thumbnailUrl ? `<img class="resource-featured-image" src="${escapeHtml(resource.thumbnailUrl)}" alt="${escapeHtml(resource.name)}" />` : `<div class="resource-featured-placeholder">${icon("spark", 44)}<span>${escapeHtml(resource.type)}</span></div>`}<div class="resource-preview-strip">${(resource.previewImages || []).map((url, index) => `<img src="${escapeHtml(url)}" alt="Preview ${index + 1} of ${escapeHtml(resource.name)}" loading="lazy" />`).join("")}</div></div><div class="resource-detail-copy"><div class="resource-badges"><span>${escapeHtml(resource.category)}</span><span>${escapeHtml(resource.type)}</span><span>v${escapeHtml(resource.version)}</span></div><h1>${escapeHtml(resource.name)}</h1><p class="resource-lead">${escapeHtml(resource.shortDescription)}</p><div class="resource-price"><strong>${price}</strong>${discounted ? `<del>${resourceMoney(resource.regularPrice, resource.currency)}</del><span>Save ${resourceMoney(resource.regularPrice - resource.price, resource.currency)}</span>` : ""}</div><div class="resource-detail-cta">${cta}</div><div class="resource-security-note">${icon("shield", 18)}<span><strong>Protected delivery</strong>Access is checked against your account every time. Permanent file URLs are never exposed.</span></div></div></section><section class="resource-detail-content"><article><h2>About this resource</h2><div class="resource-description">${escapeHtml(resource.description).replaceAll("\n", "<br>")}</div>${resource.audience ? `<h2>Who it is useful for</h2><p>${escapeHtml(resource.audience)}</p>` : ""}${resource.instructions ? `<h2>How to use it</h2><p>${escapeHtml(resource.instructions).replaceAll("\n", "<br>")}</p>` : ""}</article><aside><div class="work-panel"><h2>What’s included</h2><ul>${(resource.includes || []).map((item) => `<li>${icon("check", 14)}${escapeHtml(item)}</li>`).join("") || `<li>${icon("check", 14)}${escapeHtml(resource.type)} resource</li>`}<li>${icon("check", 14)}Access to eligible updates</li><li>${icon("check", 14)}Repeat access from your library</li></ul></div><div class="work-panel resource-facts"><span><b>Format</b>${escapeHtml(resource.type)}</span><span><b>Version</b>${escapeHtml(resource.version)}</span><span><b>Last updated</b>${new Date(resource.updatedAt).toLocaleDateString("en-IN")}</span>${resource.sampleUrl ? `<a href="${escapeHtml(resource.sampleUrl)}" target="_blank" rel="noopener noreferrer">Open sample ${icon("link", 13)}</a>` : ""}</div></aside></section></main>`;
}

function resourceCheckoutTemplate(resource) {
  const gateways = visiblePaymentGateways();
  return `<div class="modal-backdrop"><section class="resource-checkout-modal" role="dialog" aria-modal="true" aria-labelledby="resource-checkout-title"><button class="modal-close" data-action="close-resource-checkout" aria-label="Close">${icon("close", 18)}</button><span class="eyebrow">Secure checkout</span><h2 id="resource-checkout-title">${escapeHtml(resource.name)}</h2><div class="resource-checkout-price"><span>Total</span><strong>${resourceMoney(resource.price, resource.currency)}</strong></div><fieldset><legend>Payment method</legend>${gateways.map((gateway) => `<button class="gateway-choice ${state.gateway === gateway.id ? "active" : ""}" data-resource-gateway="${gateway.id}" ${state.providerStatus.payments[gateway.id] ? "" : "disabled"}><strong>${escapeHtml(gateway.name)}</strong><small>${state.providerStatus.payments[gateway.id] ? "Available" : "Not configured"}</small></button>`).join("")}</fieldset>${state.resourceMessage ? `<div class="payment-message">${escapeHtml(state.resourceMessage)}</div>` : ""}<button class="primary-button wide-button" data-resource-pay="${resource.id}" ${state.resourceBusy ? "disabled" : ""}>${state.resourceBusy ? "Creating secure order…" : `Pay ${resourceMoney(resource.price, resource.currency)}`}</button><small class="resource-checkout-security">${icon("lock", 13)}Access is added only after server-side payment verification.</small></section></div>`;
}

async function acquireResource(resourceId) {
  const resource = state.resources.find((item) => item.id === resourceId) || state.selectedResource;
  if (!resource) return;
  if (!state.user) {
    sessionStorage.setItem("inkriver-resource-return", `/resources/${resource.slug}`);
    state.authMode = "login"; state.loginOpen = true; state.loginMessage = "Sign in or create an account to add this resource to your library."; render(); return;
  }
  if (resource.owned) return accessResource(resource.id);
  if (resource.priceType === "free") {
    state.resourceBusy = true; state.resourceMessage = "Adding this resource to your library…"; render();
    try { const payload = await apiRequest(`/api/resources/${encodeURIComponent(resource.id)}/claim`, { method: "POST", body: "{}" }); state.selectedResource = payload.resource; await loadResources(); await loadResourceLibrary(); state.resourceMessage = "Added to My Resources. You can access it again at any time."; }
    catch (error) { state.resourceMessage = error.message; }
    state.resourceBusy = false; render(); return;
  }
  state.resourceCheckout = resource; state.resourceMessage = ""; render();
}

async function accessResource(resourceId) {
  if (!state.user) return acquireResource(resourceId);
  state.resourceBusy = true; state.resourceMessage = "Authorizing secure access…"; render();
  try { const payload = await apiRequest(`/api/resources/${encodeURIComponent(resourceId)}/access`, { method: "POST", body: "{}" }); window.location.assign(payload.accessUrl); }
  catch (error) { state.resourceMessage = error.message; state.resourceBusy = false; render(); }
}

async function payForResource(resourceId) {
  const resource = state.resources.find((item) => item.id === resourceId) || state.resourceCheckout;
  const gateway = visiblePaymentGateways().find((item) => item.id === state.gateway) || visiblePaymentGateways()[0];
  if (!resource || !gateway) return;
  if (!state.providerStatus.payments[gateway.id]) { state.resourceMessage = `${gateway.name} is not configured.`; render(); return; }
  state.resourceBusy = true; state.resourceMessage = `Creating a secure ${gateway.name} order…`; render();
  try {
    const order = await apiRequest("/api/payments/orders", { method: "POST", body: JSON.stringify({ provider: gateway.id, currency: resource.currency, clientHints: clientLocationHints(), metadata: { kind: "resource", resourceId: resource.id } }) });
    if (gateway.id === "razorpay") {
      await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      new window.Razorpay({ key: order.checkout.key, order_id: order.checkout.orderId, name: siteName(), description: resource.name, prefill: { name: state.user.name, email: state.user.email }, theme: { color: "#176b48" }, handler: async (result) => { try { await apiRequest("/api/payments/razorpay/verify", { method: "POST", body: JSON.stringify({ paymentId: order.paymentId, ...result }) }); state.resourceCheckout = null; await loadResources(); await loadResourceLibrary(); state.dashboardSection = "resources"; state.resourceMessage = "Payment verified. Your resource is ready."; setRoute("/dashboard"); } catch (error) { state.resourceMessage = error.message; render(); } } }).open();
    } else if (gateway.id === "paypal" && order.checkout.approveUrl) window.location.assign(order.checkout.approveUrl);
    else if (gateway.id === "cashfree" && order.checkout.paymentSessionId) { await loadScript("https://sdk.cashfree.com/js/v3/cashfree.js"); await window.Cashfree({ mode: state.gatewaySettings.cashfreeEnvironment === "production" ? "production" : "sandbox" }).checkout({ paymentSessionId: order.checkout.paymentSessionId, redirectTarget: "_self" }); }
    else if (gateway.id === "payu" && order.checkout.action) { const form = document.createElement("form"); form.method = "POST"; form.action = order.checkout.action; Object.entries(order.checkout.fields).forEach(([name, value]) => { const input = document.createElement("input"); input.type = "hidden"; input.name = name; input.value = value; form.appendChild(input); }); document.body.appendChild(form); form.submit(); }
    else throw new Error("The payment provider did not return a usable checkout session.");
  } catch (error) { state.resourceMessage = error.message; state.resourceBusy = false; render(); }
}

function notificationDropdownTemplate() {
  if (!state.notificationOpen || !state.user) return "";
  return `<section class="notification-popover" aria-label="Recent notifications"><div class="notification-popover-head"><div><strong>Notifications</strong><span>${state.unreadNotifications ? `${state.unreadNotifications} unread` : "All caught up"}</span></div>${state.unreadNotifications ? `<button class="text-button" data-action="mark-notifications-read">Mark all read</button>` : ""}</div><div class="notification-popover-list">${notificationItemsTemplate(5)}</div><div class="notification-popover-foot"><button data-route="/notifications">View all notifications</button><button data-action="toggle-push">Enable browser alerts</button></div></section>`;
}

function notificationsPageTemplate() {
  return `<main class="notifications-page"><section class="notifications-page-head"><div><span class="eyebrow">Activity</span><h1>Notifications</h1><p>Profile reviews, account updates, and other important activity in one place.</p></div><button class="secondary-button" data-action="mark-notifications-read" ${state.unreadNotifications ? "" : "disabled"}>Mark all as read</button></section><section class="notifications-list">${notificationItemsTemplate(100)}</section></main>`;
}

function headerTemplate() {
  const links = (state.gatewaySettings.navigationMenus?.header || defaultNavigationMenus.header).map(([label, route]) => [label, route === "/dashboard" && state.user?.role === "admin" ? "/admin" : route]);
  return `
    <header class="site-header">
      <div class="header-inner">
        <button class="brand" data-route="/" aria-label="${escapeHtml(siteName())} home"><span class="brand-mark">${escapeHtml(siteInitials())}</span><span>${escapeHtml(siteName())}</span></button>
        <div class="search-shell">
          <label class="search-box">${icon("search")}<input id="searchInput" value="${escapeHtml(state.query)}" placeholder="Search stories, writers, topics" autocomplete="off" /></label>
          ${state.searchOpen ? searchAutocompleteTemplate() : ""}
        </div>
        <nav class="desktop-nav" aria-label="Primary navigation">
          ${links.map(([label, to]) => `<button class="nav-link ${state.path === to ? "active" : ""}" data-route="${escapeHtml(to)}">${escapeHtml(label)}</button>`).join("")}
        </nav>
        <div class="header-actions">
          <button class="icon-button theme-button" data-action="toggle-theme" aria-label="Switch to ${state.theme === "day" ? "night" : "day"} mode" title="Switch to ${state.theme === "day" ? "night" : "day"} mode">
            ${icon(state.theme === "day" ? "moon" : "sun")}
          </button>
          <div class="notification-shell"><button class="icon-button notification-button" data-action="toggle-notifications" aria-label="Notifications${state.unreadNotifications ? `, ${state.unreadNotifications} unread` : ""}" aria-expanded="${state.notificationOpen}" title="Notifications">${icon("bell")}${state.user && state.unreadNotifications ? `<span class="notification-badge">${state.unreadNotifications > 99 ? "99+" : state.unreadNotifications}</span>` : ""}</button>${notificationDropdownTemplate()}</div>
          <button class="member-pill" ${state.user ? 'data-action="open-account"' : 'data-route="/register"'}>${state.user ? state.user.name.split(" ")[0] : "Join"}</button>
          <button class="menu-button" data-action="toggle-menu" aria-label="${state.mobileOpen ? "Close menu" : "Open menu"}" aria-expanded="${state.mobileOpen ? "true" : "false"}">${icon(state.mobileOpen ? "close" : "menu", 20)}</button>
        </div>
      </div>
      ${state.mobileOpen ? `
        <div class="mobile-menu-scrim" data-action="close-menu" aria-hidden="true"></div>
        <aside class="mobile-panel" aria-label="Mobile navigation">
          <div class="mobile-panel-head">
            <button class="brand compact" data-route="/"><span class="brand-mark">${escapeHtml(siteInitials())}</span><span>${escapeHtml(siteName())}</span></button>
            <button class="close-button" data-action="close-menu" aria-label="Close menu">${icon("close", 18)}</button>
          </div>
          <nav>
            ${links.map(([label, to]) => `<button class="${state.path === to ? "active" : ""}" data-route="${escapeHtml(to)}">${escapeHtml(label)}</button>`).join("")}
          </nav>
          <div class="mobile-panel-actions">
            <button class="primary-button" ${state.user ? 'data-action="open-account"' : 'data-route="/login"'}>${state.user ? `Account: ${state.user.name}` : "Sign in / Join"}</button>
          </div>
        </aside>
      ` : ""}
    </header>
  `;
}

function searchAutocompleteTemplate() {
  const suggestions = searchSuggestions();
  return `
    <div class="search-autocomplete">
      ${
        suggestions.length
          ? suggestions.map((suggestion) => `
            <button data-route="${suggestion.route}">
              <span>${icon(suggestion.type === "Writer" ? "users" : "search", 15)}</span>
              <span><strong>${escapeHtml(suggestion.label)}</strong><small>${escapeHtml(suggestion.type)} · ${escapeHtml(suggestion.meta)}</small></span>
            </button>
          `).join("")
          : `<span class="search-autocomplete-empty">Press Enter to search all content</span>`
      }
      <button class="search-all-result" data-route="/search">${icon("filter", 15)}View all results and filters</button>
    </div>
  `;
}

function accessDeniedTemplate(message) {
  return `<main class="account-center"><section class="access-denied"><span>${icon("lock", 24)}</span><h1>Access restricted</h1><p>${escapeHtml(message)}</p><button class="primary-button" data-route="${state.user ? "/dashboard" : "/"}">${state.user ? "Open my dashboard" : "Return home"}</button></section></main>`;
}

function searchPageTemplate() {
  const results = advancedSearchResults();
  const authors = [...new Set(publishedStories().map((story) => story.author))].sort();
  return `
    <main class="search-page">
      <section class="search-page-heading">
        <div>
          <h1>Search and discover</h1>
          <p>Search the full article library and narrow results by topic, writer, access, reading time, or popularity.</p>
        </div>
        <label class="search-page-input">${icon("search", 19)}<input id="searchPageInput" value="${escapeHtml(state.query)}" placeholder="Search titles, article text, tags, writers..." /></label>
      </section>
      <section class="search-filter-bar">
        <label><span>Topic</span><select data-search-filter="topic"><option value="all">All topics</option>${state.categories.map((category) => `<option value="${escapeHtml(category.name)}" ${state.searchFilters.topic === category.name ? "selected" : ""}>${escapeHtml(category.name)}</option>`).join("")}</select></label>
        <label><span>Writer</span><select data-search-filter="author"><option value="all">All writers</option>${authors.map((author) => `<option value="${escapeHtml(author)}" ${state.searchFilters.author === author ? "selected" : ""}>${escapeHtml(author)}</option>`).join("")}</select></label>
        <label><span>Access</span><select data-search-filter="access">${[["all", "Free and premium"], ["free", "Free only"], ["premium", "Member-only"]].map(([value, label]) => `<option value="${value}" ${state.searchFilters.access === value ? "selected" : ""}>${label}</option>`).join("")}</select></label>
        <label><span>Reading time</span><select data-search-filter="maxMinutes">${[["all", "Any length"], ["5", "5 minutes or less"], ["7", "7 minutes or less"], ["10", "10 minutes or less"]].map(([value, label]) => `<option value="${value}" ${state.searchFilters.maxMinutes === value ? "selected" : ""}>${label}</option>`).join("")}</select></label>
        <label><span>Sort</span><select data-search-filter="sort">${[["relevance", "Most relevant"], ["popular", "Most popular"], ["newest", "Newest"], ["shortest", "Shortest"]].map(([value, label]) => `<option value="${value}" ${state.searchFilters.sort === value ? "selected" : ""}>${label}</option>`).join("")}</select></label>
        <button class="secondary-button" data-action="clear-search-filters">${icon("close", 15)}Clear</button>
      </section>
      <div class="search-results-summary"><strong>${results.length}</strong><span>result${results.length === 1 ? "" : "s"}${state.query ? ` for "${escapeHtml(state.query)}"` : ""}</span><em>${escapeHtml(state.searchStatus || "SQLite full-text search ready")}</em></div>
      <section class="search-results-layout">
        <div class="story-list">
          ${results.length ? results.map((story) => storyCardTemplate(story, false)).join("") : `<div class="empty-state">No stories match these filters. Try a broader topic, longer reading time, or fewer keywords.</div>`}
        </div>
        <aside class="search-discovery-rail">
          <section class="rail-panel">
            <div class="panel-title">${icon("users")}<h2>Writers to follow</h2></div>
            ${Object.entries(publicProfiles()).slice(0, 4).map(([slug, profile]) => `
              <div class="discovery-follow-row">
                <button data-route="/${slug}"><span class="avatar">${profile.name[0]}</span><span><strong>${profile.name}</strong><small>${profile.expertise[0]}</small></span></button>
                <button class="compact-follow ${isFollowing("writers", profile.name) ? "active" : ""}" data-follow-type="writers" data-follow-value="${escapeHtml(profile.name)}">${followLabel("writers", profile.name)}</button>
              </div>
            `).join("")}
          </section>
          <section class="rail-panel">
            <div class="panel-title">${icon("bookmark")}<h2>Curated lists</h2></div>
            ${publicCuratedLists().map((list) => `<button class="discovery-list-row" data-route="/lists/${list.id}"><strong>${escapeHtml(list.name)}</strong><span>${list.slugs.length} stories · ${list.followers.toLocaleString("en-IN")} followers</span></button>`).join("")}
          </section>
        </aside>
      </section>
    </main>
  `;
}

function profileTemplate(profile) {
  const stories = publishedStories().filter((story) => story.author === profile.name);
  const featured = stories.sort((a, b) => b.reads - a.reads)[0];
  const publicLists = publicCuratedLists().filter((list) => list.owner === profile.name || list.owner === profile.publication);
  const followerCount = profile.followers + (isFollowing("writers", profile.name) ? 1 : 0);
  const socialLabels = { x: "X", linkedin: "LinkedIn", instagram: "Instagram", youtube: "YouTube", github: "GitHub" };
  const socialLinks = Object.entries(profile.socialLinks || {}).map(([network, value]) => ({ network, label: socialLabels[network] || network, url: publicProfileLinkUrl(value, network) })).filter((item) => item.url);
  return `
    <main class="profile-page">
      <section class="profile-hero">
        <div class="profile-avatar">${profile.avatarUrl ? `<img src="${escapeHtml(safeImageUrl(profile.avatarUrl))}" alt="" loading="lazy" decoding="async" />` : escapeHtml(profile.name.split(" ").map((part) => part[0]).join("").slice(0, 2))}</div>
        <div class="profile-intro">
          <div class="profile-title-row"><div><h1>${escapeHtml(profile.name)}</h1><span class="profile-badge">${icon("check", 13)}${escapeHtml(profile.badge)}</span></div><button class="primary-button ${isFollowing("writers", profile.name) ? "following" : ""}" data-follow-type="writers" data-follow-value="${escapeHtml(profile.name)}">${followLabel("writers", profile.name)}</button></div>
          <p>${escapeHtml(profile.bio)}</p>
          <div class="profile-meta"><strong>${followerCount.toLocaleString("en-IN")} followers</strong><span>${stories.length} stories</span><span>${escapeHtml(profile.publication)}</span>${profile.location ? `<span>${escapeHtml(profile.location)}</span>` : ""}</div>
          <div class="profile-links">${publicProfileLinkUrl(profile.website) ? `<a href="${escapeHtml(publicProfileLinkUrl(profile.website))}" target="_blank" rel="noopener noreferrer">${icon("link", 14)}Website</a>` : ""}${socialLinks.map((item) => `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${icon("link", 14)}${escapeHtml(item.label)}</a>`).join("")}${!socialLinks.length && profile.social ? `<span>@${escapeHtml(String(profile.social).replace(/^@/, ""))}</span>` : ""}</div>
        </div>
      </section>
      <section class="profile-content-grid">
        <div>
          ${featured ? `<section class="profile-featured"><span>Featured story</span>${storyCardTemplate(featured, false)}</section>` : ""}
          <section class="profile-stories"><div class="section-heading"><h2>Latest stories</h2><span>${stories.length} published</span></div>${stories.map((story) => storyCardTemplate(story, false)).join("") || `<div class="empty-state">No published stories yet.</div>`}</section>
        </div>
        <aside class="profile-sidebar">
          <section class="rail-panel"><div class="panel-title">${icon("spark")}<h2>Expertise</h2></div><div class="profile-expertise">${profile.expertise.map((item) => `<button class="${isFollowing("tags", item) ? "active" : ""}" data-follow-type="tags" data-follow-value="${escapeHtml(item)}">${escapeHtml(item)}${isFollowing("tags", item) ? " · Following" : ""}</button>`).join("")}</div></section>
          <section class="rail-panel"><div class="panel-title">${icon("pen")}<h2>Publication</h2></div><strong>${escapeHtml(profile.publication)}</strong><p>Stories and notes curated by ${escapeHtml(profile.name)}.</p><button class="secondary-button wide-button ${isFollowing("publications", profile.publication) ? "active" : ""}" data-follow-type="publications" data-follow-value="${escapeHtml(profile.publication)}">${followLabel("publications", profile.publication)} publication</button></section>
          ${publicLists.length ? `<section class="rail-panel"><div class="panel-title">${icon("bookmark")}<h2>Public lists</h2></div>${publicLists.map((list) => `<button class="discovery-list-row" data-route="/lists/${list.id}"><strong>${escapeHtml(list.name)}</strong><span>${list.slugs.length} stories</span></button>`).join("")}</section>` : ""}
          <section class="rail-panel"><div class="panel-title">${icon("trend")}<h2>Recent activity</h2></div><div class="profile-activity"><span>Published ${stories[0] ? escapeHtml(stories[0].title) : "a new note"}</span><span>Added stories to ${publicLists[0] ? escapeHtml(publicLists[0].name) : "a public reading list"}</span><span>Followed ${escapeHtml(profile.expertise[0])}</span></div></section>
        </aside>
      </section>
    </main>
  `;
}

function publicationTemplate(publication) {
  const stories = publishedStories().filter((story) => (story.publication || "").toLowerCase() === publication.name.toLowerCase());
  const writers = [...new Set(stories.map((story) => story.author))];
  const followerCount = 1200 + stories.reduce((sum, story) => sum + Math.round(Number(story.reads || 0) / 100), 0) + (isFollowing("publications", publication.name) ? 1 : 0);
  return `
    <main class="profile-page">
      <section class="profile-hero">
        <div class="profile-avatar">${publication.logoUrl ? `<img src="${escapeHtml(safeImageUrl(publication.logoUrl))}" alt="" loading="lazy" decoding="async" />` : escapeHtml(publication.name.split(" ").map((part) => part[0]).join("").slice(0, 2))}</div>
        <div class="profile-intro">
          <div class="profile-title-row"><div><h1>${escapeHtml(publication.name)}</h1><span class="profile-badge">${icon("pen", 13)}Publication</span></div><button class="primary-button ${isFollowing("publications", publication.name) ? "following" : ""}" data-follow-type="publications" data-follow-value="${escapeHtml(publication.name)}">${followLabel("publications", publication.name)}</button></div>
          <p>${escapeHtml(publication.description || "Independent stories and analysis from this publication.")}</p>
          <div class="profile-meta"><strong>${followerCount.toLocaleString("en-IN")} followers</strong><span>${stories.length} stories</span><span>${writers.length} writer${writers.length === 1 ? "" : "s"}</span></div>
        </div>
      </section>
      <section class="profile-content-grid">
        <div>
          <section class="profile-stories"><div class="section-heading"><h2>Latest from ${escapeHtml(publication.name)}</h2><span>${stories.length} published</span></div>${stories.map((story) => storyCardTemplate(story, false)).join("") || `<div class="empty-state">No published stories are assigned to this publication yet.</div>`}</section>
        </div>
        <aside class="profile-sidebar">
          <section class="rail-panel"><div class="panel-title">${icon("users")}<h2>Writers</h2></div>${writers.map((writer) => `<button class="discovery-list-row" data-route="/${slugifyName(writer)}"><strong>${escapeHtml(writer)}</strong><span>${stories.filter((story) => story.author === writer).length} stories</span></button>`).join("") || `<div class="empty-state">Members will appear after stories are published.</div>`}</section>
          <section class="rail-panel"><div class="panel-title">${icon("filter")}<h2>Topics</h2></div><div class="profile-expertise">${[...new Set(stories.map((story) => story.topic))].map((topic) => `<button class="${isFollowing("topics", topic) ? "active" : ""}" data-follow-type="topics" data-follow-value="${escapeHtml(topic)}">${escapeHtml(topic)}</button>`).join("")}</div></section>
        </aside>
      </section>
    </main>
  `;
}

function curatedListTemplate(list) {
  const stories = list.slugs.map((slug) => state.stories.find((story) => story.slug === slug && story.status === "published")).filter(Boolean);
  return `
    <main class="curated-list-page">
      <section class="curated-list-header">
        <div><span>Curated reading list</span><h1>${escapeHtml(list.name)}</h1><p>${escapeHtml(list.description)}</p><div><strong>By ${escapeHtml(list.owner)}</strong><span>${stories.length} stories</span><span>${(list.followers + (isFollowing("lists", list.id) ? 1 : 0)).toLocaleString("en-IN")} followers</span></div></div>
        <button class="primary-button ${isFollowing("lists", list.id) ? "following" : ""}" data-follow-type="lists" data-follow-value="${list.id}">${followLabel("lists", list.id)} list</button>
      </section>
      <section class="curated-list-layout"><div class="story-list">${stories.map((story) => storyCardTemplate(story, true)).join("")}</div><aside class="right-rail">${recommendationRailTemplate()}${trendingTemplate()}</aside></section>
    </main>
  `;
}

function readerProfileTemplate() {
  const name = state.user?.name || "Guest Reader";
  const savedStories = publishedStories().filter((story) => state.saved.has(story.slug));
  const completed = state.readingHistory.filter((entry) => entry.completed);
  return `
    <main class="profile-page">
      <section class="profile-hero reader-profile-hero">
        ${userAvatarTemplate(state.user, "profile-avatar")}
        <div class="profile-intro">
          <div class="profile-title-row"><div><h1>${escapeHtml(name)}</h1><span class="profile-badge">${icon("bookmark", 13)}Reader profile</span></div><button class="secondary-button" data-route="/dashboard">Edit interests</button></div>
          <p>Curious reader following ${state.following.topics.slice(0, 3).map(escapeHtml).join(", ") || `new ideas across ${escapeHtml(siteName())}`}.</p>
          <div class="profile-meta"><strong>${Object.values(state.following).reduce((sum, items) => sum + items.length, 0)} followed</strong><span>${completed.length} completed stories</span><span>${savedStories.length} saved</span></div>
        </div>
      </section>
      <section class="reader-profile-grid">
        <div>
          <section class="profile-stories"><div class="section-heading"><div><h2>Recent reading activity</h2><p>Public highlights from this reader's recent activity.</p></div></div>${state.readingHistory.slice(0, 5).map((entry) => {
            const story = state.stories.find((item) => item.slug === entry.slug);
            return story ? storyCardTemplate(story, false) : "";
          }).join("") || `<div class="empty-state">No public reading activity yet.</div>`}</section>
        </div>
        <aside class="profile-sidebar">
          <section class="rail-panel"><div class="panel-title">${icon("spark")}<h2>Interests</h2></div><div class="profile-expertise">${state.recommendation.selectedInterests.map((interest) => `<span>${escapeHtml(interest)}</span>`).join("") || `<p>No interests selected yet.</p>`}</div></section>
          <section class="rail-panel"><div class="panel-title">${icon("users")}<h2>Following</h2></div><div class="profile-activity">${state.following.writers.slice(0, 4).map((writer) => `<span>Follows ${escapeHtml(writer)}</span>`).join("") || `<span>Not following writers yet</span>`}</div></section>
          <section class="rail-panel"><div class="panel-title">${icon("bookmark")}<h2>Public reading list</h2></div><p>${savedStories.length} saved stories selected for later reading.</p>${savedStories.slice(0, 3).map((story) => `<button class="discovery-list-row" data-route="/stories/${story.slug}"><strong>${escapeHtml(story.title)}</strong><span>${escapeHtml(story.topic)}</span></button>`).join("")}</section>
        </aside>
      </section>
    </main>
  `;
}

function homeTemplate(selectedCategory = null) {
  const activeTopic = selectedCategory?.name || state.activeTopic;
  const matchingStories = filteredStories(activeTopic);
  const perPage = 20;
  const totalPages = Math.max(1, Math.ceil(matchingStories.length / perPage));
  state.homePage = Math.max(1, Math.min(totalPages, state.homePage));
  const pageStories = matchingStories.slice((state.homePage - 1) * perPage, state.homePage * perPage);
  return `
    <main>
      <section class="home-grid">
        <div class="feed-column">
          <div class="feed-topline">
            <div>
              <h1>${selectedCategory ? escapeHtml(selectedCategory.name) : "Ideas worth returning to."}</h1>
              ${selectedCategory?.longDescription ? `<p class="category-intro">${escapeHtml(selectedCategory.longDescription)}</p>` : selectedCategory?.description ? `<p class="category-intro">${escapeHtml(selectedCategory.description)}</p>` : ""}
            </div>
            <button class="primary-button" data-route="/become-author">${icon("pen")}Start writing</button>
          </div>
          <div class="topic-strip" aria-label="Topic filters">
            <button class="topic-chip ${activeTopic === "For you" ? "active" : ""}" data-route="/">For you</button>
            ${state.categories.map((category) => `<button class="topic-chip ${activeTopic === category.name ? "active" : ""}" data-route="/topics/${escapeHtml(category.slug)}">${escapeHtml(category.name)}</button>`).join("")}
          </div>
          ${selectedCategory ? `<div class="category-follow-row"><span>${escapeHtml(selectedCategory.description)}</span><button class="secondary-button ${isFollowing("topics", selectedCategory.name) ? "active" : ""}" data-follow-type="topics" data-follow-value="${escapeHtml(selectedCategory.name)}">${followLabel("topics", selectedCategory.name)} topic</button></div>` : ""}
          ${!selectedCategory ? personalizedFeedStatusTemplate() : ""}
          ${!selectedCategory && continueReadingEntries(3).length ? continueReadingTemplate("feed") : ""}
          ${adTemplate("leaderboard", "Leaderboard ad 728 x 90")}
          <div class="story-list" id="homeStoryResults">
            ${pageStories.map((story, index) => storyCardTemplate(story, activeTopic === "For you", (state.homePage - 1) * perPage + index)).join("") || `<div class="empty-state">No published stories match this view.</div>`}
          </div>
          ${numberedPaginationTemplate(state.homePage, totalPages, "data-home-page", "Article pages")}
        </div>
        <aside class="right-rail" aria-label="Discovery and account widgets">
          ${subscriptionTemplate()}
          ${recommendationRailTemplate()}
          ${trendingTemplate()}
          ${adTemplate("square", "Premium square ad 300 x 250")}
          ${earnPanelTemplate()}
          ${adTemplate("native", "Native sponsored story")}
        </aside>
      </section>
    </main>
  `;
}

function personalizedFeedStatusTemplate() {
  if (state.user && !hasPlanFeature("personalization.recommendations.use")) return planFeatureUpgradeTemplate("Personalized recommendations", "Your current plan uses the standard feed order.");
  const signals = state.recommendation.activity.length;
  const interests = state.recommendation.selectedInterests;
  return `
    <section class="personalized-feed-status">
      <span class="personalized-feed-icon">${icon("spark", 17)}</span>
      <div>
        <strong>${hasPersonalizationSignals() ? "Your feed is personalized" : "Your feed will learn as you read"}</strong>
        <span>${
          interests.length
            ? `Prioritizing ${interests.slice(0, 3).map(escapeHtml).join(", ")}${interests.length > 3 ? ` and ${interests.length - 3} more` : ""}.`
            : signals
              ? `Using ${signals} reading signal${signals === 1 ? "" : "s"} to rank these stories.`
              : "Choose interests or start reading to improve your recommendations."
        }</span>
      </div>
      <button data-route="/dashboard">Tune feed</button>
    </section>
  `;
}

function storyCardTemplate(story, personalized = false, index = 0) {
  const displayStory = translatedStory(story);
  const saved = state.saved.has(story.slug);
  const imageUrl = safeImageUrl(story.imageUrl);
  const liked = state.likedStories.has(story.slug);
  return `
    <article class="story-card">
      <button class="thumbnail ${story.color} ${imageUrl ? "has-image" : ""}" data-route="/stories/${escapeHtml(story.slug)}" aria-label="${escapeHtml(displayStory.title)}">
        ${imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="" loading="lazy" decoding="async" />` : ""}
        <span>${escapeHtml(story.topic)}</span>
      </button>
      <div class="story-body">
        <div class="author-row"><button class="author-link" data-route="/${slugifyName(story.author)}"><span class="avatar">${escapeHtml(story.author[0] || "I")}</span><span>${escapeHtml(story.author)}</span></button><span class="muted">in ${escapeHtml(displayPublicationName(story.publication))}</span></div>
        ${personalized ? `<div class="recommendation-reason">${icon("spark", 13)}<span>${index === 0 ? "Top match: " : ""}${escapeHtml(recommendationReason(story))}</span></div>` : ""}
        <button class="story-title" data-route="/stories/${escapeHtml(story.slug)}">${escapeHtml(displayStory.title)}</button>
        <p>${escapeHtml(displayStory.dek)}</p>
        <div class="story-meta">
          ${story.premium ? `<span class="premium-label">${icon("lock", 13)}Member-only</span>` : ""}
          <span>${escapeHtml(story.readTime)}</span>
          <button class="story-like-button ${liked ? "liked" : ""}" data-clap="${story.slug}" aria-label="${liked ? "Unlike" : "Like"} ${escapeHtml(story.title)}" aria-pressed="${liked}" ${state.likeBusy.has(story.slug) ? "disabled" : ""}>${icon("heart", 15)}${Number(state.claps[story.slug] || 0).toLocaleString("en-IN")}</button>
          <button>${icon("comment", 15)}${story.comments}</button>
          <button data-save="${story.slug}">${icon("bookmark", 15)}${saved ? "In Read Later" : "Read later"}</button>
          ${personalized ? `<button data-not-interested="${story.slug}">${icon("eye", 15)}Show less</button>` : ""}
        </div>
      </div>
    </article>
  `;
}

function continueReadingTemplate(context = "dashboard") {
  const entries = continueReadingEntries(context === "feed" ? 3 : 5);
  if (!entries.length) return "";
  return `
    <section class="continue-reading ${context}">
      <div class="continue-reading-heading"><div class="panel-title">${icon("play", 16)}<h2>Continue reading</h2></div>${context === "feed" ? `<button data-route="/dashboard">View history</button>` : ""}</div>
      <div class="continue-reading-list">
        ${entries.map((entry) => {
          const story = state.stories.find((item) => item.slug === entry.slug);
          if (!story) return "";
          return `
            <button data-resume-story="${story.slug}">
              <span class="continue-reading-art ${story.color}">${escapeHtml(story.topic.slice(0, 2).toUpperCase())}</span>
              <span><strong>${escapeHtml(story.title)}</strong><small>${entry.progress}% read · ${escapeHtml(story.readTime)}</small><i><span style="width:${entry.progress}%"></span></i></span>
            </button>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function recommendationRailTemplate() {
  if (state.user && !hasPlanFeature("personalization.recommendations.use")) return `<section class="rail-panel recommendation-rail">${planFeatureUpgradeTemplate("Personalized recommendations", "Add this feature to receive a feed tuned to your interests.")}</section>`;
  const topInterests = topRecommendationInterests(3).filter((interest) => interest.score > 0);
  return `
    <section class="rail-panel recommendation-rail">
      <div class="panel-title">${icon("spark")}<h2>For you</h2></div>
      <p>${hasPersonalizationSignals() ? "Ranked from your selected interests and reading behavior." : "Your recommendations become more precise as you read, save, and react."}</p>
      <div class="recommendation-rail-topics">
        ${
          topInterests.length
            ? topInterests.map((interest) => `<span><strong>${escapeHtml(interest.name)}</strong><i style="--interest-strength:${Math.max(12, Math.min(100, interest.score * 5))}%"></i></span>`).join("")
            : `<span class="recommendation-empty">No reading profile yet</span>`
        }
      </div>
      <button class="secondary-button wide-button" data-route="/dashboard">Manage interests</button>
    </section>
  `;
}

function subscriptionTemplate() {
  const activeFeatureCount = state.planFeatureCatalog.filter((feature) => hasPlanFeature(feature.key)).length;
  return `
    <section class="rail-panel subscribe-panel">
      <div class="panel-icon">${icon("spark")}</div>
      <h2>${state.isMember ? "Your membership is active" : "Read without limits"}</h2>
      <p>${state.isMember ? `${activeFeatureCount} plan ${activeFeatureCount === 1 ? "feature is" : "features are"} active for your account.` : "Choose a plan whose included features match how you read, connect, or publish."}</p>
      <button class="full-button" data-checkout="${state.plans[0]?.id || ""}">${state.isMember ? "Manage plan" : "Become a member"}</button>
    </section>
  `;
}

function trendingTemplate() {
  return `
    <section class="rail-panel">
      <div class="panel-title">${icon("trend")}<h2>Trending now</h2></div>
      ${publishedStories().slice(0, 3).map((story, index) => `
        <button class="trend-row" data-route="/stories/${story.slug}">
          <span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(story.title)}</strong>
        </button>
      `).join("")}
    </section>
  `;
}

function earnPanelTemplate() {
  return `
    <section class="rail-panel earn-panel">
      <div class="panel-title">${icon("money")}<h2>Write to earn</h2></div>
      <div class="earn-total">${formatINR(42830)}</div>
      <p>Projected partner payout from member read time, engagement, and conversion bonuses this month.</p>
      <div class="mini-bars" aria-label="Monthly earnings chart">${[35, 54, 48, 72, 64, 88].map((height) => `<span style="height:${height}%"></span>`).join("")}</div>
    </section>
  `;
}

function storyPageTemplate(story) {
  const displayStory = translatedStory(story);
  const isAdminPreview = state.path.startsWith("/admin/blogs/preview/");
  const locked = Boolean(story.accessLocked ?? (story.premium && !state.isMember));
  const saved = state.saved.has(story.slug);
  const shares = shareUrls(displayStory);
  const imageUrl = safeImageUrl(story.imageUrl);
  const contentHtml = storyContentHtml(displayStory, locked);
  const history = state.readingHistory.find((entry) => entry.slug === story.slug);
  const liked = state.likedStories.has(story.slug);
  return `
    <main class="article-shell">
      ${isAdminPreview ? `<aside class="article-preview-banner" role="status"><span>${icon("eye", 17)}Previewing ${escapeHtml(story.status)} article</span><button class="secondary-button" data-route="/admin/blogs">Back to blog management</button></aside>` : ""}
      ${state.preferences.focusMode ? `<button class="focus-exit-floating" data-reader-mode="focus" aria-label="Exit focus mode">${icon("close", 16)}<span>Exit focus</span></button>` : ""}
      <article class="article-page">
        <div class="article-progress-track"><span id="articleProgressBar" style="width:${history?.progress || 0}%"></span></div>
        ${readerToolbarTemplate(story, history)}
        ${translationStatusTemplate(story)}
        <details class="reader-toc"><summary>${icon("filter", 14)}Table of contents</summary><nav><a href="#article-start">Introduction</a><a href="#article-body">Article</a>${story.interactiveBlocks?.length ? `<a href="#article-interactive">Interactive tools and questions</a>` : ""}<a href="#comments">Discussion</a></nav></details>
        <button class="back-link" data-route="/">Back to feed</button>
        <button class="article-kicker" id="article-start" data-route="${escapeHtml(topicRoute(story.topic))}">${escapeHtml(story.topic)}</button>
        <h1>${escapeHtml(displayStory.title)}</h1>
        <p class="article-dek">${escapeHtml(displayStory.dek)}</p>
        <div class="article-author-row">
          <button class="article-author" data-route="/${slugifyName(story.author)}"><span class="avatar large">${escapeHtml(story.author[0] || "I")}</span><div><strong>${escapeHtml(story.author)}</strong><span>${escapeHtml(displayPublicationName(story.publication))} · ${escapeHtml(story.readTime)}</span></div></button>
          <div class="article-follow-actions">
            <button class="secondary-button ${isFollowing("writers", story.author) ? "active" : ""}" data-follow-type="writers" data-follow-value="${escapeHtml(story.author)}">${followLabel("writers", story.author)} writer</button>
            <button class="secondary-button ${isFollowing("publications", story.publication) ? "active" : ""}" data-follow-type="publications" data-follow-value="${escapeHtml(story.publication)}">${followLabel("publications", story.publication)} publication</button>
          </div>
        </div>
        <div class="article-visual ${story.color} ${imageUrl ? "has-image" : ""}">
          ${imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="" loading="eager" decoding="async" fetchpriority="high" />` : ""}
          <span>${escapeHtml(story.topic)}</span>
        </div>
        <div class="article-actions">
          <button class="story-like-button ${liked ? "liked" : ""}" data-clap="${story.slug}" aria-label="${liked ? "Unlike" : "Like"} ${escapeHtml(story.title)}" aria-pressed="${liked}" ${state.likeBusy.has(story.slug) ? "disabled" : ""}>${icon("heart")}${Number(state.claps[story.slug] || 0).toLocaleString("en-IN")}</button>
          <button>${icon("comment")}${story.comments}</button>
          <button data-save="${story.slug}">${icon("bookmark")}${saved ? "In Read Later" : "Read later"}</button>
          <button data-not-interested="${story.slug}">${icon("eye")}Show less like this</button>
          <button data-recommendation-panel="${story.slug}">${icon("spark")}Why this?</button>
        </div>
        ${state.recommendationPanel === story.slug ? recommendationTransparencyTemplate(story) : ""}
        ${shareTemplate(displayStory, shares)}
        ${articleInsightTemplate(displayStory)}
        <div class="article-content ${locked ? "faded" : ""}" id="article-body">
          ${contentHtml}
        </div>
        ${!locked ? interactiveBlocksTemplate(story) : ""}
        <div class="article-tags">
          ${(story.tags || []).map((tag) => `<button class="${isFollowing("tags", tag) ? "active" : ""}" data-follow-type="tags" data-follow-value="${escapeHtml(tag)}">#${escapeHtml(tag)}${isFollowing("tags", tag) ? " · Following" : ""}</button>`).join("")}
        </div>
        ${locked ? `
          <section class="paywall-card">
            ${icon("lock", 22)}
            <h2>Continue reading with membership</h2>
            <p>This story is behind the member paywall. Subscribe to unlock the full library and support writers.</p>
            <div class="paywall-actions">
              ${state.user ? `<button class="primary-button" data-story-unlock="${escapeHtml(story.slug)}">Use plan access</button>` : `<button class="primary-button" data-checkout="${state.plans[0]?.id || ""}" data-billing-period="month">Unlock from ${formatMoneyFromINR(normalizePlanPricing(state.plans[0] || defaultPlans[0]).prices.month)}/month</button>`}
              <button class="secondary-button">Use friend link</button>
            </div>
          </section>
        ` : ""}
        ${!locked && state.creatorTools.tipsEnabled && featureEnabled("tips") ? writerTipTemplate(story) : ""}
        ${featureEnabled("comments") ? commentsTemplate(story) : featureDisabledMessage("Comments")}
        ${articleRecommendationsTemplate(story)}
      </article>
    </main>
  `;
}

function readerToolbarTemplate(story, history) {
  const minutes = Math.max(1, Math.ceil((100 - (history?.progress || 0)) / 100 * Number.parseInt(story.readTime, 10)));
  return `<div class="reader-toolbar">
    <button class="${state.preferences.focusMode ? "active exit-focus" : ""}" data-reader-mode="focus" title="${state.preferences.focusMode ? "Exit focus mode" : "Enter focus mode"}" aria-label="${state.preferences.focusMode ? "Exit focus mode" : "Enter focus mode"}">${icon(state.preferences.focusMode ? "close" : "eye", 15)}<span>${state.preferences.focusMode ? "Exit focus" : "Focus"}</span></button>
    <div class="segmented-control compact"><button class="${state.preferences.fontFamily === "serif" ? "active" : ""}" data-reader-font="serif">Serif</button><button class="${state.preferences.fontFamily === "sans" ? "active" : ""}" data-reader-font="sans">Sans</button></div>
    <button data-reader-scale="-10" title="Decrease text">A−</button><button data-reader-scale="10" title="Increase text">A+</button>
    ${hasPlanFeature("experience.audio_listening") ? `<button data-action="toggle-speech">${icon(state.speechActive ? "pause" : "play", 15)}<span>${state.speechActive ? "Pause" : "Listen"}</span></button>` : `<button data-route="/pricing" title="Available with selected membership plans">${icon("lock", 15)}<span>Listen</span></button>`}
    <span class="remaining-time">${minutes} min remaining</span>
    <select data-locale aria-label="Article language" ${state.translationBusy || !hasPlanFeature("content.translations.use") ? "disabled title=\"Translations are not included in your current plan\"" : ""}>${readerLanguageOptions().map((item) => `<option value="${escapeHtml(item.locale)}" ${state.preferences.locale === item.locale ? "selected" : ""}>${escapeHtml(item.language)}</option>`).join("")}</select>
  </div>`;
}

function articleInsightTemplate(story) {
  if (!hasPlanFeature("content.ai_insights.use")) return planFeatureUpgradeTemplate("AI article insights", "This plan does not include generated overviews and key concepts.");
  const insight = state.articleInsights[story.slug];
  const message = state.articleInsightMessages[story.slug];
  if (!insight) return `<details class="article-insights" open><summary>${icon("spark", 16)}Article overview and key concepts</summary><p>${escapeHtml(message || "Preparing a concise overview…")}</p>${message ? `<button class="secondary-button" data-insight-retry="${escapeHtml(story.slug)}">Retry overview</button>` : ""}</details>`;
  return `<details class="article-insights" open><summary>${icon("spark", 16)}Article overview and key concepts</summary><p>${escapeHtml(insight.overview)}</p>${insight.keyConcepts?.length ? `<div><span>Key concepts: ${insight.keyConcepts.map(escapeHtml).join(", ")}</span></div>` : ""}</details>`;
}

async function loadArticleInsight(story) {
  if (!story || !hasPlanFeature("content.ai_insights.use") || state.articleInsights[story.slug] || state.articleInsightBusy.has(story.slug) || state.articleInsightAttempted.has(story.slug)) return;
  state.articleInsightBusy.add(story.slug);
  state.articleInsightAttempted.add(story.slug);
  state.articleInsightMessages[story.slug] = "";
  render();
  try {
    let payload = await apiRequest(`/api/stories/${encodeURIComponent(story.slug)}/insight`, { method: "POST", body: "{}" });
    for (let attempt = 0; !payload.insight && attempt < 12; attempt++) {
      await new Promise((resolve) => window.setTimeout(resolve, 1500));
      payload = await apiRequest(`/api/stories/${encodeURIComponent(story.slug)}/insight`);
    }
    if (!payload.insight) throw new Error("The overview is still being prepared. Please retry shortly.");
    state.articleInsights[story.slug] = payload.insight;
    state.articleInsightMessages[story.slug] = "";
  } catch (error) {
    state.articleInsightMessages[story.slug] = error.message;
  } finally {
    state.articleInsightBusy.delete(story.slug);
    render();
  }
}

function recommendationTransparencyTemplate(story) {
  const server = state.serverRecommendationMap[story.slug];
  const factors = server?.factors?.length
    ? server.factors.map((factor) => `<span><strong>${escapeHtml(factor.label)}</strong>${escapeHtml(factor.kind)} · ${Number(factor.weight || 0).toFixed(1)}</span>`).join("")
    : `<span><strong>${story.topic}</strong>Selected interest</span><span><strong>${story.author}</strong>${isFollowing("writers", story.author) ? "Followed writer" : "Related writer"}</span><span><strong>${story.publication}</strong>${isFollowing("publications", story.publication) ? "Followed publication" : "Relevant publication"}</span>`;
  return `<section class="recommendation-explainer"><header><div><h2>Why you are seeing this</h2><p>${escapeHtml(recommendationReason(story))}. ${server ? `Server model v${server.modelVersion} last scored this story at ${Number(server.score || 0).toFixed(1)}.` : "Your feed also considers reading completion, saves, follows, and recent activity."}</p></div><button data-recommendation-panel="${story.slug}">${icon("close", 15)}</button></header><div class="recommendation-factors">${factors}</div><div class="recommendation-controls"><button data-action-story="more" data-story-slug="${story.slug}">${icon("heart",14)}More like this</button><button data-action-story="less" data-story-slug="${story.slug}">${icon("eye",14)}Less like this</button><button data-action-story="hide-topic" data-story-slug="${story.slug}">Hide ${story.topic}</button><button data-action-story="unfollow-author" data-story-slug="${story.slug}">Unfollow ${story.author}</button><button data-action="reset-recommendations">Reset recommendations</button></div></section>`;
}

function writerTipTemplate(story) {
  return `<section class="writer-tip"><div><span>${icon("money", 19)}</span><div><h2>Support ${escapeHtml(story.author)}</h2><p>Send a one-time tip. ${state.creatorTools.tipCommission}% supports platform operations; the rest is included in the writer's next payout.</p></div></div><div class="tip-amounts">${[100,200,500,1000].map((amount) => `<button class="${state.tipAmount === amount ? "active" : ""}" data-tip-amount="${amount}">${formatINR(amount)}</button>`).join("")}</div><button class="primary-button" data-tip-story="${story.slug}">Tip with ${visiblePaymentGateways().find((gateway) => gateway.id === state.gateway)?.name || visiblePaymentGateways()[0]?.name || "Razorpay"}</button>${state.tipMessage && state.tipStory === story.slug ? `<span>${escapeHtml(state.tipMessage)}</span>` : ""}</section>`;
}

function interactiveBlocksTemplate(story) {
  if (!story.interactiveBlocks?.length) return "";
  if (!hasPlanFeature("content.interactive.use")) return `<section id="article-interactive">${planFeatureUpgradeTemplate("Interactive story content", "Upgrade to answer polls, surveys, and quizzes.")}</section>`;
  return `
    <section class="interactive-blocks" id="article-interactive">
      ${story.interactiveBlocks.map((block) => interactiveBlockTemplate(story, block)).join("")}
    </section>
  `;
}

// Parse a small arithmetic grammar; never evaluate author-provided JavaScript.
function calculateArticleFormula(formula, values) {
  const tokens = String(formula).match(/[a-zA-Z_][a-zA-Z0-9_]*|(?:\d+(?:\.\d*)?|\.\d+)|[()+*/-]|\S/g) || [];
  if (tokens.length > 500) throw new Error("Formula too long");
  let index = 0;
  function atom() {
    const token = tokens[index++];
    if (token === "+") return atom();
    if (token === "-") return -atom();
    if (token === "(") {
      const result = expression();
      if (tokens[index++] !== ")") throw new Error("Missing parenthesis");
      return result;
    }
    if (Object.hasOwn(values, token)) return values[token];
    if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token || "")) throw new Error("Invalid formula");
    return Number(token);
  }
  function product() {
    let value = atom();
    while (["*", "/"].includes(tokens[index])) {
      const operator = tokens[index++];
      const right = atom();
      value = operator === "*" ? value * right : value / right;
    }
    return value;
  }
  function expression() {
    let value = product();
    while (["+", "-"].includes(tokens[index])) {
      const operator = tokens[index++];
      const right = product();
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  }
  const value = expression();
  if (index !== tokens.length || !Number.isFinite(value)) throw new Error("Result unavailable");
  return value;
}

function updateArticleCalculator(card, block) {
  const values = Object.create(null);
  let valid = true;
  card.querySelectorAll("[data-calculator-input]").forEach((input) => {
    if (input.value.trim() === "" || !input.checkValidity()) valid = false;
    values[input.dataset.calculatorInput] = Number(input.value);
  });
  card.querySelectorAll("[data-calculator-output]").forEach((output, index) => {
    const config = block.outputs[index];
    try {
      if (!valid) throw new Error("Enter valid inputs");
      const value = calculateArticleFormula(config.formula, values);
      output.textContent = `${config.prefix || ""}${value.toLocaleString(undefined, {minimumFractionDigits: config.decimals ?? 2, maximumFractionDigits: config.decimals ?? 2})}${config.suffix || ""}`;
    } catch { output.textContent = "Enter valid inputs for a finite result"; }
  });
}

function articleCalculatorTemplate(story, block) {
  return `<section class="interactive-card article-calculator" data-calculator-story="${escapeHtml(story.slug)}" data-calculator-block="${escapeHtml(block.id)}">
    <div class="interactive-card-heading"><span>${block.type === "dashboard" ? "Interactive dashboard" : "Calculator"}</span><small>Adjust inputs to explore</small></div>
    <h2>${escapeHtml(block.question)}</h2>
    <div class="calculator-inputs">${(block.inputs || []).map((input) => `<label><span>${escapeHtml(input.label)}</span><input type="number" data-calculator-input="${escapeHtml(input.key)}" value="${Number(input.default)}" min="${Number(input.min)}" max="${Number(input.max)}" step="${Number(input.step)}" /></label>`).join("")}</div>
    <div class="calculator-results" aria-live="polite">${(block.outputs || []).map((output) => `<div><span>${escapeHtml(output.label)}</span><output data-calculator-output></output></div>`).join("")}</div>
  </section>`;
}

function interactiveBlockTemplate(story, block) {
  if (["calculator", "dashboard"].includes(block.type)) return articleCalculatorTemplate(story, block);
  const responseKey = `${story.slug}:${block.id}`;
  const response = state.pollResponses[responseKey];
  const votes = block.options.map((_, index) => 18 + ((story.slug.length * (index + 3) + block.id.length) % 37) + (response?.selected?.includes(index) ? 1 : 0));
  const total = votes.reduce((sum, value) => sum + value, 0);
  const answered = Boolean(response?.submitted);
  return `
    <section class="interactive-card ${block.type}">
      <div class="interactive-card-heading"><span>${block.type === "quiz" ? "Knowledge check" : block.type === "survey" ? "Reader survey" : "Reader poll"}</span><small>${answered ? "Response saved" : block.multiple ? "Select all that apply" : "Choose one answer"}</small></div>
      <h2>${escapeHtml(block.question)}</h2>
      <div class="interactive-options">
        ${block.options.map((option, index) => {
          const selected = response?.selected?.includes(index);
          const correct = block.type === "quiz" && answered && index === block.correctIndex;
          const incorrect = block.type === "quiz" && answered && selected && index !== block.correctIndex;
          return `
            <button class="${selected ? "selected" : ""} ${correct ? "correct" : ""} ${incorrect ? "incorrect" : ""}" data-interactive-story="${story.slug}" data-interactive-id="${block.id}" data-interactive-option="${index}" data-interactive-multiple="${block.multiple ? "true" : "false"}">
              <span>${block.type === "survey" && block.multiple ? (selected ? icon("check", 14) : "") : String.fromCharCode(65 + index)}</span>
              <strong>${escapeHtml(option)}</strong>
              ${answered && block.type !== "quiz" ? `<i><span style="width:${Math.round((votes[index] / total) * 100)}%"></span></i><em>${Math.round((votes[index] / total) * 100)}%</em>` : ""}
            </button>
          `;
        }).join("")}
      </div>
      ${answered && block.type === "quiz" ? `<div class="quiz-result ${response.selected.includes(block.correctIndex) ? "correct" : "incorrect"}"><strong>${response.selected.includes(block.correctIndex) ? "Correct" : "Not quite"}</strong><span>${escapeHtml(block.explanation || "Review the article and try again.")}</span></div>` : ""}
      ${block.multiple && !answered ? `<button class="primary-button" data-submit-interactive="${story.slug}:${block.id}">Submit response</button>` : ""}
      ${answered ? `<button class="text-button" data-reset-interactive="${story.slug}:${block.id}">Change response</button>` : ""}
    </section>
  `;
}

function commentsTemplate(story) {
  if (!featureEnabled("comments")) return featureDisabledMessage("Comments");
  const comments = storyComments(story.slug);
  const roots = comments.filter((comment) => !comment.parentId);
  return `
    <section class="comments-section" id="comments">
      <div class="comments-heading"><div><h2>Discussion</h2><span>${comments.length} response${comments.length === 1 ? "" : "s"}</span></div><label>Sort<select id="commentSort"><option value="top" ${state.commentSort === "top" ? "selected" : ""}>Top</option><option value="newest" ${state.commentSort === "newest" ? "selected" : ""}>Newest</option></select></label></div>
      ${hasPlanFeature("community.comments.write") ? `<div class="comment-composer">
        <span class="avatar">${escapeHtml(currentCommentAuthor()[0])}</span>
        <div>
          ${state.commentReplyTo ? `<span class="comment-context">Replying to ${escapeHtml(comments.find((comment) => comment.id === state.commentReplyTo)?.author || "reader")} <button data-action="cancel-comment">Cancel</button></span>` : ""}
          ${state.commentEditId ? `<span class="comment-context">Editing your response <button data-action="cancel-comment">Cancel</button></span>` : ""}
          <textarea id="commentDraft" placeholder="Add to the discussion. Use @name to mention someone.">${escapeHtml(state.commentDraft)}</textarea>
          <div><small>Be specific, constructive, and kind.</small><button class="primary-button" data-comment-submit="${story.slug}">${state.commentEditId ? "Save edit" : state.commentReplyTo ? "Post reply" : "Post response"}</button></div>
        </div>
      </div>` : planFeatureUpgradeTemplate("Join the discussion", "Reading comments is open; posting and reacting require an included plan feature.")}
      <div class="comment-list">
        ${roots.length ? roots.map((comment) => commentThreadTemplate(story.slug, comment, comments)).join("") : `<div class="empty-state">Start the discussion with a thoughtful response.</div>`}
      </div>
    </section>
  `;
}

function commentThreadTemplate(storySlug, comment, comments) {
  const replies = comments.filter((item) => item.parentId === comment.id);
  const ownComment = comment.author === currentCommentAuthor();
  const canModerate = ["moderator", "admin"].includes(state.role);
  const liked = comment.likedBy?.includes(state.user?.email || "guest");
  return `
    <article class="comment-thread ${comment.pinned ? "pinned" : ""} ${comment.reported ? "reported" : ""}">
      <div class="comment-main">
        <span class="avatar">${escapeHtml(comment.author[0])}</span>
        <div>
          <div class="comment-author-line"><strong>${escapeHtml(comment.author)}</strong>${comment.writerReply ? `<span>Writer</span>` : ""}${comment.pinned ? `<span>${icon("bookmark", 12)}Pinned</span>` : ""}<small>${new Date(comment.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}${comment.editedAt ? " · Edited" : ""}</small></div>
          <p>${escapeHtml(comment.text).replace(/(@[\w ]+)/g, "<mark>$1</mark>")}</p>
          ${hasPlanFeature("community.comments.write") ? `<div class="comment-actions">
            <button class="${liked ? "active" : ""}" data-comment-like="${storySlug}:${comment.id}">${icon("heart", 14)}${comment.likes}</button>
            <button data-comment-reply="${comment.id}">${icon("comment", 14)}Reply</button>
            ${ownComment ? `<button data-comment-edit="${storySlug}:${comment.id}">${icon("pen", 14)}Edit</button>` : ""}
            <button data-comment-report="${storySlug}:${comment.id}">${icon("shield", 14)}${comment.reported ? "Reported" : "Report"}</button>
            ${canModerate ? `<button data-comment-pin="${storySlug}:${comment.id}">${icon("bookmark", 14)}${comment.pinned ? "Unpin" : "Pin"}</button><button class="danger-text" data-comment-delete="${storySlug}:${comment.id}">Delete</button>` : ""}
          </div>` : `<small class="comment-read-only">Read-only on your current plan</small>`}
        </div>
      </div>
      ${replies.length ? `<div class="comment-replies">${replies.map((reply) => commentThreadTemplate(storySlug, reply, comments)).join("")}</div>` : ""}
    </article>
  `;
}

function articleRecommendationsTemplate(story) {
  return `
    <section class="article-recommendations">
      <div class="article-recommendations-heading">
        <div>
          <h2>Continue with your interests</h2>
          <p>Selected from your reading profile and this story.</p>
        </div>
        <button data-route="/dashboard">Tune recommendations</button>
      </div>
      <div class="article-recommendation-list">
        ${relatedStories(story).map((candidate) => `
          <button class="article-recommendation" data-route="/stories/${candidate.slug}">
            <span class="dot ${candidate.color}"></span>
            <span>
              <small>${escapeHtml(recommendationReason(candidate))}</small>
              <strong>${escapeHtml(candidate.title)}</strong>
              <em>${escapeHtml(candidate.topic)} - ${escapeHtml(candidate.readTime)}</em>
            </span>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function shareTemplate(story, shares) {
  return `
    <section class="share-panel" aria-label="Share this story">
      <div class="panel-title">${icon("share")}<h2>Share this story</h2></div>
      <div class="share-actions">
        <a class="share-button facebook" href="${shares.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" data-share-signal="${story.slug}"><span>f</span>Facebook</a>
        <a class="share-button linkedin" href="${shares.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" data-share-signal="${story.slug}"><span>in</span>LinkedIn</a>
        <a class="share-button whatsapp" href="${shares.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" data-share-signal="${story.slug}"><span>WA</span>WhatsApp</a>
        <a class="share-button more-share" href="${shares.x}" target="_blank" rel="noopener noreferrer" aria-label="Share on X" data-share-signal="${story.slug}"><span>X</span>More</a>
        <a class="share-button email-share" href="${shares.mail}" aria-label="Share by email" data-share-signal="${story.slug}"><span>@</span>Email</a>
        <button class="share-button copy-link ${state.copiedShare === story.slug ? "copied" : ""}" data-copy-link="${story.slug}" data-copy-url="${storyUrl(story)}">${icon("link", 15)}${state.copiedShare === story.slug ? "Copied" : "Copy link"}</button>
        <button class="share-button native-share" data-native-share="${story.slug}" data-share-url="${storyUrl(story)}" data-share-title="${story.title}" data-share-text="${story.dek}">${icon("share", 15)}Share</button>
      </div>
    </section>
  `;
}

function pricingPlanCapability(plan, feature) {
  const fallback = defaultPlans.find((candidate) => candidate.id === plan.id)?.capabilities?.[feature.key];
  const capability = plan.capabilities?.[feature.key] || fallback || {};
  const included = configuredPlanFeatureKeys(plan).includes(feature.key);
  if (!included || capability.mode === "denied") return { included: false, label: "Not included" };
  if (feature.valueType === "quota") {
    if (capability.mode === "unlimited") return { included: true, label: "Unlimited" };
    const period = capability.period === "month" ? "month" : "billing cycle";
    return { included: true, label: `${Number(capability.limit || 0).toLocaleString("en-IN")} / ${period}` };
  }
  if (feature.valueType === "scope") {
    const kind = capability.scope?.kind;
    return { included: true, label: kind === "all_published" ? "All resources" : kind === "all_eligible" ? "All eligible" : "Selected resources" };
  }
  return { included: true, label: "Included" };
}

function pricingPlanSavings(plan) {
  const prices = normalizePlanPricing(plan).prices;
  const saving = Math.max(0, prices.month * 12 - prices.year);
  return { saving, percent: prices.month ? Math.round(saving / (prices.month * 12) * 100) : 0 };
}

function pricingTemplate() {
  const billingPeriod = state.pricingBillingPeriod === "month" ? "month" : "year";
  const categoryIcons = { Reading: "eye", Community: "users", Personalization: "spark", "Business network": "trend", Resources: "bookmark", "Creator tools": "pen", Support: "shield" };
  const groupedFeatures = state.planFeatureCatalog.reduce((groups, feature) => ({ ...groups, [feature.category]: [...(groups[feature.category] || []), feature] }), {});
  const faqs = [
    ["What can I use for free?", "Article overviews and key concepts, comments and replies, quizzes, polls, and surveys are available to every Nitross reader. You only need to sign in when an action must be saved to your account."],
    ["What is included in a Nitross membership?", "Your access is determined by the exact features listed for your chosen plan. Depending on the tier, this can include member-only stories, translations, audio listening, saved reading, business-network access, creator tools, resources, and priority support."],
    ["What is the difference between monthly and annual billing?", "The features are the same for a plan in either billing period. Monthly billing offers flexibility, while annual billing is charged once for 12 months and includes the savings shown on each plan card."],
    ["Can I change my plan later?", "Yes. You can review available plans from Membership & billing in your dashboard. Your current plan remains active for its paid period, and plan access is updated when a new subscription is activated."],
    ["Will my subscription renew automatically?", "Recurring subscriptions renew according to the billing period shown at checkout unless you cancel. You can request cancellation from your dashboard; access continues until the end of the current paid period."],
    ["Can I use my membership on multiple devices?", "Yes. Sign in with the same Nitross account on your supported devices. Saved reading, history, preferences, and plan access sync when those features are included in your plan."],
    ["Which payment methods and currencies are supported?", `Available gateways are shown before payment. You can preview prices in ${supportedCurrencies.length} supported currencies, while INR remains the base price used to calculate the final checkout amount.`],
    ["What happens if payment succeeds but access is not activated?", "Open a support ticket from your dashboard and include the payment reference. Nitross records payment and invoice details so the support team can investigate activation issues."],
  ];
  return `
    <main class="pricing-page pricing-experience">
      <section class="pricing-hero">
        <div class="pricing-hero-copy">
          <span class="pricing-kicker">Membership for curious minds and ambitious creators</span>
          <h1>Read deeper. Build smarter. <em>Grow with every story.</em></h1>
          <p>Choose a Nitross plan that turns trusted ideas, practical resources, and creator tools into momentum for your work and life.</p>
          <div class="pricing-hero-actions"><a class="primary-button" href="#membership-plans">Explore plans</a><a class="secondary-button" href="#pricing-comparison">Compare every feature</a></div>
          <div class="pricing-proof-row"><span>${icon("shield", 16)}Secure checkout</span><span>${icon("refresh", 16)}Cancel from your dashboard</span><span>${icon("users", 16)}Built for readers and creators</span></div>
        </div>
        <figure class="pricing-hero-art"><img src="/src/assets/pricing-membership-hero.jpg" width="1600" height="799" alt="Readers and creators discovering business ideas through an open digital publication" fetchpriority="high" decoding="async" /></figure>
      </section>

      <section class="pricing-value-strip" aria-label="Membership value"><div><strong>One account</strong><span>Your access follows you across Nitross</span></div><div><strong>${state.planFeatureCatalog.length} plan features</strong><span>Pay for the capabilities that matter to you</span></div><div><strong>Versioned access</strong><span>Your purchased plan terms stay recorded</span></div></section>

      <section class="pricing-plans-section" id="membership-plans">
        <div class="pricing-section-heading"><span class="eyebrow">Choose your membership</span><h2>A plan for every stage of your journey</h2><p>All prices are transparent. Switch the billing period to see exactly what you pay.</p></div>
        <div class="pricing-toolbar">
          <div class="billing-toggle" role="group" aria-label="Billing period">
            <button class="${billingPeriod === "month" ? "active" : ""}" data-pricing-period="month" aria-pressed="${billingPeriod === "month"}">Monthly</button>
            <button class="${billingPeriod === "year" ? "active" : ""}" data-pricing-period="year" aria-pressed="${billingPeriod === "year"}">Annual <span>Save up to ${Math.max(...state.plans.map((plan) => pricingPlanSavings(plan).percent))}%</span></button>
          </div>
          ${currencyControlTemplate("pricing")}
        </div>
        ${state.paymentMessage ? `<div class="payment-message pricing-payment-message" role="status">${escapeHtml(state.paymentMessage)}</div>` : ""}
        <div class="pricing-grid pricing-plan-grid">
          ${state.plans.map((rawPlan, index) => {
            const plan = normalizePlanPricing(rawPlan);
            const offer = planOffer(plan, billingPeriod);
            const savings = pricingPlanSavings(plan);
            const included = configuredPlanFeatureKeys(plan).map((key) => state.planFeatureCatalog.find((feature) => feature.key === key)).filter(Boolean);
            const featured = index === 1;
            const persona = index === 0 ? "For intentional readers" : featured ? "For readers who want more" : "For creators and power users";
            const annualMonthly = plan.prices.year / 12;
            return `<article class="plan-card pricing-plan-card ${featured ? "featured" : ""}">
              ${featured ? `<div class="plan-popular-label">Most popular</div>` : ""}
              <div class="plan-card-heading"><span>${escapeHtml(persona)}</span><h3>${escapeHtml(plan.name)}</h3><p>${escapeHtml(plan.note)}</p></div>
              <div class="plan-price-block">
                ${billingPeriod === "year" && savings.percent ? `<div class="plan-saving-badge">Save ${savings.percent}% · ${formatMoneyFromINR(savings.saving)} yearly</div>` : `<div class="plan-saving-placeholder">Flexible ${billingPeriod === "month" ? "monthly" : "annual"} access</div>`}
                <div class="plan-price"><strong>${formatMoneyFromINR(billingPeriod === "year" ? annualMonthly : offer.price)}</strong><span>/month</span></div>
                <small>${billingPeriod === "year" ? `Billed ${formatMoneyFromINR(offer.price)} once a year` : `Billed ${formatMoneyFromINR(offer.price)} every month`}</small>
              </div>
              <button class="full-button plan-cta" data-checkout="${escapeHtml(plan.id)}" data-billing-period="${billingPeriod}">${state.isMember ? "Choose this plan" : `Start with ${escapeHtml(plan.name)}`}</button>
              <span class="plan-reassurance">${icon("shield", 14)}Secure payment · Access after activation</span>
              <div class="plan-feature-list"><strong>What you get</strong><ul>${included.slice(0, 8).map((feature) => `<li><i>${icon(categoryIcons[feature.category] || "check", 15)}</i><span>${escapeHtml(feature.name)}</span></li>`).join("")}${included.length > 8 ? `<li class="plan-more-features"><i>${icon("spark", 15)}</i><span>Plus ${included.length - 8} more included features</span></li>` : ""}</ul></div>
            </article>`;
          }).join("")}
        </div>
        <p class="pricing-fine-print">Annual prices are paid upfront. Display-currency amounts use the latest configured conversion rate and may vary slightly at checkout.</p>
      </section>

      <section class="pricing-outcomes-section">
        <div class="pricing-section-heading"><span class="eyebrow">More than premium articles</span><h2>Your membership compounds in value</h2><p>Nitross connects the full journey from discovering an idea to putting it into practice.</p></div>
        <div class="pricing-outcome-grid">
          <article><i>${icon("eye", 22)}</i><span>01</span><h3>Understand what matters</h3><p>Start free with article overviews and key concepts, then go deeper with member stories, translations, and audio.</p></article>
          <article><i>${icon("bookmark", 22)}</i><span>02</span><h3>Turn insight into action</h3><p>Save what matters, build a reading history, and use practical resources when your next decision arrives.</p></article>
          <article><i>${icon("users", 22)}</i><span>03</span><h3>Connect with opportunity</h3><p>Follow experts, join useful discussions, and unlock the business-network access included in your tier.</p></article>
          <article><i>${icon("trend", 22)}</i><span>04</span><h3>Build your own voice</h3><p>Eligible plans bring publishing, creator analytics, and earnings tools into the same focused workspace.</p></article>
        </div>
      </section>

      <section class="pricing-comparison-section" id="pricing-comparison">
        <div class="pricing-section-heading"><span class="eyebrow">Full plan comparison</span><h2>See exactly what is included</h2><p>No vague bundles. Compare every currently configurable Nitross capability.</p></div>
        <div class="pricing-comparison-scroll" tabindex="0" aria-label="Scrollable plan comparison">
          <table class="pricing-comparison-table">
            <thead><tr><th scope="col">Features</th>${state.plans.map((plan, index) => { const offer = planOffer(plan, billingPeriod); return `<th scope="col" class="${index === 1 ? "featured" : ""}"><strong>${escapeHtml(normalizePlanPricing(plan).name)}</strong><span>${formatMoneyFromINR(billingPeriod === "year" ? offer.price / 12 : offer.price)}/mo</span><button data-checkout="${escapeHtml(plan.id)}" data-billing-period="${billingPeriod}">Choose plan</button></th>`; }).join("")}</tr></thead>
            <tbody>${Object.entries(groupedFeatures).map(([category, features]) => `<tr class="comparison-category"><th colspan="${state.plans.length + 1}">${icon(categoryIcons[category] || "spark", 16)}${escapeHtml(category)}</th></tr>${features.map((feature) => `<tr><th scope="row"><strong>${escapeHtml(feature.name)}</strong><small>${escapeHtml(feature.description)}</small></th>${state.plans.map((plan, index) => { const value = pricingPlanCapability(plan, feature); return `<td class="${index === 1 ? "featured" : ""} ${value.included ? "included" : "excluded"}">${value.included ? icon("check", 16) : `<span aria-hidden="true">—</span>`}<span>${escapeHtml(value.label)}</span></td>`; }).join("")}</tr>`).join("")}`).join("")}</tbody>
          </table>
        </div>
        <p class="comparison-scroll-hint">On smaller screens, swipe the table sideways to compare every plan.</p>
      </section>

      <section class="pricing-assurance-section">
        <div><span class="eyebrow">A confident checkout</span><h2>Clear pricing, protected access</h2><p>See the complete price, billing period, and included benefits before you pay. Once payment is confirmed, your membership is connected to your Nitross account.</p></div>
        <div class="pricing-assurance-grid"><article>${icon("check", 20)}<span><strong>Know exactly what you get</strong><small>Compare every included benefit before choosing a plan.</small></span></article><article>${icon("card", 20)}<span><strong>Flexible ways to pay</strong><small>Choose from trusted payment partners available at checkout.</small></span></article><article>${icon("refresh", 20)}<span><strong>Manage from your dashboard</strong><small>Review invoices, membership access, and cancellation status.</small></span></article></div>
        <div class="gateway-strip" aria-label="Supported payment partners">${paymentGateways.map((item) => `<div>${pricingGatewayLogo(item)}<span>${escapeHtml(item.type)}</span></div>`).join("")}</div>
      </section>

      <section class="pricing-faq-section">
        <div class="pricing-section-heading"><span class="eyebrow">Questions, answered</span><h2>Membership FAQ</h2><p>Everything you should know before investing in a Nitross plan.</p></div>
        <div class="pricing-faq-list">${faqs.map(([question, answer], index) => `<details ${index === 0 ? "open" : ""}><summary><span>${escapeHtml(question)}</span>${icon("chevronRight", 18)}</summary><p>${escapeHtml(answer)}</p></details>`).join("")}</div>
      </section>

      <section class="pricing-final-cta"><div><span class="eyebrow">Invest in your next idea</span><h2>Make every reading session move you forward.</h2><p>Start monthly for flexibility or choose annual billing for the strongest value.</p></div><a class="primary-button" href="#membership-plans">Choose your plan</a></section>
    </main>
  `;
}

function currencyControlTemplate(context) {
  return `
    <div class="currency-control">
      <label>
        <span>Display currency</span>
        <select data-currency-select="${context}">
          ${supportedCurrencies.map((currency) => `<option value="${currency.code}" ${state.currency === currency.code ? "selected" : ""}>${currency.code} - ${currency.label}</option>`).join("")}
        </select>
      </label>
      <div>
        <strong>${rateLine()}</strong>
        <span>${state.rateStatus}${state.rateUpdatedAt ? ` - ${state.rateUpdatedAt}` : ""}</span>
      </div>
      <button class="secondary-button" data-action="refresh-rates">Refresh rates</button>
    </div>
  `;
}

function becomeAuthorTemplate() {
  const signedInWriter = ["writer", "admin"].includes(state.user?.role);
  return `
    <main class="become-author-page">
      <section class="author-program-hero">
        <div>
          <span class="eyebrow">${escapeHtml(siteName())} author program</span>
          <h1>Build a serious writing home for readers who return.</h1>
          <p>Publish thoughtful stories, grow a following, work with editorial tools, and use reader memberships, newsletters, comments, analytics, and distribution features from one focused workspace.</p>
          <div class="author-program-actions">
            ${state.authorMessage ? `<div class="payment-message author-message">${escapeHtml(state.authorMessage)}</div>` : ""}
            ${signedInWriter
              ? `<button class="primary-button" data-route="/write">${icon("pen", 16)}Open writer studio</button>`
              : state.user
                ? `<button class="primary-button" data-action="begin-author-flow">${icon("card", 16)}Activate author path</button>`
                : `<button class="primary-button" data-action="begin-author-flow">${icon("users", 16)}Join and request access</button>`}
            <button class="secondary-button" data-route="/about">${icon("link", 16)}Learn about ${escapeHtml(siteName())}</button>
          </div>
        </div>
        <aside class="author-program-card">
          <strong>Built for disciplined publishing</strong>
          <span>Drafts, SEO, media, AI assistance, scheduling, analytics, comments, newsletters, subscriptions, and editorial review live together.</span>
          <div><b>01</b><small>Create your account</small></div>
          <div><b>02</b><small>Set up your profile and topics</small></div>
          <div><b>03</b><small>Publish after review and start building an audience</small></div>
        </aside>
      </section>
      <section class="author-benefit-grid">
        ${[
          ["pen", "Professional editor", "Write drafts with formatting, quotes, links, images, tables, SEO controls, AI suggestions, collaboration notes, and revisions."],
          ["users", "Reader growth", "Readers can follow writers, topics, publications, tags, and lists, while recommendations learn from saves, reading progress, and interests."],
          ["trend", "Creator analytics", "Track impressions, read completion, saves, follows, subscriber conversions, sources, devices, geography, and article-level performance."],
          ["mail", "Newsletter tools", "Plan newsletters, segment audiences, schedule sends, and review delivery performance from the creator workspace."],
          ["shield", "Trust and safety", "Use verification signals, disclosures, corrections, citations, reporting, moderation workflows, and account security controls."],
          ["card", "Membership options", "Offer premium access, gift memberships, discounts, reader support tools, and payout records when platform payment providers are configured."]
        ].map(([iconName, title, copy]) => `<article>${icon(iconName, 20)}<h2>${title}</h2><p>${copy}</p></article>`).join("")}
      </section>
      <section class="author-program-flow">
        <div><h2>How author access works</h2><p>${escapeHtml(siteName())} keeps author tools behind account access so publishing permissions, subscriptions, moderation, analytics, and payouts remain tied to a verified profile.</p></div>
        <div class="author-steps">
          <article><strong>Create or sign in</strong><span>Start as a reader, complete your profile, add a photo, and choose the topics you want to write about.</span></article>
          <article><strong>Choose a paid membership</strong><span>Author access and earning tools are only activated for paid subscribers.</span></article>
          <article><strong>Publish with tools</strong><span>After the paid plan is active, your dashboard opens the writer studio, publication workflows, scheduling, analytics, comments, and audience tools.</span></article>
        </div>
      </section>
    </main>
  `;
}

function writeTemplate() {
  if (!hasPlanFeature("creator.publishing.use")) return accessDeniedTemplate("Your current plan does not include author publishing tools. Choose an eligible plan to write and submit stories.");
  if (!["writer", "admin"].includes(state.user?.role)) {
    return accessDeniedTemplate("Writing tools are available from the dashboard for approved writer accounts.");
  }
  if (!state.blogForm.author) state.blogForm.author = state.user.name;
  if (!state.blogForm.role) state.blogForm.role = "Writer";
  if (!state.blogForm.publication) state.blogForm.publication = siteName();
  const formImage = safeImageUrl(state.blogForm.imageUrl);
  const seo = state.blogForm.seo;
  const score = postSeoScore();
  return `
    <main class="writer-editor-page">
      <header class="writer-editor-header"><div><span class="eyebrow">Writer studio</span><h1>${state.editingBlogId ? "Continue your draft" : "Write a new story"}</h1><p>The complete editorial toolkit, with publishing approval kept in the editorial workflow.</p></div><button class="secondary-button" data-route="/dashboard">${icon("chevronLeft", 15)}Back to dashboard</button></header>
      <section class="post-editor-layout writer-post-editor">
        <div class="post-editor-main">
          <div class="editor-title-fields">
            <input id="blogTitle" class="post-title-input" value="${escapeHtml(state.blogForm.title)}" placeholder="Add title" aria-label="Story title" />
            <div class="slug-editor"><span>${window.location.origin}/stories/</span><input id="blogSlug" value="${escapeHtml(state.blogForm.slug)}" placeholder="story-url-slug" aria-label="Story URL slug" /></div>
            <textarea id="blogDek" class="post-excerpt-input" placeholder="Write a concise excerpt for feeds and previews" aria-label="Story excerpt">${escapeHtml(state.blogForm.dek)}</textarea>
          </div>
          <div class="rich-editor-shell">${richEditorToolbarTemplate()}<div id="richBlogEditor" class="rich-blog-editor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Story content">${sanitizeRichHtml(state.blogForm.contentHtml)}</div></div>
          <section class="editor-panel"><div class="panel-title">${icon("eye")}<h2>Featured image</h2></div><div class="featured-image-controls">
            <label><span>Image URL</span><input id="blogImageUrl" value="${escapeHtml(state.blogForm.imageUrl)}" placeholder="https://example.com/image.jpg" /></label>
            <label class="file-field"><span>Upload image</span><input id="blogImageFile" type="file" accept="image/png,image/jpeg,image/gif,image/webp" /></label>
            ${state.mediaMessage ? `<div class="payment-message">${escapeHtml(state.mediaMessage)}</div>` : ""}
            ${formImage ? `<div class="blog-image-preview"><img src="${escapeHtml(formImage)}" alt="Featured image preview" loading="lazy" decoding="async" /><button class="secondary-button" type="button" data-action="remove-blog-image">Remove image</button></div>` : ""}
            ${state.mediaAssets.length ? `<div class="media-picker"><strong>Your recent uploads</strong>${state.mediaAssets.slice(0, 8).map((asset) => `<button type="button" data-media-url="${escapeHtml(asset.url)}"><img src="${escapeHtml(asset.url)}" alt="" loading="lazy" decoding="async" /><span>${escapeHtml(asset.originalName)}</span></button>`).join("")}</div>` : ""}
          </div></section>
          ${interactiveEditorTemplate()}
          ${postSeoEditorTemplate(seo, score)}
        </div>
        <aside class="post-editor-sidebar">
          <section class="editor-panel publish-panel"><div class="panel-title">${icon("play")}<h2>Editorial workflow</h2></div><div class="publish-status"><span>Status</span><strong>${state.editingBlogId ? escapeHtml(state.stories.find((story) => story.id === state.editingBlogId)?.status || "draft") : "New draft"}</strong></div><p class="settings-note">Writers can save privately or submit for review. Approval, scheduling, and final publishing remain with authorized editors.</p><button class="primary-button wide-button" data-action="save-writer-review">Submit for review</button><button class="secondary-button wide-button" data-action="save-writer-draft">Save as draft</button>${state.blogMessage ? `<div class="payment-message" role="status">${escapeHtml(state.blogMessage)}</div>` : ""}</section>
          <section class="editor-panel post-settings-panel"><div class="panel-title">${icon("filter")}<h2>Post settings</h2></div>
            <div class="writer-identity-lock"><span>${icon("lock", 14)}</span><div><strong>${escapeHtml(state.user.name)}</strong><small>Byline fixed to your verified writer account</small></div></div>
            <label><span>Publication</span><input id="blogPublication" list="publicationOptions" value="${escapeHtml(state.blogForm.publication)}" placeholder="Publication name" /></label><datalist id="publicationOptions">${state.publications.map((publication) => `<option value="${escapeHtml(publication.name)}"></option>`).join("")}</datalist>
            <label><span>Topic</span><select id="blogTopic">${categoryNames().map((topic) => `<option value="${escapeHtml(topic)}" ${state.blogForm.topic === topic ? "selected" : ""}>${escapeHtml(topic)}</option>`).join("")}</select></label>
            <label><span>Tags</span><input id="blogTags" value="${escapeHtml(state.blogForm.tagsText)}" placeholder="AI, workflow, research" /></label><label><span>Read time</span><input id="blogReadTime" value="${escapeHtml(state.blogForm.readTime)}" placeholder="6 min read" /></label><label><span>Visual tone</span><select id="blogColor">${["mint", "blue", "rose", "amber"].map((color) => `<option value="${color}" ${state.blogForm.color === color ? "selected" : ""}>${color}</option>`).join("")}</select></label>
            <label class="checkbox-field"><input id="blogPremium" type="checkbox" ${state.blogForm.premium ? "checked" : ""} /><span>Member-only paywall</span></label><label class="checkbox-field"><input id="writerBlogAds" type="checkbox" ${state.blogForm.ads ? "checked" : ""} /><span>Allow ad placements</span></label><label class="checkbox-field"><input id="writerBlogEarning" type="checkbox" ${state.blogForm.earning ? "checked" : ""} /><span>Eligible for writer earnings</span></label>
          </section>
        </aside>
      </section>
    </main>
  `;
}

function legacyDashboardTemplate() {
  if (!state.user) return accessDeniedTemplate("Sign in to open your dashboard.");
  const visibleStories = publishedStories();
  const readLaterStories = visibleStories.filter((story) => state.saved.has(story.slug));
  const writerStories = state.user.role === "writer"
    ? visibleStories.filter((story) => story.author.toLowerCase() === state.user.name.toLowerCase())
    : [];
  return `
    <main class="dashboard-page">
      ${dashboardHeaderTemplate("User dashboard")}
      <section class="dashboard-grid">
        ${metricTemplate("eye", "Articles opened", String(state.readingHistory.length), "Your history")}
        ${metricTemplate("bookmark", "Read later", String(readLaterStories.length), "Saved")}
        ${metricTemplate("users", "Following", String(Object.values(state.following).reduce((sum, items) => sum + items.length, 0)), "People and interests")}
        ${metricTemplate("shield", "Membership", escapeHtml(state.user.subscription), state.isMember ? "Active" : "Free plan")}
      </section>
      ${continueReadingTemplate("dashboard")}
      ${interestManagerTemplate()}
      ${followingManagerTemplate()}
      <section class="dashboard-columns">
        <div class="work-panel">
          <div class="panel-title">${icon(state.user.role === "writer" ? "chart" : "play")}<h2>${state.user.role === "writer" ? "Your published stories" : "Recent reading"}</h2></div>
          ${
            state.user.role === "writer"
              ? writerStories.map((story) => `
                  <button class="dashboard-story" data-route="/stories/${story.slug}">
                    <span class="dot ${story.color}"></span>
                    <span><strong>${escapeHtml(story.title)}</strong><small>${story.reads.toLocaleString("en-IN")} reads · ${formatINR(story.revenue)} earned</small></span>
                  </button>
                `).join("") || `<div class="empty-state">Stories published under your account will appear here.</div>`
              : state.readingHistory.slice(0, 6).map((entry) => `
                  <button class="dashboard-story" data-resume-story="${entry.slug}">
                    <span class="history-state ${entry.completed ? "complete" : ""}">${entry.completed ? icon("check", 14) : `${entry.progress}%`}</span>
                    <span><strong>${escapeHtml(entry.title)}</strong><small>${entry.completed ? "Completed" : `${entry.progress}% read`} · ${escapeHtml(entry.topic)}</small></span>
                  </button>
                `).join("") || `<div class="empty-state">Your reading activity will appear here.</div>`
          }
        </div>
        <div class="work-panel">
          <div class="panel-title">${icon("card")}<h2>Subscription</h2></div>
          <div class="subscription-state"><strong>${state.isMember ? "Annual Plus" : "Free reader"}</strong><span>${state.isMember ? "Renews in 214 days" : "Upgrade to unlock member stories"}</span></div>
          <button class="full-button" data-route="/pricing">Manage membership</button>
        </div>
        ${readingProfileTemplate()}
        <div class="work-panel read-later-panel">
          <div class="panel-title">${icon("bookmark")}<h2>Read later</h2></div>
          ${
            readLaterStories.length
              ? readLaterStories.map((story) => `
                <button class="dashboard-story" data-route="/stories/${story.slug}">
                  <span class="dot ${story.color}"></span>
                  <span><strong>${escapeHtml(story.title)}</strong><small>${escapeHtml(story.topic)} - ${escapeHtml(story.readTime)}</small></span>
                </button>
              `).join("")
              : `<div class="empty-state">Save stories from the feed or article page and they will appear here.</div>`
          }
        </div>
      </section>
      ${readingHistoryTemplate()}
    </main>
  `;
}

function dashboardTemplate() {
  if (!state.user) return accessDeniedTemplate("Sign in to open your dashboard.");
  const role = state.user.role;
  const section = state.dashboardSection;
  const roleLabel = role === "writer" ? "Writer workspace" : role === "moderator" ? "Moderator workspace" : role === "subscriber" ? "Member workspace" : "Reader workspace";
  return `
    <main class="admin-app member-app">
      <aside class="admin-sidebar member-sidebar">
        <div class="admin-sidebar-brand"><span class="admin-sidebar-brand-icon">${icon(role === "writer" ? "pen" : role === "moderator" ? "shield" : "users", 20)}</span><span><strong>${roleLabel}</strong><small>${escapeHtml(siteName())} account</small></span></div>
        <div class="admin-sidebar-heading">My workspace</div>
        <nav aria-label="${roleLabel} navigation">${dashboardNavItems(role).map(([iconName, label, id]) => `<button class="admin-nav-item ${section === id ? "active" : ""}" data-dashboard-section="${id}"><span class="admin-nav-icon">${icon(iconName, 18)}</span><span>${label}</span></button>`).join("")}</nav>
        <div class="admin-sidebar-footer">
          <button class="admin-sidebar-site-link" data-route="/">${icon("eye", 17)}<span>Return to feed</span></button>
          <button class="admin-sidebar-account" data-action="open-account">${userAvatarTemplate(state.user, "admin-sidebar-avatar")}<span><strong>${escapeHtml(state.user.name)}</strong><small>${escapeHtml(role)} · ${escapeHtml(state.user.subscription)}</small></span></button>
        </div>
      </aside>
      <section class="admin-main member-main">
        <header class="admin-page-header member-page-header"><div><h1>${escapeHtml(dashboardSectionTitle(section))}</h1><p>${escapeHtml(dashboardSectionDescription(section, role))}</p></div><div class="member-header-actions">${role === "writer" ? `<button class="primary-button" data-route="/write">${icon("pen", 16)}Write story</button>` : ""}<button class="secondary-button" data-action="open-account">${icon("users", 15)}Account</button></div></header>
        ${dashboardSectionTemplate(section)}
      </section>
    </main>
  `;
}

function dashboardNavItems(role) {
  const items = [["chart", "Overview", "overview"], ["bookmark", "My Resources", "resources"], ["play", "Reading", "reading"], ["spark", "Interests", "interests"], ["users", "Following", "following"], ["eye", "History", "history"], ["card", "Membership", "membership"]];
  if (role === "writer") items.splice(1, 0, ["pen", "My stories", "stories"], ["chart", "Analytics", "analytics"], ["money", "Earnings", "earnings"]);
  if (role === "moderator") items.splice(1, 0, ["shield", "Moderation queue", "moderation"], ["filter", "Reports", "reports"]);
  items.push(["gauge", "Business profiles", "business"], ["lock", "Security", "security"], ["comment", "Support", "support"], ["users", "Profile", "profile"]);
  return items;
}

function dashboardSectionTitle(section) {
  return { overview: "Dashboard overview", resources: "My Resources", reading: "Reading workspace", interests: "Reading interests", following: "Following", history: "Reading history", membership: "Membership and billing", stories: "My stories", analytics: "Creator analytics", earnings: "Writer earnings", moderation: "Moderation queue", reports: "Reports and activity", business: "Business profiles", security: "Security", support: "Help and support", profile: "Profile and account" }[section] || "Dashboard overview";
}

function dashboardSectionDescription(section, role) {
  return {
    overview: `A focused summary of your ${role} account, reading, and recent activity.`,
    resources: "Your purchased and claimed digital resources, available whenever you need them.",
    reading: "Continue articles, manage saved stories, and return to recent reading.",
    interests: "Control the topics that shape your personalized feed.",
    following: "Manage followed writers, publications, topics, tags, and lists.",
    history: "Search opened and completed articles or resume from your saved position.",
    membership: "Review your current plan and manage membership access.",
    stories: "Review content published under your writer account.",
    analytics: "Understand your article readership and engagement.",
    earnings: "Track attributed article revenue and estimated payouts.",
    moderation: "Review content and discussion reports assigned to you.",
    reports: "See moderation outcomes and recent operational activity.",
    business: "Create, link, and manage your company and founder profiles.",
    security: "Manage account protection, sessions, and recovery methods.",
    support: `Create and track requests with the ${siteName()} support team.`,
    profile: "Review your public identity and account details.",
  }[section] || `Your ${siteName()} workspace.`;
}

function dashboardSectionTemplate(section) {
  if (section === "resources") return dashboardResourcesTemplate();
  if (section === "reading") return hasPlanFeature("library.reading.use") ? dashboardReadingTemplate() : planFeatureUpgradeTemplate("Saved stories and reading history");
  if (section === "interests") return hasPlanFeature("personalization.recommendations.use") ? interestManagerTemplate() : planFeatureUpgradeTemplate("Personalized recommendations");
  if (section === "following") return hasPlanFeature("community.following.use") ? followingManagerTemplate() : planFeatureUpgradeTemplate("Follow writers and publications");
  if (section === "history") return hasPlanFeature("library.reading.use") ? readingHistoryTemplate() : planFeatureUpgradeTemplate("Reading history");
  if (section === "membership") return dashboardMembershipTemplate();
  if (section === "stories") return hasPlanFeature("creator.publishing.use") ? dashboardWriterStoriesTemplate() : planFeatureUpgradeTemplate("Author publishing tools");
  if (section === "analytics") return hasPlanFeature("creator.analytics.view") ? dashboardWriterAnalyticsTemplate() : planFeatureUpgradeTemplate("Creator analytics");
  if (section === "earnings") return hasPlanFeature("creator.earnings.use") ? dashboardWriterEarningsTemplate() : planFeatureUpgradeTemplate("Earnings and payouts");
  if (section === "moderation") return dashboardModeratorQueueTemplate();
  if (section === "reports") return dashboardModeratorReportsTemplate();
  if (section === "business") return businessWorkspaceTemplate();
  if (section === "security") return securityWorkspaceTemplate(false);
  if (section === "support") return supportWorkspaceTemplate(false);
  if (section === "profile") return dashboardProfileTemplate();
  return dashboardOverviewTemplate();
}

function dashboardOverviewTemplate() {
  const readLater = publishedStories().filter((story) => state.saved.has(story.slug));
  const following = Object.values(state.following).reduce((sum, items) => sum + items.length, 0);
  return `<section class="dashboard-grid member-metrics">${metricTemplate("eye", "Articles opened", String(state.readingHistory.length), "Your history")}${metricTemplate("bookmark", "Read later", String(readLater.length), "Saved")}${metricTemplate("users", "Following", String(following), "People and interests")}${metricTemplate("shield", "Membership", escapeHtml(state.user.subscription), state.isMember ? "Active" : "Free plan")}</section>${notificationPanelTemplate()}${continueReadingTemplate("dashboard")}<section class="member-overview-grid"><div class="work-panel"><div class="panel-title">${icon("play")}<h2>Recent reading</h2></div>${dashboardRecentReadingRows(5)}<button class="full-button" data-dashboard-section="reading">Open reading workspace</button></div><div class="work-panel"><div class="panel-title">${icon("spark")}<h2>Personalization</h2></div>${readingProfileCompactTemplate()}<button class="full-button" data-dashboard-section="interests">Tune interests</button></div><div class="work-panel"><div class="panel-title">${icon("card")}<h2>Membership</h2></div><div class="subscription-state"><strong>${escapeHtml(state.user.subscription)}</strong><span>${state.isMember ? "Member access is active" : "Free reader account"}</span></div><button class="full-button" data-dashboard-section="membership">Manage membership</button></div><div class="work-panel member-shortcuts"><div class="panel-title">${icon("trend")}<h2>Quick actions</h2></div><button data-dashboard-section="following">${icon("users", 16)}Manage following</button><button data-dashboard-section="history">${icon("eye", 16)}Search history</button><button data-dashboard-section="security">${icon("lock", 16)}Security settings</button><button data-dashboard-section="profile">${icon("users", 16)}Edit profile</button></div></section>`;
}

function notificationPanelTemplate() {
  return `<section class="work-panel"><div class="panel-title">${icon("bell")}<h2>Notifications</h2></div><div class="settings-actions"><span>${state.unreadNotifications} unread</span><button class="secondary-button" data-action="mark-notifications-read" ${state.unreadNotifications ? "" : "disabled"}>Mark all read</button></div><div class="promotion-list">${state.notifications.slice(0, 6).map((item) => `<article><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.body || item.type)} · ${new Date(item.created_at).toLocaleString("en-IN")}</small></span><button class="secondary-button" data-route="${escapeHtml(item.url || "/dashboard")}">${item.read_at ? "Open" : "New"}</button></article>`).join("") || `<div class="empty-state">No notifications yet.</div>`}</div></section>`;
}

function invoicePanelTemplate() {
  return `<div class="work-panel"><div class="panel-title">${icon("card")}<h2>Invoices</h2></div><div class="promotion-list">${state.invoices.map((invoice) => `<article><span><strong>${escapeHtml(invoice.invoice_number)}</strong><small>${new Date(invoice.issued_at).toLocaleDateString("en-IN")} · ${escapeHtml(invoice.currency)}</small></span><b>${formatINR(Number(invoice.amount || 0) / 100)}</b></article>`).join("") || `<div class="empty-state">Invoices appear here after paid transactions.</div>`}</div></div>`;
}

function dashboardRecentReadingRows(limit = 6) {
  return state.readingHistory.slice(0, limit).map((entry) => `<button class="dashboard-story" data-resume-story="${entry.slug}"><span class="history-state ${entry.completed ? "complete" : ""}">${entry.completed ? icon("check", 14) : `${entry.progress}%`}</span><span><strong>${escapeHtml(entry.title)}</strong><small>${entry.completed ? "Completed" : `${entry.progress}% read`} · ${escapeHtml(entry.topic)}</small></span></button>`).join("") || `<div class="empty-state">Your reading activity will appear here.</div>`;
}

function readingProfileCompactTemplate() {
  return `<div class="compact-interest-list">${topRecommendationInterests(4).map((interest) => `<div><span><strong>${escapeHtml(interest.name)}</strong><small>${interest.score > 0 ? "Relevant" : "Exploring"}</small></span><i><b style="width:${Math.max(8, Math.min(100, interest.score * 5))}%"></b></i></div>`).join("")}</div>`;
}

function dashboardReadingTemplate() {
  const saved = publishedStories().filter((story) => state.saved.has(story.slug));
  return `${continueReadingTemplate("dashboard")}<section class="member-two-column"><div class="work-panel"><div class="panel-title">${icon("play")}<h2>Recent reading</h2></div>${dashboardRecentReadingRows(10)}</div><div class="work-panel"><div class="panel-title">${icon("bookmark")}<h2>Read later</h2></div>${saved.length ? saved.map((story) => `<button class="dashboard-story" data-route="/stories/${story.slug}"><span class="dot ${story.color}"></span><span><strong>${escapeHtml(story.title)}</strong><small>${escapeHtml(story.topic)} · ${escapeHtml(story.readTime)}</small></span></button>`).join("") : `<div class="empty-state">Saved stories will appear here.</div>`}</div></section>`;
}

function dashboardResourcesTemplate() {
  const f = state.resourceFilters;
  const q = f.q.trim().toLowerCase();
  const items = state.resourceLibrary.filter((item) => (!q || `${item.name} ${item.category} ${item.type}`.toLowerCase().includes(q)) && (!f.category || item.category === f.category) && (!f.type || item.type === f.type) && (!f.price || item.priceType === f.price)).sort((a, b) => f.sort === "az" ? a.name.localeCompare(b.name) : new Date(b.acquiredAt) - new Date(a.acquiredAt));
  const categories = [...new Set(state.resourceLibrary.map((item) => item.category))].sort();
  const types = [...new Set(state.resourceLibrary.map((item) => item.type))].sort();
  return `${state.resourceMessage ? `<div class="payment-message" role="status">${escapeHtml(state.resourceMessage)}</div>` : ""}<section class="resource-library-summary"><div><strong>${state.resourceLibrary.length}</strong><span>Resources in your library</span></div><div><strong>${state.resourceLibrary.filter((item) => item.priceType === "paid").length}</strong><span>Purchased</span></div><div><strong>${state.resourceLibrary.filter((item) => item.newVersionAvailable).length}</strong><span>Updates available</span></div><button class="primary-button" data-route="/resources">Browse marketplace</button></section><section class="resource-filter-bar library-filters"><label class="resource-search">${icon("search", 16)}<input id="resourceSearch" value="${escapeHtml(f.q)}" placeholder="Search my resources" /></label><select id="resourceCategoryFilter" aria-label="Filter by category"><option value="">All categories</option>${categories.map((item) => `<option ${f.category === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select><select id="resourceTypeFilter" aria-label="Filter by type"><option value="">All formats</option>${types.map((item) => `<option ${f.type === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select><select id="resourcePriceFilter" aria-label="Filter by price"><option value="">Free & paid</option><option value="free" ${f.price === "free" ? "selected" : ""}>Free</option><option value="paid" ${f.price === "paid" ? "selected" : ""}>Paid</option></select><select id="resourceSort" aria-label="Sort resources"><option value="recent">Recently acquired</option><option value="az" ${f.sort === "az" ? "selected" : ""}>A–Z</option></select></section><section class="resource-library-grid">${items.map((item) => `<article class="resource-library-card">${item.thumbnailUrl ? `<img src="${escapeHtml(item.thumbnailUrl)}" alt="" loading="lazy" />` : `<span class="resource-library-icon">${icon(item.accessKind === "watch" ? "play" : "bookmark", 24)}</span>`}<div><div class="resource-card-meta"><span>${escapeHtml(item.category)} · ${escapeHtml(item.type)}</span><b class="${item.priceType}">${item.priceType === "free" ? "Free" : "Paid"}</b></div><h2>${escapeHtml(item.name)}</h2><p>Acquired ${new Date(item.acquiredAt).toLocaleDateString("en-IN")} · Version ${escapeHtml(item.version)}</p>${item.newVersionAvailable ? `<span class="resource-update-badge">New version available</span>` : ""}<small>${item.accessCount || 0} accesses${item.lastAccessedAt ? ` · Last ${new Date(item.lastAccessedAt).toLocaleDateString("en-IN")}` : ""}</small></div><div class="resource-library-actions"><button class="primary-button" data-resource-access="${item.id}">${resourcePrimaryLabel(item)}</button><button class="secondary-button" data-route="/resources/${escapeHtml(item.slug)}">Details</button></div></article>`).join("") || `<div class="resource-empty"><h2>Your library is ready</h2><p>Claim a free resource or purchase one from the marketplace and it will stay here.</p><button class="primary-button" data-route="/resources">Explore resources</button></div>`}</section><details class="resource-orders-panel"><summary>Resource order history (${state.resourceOrders.length})</summary><div class="resource-orders-table">${state.resourceOrders.map((order) => `<article><span><strong>${escapeHtml(order.name)}</strong><small>${escapeHtml(order.order_number)} · ${new Date(order.created_at).toLocaleDateString("en-IN")}</small></span><b>${resourceMoney(order.amount, order.currency)}</b><span class="status-pill">${escapeHtml(order.status)}</span><button class="secondary-button" data-route="/resources/${escapeHtml(order.slug)}">Access resource</button></article>`).join("") || `<div class="empty-state">Paid resource orders will appear here.</div>`}</div></details>`;
}

function dashboardMembershipTemplate() {
  const includedFeatures = state.planFeatureCatalog.filter((feature) => hasPlanFeature(feature.key));
  return `<section class="member-two-column"><div class="work-panel"><div class="panel-title">${icon("card")}<h2>Current plan</h2></div><div class="subscription-state"><strong>${escapeHtml(state.user.subscription)}</strong><span>${state.isMember ? `${includedFeatures.length} included ${includedFeatures.length === 1 ? "feature is" : "features are"} active.` : "You are currently using the free reader plan."}</span></div><button class="primary-button" data-route="/pricing">${state.isMember ? "Review available plans" : "Upgrade membership"}</button><button class="secondary-button wide-button" data-action="cancel-subscription" ${state.isMember ? "" : "disabled"}>Cancel subscription</button></div><div class="work-panel"><div class="panel-title">${icon("check")}<h2>Plan access</h2></div>${includedFeatures.length ? `<ul class="member-benefit-list">${includedFeatures.map((feature) => `<li>${icon("check", 14)}${escapeHtml(feature.name)}</li>`).join("")}</ul>` : `<p class="muted-copy">No paid plan features are active. Upgrade to unlock the features you need.</p>`}<button class="secondary-button wide-button" data-route="/support">Get billing support</button></div>${invoicePanelTemplate()}</section>`;
}

function userWriterStories() {
  return state.stories.filter((story) =>
    story.authorUserId === state.user.id
    || String(story.author || "").toLowerCase() === state.user.name.toLowerCase()
  );
}

function writerStoryMetric(slug, type) {
  return Number(state.creatorAnalytics.eventRows.find((item) => item.story_slug === slug && item.event_type === type)?.count || 0);
}

function writerStoryTips(slug) {
  return Number(state.creatorAnalytics.tipRows.find((item) => item.story_slug === slug)?.amount || 0) / 100;
}

function dashboardWriterStoriesTemplate() {
  const stories = userWriterStories();
  return `<section class="work-panel"><div class="panel-title">${icon("pen")}<h2>Stories under your account</h2></div>${stories.length ? stories.map((story) => `<button class="dashboard-story writer-story-row" data-route="${story.status === "published" ? `/stories/${story.slug}` : "/write"}"><span class="dot ${story.color}"></span><span><strong>${escapeHtml(story.title)}</strong><small>${writerStoryMetric(story.slug, "open").toLocaleString("en-IN")} reads · ${formatINR(writerStoryTips(story.slug))} captured tips</small></span><span class="status-pill">${story.status}</span></button>`).join("") : `<div class="empty-state">No stories are assigned to ${escapeHtml(state.user.name)} yet.</div>`}<button class="primary-button" data-route="/write">${icon("pen", 15)}Write a new story</button></section>`;
}

function dashboardWriterAnalyticsTemplate() {
  const stories = userWriterStories();
  const reads = stories.reduce((sum, story) => sum + writerStoryMetric(story.slug, "open"), 0);
  const saves = stories.reduce((sum, story) => sum + writerStoryMetric(story.slug, "save"), 0);
  const completions = stories.reduce((sum, story) => sum + writerStoryMetric(story.slug, "complete") + writerStoryMetric(story.slug, "read_complete"), 0);
  const comments = Object.fromEntries(state.creatorAnalytics.commentRows.map((item) => [item.story_slug, Number(item.count || 0)]));
  return `<section class="dashboard-grid member-metrics">${metricTemplate("eye", "Total reads", reads.toLocaleString("en-IN"), `${stories.length} stories`)}${metricTemplate("bookmark", "Saves", saves.toLocaleString("en-IN"), "Recorded")}${metricTemplate("chart", "Completion", reads ? `${Math.round(completions / reads * 100)}%` : "—", "Recorded")}${metricTemplate("comment", "Comments", Object.values(comments).reduce((sum, count) => sum + count, 0).toLocaleString("en-IN"), "Published")}</section><section class="work-panel"><div class="panel-title">${icon("chart")}<h2>Article performance</h2></div>${stories.length ? stories.map((story) => { const storyReads = writerStoryMetric(story.slug, "open"); const completed = writerStoryMetric(story.slug, "complete") + writerStoryMetric(story.slug, "read_complete"); return `<div class="writer-analytics-row"><strong>${escapeHtml(story.title)}</strong><span>${storyReads.toLocaleString("en-IN")} reads</span><span>${storyReads ? Math.round(completed / storyReads * 100) : 0}% complete</span><span>${comments[story.slug] || 0} comments</span></div>`; }).join("") : `<div class="empty-state">Analytics will appear after stories are published under this account.</div>`}</section>`;
}

function dashboardWriterEarningsTemplate() {
  const stories = userWriterStories();
  const tips = stories.reduce((sum, story) => sum + writerStoryTips(story.slug), 0);
  const available = Number(state.payoutSummary.availableAmount || 0) / 100;
  const paidOut = state.payoutSummary.payouts.filter((item) => item.status === "paid").reduce((sum, item) => sum + Number(item.amount || 0), 0) / 100;
  const pending = state.payoutSummary.payouts.filter((item) => item.status !== "paid").reduce((sum, item) => sum + Number(item.amount || 0), 0) / 100;
  const account = state.payoutAccount;
  const accountStatus = account ? String(account.status || "pending_review").replaceAll("_", " ") : "not configured";
  return `<section class="dashboard-grid member-metrics">${metricTemplate("heart", "Captured tips", formatINR(tips), "After platform commission")}${metricTemplate("card", "Available payout", formatINR(available), `${state.payoutSummary.availableTips.length} unpaid tips`)}${metricTemplate("money", "Paid out", formatINR(paidOut), `${state.payoutSummary.payouts.length} payout records`)}${metricTemplate("trend", "Payout status", accountStatus, pending ? `${formatINR(pending)} in progress` : "Current")}</section><section class="member-two-column"><div class="work-panel"><div class="panel-title">${icon("money")}<h2>Earnings by story</h2></div>${stories.length ? stories.map((story) => `<div class="earnings-row"><span><strong>${escapeHtml(story.title)}</strong><small>${writerStoryMetric(story.slug, "open").toLocaleString("en-IN")} recorded reads</small></span><b>${formatINR(writerStoryTips(story.slug))}</b></div>`).join("") : `<div class="empty-state">No writer earnings are available yet.</div>`}</div><div class="work-panel"><div class="panel-title">${icon("card")}<h2>Payout account</h2></div><div class="subscription-state"><strong>${account ? escapeHtml(account.account_holder || state.user.name) : "Not configured"}</strong><span>${account ? `${escapeHtml(account.bank_name || "Payout provider")} · ${escapeHtml(accountStatus)}` : "Add bank, payout method, and tax references before transfers can be reviewed."}</span></div><button class="primary-button" data-action="setup-payout-account">${account ? "Update payout account" : "Set up payout account"}</button>${state.payoutSummary.payouts.length ? `<div class="promotion-list">${state.payoutSummary.payouts.map((payout) => `<article><span><strong>${escapeHtml(payout.id)}</strong><small>${new Date(payout.created_at).toLocaleDateString()}</small></span><b>${formatINR(Number(payout.amount || 0) / 100)}</b><span class="status-pill">${escapeHtml(payout.status)}</span></article>`).join("")}</div>` : `<div class="empty-state">Payout batches will appear after an administrator creates them.</div>`}</div></section>`;
}

function dashboardModeratorQueueTemplate() {
  const assigned = state.operations.moderation.filter((item) => item.assignee === state.user.name || item.assignee === "Unassigned");
  return `${operationsSummaryTemplate([["Assigned", String(assigned.length)], ["High risk", String(assigned.filter((item) => item.risk === "High").length)], ["Resolved", String(assigned.filter((item) => item.status === "Resolved").length)], ["Source", "Database"]])}<div class="ops-table moderation-table"><div class="ops-table-head"><span>Case</span><span>Type</span><span>Report</span><span>Risk</span><span>Status</span><span>Assignee</span></div>${assigned.map((item) => `<div class="ops-table-row"><strong>${item.id}</strong><span>${item.target} · ${item.kind}</span><span>${escapeHtml(item.subject)}</span><span class="risk ${item.risk.toLowerCase()}">${item.risk}</span><span class="status-pill">${item.status}</span><button data-resolve-mod="${item.id}">${item.assignee}</button></div>`).join("") || `<div class="empty-state">No moderation cases are assigned to you.</div>`}</div>`;
}

function dashboardModeratorReportsTemplate() {
  return `<section class="member-two-column"><div class="work-panel"><div class="panel-title">${icon("shield")}<h2>Recent outcomes</h2></div>${state.operations.moderation.slice(0, 6).map((item) => `<div class="moderator-activity-row"><span><strong>${item.id} · ${item.kind}</strong><small>${escapeHtml(item.subject)}</small></span><span class="status-pill">${item.status}</span></div>`).join("")}</div><div class="work-panel"><div class="panel-title">${icon("filter")}<h2>Review standards</h2></div><ul class="member-benefit-list"><li>${icon("check", 14)}Review evidence before enforcement</li><li>${icon("check", 14)}Escalate legal and safety risks</li><li>${icon("check", 14)}Record a clear moderation reason</li><li>${icon("check", 14)}Avoid changing platform settings</li></ul></div></section>`;
}

function dashboardProfileTemplate() {
  const savedSocialLinks = state.user.socialLinks || {};
  const form = {
    name: state.accountForm.name || state.user.name,
    email: state.accountForm.email || state.user.email,
    username: state.accountForm.username || state.user.username || "",
    headline: state.accountForm.headline ?? state.user.headline ?? "",
    bio: state.accountForm.bio ?? state.user.bio ?? "",
    website: state.accountForm.website ?? state.user.website ?? "",
    location: state.accountForm.location ?? state.user.location ?? "",
    expertise: state.accountForm.expertise ?? (state.user.expertise || []).join(", "),
    socialLinks: { ...savedSocialLinks, ...(state.accountForm.socialLinks || {}) },
    currentPassword: state.accountForm.currentPassword || "",
    newPassword: state.accountForm.newPassword || "",
    confirmPassword: state.accountForm.confirmPassword || "",
  };
  const profileFields = [state.user.avatarUrl, form.name, form.username, form.headline, form.bio, form.location, form.website, form.expertise];
  const completedFields = profileFields.filter((value) => String(value || "").trim()).length + (Object.values(form.socialLinks).some(Boolean) ? 1 : 0);
  const profileProgress = Math.round((completedFields / 9) * 100);
  const publicProfileRoute = state.user.username ? `/${state.user.username}` : "/me";
  const socialFields = [
    ["x", "X / Twitter", "@username or https://x.com/username"],
    ["linkedin", "LinkedIn", "https://linkedin.com/in/username"],
    ["instagram", "Instagram", "@username or profile URL"],
    ["youtube", "YouTube", "@channel or channel URL"],
    ["github", "GitHub", "username or profile URL"],
  ];
  const connectedProviders = ["google", "facebook"].map((provider) => ({
    provider,
    name: provider === "google" ? "Google" : "Facebook",
    account: state.socialAccounts.find((item) => item.provider === provider),
    available: Boolean(state.providerStatus.social[provider]),
  }));
  const communicationPreferences = { ...defaultCommunicationPreferences, ...(state.preferences.communication || {}) };
  const communicationFields = [
    ["emailNewsletters", "Email newsletters", "Editorial newsletters and curated reading sent to your inbox."],
    ["productUpdates", "Product announcements", `Occasional news about new ${siteName()} features and improvements.`],
    ["profileActivity", "Profile activity", "Updates about profile reviews, approvals, and account presence."],
    ["commentReplies", "Comment replies", "Alerts when someone responds to your comments or discussions."],
    ["newFollowers", "New followers", "Let you know when another reader starts following your work."],
  ];
  const deletionScheduledFor = state.deletionRequest?.scheduled_for || state.deletionRequest?.scheduledFor || "";
  return `<section class="profile-settings-page">
    ${state.userMessage ? `<div class="payment-message profile-message">${escapeHtml(state.userMessage)}</div>` : ""}
    <header class="profile-settings-heading">
      <div><span class="settings-eyebrow">Profile settings</span><h1>Make your profile feel like you.</h1><p>Control what readers see, how they find you, and how your account is secured.</p></div>
      <button class="secondary-button" data-route="${publicProfileRoute}">${icon("eye", 15)}Preview public profile</button>
    </header>
    <div class="profile-settings-layout">
      <aside class="profile-settings-sidebar">
        <div class="work-panel profile-identity-card">
          <div class="profile-avatar-ring">${userAvatarTemplate(state.user, "profile-avatar")}</div>
          <strong>${escapeHtml(form.name)}</strong>
          <span>${form.username ? `@${escapeHtml(form.username)}` : "Choose a username to publish your profile"}</span>
          <div class="profile-completeness"><div><strong>${profileProgress}% complete</strong><span>${profileProgress === 100 ? "Ready to share" : "A complete profile helps readers know you"}</span></div><i aria-hidden="true"><span style="width:${profileProgress}%"></span></i></div>
          <label class="file-field profile-photo-field"><span>Upload a new photo</span><input id="profilePhotoInput" type="file" accept="image/jpeg,image/png,image/webp,image/gif" /></label>
          <button class="text-button danger-text" data-action="remove-profile-photo" ${state.user.avatarUrl ? "" : "disabled"}>Remove photo</button>
        </div>
        <nav class="work-panel profile-settings-nav" aria-label="Profile settings sections">
          <a href="#public-profile">${icon("users", 15)}Public profile</a>
          <a href="#social-profiles">${icon("link", 15)}Social profiles</a>
          <a href="#connected-accounts">${icon("shield", 15)}Connected accounts</a>
          <a href="#communication-preferences">${icon("bell", 15)}Notifications</a>
          <a href="#account-details">${icon("lock", 15)}Account & security</a>
          <a href="#your-data">${icon("eye", 15)}Your data</a>
        </nav>
      </aside>
      <div class="profile-settings-content">
        <section class="work-panel profile-form-section" id="public-profile">
          <div class="profile-section-heading"><span>${icon("pen", 18)}</span><div><h2>Public profile</h2><p>This information appears on your profile page and beside your stories.</p></div></div>
          <div class="profile-form-grid">
            <label><span>Display name</span><input data-account-field="name" value="${escapeHtml(form.name)}" maxlength="100" autocomplete="name" /></label>
            <label><span>Username</span><div class="prefixed-input"><span>@</span><input data-account-field="username" value="${escapeHtml(form.username)}" maxlength="30" placeholder="your_username" autocomplete="username" /></div><small>Your public address: /${escapeHtml(form.username || "your_username")}</small></label>
            <label class="wide"><span>Profile headline</span><input data-account-field="headline" value="${escapeHtml(form.headline)}" maxlength="120" placeholder="What do you write about or work on?" /><small>Shown near your name across InkRiver.</small></label>
            <label class="wide"><span>About you</span><textarea data-account-field="bio" maxlength="1000" rows="5" placeholder="Share a little about your background, interests, and the ideas you explore.">${escapeHtml(form.bio)}</textarea><small>${form.bio.length}/1,000 characters</small></label>
            <label><span>Location</span><input data-account-field="location" value="${escapeHtml(form.location)}" maxlength="120" placeholder="City, country" autocomplete="address-level2" /></label>
            <label><span>Website</span><input data-account-field="website" type="url" value="${escapeHtml(form.website)}" maxlength="240" placeholder="https://your-site.com" autocomplete="url" /></label>
            <label class="wide"><span>Topics & expertise</span><input data-account-field="expertise" value="${escapeHtml(form.expertise)}" placeholder="Publishing, product design, climate" /><small>Separate topics with commas. Up to 12 will appear on your profile.</small></label>
          </div>
        </section>
        <section class="work-panel profile-form-section" id="social-profiles">
          <div class="profile-section-heading"><span>${icon("link", 18)}</span><div><h2>Social profiles</h2><p>Help readers find your work elsewhere. Only filled links are shown publicly.</p></div></div>
          <div class="profile-social-grid">${socialFields.map(([key, label, placeholder]) => `<label><span>${label}</span><input data-account-social="${key}" value="${escapeHtml(form.socialLinks[key] || "")}" maxlength="240" placeholder="${escapeHtml(placeholder)}" /></label>`).join("")}</div>
        </section>
        <section class="work-panel profile-form-section" id="connected-accounts">
          <div class="profile-section-heading"><span>${icon("shield", 18)}</span><div><h2>Connected accounts</h2><p>Use trusted providers to sign in without entering your password.</p></div></div>
          <div class="connected-account-list">${connectedProviders.map(({ provider, name, account, available }) => `<article><span class="connected-provider-icon">${icon("link", 17)}</span><div><strong>${escapeHtml(name)}</strong><small>${account ? `Connected as ${escapeHtml(account.email || state.user.email)}` : available ? "Available to connect" : "Not configured by the site administrator"}</small>${account?.created_at ? `<time datetime="${escapeHtml(account.created_at)}">Connected ${new Date(account.created_at).toLocaleDateString("en-IN")}</time>` : ""}</div><button class="secondary-button ${account ? "danger-button" : ""}" ${account ? `data-social-disconnect="${provider}"` : `data-social-login="${provider}"`} ${!account && !available ? "disabled" : ""}>${account ? "Disconnect" : available ? "Connect" : "Unavailable"}</button></article>`).join("")}</div>
          <p class="profile-section-note">Before disconnecting your only provider, make sure you know your account password.</p>
        </section>
        <section class="work-panel profile-form-section" id="communication-preferences">
          <div class="profile-section-heading"><span>${icon("bell", 18)}</span><div><h2>Notifications & communication</h2><p>Choose which optional updates you want to receive. Essential security and billing messages remain enabled.</p></div></div>
          <div class="profile-preference-list">${communicationFields.map(([key, label, help]) => `<label><span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(help)}</small></span><input type="checkbox" data-communication-preference="${key}" ${communicationPreferences[key] ? "checked" : ""} /></label>`).join("")}</div>
          <div class="profile-save-row"><span>These preferences apply across your signed-in devices.</span><button class="secondary-button" data-action="save-communication-preferences" ${state.profileSaving ? "disabled" : ""}>${state.profileSaving ? "Saving…" : "Save preferences"}</button></div>
        </section>
        <section class="work-panel profile-form-section" id="account-details">
          <div class="profile-section-heading"><span>${icon("lock", 18)}</span><div><h2>Account details</h2><p>Private sign-in information. Your email address is never shown on your public profile.</p></div></div>
          <div class="profile-form-grid">
            <label class="wide"><span>Email address</span><input data-account-field="email" type="email" value="${escapeHtml(form.email)}" autocomplete="email" /><small>Changing your email requires your password and a new verification.</small></label>
          </div>
          <div class="profile-save-row"><span>Changes to your profile and account are saved together.</span><button class="primary-button" data-action="save-account-details" ${state.profileSaving ? "disabled" : ""}>${state.profileSaving ? "Saving…" : "Save changes"}</button></div>
        </section>
        <section class="work-panel profile-form-section profile-security-section">
          <div class="profile-section-heading"><span>${icon("shield", 18)}</span><div><h2>Password & security</h2><p>Use a strong, unique password for your account.</p></div></div>
          <div class="profile-form-grid password-fields">
            <label><span>Current password</span><input data-account-field="currentPassword" type="password" value="${escapeHtml(form.currentPassword)}" autocomplete="current-password" /></label>
            <label><span>New password</span><input data-account-field="newPassword" type="password" value="${escapeHtml(form.newPassword)}" autocomplete="new-password" /></label>
            <label><span>Confirm new password</span><input data-account-field="confirmPassword" type="password" value="${escapeHtml(form.confirmPassword)}" autocomplete="new-password" /></label>
          </div>
          <div class="profile-save-row"><button class="dashboard-setting-link inline-setting-link" data-route="/security">${icon("shield", 15)}Manage sessions and sign-in security</button><button class="secondary-button" data-action="change-account-password" ${state.profileSaving ? "disabled" : ""}>${state.profileSaving ? "Updating…" : "Change password"}</button></div>
        </section>
        <section class="work-panel profile-form-section" id="your-data">
          <div class="profile-section-heading"><span>${icon("eye", 18)}</span><div><h2>Your data</h2><p>Download a portable copy of the account information stored for you.</p></div></div>
          <div class="account-data-actions"><article><span>${icon("link", 18)}</span><div><strong>Download account data</strong><small>Includes your profile, saved content, follows, reading history, preferences, and responses in JSON format.</small></div><button class="secondary-button" data-action="download-data">Download JSON</button></article><article><span>${icon("shield", 18)}</span><div><strong>Privacy controls</strong><small>Manage tracking, personalization, cookies, offline storage, and reading history.</small></div><button class="secondary-button" data-route="/privacy">Open privacy center</button></article></div>
        </section>
        ${state.deletionRequest ? `<section class="work-panel profile-deletion-scheduled"><div><span>${icon("refresh", 18)}</span><div><h2>Account deletion is scheduled</h2><p>Your profile is in its recovery period${deletionScheduledFor ? ` and is scheduled for deletion on ${new Date(deletionScheduledFor).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}` : ""}. You can cancel while this request remains active.</p></div></div><button class="secondary-button" data-action="cancel-account-deletion" ${state.profileSaving ? "disabled" : ""}>${state.profileSaving ? "Cancelling…" : "Cancel deletion"}</button></section>` : `<section class="work-panel profile-danger-zone"><div><span>${icon("close", 18)}</span><div><h2>Delete profile and account</h2><p>Start a verified deletion request. Your account is scheduled for deletion after a 30-day recovery period.</p></div></div><button class="secondary-button danger-button" data-action="request-account-deletion">Request account deletion</button></section>`}
      </div>
    </div>
  </section>`;
}
function followingManagerTemplate() {
  const writers = Object.values(publicProfiles()).slice(0, 6);
  const publications = [...new Set(publishedStories().map((story) => story.publication))].slice(0, 6);
  const tags = [...new Set(publishedStories().flatMap((story) => story.tags || []))].slice(0, 10);
  return `
    <section class="following-manager">
      <div class="section-heading"><div><h2>Following</h2><p>Followed writers, publications, topics, tags, and lists receive a strong boost in your personalized feed.</p></div></div>
      <div class="following-columns">
        <div><h3>Writers</h3>${writers.map((profile) => followManagerRow("writers", profile.name, profile.expertise[0], `/${slugifyName(profile.name)}`)).join("")}</div>
        <div><h3>Publications</h3>${publications.map((publication) => followManagerRow("publications", publication, "Publication", "")).join("")}</div>
        <div><h3>Topics</h3>${state.categories.map((category) => followManagerRow("topics", category.name, category.description, `/topics/${category.slug}`)).join("")}</div>
        <div><h3>Tags</h3><div class="follow-tag-cloud">${tags.map((tag) => `<button class="${isFollowing("tags", tag) ? "active" : ""}" data-follow-type="tags" data-follow-value="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`).join("")}</div></div>
        <div class="following-lists"><h3>Curated lists</h3>${publicCuratedLists().map((list) => followManagerRow("lists", list.id, `${list.name} · ${list.slugs.length} stories`, `/lists/${list.id}`, list.name)).join("")}</div>
      </div>
    </section>
  `;
}

function followManagerRow(type, value, meta, route = "", label = value) {
  return `
    <div class="follow-manager-row">
      ${route ? `<button data-route="${route}"><strong>${escapeHtml(label)}</strong><small>${escapeHtml(meta)}</small></button>` : `<span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(meta)}</small></span>`}
      <button class="compact-follow ${isFollowing(type, value) ? "active" : ""}" data-follow-type="${type}" data-follow-value="${escapeHtml(value)}">${followLabel(type, value)}</button>
    </div>
  `;
}

function readingHistoryTemplate() {
  const history = filteredHistory();
  return `
    <section class="reading-history">
      <div class="reading-history-heading">
        <div><h2>Reading history</h2><p>Opened and completed articles are stored with your latest reading position.</p></div>
        <div><label>${icon("search", 15)}<input id="historySearch" value="${escapeHtml(state.historyQuery)}" placeholder="Search reading history" /></label><button class="secondary-button" data-action="clear-history" ${state.readingHistory.length ? "" : "disabled"}>Clear all</button></div>
      </div>
      <div class="history-list">
        ${history.length ? history.map((entry) => `
          <article>
            <button class="history-main" data-resume-story="${entry.slug}">
              <span class="history-state ${entry.completed ? "complete" : ""}">${entry.completed ? icon("check", 16) : `${entry.progress}%`}</span>
              <span><strong>${escapeHtml(entry.title)}</strong><small>${escapeHtml(entry.author)} · ${escapeHtml(entry.topic)} · Last read ${new Date(entry.lastReadAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</small><i><span style="width:${entry.progress}%"></span></i></span>
            </button>
            <span class="history-status">${entry.completed ? "Completed" : `${entry.progress}% read`}</span>
            <button class="icon-button" data-history-delete="${entry.slug}" aria-label="Remove ${escapeHtml(entry.title)} from history" title="Remove from history">${icon("close", 15)}</button>
          </article>
        `).join("") : `<div class="empty-state">${state.historyQuery ? "No reading history matches this search." : "Articles you open will appear here with reading progress."}</div>`}
      </div>
    </section>
  `;
}

function interestManagerTemplate() {
  return `
    <section class="interest-manager">
      <div class="interest-manager-heading">
        <div>
          <span class="interest-manager-icon">${icon("spark", 19)}</span>
          <div>
            <h2>Your interests</h2>
            <p>Select or deselect topics at any time. These choices have the strongest influence on your For You feed.</p>
          </div>
        </div>
        <button class="secondary-button" data-action="reset-recommendations">Reset learning</button>
      </div>
      <div class="interest-selector" aria-label="Reading interests">
        ${state.categories.map((category) => {
          const selected = state.recommendation.selectedInterests.includes(category.name);
          return `
            <button class="interest-option ${selected ? "selected" : ""}" data-interest-topic="${escapeHtml(category.name)}" aria-pressed="${selected}">
              <span class="interest-option-swatch ${category.color}"></span>
              <span><strong>${escapeHtml(category.name)}</strong><small>${escapeHtml(category.description)}</small></span>
              <span class="interest-option-check">${selected ? icon("check", 15) : ""}</span>
            </button>
          `;
        }).join("")}
      </div>
      <div class="interest-manager-footer">
        <span>${escapeHtml(state.recommendationMessage || `${state.recommendation.selectedInterests.length} interests selected. Changes update your feed immediately.`)}</span>
        <button class="primary-button" data-route="/">View personalized feed</button>
      </div>
    </section>
  `;
}

function readingProfileTemplate() {
  const topInterests = topRecommendationInterests(5);
  const maxScore = Math.max(1, ...topInterests.map((interest) => Math.max(0, interest.score)));
  return `
    <div class="work-panel reading-profile-panel">
      <div class="panel-title">${icon("spark")}<h2>What your feed has learned</h2></div>
      <div class="reading-profile-bars">
        ${topInterests.map((interest) => `
          <div>
            <span><strong>${escapeHtml(interest.name)}</strong><small>${interest.score > 0 ? "Relevant" : "Exploring"}</small></span>
            <i><span style="width:${Math.max(6, (Math.max(0, interest.score) / maxScore) * 100)}%"></span></i>
          </div>
        `).join("")}
      </div>
      <div class="recent-signals">
        <strong>Recent signals</strong>
        ${
          state.recommendation.activity.length
            ? state.recommendation.activity.slice(0, 4).map((activity) => `
              <span><i>${icon(activity.type === "not_interested" ? "eye" : "check", 13)}</i>${escapeHtml(recommendationActivityLabel(activity))} ${escapeHtml(activity.title)}</span>
            `).join("")
            : `<span>Your reading activity will appear here.</span>`
        }
      </div>
    </div>
  `;
}

function creatorStudioTemplate() {
  return adminShellTemplate(
    "Creator studio",
    "Plan publishing, understand audience behavior, build segments, and manage reader revenue.",
    `
      <div class="workspace-tabs">
        ${[["calendar", "Editorial calendar"], ["analytics", "Analytics"], ["segments", "Audience segments"], ["commerce", "Promotions & tips"]].map(([id, label]) => `<button class="${state.creatorTools.activeTab === id || (!state.creatorTools.activeTab && id === "calendar") ? "active" : ""}" data-creator-tab="${id}">${label}</button>`).join("")}
      </div>
      ${creatorWorkspaceTemplate(state.creatorTools.activeTab || "calendar")}
    `,
    `<button class="primary-button" data-action="add-calendar-item">${icon("pen", 16)}Schedule content</button>`,
  );
}

function creatorWorkspaceTemplate(tab) {
  if (tab === "analytics") return creatorAnalyticsTemplate();
  if (tab === "segments") return audienceSegmentsTemplate();
  if (tab === "commerce") return creatorCommerceTemplate();
  return editorialCalendarTemplate();
}

function editorialCalendarTemplate() {
  const views = ["calendar", "list", "pipeline"];
  return `
    <section class="creator-workspace">
      <div class="workspace-commandbar">
        <div class="segmented-control">${views.map((view) => `<button class="${state.creatorTools.calendarView === view ? "active" : ""}" data-calendar-view="${view}">${view[0].toUpperCase() + view.slice(1)}</button>`).join("")}</div>
        <div class="calendar-range"><button class="icon-button">${icon("chevron-left", 16)}</button><strong>June 2026</strong><button class="icon-button">${icon("chevron-right", 16)}</button><button class="secondary-button">Today</button></div>
      </div>
      ${state.calendarMessage ? `<div class="payment-message">${escapeHtml(state.calendarMessage)}</div>` : ""}
      ${state.creatorTools.calendarView === "calendar" ? calendarGridTemplate() : state.creatorTools.calendarView === "pipeline" ? pipelineTemplate() : calendarListTemplate()}
    </section>
  `;
}

function calendarGridTemplate() {
  const days = Array.from({ length: 30 }, (_, index) => index + 1);
  return `
    <div class="editorial-calendar">
      ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => `<strong class="calendar-day-name">${day}</strong>`).join("")}
      ${days.map((day) => {
        const date = `2026-06-${String(day).padStart(2, "0")}`;
        const items = state.creatorTools.calendarItems.filter((item) => item.date === date);
        return `<div class="calendar-cell ${day === 11 ? "today" : ""}"><span>${day}</span>${items.map((item) => `<button class="calendar-event ${item.type.toLowerCase()}" data-calendar-item="${item.id}"><small>${item.channel}</small><strong>${escapeHtml(item.title)}</strong><em>${item.status}</em></button>`).join("")}</div>`;
      }).join("")}
    </div>
  `;
}

function calendarListTemplate() {
  return `<div class="ops-table">
    <div class="ops-table-head"><span>Date</span><span>Content</span><span>Type</span><span>Owner</span><span>Status</span><span>Channel</span></div>
    ${state.creatorTools.calendarItems.map((item) => `<div class="ops-table-row"><strong>${new Date(`${item.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</strong><span>${escapeHtml(item.title)}</span><span>${item.type}</span><span>${item.owner}</span><span class="status-pill">${item.status}</span><span>${item.channel}</span></div>`).join("")}
  </div>`;
}

function pipelineTemplate() {
  const statuses = ["Draft", "Review", "Approved", "Scheduled"];
  return `<div class="pipeline-board">${statuses.map((status) => `<section><header><strong>${status}</strong><span>${state.creatorTools.calendarItems.filter((item) => item.status === status).length}</span></header>${state.creatorTools.calendarItems.filter((item) => item.status === status).map((item) => `<article><small>${item.type} · ${item.channel}</small><strong>${escapeHtml(item.title)}</strong><span>${item.owner}</span><time>${new Date(`${item.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</time><button data-advance-calendar="${item.id}">Move forward ${icon("chevron-right", 14)}</button></article>`).join("") || `<div class="pipeline-empty">Nothing here</div>`}</section>`).join("")}</div>`;
}

function creatorAnalyticsTemplate() {
  const eventCount = (type) => Number(state.adminAnalytics.eventCounts.find((item) => item.event_type === type)?.count || 0);
  const impressions = eventCount("open");
  const saves = eventCount("save");
  const follows = eventCount("follow");
  const completions = eventCount("complete") + eventCount("read_complete");
  const shares = eventCount("share");
  const completionRate = impressions ? Math.round(completions / impressions * 100) : 0;
  const totalEvents = state.adminAnalytics.eventCounts.reduce((sum, item) => sum + Number(item.count || 0), 0);
  const metrics = [
    ["Impressions", impressions.toLocaleString("en-IN"), "Recorded article opens"],
    ["Completion", `${completionRate}%`, `${completions.toLocaleString("en-IN")} completed reads`],
    ["Saves", saves.toLocaleString("en-IN"), impressions ? `${(saves / impressions * 100).toFixed(1)}% of opens` : "No opens recorded"],
    ["New follows", follows.toLocaleString("en-IN"), "Recorded follow actions"],
    ["Shares", shares.toLocaleString("en-IN"), "Recorded share actions"],
    ["Active members", Number(state.adminAnalytics.activeSubscriptions || 0).toLocaleString("en-IN"), "Paid subscriptions"],
    ["Revenue", formatINR(Number(state.adminAnalytics.revenue || 0) / 100), "Captured payments"],
  ];
  const storyMetrics = state.adminAnalytics.storyCounts.reduce((groups, item) => {
    (groups[item.story_slug] ||= []).push(item);
    return groups;
  }, {});
  const storyRevenue = Object.fromEntries((state.adminAnalytics.revenueByStory || []).map((item) => [item.story_slug, Number(item.amount || 0) / 100]));
  const dailyMaximum = Math.max(1, ...(state.adminAnalytics.dailyEvents || []).map((item) => Number(item.count || 0)));
  const articleRows = publishedStories().map((story) => {
    const rows = storyMetrics[story.slug] || [];
    const count = (type) => Number(rows.find((item) => item.event_type === type)?.count || 0);
    const opens = count("open");
    const completed = count("complete") + count("read_complete");
    return { story, opens, completion: opens ? Math.round(completed / opens * 100) : 0, saves: count("save"), revenue: storyRevenue[story.slug] || 0 };
  }).filter((row) => row.opens || row.saves || row.revenue).sort((a, b) => b.opens - a.opens);
  return `
    <section class="creator-workspace analytics-workspace">
      <div class="analytics-toolbar"><div><strong>Performance overview</strong><span>Last 30 days and lifetime totals</span></div><button class="secondary-button" data-action="export-analytics">Export CSV</button></div>
      <div class="analytics-metric-grid">${metrics.map(([label, value, detail]) => `<article><span>${label}</span><strong>${value}</strong><small>${detail}</small></article>`).join("")}</div>
      <div class="analytics-split">
        <section class="analytics-chart"><header><div><h2>Recorded engagement</h2><p>Daily events received by the production analytics endpoint.</p></div></header><div class="line-chart">${(state.adminAnalytics.dailyEvents || []).map((item) => `<i style="height:${Math.max(8, Number(item.count) / dailyMaximum * 100)}%"><em>${new Date(`${item.day}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</em></i>`).join("") || `<div class="empty-state">No engagement has been recorded in the last 30 days.</div>`}</div></section>
        <section class="analytics-breakdown"><h2>Event distribution</h2>${state.adminAnalytics.eventCounts.map((item) => { const value = Number(item.count || 0); const percent = Math.round(value / Math.max(1, totalEvents) * 100); return `<div><span><strong>${escapeHtml(item.event_type.replaceAll("_", " "))}</strong><em>${value.toLocaleString("en-IN")}</em></span><i><b style="width:${percent}%"></b></i></div>`; }).join("") || `<div class="empty-state">No event data is available yet.</div>`}</section>
      </div>
      <div class="ops-table article-analytics"><div class="ops-table-head"><span>Article</span><span>Impressions</span><span>Completion</span><span>Saves</span><span>Revenue</span><span>RPM</span></div>${articleRows.map(({ story, opens, completion, saves: storySaves, revenue }) => `<div class="ops-table-row"><strong>${escapeHtml(story.title)}</strong><span>${opens.toLocaleString("en-IN")}</span><span>${completion}%</span><span>${storySaves.toLocaleString("en-IN")}</span><span>${formatINR(revenue)}</span><span>${formatINR(opens ? revenue / opens * 1000 : 0)}</span></div>`).join("") || `<div class="empty-state">Article analytics will appear after readers interact with published stories.</div>`}</div>
    </section>
  `;
}

function audienceSegmentsTemplate() {
  const segments = state.creatorTools.segments.filter((segment) => `${segment.name} ${segment.rules}`.toLowerCase().includes(state.segmentQuery.toLowerCase()));
  return `
    <section class="creator-workspace">
      <div class="segment-builder">
        <div><h2>Audience segments</h2><p>Combine reader attributes and behaviors into reusable audiences.</p></div>
        <label>${icon("search", 15)}<input id="segmentSearch" value="${escapeHtml(state.segmentQuery)}" placeholder="Search segments" /></label>
        <button class="primary-button" data-action="create-segment">Create segment</button>
      </div>
      <div class="rule-library">${["Interest", "Plan", "Engagement", "Location", "Source", "Reading behavior", "Custom tag"].map((rule) => `<button data-add-rule="${rule}">${icon("filter", 14)}${rule}</button>`).join("")}</div>
      <div class="segment-list">${segments.map((segment) => `<article><div><span class="segment-icon">${icon("users", 18)}</span><span><strong>${escapeHtml(segment.name)}</strong><small>${escapeHtml(segment.rules)}</small></span></div><span><strong>${segment.size.toLocaleString("en-IN")}</strong><small>readers</small></span><span class="status-pill">${segment.channel}</span><div><button class="secondary-button" data-preview-segment="${segment.id}">Preview</button><button class="secondary-button" data-use-segment="${segment.id}">Use segment</button></div></article>`).join("")}</div>
    </section>
  `;
}

function discountValueLabel(discount) {
  return discount.discountType === "amount"
    ? `${formatINR(Number(discount.discountValue || 0) / 100)} off`
    : `${Number(discount.discountValue || 0)}% off`;
}

function discountPlanLabel(discount) {
  if (!discount.appliesToPlanId) return "All membership plans";
  return state.plans.find((plan) => plan.id === discount.appliesToPlanId)?.name || discount.appliesToPlanId;
}

function discountOfferStatus(discount) {
  const now = Date.now();
  if (!discount.active) return { label: "Inactive", className: "inactive" };
  if (discount.maxRedemptions && Number(discount.redeemedCount || 0) >= Number(discount.maxRedemptions)) return { label: "Limit reached", className: "exhausted" };
  if (discount.startsAt && new Date(discount.startsAt).getTime() > now) return { label: "Scheduled", className: "scheduled" };
  if (discount.endsAt && new Date(discount.endsAt).getTime() < now) return { label: "Expired", className: "expired" };
  return { label: "Active", className: "active" };
}

function discountWindowLabel(discount) {
  const options = { day: "numeric", month: "short", year: "numeric" };
  const starts = discount.startsAt ? new Date(discount.startsAt).toLocaleDateString("en-IN", options) : "";
  const ends = discount.endsAt ? new Date(discount.endsAt).toLocaleDateString("en-IN", options) : "";
  if (starts && ends) return `${starts} – ${ends}`;
  if (starts) return `Starts ${starts}`;
  if (ends) return `Ends ${ends}`;
  return "No expiry";
}

function discountDateTimeInput(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function discountOffersListTemplate() {
  if (!state.discounts.length) return `<div class="empty-state offer-empty-state"><strong>No offers yet</strong><span>Create a coupon for a percentage or fixed-amount membership discount.</span></div>`;
  return `<div class="promotion-list offer-list">${state.discounts.map((discount) => {
    const status = discountOfferStatus(discount);
    const redemptions = Number(discount.redeemedCount || 0);
    const redemptionLimit = discount.maxRedemptions ? ` of ${Number(discount.maxRedemptions).toLocaleString("en-IN")}` : "";
    return `<article class="offer-row">
      <div class="offer-identity">
        <span><strong>${escapeHtml(discount.code)}</strong><em class="status-pill offer-status ${status.className}">${status.label}</em></span>
        <small>${escapeHtml(discount.description || discount.audience || "Membership promotion")}</small>
        <small>${escapeHtml(discount.audience || "All readers")} · ${escapeHtml(discountPlanLabel(discount))} · ${escapeHtml(discountWindowLabel(discount))}</small>
      </div>
      <b class="offer-value">${escapeHtml(discountValueLabel(discount))}</b>
      <span class="offer-usage"><strong>${redemptions.toLocaleString("en-IN")}${redemptionLimit}</strong><small>redemptions</small></span>
      <div class="offer-controls">
        <button class="toggle ${discount.active ? "on" : ""}" data-toggle-discount="${escapeHtml(discount.id)}" aria-label="${discount.active ? "Deactivate" : "Activate"} ${escapeHtml(discount.code)}" aria-pressed="${discount.active ? "true" : "false"}"><span></span></button>
        <button class="secondary-button compact-button" data-edit-discount="${escapeHtml(discount.id)}">${icon("pen", 14)}Edit</button>
        <button class="secondary-button danger-button compact-button" data-delete-discount="${escapeHtml(discount.id)}">Delete</button>
      </div>
    </article>`;
  }).join("")}</div>`;
}

function creatorCommerceTemplate() {
  return `
    <section class="creator-workspace commerce-workspace">
      <div class="commerce-columns">
        <section class="offers-panel"><header><div><h2>Gifts and promotions</h2><p>Create checkout coupons with plan, schedule, and redemption controls.</p></div><button class="primary-button" data-action="create-discount">${icon("spark", 15)}New offer</button></header>${discountOffersListTemplate()}<div class="gift-membership"><span>${icon("card", 20)}</span><div><strong>Gift memberships</strong><p>Send 1, 3, 6, or 12 months with a personalized message and scheduled delivery.</p></div><button class="secondary-button" data-action="gift-preview">Preview flow</button></div></section>
        <section class="tip-settings"><h2>Writer tipping</h2><p>Accept one-time reader support through enabled payment gateways.</p><label class="checkbox-field"><input type="checkbox" id="tipsEnabled" ${state.creatorTools.tipsEnabled ? "checked" : ""}><span>Enable tips on articles</span></label><label><span>Platform commission</span><div class="number-affix"><input id="tipCommission" type="number" min="0" max="30" value="${state.creatorTools.tipCommission}"><b>%</b></div></label><div class="tip-example"><span>INR 500 reader tip</span><strong>Writer receives ${formatINR(500 * (1 - state.creatorTools.tipCommission / 100))}</strong><small>Platform commission ${formatINR(500 * state.creatorTools.tipCommission / 100)} before gateway fees.</small></div><div class="gateway-mini-list">${visiblePaymentGateways().map((gateway) => `<span>${icon("card", 14)}${gateway.name}</span>`).join("")}</div><button class="primary-button" data-action="save-tip-settings">Save payout rules</button></section>
      </div>
    </section>
  `;
}

function moderationCenterTemplate() {
  const cases = state.operations.moderation.filter((item) => state.opsFilter === "all" || item.kind.toLowerCase() === state.opsFilter);
  const openCases = state.operations.moderation.filter((item) => item.status !== "Resolved" && item.status !== "Dismissed");
  return adminShellTemplate("Moderation center", "Review reports across posts, comments, profiles, messages, ads, spam, harassment, and misinformation.", `
    ${operationsSummaryTemplate([["Open cases", String(openCases.length)], ["High risk", String(openCases.filter((item) => item.risk === "High").length)], ["Resolved", String(state.operations.moderation.filter((item) => item.status === "Resolved").length)], ["Source", "Database"]])}
    <div class="ops-filterbar"><div class="segmented-control">${["all", "spam", "harassment", "misinformation", "plagiarism"].map((filter) => `<button class="${state.opsFilter === filter ? "active" : ""}" data-ops-filter="${filter}">${filter}</button>`).join("")}</div></div>
    <div class="ops-table moderation-table"><div class="ops-table-head"><span>Case</span><span>Type</span><span>Report</span><span>Risk</span><span>Status</span><span>Assignee</span></div>${cases.map((item) => `<div class="ops-table-row"><strong>${item.id}</strong><span>${item.target} · ${item.kind}</span><span>${escapeHtml(item.subject)}</span><span class="risk ${item.risk.toLowerCase()}">${item.risk}</span><span class="status-pill">${item.status}</span><button data-resolve-mod="${item.id}">${item.assignee}</button></div>`).join("")}</div>
    ${abuseProtectionTemplate()}
  `);
}

function abuseProtectionTemplate() {
  const hasDictionary = state.moderationDictionary.length > 0;
  return `<section class="protection-grid"><div><h2>Automated protection</h2><p>Only controls backed by current server behavior are marked active.</p></div>${[["Login rate limits", "Active", "Five failures trigger a 15-minute block"], ["Origin validation", "Active", "State-changing requests require the application origin"], ["Session protection", "Active", "HTTP-only SameSite cookies"], ["Bot scoring", "Active", "Built-in link density and repetition scoring queues suspicious comments"], ["Duplicate checks", "Active", "Built-in exact content fingerprints flag repeated comments and stories"], ["Blocked words", hasDictionary ? "Active" : "Needs rules", hasDictionary ? `${state.moderationDictionary.length} dictionary rules scan new content` : "Add dictionary rules to activate keyword scanning"]].map(([name, status, meta]) => `<article><span>${icon(status === "Active" ? "shield" : "gauge", 16)}</span><div><strong>${name}</strong><small>${meta}</small></div><b>${status}</b></article>`).join("")}</section>${moderationDictionaryTemplate()}`;
}

function moderationDictionaryTemplate() {
  return `<section class="work-panel"><div class="panel-title">${icon("shield")}<h2>Policy dictionary</h2></div><p class="settings-note">Terms added here are used by the server-side moderation scanner for blocked words, spam phrases, and policy review queues.</p><div class="settings-actions"><button class="primary-button" data-action="add-moderation-term">Add rule</button></div><div class="promotion-list">${state.moderationDictionary.map((term) => `<article><span><strong>${escapeHtml(term.term)}</strong><small>${escapeHtml(term.kind)} - ${escapeHtml(term.action)} - ${Number(term.active ?? 1) ? "active" : "inactive"}</small></span></article>`).join("") || `<div class="empty-state">No dictionary rules have been added yet.</div>`}</div></section>`;
}

function copyrightCenterTemplate() {
  const cases = state.operations.moderation.filter((item) => ["copyright", "plagiarism"].includes(item.kind.toLowerCase()));
  const open = cases.filter((item) => !["Resolved", "Dismissed"].includes(item.status));
  const evidenceCount = cases.reduce((sum, item) => sum + (item.evidence?.length || 0), 0);
  return adminShellTemplate("Copyright and plagiarism", "Track similarity matches, takedown requests, counter-notices, evidence, and administrator decisions.", `
    ${operationsSummaryTemplate([["Open claims", String(open.length)], ["High risk", String(open.filter((item) => item.risk === "High").length)], ["Evidence records", String(evidenceCount)], ["Resolved", String(cases.filter((item) => item.status === "Resolved").length)]])}
    <div class="copyright-workflow"><span class="active">Detection</span><i></i><span class="active">Evidence</span><i></i><span>Notice</span><i></i><span>Counter-notice</span><i></i><span>Decision</span></div>
    <div class="ops-table copyright-table"><div class="ops-table-head"><span>Case</span><span>Work</span><span>Type</span><span>Risk</span><span>Evidence</span><span>Status</span></div>${cases.map((item) => `<div class="ops-table-row"><strong>${item.id}</strong><span>${escapeHtml(item.subject)}</span><span>${escapeHtml(item.kind)}</span><span class="risk ${item.risk.toLowerCase()}">${item.risk}</span><button data-upload-evidence="${item.id}">${item.evidence?.length || 0} records</button><span class="status-pill">${item.status}</span></div>`).join("") || `<div class="empty-state">No copyright or plagiarism cases are stored.</div>`}</div>
    <section class="evidence-panel"><div><h2>Evidence storage</h2><p>Add a source URL, content hash, license reference, or storage location to an existing case.</p></div><button class="primary-button" data-action="create-copyright-case">Create copyright case</button></section>
  `);
}

function operationsSummaryTemplate(items) {
  return `<section class="operations-summary">${items.map(([label, value]) => `<article><span>${label}</span><strong>${value}</strong></article>`).join("")}</section>`;
}

function adminSupportTemplate() {
  return adminShellTemplate("Customer support", "Manage account, subscription, payment, publishing, and technical support with internal notes and SLA tracking.", supportWorkspaceTemplate(true));
}

function supportWorkspaceTemplate(admin = false) {
  return supportWorkspaceTemplateV2(admin);
  const openTickets = state.operations.tickets.filter((ticket) => ticket.status !== "Resolved" && ticket.status !== "Closed").length;
  return `
    ${admin ? operationsSummaryTemplate([["Open tickets", String(openTickets)], ["Total tickets", String(state.operations.tickets.length)], ["Provider", state.providerStatus.email ? "Email ready" : "Email unavailable"], ["Storage", "Database"]]) : ""}
    <section class="support-layout">
      <div class="ticket-list"><header><div><h2>${admin ? "Support queue" : "Your requests"}</h2><p>Sorted by urgency and response target.</p></div><button class="primary-button" data-action="new-ticket">New ticket</button></header>${state.operations.tickets.map((ticket) => `<button class="ticket-row ${ticket.priority.toLowerCase()}"><span><strong>${ticket.id} · ${escapeHtml(ticket.subject)}</strong><small>${ticket.category} · ${ticket.owner}</small></span><span><b>${ticket.status}</b><small>${ticket.age}</small></span></button>`).join("")}</div>
      <aside class="help-library"><h2>Help articles</h2>${["Manage a membership", "Fix a failed payment", "Recover your account", "Publication verification", "Writer payout schedule"].map((title, index) => `<button><span>${icon(index === 2 ? "lock" : "link", 15)}</span><span><strong>${title}</strong><small>${18-index*2} articles</small></span></button>`).join("")}<div class="support-contact"><strong>Still need help?</strong><p>Send account, payment, or publishing details to the support team.</p><button class="secondary-button" data-action="new-ticket">Contact support</button></div></aside>
    </section>
  `;
}

function supportWorkspaceTemplateV2(admin = false) {
  const openTickets = state.operations.tickets.filter((ticket) => ticket.status !== "Resolved" && ticket.status !== "Closed").length;
  const selected = state.operations.tickets.find((ticket) => ticket.id === state.supportSelectedTicketId) || state.operations.tickets[0];
  return `
    ${admin ? operationsSummaryTemplate([["Open tickets", String(openTickets)], ["Total tickets", String(state.operations.tickets.length)], ["Provider", state.providerStatus.email ? "Email ready" : "Email unavailable"], ["Storage", "Database"]]) : ""}
    ${state.supportMessage ? `<div class="payment-message">${escapeHtml(state.supportMessage)}</div>` : ""}
    <section class="support-layout">
      <div class="ticket-list"><header><div><h2>${admin ? "Support queue" : "Your requests"}</h2><p>Select a ticket to open the conversation, attachments, and staff actions.</p></div><button class="primary-button" data-action="new-ticket">New ticket</button></header>${state.operations.tickets.map((ticket) => `<button class="ticket-row ${ticket.priority.toLowerCase()} ${ticket.id === state.supportSelectedTicketId ? "active" : ""}" data-ticket-open="${escapeHtml(ticket.id)}"><span><strong>${escapeHtml(ticket.id)} - ${escapeHtml(ticket.subject)}</strong><small>${escapeHtml(ticket.category)} - ${escapeHtml(ticket.owner)}${admin && ticket.requesterEmail ? ` - ${escapeHtml(ticket.requesterEmail)}` : ""}</small></span><span><b>${escapeHtml(ticket.status)}</b><small>${escapeHtml(ticket.age)}</small></span></button>`).join("") || `<div class="empty-state">No support tickets yet.</div>`}</div>
      <div class="support-detail">${state.supportCreating ? supportTicketCreateTemplate() : supportTicketDetailTemplate(selected, admin)}</div>
      <aside class="help-library"><h2>Help articles</h2>${["Manage a membership", "Fix a failed payment", "Recover your account", "Publication verification", "Writer payout schedule"].map((title, index) => `<button><span>${icon(index === 2 ? "lock" : "link", 15)}</span><span><strong>${title}</strong><small>${18-index*2} articles</small></span></button>`).join("")}<div class="support-contact"><strong>Still need help?</strong><p>Create a ticket with issue details and optional screenshots or documents.</p><button class="secondary-button" data-action="new-ticket">Contact support</button></div></aside>
    </section>
  `;
}

function supportTicketCreateTemplate() {
  const form = state.supportTicketForm;
  return `<section class="support-compose"><header><h2>Create support ticket</h2><p>Explain the problem clearly. Attach screenshots, invoices, error logs, or files if helpful.</p></header>
    <label><span>Subject</span><input data-support-form="subject" value="${escapeHtml(form.subject)}" placeholder="Payment failed but amount was deducted" /></label>
    <div class="support-form-grid">
      <label><span>Category</span><select data-support-form="category">${["Account", "Billing", "Payment", "Subscription", "Publishing", "Technical", "Security", "Other"].map((value) => `<option value="${value}" ${form.category === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
      <label><span>Priority</span><select data-support-form="priority">${["Low", "Normal", "High", "Urgent"].map((value) => `<option value="${value}" ${form.priority === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
    </div>
    <label><span>Describe your problem</span><textarea data-support-form="details" rows="7" placeholder="What happened? Which page, payment ID, article, or account is involved?">${escapeHtml(form.details)}</textarea></label>
    <label class="file-field"><span>Attachments</span><input id="supportTicketFiles" type="file" multiple accept="image/*,.pdf,.txt,.csv,.zip" /></label>
    <div class="settings-actions"><button class="primary-button" data-action="submit-support-ticket">Create ticket</button><button class="secondary-button" data-action="cancel-support-ticket">Cancel</button></div>
  </section>`;
}

function supportTicketDetailTemplate(ticket, admin = false) {
  if (!ticket) return `<section class="support-compose"><div class="empty-state">Select a ticket or create a new request.</div></section>`;
  const detail = state.supportTicketDetail?.ticket?.id === ticket.id ? state.supportTicketDetail : null;
  const messages = detail?.messages || [];
  return `<section class="support-thread">
    <header><div><h2>${escapeHtml(ticket.subject)}</h2><p>${escapeHtml(ticket.id)} - ${escapeHtml(ticket.category)} - ${escapeHtml(ticket.priority)}</p>${admin && ticket.requesterEmail ? `<p>${escapeHtml(ticket.requesterName || "Requester")} - ${escapeHtml(ticket.requesterEmail)}</p>` : ""}</div><button class="secondary-button" data-ticket-open="${escapeHtml(ticket.id)}">Open</button></header>
    ${admin ? `<div class="support-staff-controls"><label><span>Status</span><select data-support-reply="status">${["Open", "Waiting on customer", "In progress", "Resolved", "Closed"].map((value) => `<option value="${value}" ${state.supportReply.status === value ? "selected" : ""}>${value}</option>`).join("")}</select></label><label><span>Priority</span><select data-support-reply="priority">${["Low", "Normal", "High", "Urgent"].map((value) => `<option value="${value}" ${state.supportReply.priority === value ? "selected" : ""}>${value}</option>`).join("")}</select></label><label><span>Owner</span><input data-support-reply="owner" value="${escapeHtml(state.supportReply.owner || "Support")}" /></label><button class="secondary-button" data-action="update-support-ticket">Update ticket</button></div>` : ""}
    <div class="support-message-list">${messages.length ? messages.map((message) => `<article class="support-message ${message.visibility === "internal" ? "internal" : ""}"><div><strong>${escapeHtml(message.userName || "Support")}</strong><small>${escapeHtml(message.userRole || "reader")} - ${new Date(message.createdAt).toLocaleString()}${message.visibility === "internal" ? " - internal note" : ""}</small></div><p>${escapeHtml(message.body || "")}</p>${message.attachments?.length ? `<div class="support-attachments">${message.attachments.map((file) => `<a href="${escapeHtml(file.url)}" target="_blank" rel="noopener noreferrer">${icon("link", 13)}${escapeHtml(file.name)}</a>`).join("")}</div>` : ""}</article>`).join("") : `<div class="empty-state">Click Open to load this ticket conversation.</div>`}</div>
    <div class="support-reply-box"><label><span>${admin ? "Reply or internal note" : "Reply"}</span><textarea data-support-reply="body" rows="4" placeholder="Write a reply...">${escapeHtml(state.supportReply.body || "")}</textarea></label>${admin ? `<label><span>Visibility</span><select data-support-reply="visibility"><option value="public" ${state.supportReply.visibility !== "internal" ? "selected" : ""}>Public reply</option><option value="internal" ${state.supportReply.visibility === "internal" ? "selected" : ""}>Internal note</option></select></label>` : ""}<label class="file-field"><span>Attachments</span><input id="supportReplyFiles" type="file" multiple accept="image/*,.pdf,.txt,.csv,.zip" /></label><div class="settings-actions"><button class="primary-button" data-action="submit-support-reply">Send reply</button></div></div>
  </section>`;
}

function supportCenterTemplate() {
  return `<main class="account-center"><header><h1>Help and support</h1><p>Find answers or track a request with the ${escapeHtml(siteName())} team.</p></header>${supportWorkspaceTemplate(false)}</main>`;
}

function publicationInviteTemplate(token) {
  return `<main class="account-center invite-center">
    <header><h1>Publication invite</h1><p>Accept this invite to join the publication workspace with the assigned role.</p></header>
    <section class="work-panel">
      <div class="panel-title">${icon("mail")}<h2>Join publication</h2></div>
      <p class="settings-note">${state.user ? `Signed in as ${escapeHtml(state.user.email)}.` : "Sign in with the invited email address before accepting."}</p>
      <div class="settings-actions">
        ${state.user ? `<button class="primary-button" data-action="accept-publication-invite" data-invite-token="${escapeHtml(token)}">Accept invite</button>` : `<button class="primary-button" data-action="open-login">Sign in to accept</button>`}
      </div>
    </section>
  </main>`;
}

function cleanupSelection(type) {
  return state.productionCleanupSelected[type] || (state.productionCleanupSelected[type] = new Set());
}

function productionCleanupToolbar(type, label, records = []) {
  const selected = cleanupSelection(type);
  const selectable = records.map((item) => item.id || item.payment_id).filter(Boolean);
  return `<div class="production-cleanup-toolbar">
    <label class="checkbox-field"><input type="checkbox" data-production-select-all="${type}" ${selectable.length && selectable.every((id) => selected.has(id)) ? "checked" : ""} ${selectable.length ? "" : "disabled"} /><span>Select all</span></label>
    <button class="secondary-button" data-clear-production="${type}" ${selected.size ? "" : "disabled"}>Clear selected ${selected.size ? `(${selected.size})` : ""}</button>
    <button class="secondary-button danger-button" data-clear-production-all="${type}" ${selectable.length ? "" : "disabled"}>Clear old ${escapeHtml(label)}</button>
  </div>`;
}

function productionSuiteTemplate() {
  const suite = state.productionSuite;
  const tax = suite.taxSettings || {};
  const forms = state.productionForms;
  const installer = suite.installer || {};
  const installerRows = [
    ["PHP", installer.phpVersion || "Unknown"],
    ["SQLite", installer.sqlite ? "Ready" : "Unavailable"],
    ["Uploads", installer.uploadsWritable ? "Writable" : "Needs permission"],
    ["Storage", installer.storageWritable ? "Writable" : "Needs permission"],
    ["Cron", installer.cronConfigured ? "Configured" : "Needs CRON_SECRET"],
    ["Admins", String(installer.adminUsers || 0)],
  ];
  const installSteps = [
    ["server", "Server", installer.sqlite && installer.uploadsWritable && installer.storageWritable],
    ["security", "Secrets", installer.cronConfigured && state.providerCredentials?.length],
    ["payments", "Payments", Object.values(state.providerStatus.payments || {}).some(Boolean)],
    ["email", "Email", state.providerStatus.email],
    ["launch", "Launch", installer.adminUsers > 0],
  ];
  const activeStep = installSteps.find((step) => step[0] === state.installerStep) || installSteps[0];
  const deployment = suite.deployment || {};
  const deploymentBranch = forms.deployment.branch || deployment.branch || "main";
  const deploymentFiles = deployment.changedFiles || [];
  const deploymentRecent = deployment.recent || [];
  const deploymentTargets = deployment.targets || [];
  return adminShellTemplate("Production suite", "Operate newsletters, cron jobs, imports, invoices, feature flags, abandoned checkout recovery, deployment updates, and exports from one production control room.", `
    <section class="production-grid">
      <article class="work-panel production-panel wide-panel">
        <div class="panel-title">${icon("spark")}<h2>Production installer</h2></div>
        <div class="installer-steps">${installSteps.map(([id, label, done]) => `<button class="${state.installerStep === id ? "active" : ""} ${done ? "done" : ""}" data-installer-step="${id}">${done ? icon("check", 14) : icon("gauge", 14)}${label}</button>`).join("")}</div>
        <div class="installer-grid">${installerRows.map(([label, value]) => `<span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(value)}</small></span>`).join("")}</div>
        <div class="installer-guide">
          <strong>${escapeHtml(activeStep[1])} setup</strong>
          <p>${installerGuideText(activeStep[0])}</p>
          <div class="settings-actions"><button class="secondary-button" data-route="/admin/settings">Configure providers</button><button class="secondary-button" data-action="scroll-github-updates">GitHub updates</button><button class="secondary-button" data-action="run-production-jobs">Test jobs</button><button class="secondary-button" data-action="export-installer-report">Export launch report</button><button class="secondary-button" data-route="/admin/security">Security center</button></div>
        </div>
        <div class="compact-list readiness-list">${(installer.readiness || []).map((item) => `<article><span><strong>${escapeHtml(item.label)}</strong><small>${escapeHtml(item.detail || "")}</small></span><b class="status-pill">${item.ready ? "ready" : "needed"}</b></article>`).join("")}</div>
      </article>

      <article class="work-panel production-panel wide-panel" id="github-updates-panel">
        <div class="panel-title">${icon("download")}<h2>GitHub updates</h2></div>
        <div class="installer-grid">
          <span><strong>Status</strong><small>${deployment.enabled ? "Git updater ready" : "Unavailable"}</small></span>
          <span><strong>Branch</strong><small>${escapeHtml(deployment.branch || deploymentBranch)}</small></span>
          <span><strong>Current commit</strong><small>${escapeHtml((deployment.currentCommit || "").slice(0, 12) || "Unknown")}</small></span>
          <span><strong>Remote commit</strong><small>${escapeHtml((deployment.remoteCommit || "").slice(0, 12) || "Not checked")}</small></span>
          <span><strong>Working tree</strong><small>${deployment.dirty ? "Local changes detected" : "Clean"}</small></span>
          <span><strong>Remote</strong><small>${escapeHtml(deployment.remote || "origin")}</small></span>
        </div>
        ${deployment.error ? `<div class="form-message error">${escapeHtml(deployment.error)}</div>` : ""}
        ${deployment.dirty ? `<div class="form-message error">Server has local changes. The updater will not pull until the working tree is clean.</div>` : ""}
        <div class="compact-list">
          ${deploymentTargets.map((target) => `<article><span><strong>${escapeHtml(target.label || target.id || "Checkout")}</strong><small>${escapeHtml((target.currentCommit || "").slice(0, 12) || "Unknown")} local · ${escapeHtml((target.remoteCommit || "").slice(0, 12) || "remote not checked")}</small><small>${target.dirty ? "Local changes detected" : target.enabled ? "Ready" : escapeHtml(target.error || "Unavailable")}</small></span><b class="status-pill">${target.enabled && !target.dirty ? "ready" : "blocked"}</b></article>`).join("")}
        </div>
        <label><span>Deploy branch</span><input data-production-form="deployment.branch" value="${escapeHtml(deploymentBranch)}" placeholder="main" /></label>
        <div class="settings-actions"><button class="secondary-button" data-action="check-github-updates">Check remote changes</button><button class="primary-button" data-action="run-github-update" ${!deployment.enabled || deployment.dirty ? "disabled" : ""}>Update from GitHub</button></div>
        <div class="compact-list">
          ${deploymentFiles.length ? deploymentFiles.slice(0, 20).map((file) => `<article><span><strong>${escapeHtml(file.path || "")}</strong><small>${escapeHtml(file.status || "")}</small></span></article>`).join("") : `<div class="empty-state">No remote changed files detected yet.</div>`}
        </div>
        ${productionCleanupToolbar("deployment", "deployment messages", deploymentRecent)}
        <div class="compact-list production-log-list">
          ${deploymentRecent.map((item) => `<article><label class="production-record-check"><input type="checkbox" data-production-select="deployment" value="${escapeHtml(item.id)}" ${cleanupSelection("deployment").has(item.id) ? "checked" : ""} /></label><span><strong>${escapeHtml(item.status)} - ${escapeHtml(item.branch || "")}</strong><small>${escapeHtml((item.afterCommit || item.beforeCommit || "").slice(0, 12))} - ${item.updatedAt ? new Date(item.updatedAt).toLocaleString("en-IN") : ""}</small>${item.error ? `<small>${escapeHtml(item.error)}</small>` : ""}${item.log ? `<small class="deployment-log">${escapeHtml(String(item.log).slice(-900))}</small>` : ""}</span></article>`).join("") || `<div class="empty-state">No deployment attempts recorded.</div>`}
        </div>
      </article>

      <article class="work-panel production-panel">
        <div class="panel-title">${icon("mail")}<h2>Newsletters</h2></div>
        <label><span>Title</span><input data-production-form="newsletter.title" value="${escapeHtml(forms.newsletter.title)}" /></label>
        <label><span>Subject</span><input data-production-form="newsletter.subject" value="${escapeHtml(forms.newsletter.subject)}" /></label>
        <label><span>Audience</span><input data-production-form="newsletter.audience" value="${escapeHtml(forms.newsletter.audience)}" placeholder="all, subscribers, topic:ai" /></label>
        <label><span>Schedule</span><input data-production-form="newsletter.scheduledAt" type="datetime-local" value="${escapeHtml(forms.newsletter.scheduledAt)}" /></label>
        <label class="wide-field"><span>HTML content</span><textarea data-production-form="newsletter.contentHtml" rows="5">${escapeHtml(forms.newsletter.contentHtml)}</textarea></label>
        <div class="settings-actions"><button class="primary-button" data-action="save-newsletter">Save newsletter</button><button class="secondary-button" data-action="open-newsletter-suppression">Suppress email</button></div>
        <p class="settings-note">${Number(suite.newsletterSuppressions || 0)} emails are currently suppressed from newsletter sends.</p>
        <div class="compact-list">${suite.newsletters.map((item) => {
          const sent = Number(item.sent_count || 0);
          const opens = Number(item.open_count || 0);
          const clicks = Number(item.click_count || 0);
          const links = suite.newsletterLinks?.[item.id] || [];
          return `<article><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.status)}${item.scheduled_at ? ` - ${new Date(item.scheduled_at).toLocaleString("en-IN")}` : ""} - sent ${sent} - opens ${opens} (${sent ? Math.round(opens / sent * 100) : 0}%) - clicks ${clicks} (${opens ? Math.round(clicks / opens * 100) : 0}%)</small>${links.length ? `<small>Top links: ${links.slice(0, 2).map((link) => `${escapeHtml(link.url)} (${Number(link.clicks)})`).join(", ")}</small>` : ""}</span><button class="secondary-button" data-send-newsletter="${item.id}">Send</button></article>`;
        }).join("") || `<div class="empty-state">No newsletters have been created yet.</div>`}</div>
      </article>

      <article class="work-panel production-panel">
        <div class="panel-title">${icon("mail")}<h2>Email templates</h2></div>
        <label><span>Template key</span><input data-production-form="emailTemplate.key" value="${escapeHtml(forms.emailTemplate.key)}" placeholder="welcome_email" /></label>
        <label><span>Subject</span><input data-production-form="emailTemplate.subject" value="${escapeHtml(forms.emailTemplate.subject)}" /></label>
        <label><span>Status</span><select data-production-form="emailTemplate.enabled"><option value="true" ${forms.emailTemplate.enabled ? "selected" : ""}>Enabled</option><option value="false" ${!forms.emailTemplate.enabled ? "selected" : ""}>Disabled</option></select></label>
        <label class="wide-field"><span>Body</span><textarea data-production-form="emailTemplate.body" rows="5">${escapeHtml(forms.emailTemplate.body)}</textarea></label>
        <button class="primary-button" data-action="save-email-template">Save template</button>
        <div class="compact-list">${suite.emailTemplates.map((item) => `<article><span><strong>${escapeHtml(item.key)}</strong><small>${escapeHtml(item.subject || "No subject")} - ${Number(item.enabled) ? "enabled" : "disabled"}</small></span></article>`).join("") || `<div class="empty-state">No templates stored.</div>`}</div>
      </article>

      <article class="work-panel production-panel">
        <div class="panel-title">${icon("flag")}<h2>Feature flags</h2></div>
        <div class="feature-flag-presets">${["ads", "comments", "ai", "discounts", "tips", "social_login", "newsletters"].map((key) => `<button class="secondary-button" data-feature-preset="${key}">${key}</button>`).join("")}</div>
        <label><span>Flag key</span><input data-production-form="featureFlag.key" value="${escapeHtml(forms.featureFlag.key)}" placeholder="new_reader_home" /></label>
        <label><span>Description</span><input data-production-form="featureFlag.description" value="${escapeHtml(forms.featureFlag.description)}" /></label>
        <label><span>Status</span><select data-production-form="featureFlag.enabled"><option value="true" ${forms.featureFlag.enabled ? "selected" : ""}>Enabled</option><option value="false" ${!forms.featureFlag.enabled ? "selected" : ""}>Disabled</option></select></label>
        <label><span>Rollout %</span><input data-production-form="featureFlag.rolloutPercent" type="number" min="0" max="100" value="${escapeHtml(forms.featureFlag.rolloutPercent)}" /></label>
        <label><span>Roles</span><input data-production-form="featureFlag.rolesText" value="${escapeHtml(forms.featureFlag.rolesText)}" placeholder="reader,subscriber,writer" /></label>
        <label><span>Environment</span><select data-production-form="featureFlag.environment">${["all", "production", "staging", "development", "local"].map((env) => `<option value="${env}" ${forms.featureFlag.environment === env ? "selected" : ""}>${env}</option>`).join("")}</select></label>
        <label><span>Starts</span><input data-production-form="featureFlag.startsAt" type="datetime-local" value="${escapeHtml(forms.featureFlag.startsAt)}" /></label>
        <label><span>Ends</span><input data-production-form="featureFlag.endsAt" type="datetime-local" value="${escapeHtml(forms.featureFlag.endsAt)}" /></label>
        <button class="primary-button" data-action="save-feature-flag">Save flag</button>
        <div class="compact-list">${suite.featureFlags.map((item) => `<article><span><strong>${escapeHtml(item.key)}</strong><small>${escapeHtml(item.description || "")}</small><small>${Number(item.rollout_percent ?? 100)}% rollout${item.roles_json && item.roles_json !== "[]" ? ` - roles ${escapeHtml(item.roles_json)}` : ""}</small></span><b class="status-pill">${Number(item.enabled) ? "on" : "off"}</b></article>`).join("") || `<div class="empty-state">No feature flags configured.</div>`}</div>
      </article>

      <article class="work-panel production-panel">
        <div class="panel-title">${icon("card")}<h2>GST and invoices</h2></div>
        <label><span>GSTIN</span><input data-tax-setting="gstin" value="${escapeHtml(tax.gstin || "")}" /></label>
        <label><span>Invoice prefix</span><input data-tax-setting="invoicePrefix" value="${escapeHtml(tax.invoicePrefix || "INV")}" /></label>
        <label><span>Tax rate %</span><input data-tax-setting="taxRate" type="number" min="0" max="50" value="${escapeHtml(tax.taxRate ?? 18)}" /></label>
        <button class="primary-button" data-action="save-tax-settings">Save invoice settings</button>
      </article>

      <article class="work-panel production-panel">
        <div class="panel-title">${icon("calendar")}<h2>Editorial assignments</h2></div>
        <label><span>Story slug</span><input data-production-form="assignment.storySlug" value="${escapeHtml(forms.assignment.storySlug)}" /></label>
        <label><span>Assignee user ID</span><input data-production-form="assignment.assigneeUserId" value="${escapeHtml(forms.assignment.assigneeUserId)}" /></label>
        <label><span>Role</span><input data-production-form="assignment.role" value="${escapeHtml(forms.assignment.role)}" /></label>
        <label><span>Due date</span><input data-production-form="assignment.dueAt" type="datetime-local" value="${escapeHtml(forms.assignment.dueAt)}" /></label>
        <label><span>Priority</span><input data-production-form="assignment.priority" value="${escapeHtml(forms.assignment.priority)}" /></label>
        <label class="wide-field"><span>Notes</span><textarea data-production-form="assignment.notes" rows="3">${escapeHtml(forms.assignment.notes)}</textarea></label>
        <button class="primary-button" data-action="save-editorial-assignment">Assign work</button>
        <div class="compact-list">${suite.editorialAssignments.map((item) => `<article><span><strong>${escapeHtml(item.story_slug)} - ${escapeHtml(item.role)}</strong><small>${escapeHtml(item.priority || "Normal")} ${item.due_at ? `- due ${new Date(item.due_at).toLocaleString("en-IN")}` : ""}</small></span><b class="status-pill">${escapeHtml(item.status)}</b></article>`).join("") || `<div class="empty-state">No assignments yet.</div>`}</div>
      </article>

      <article class="work-panel production-panel">
        <div class="panel-title">${icon("upload")}<h2>Content importer</h2></div>
        <label><span>Source type</span><select data-production-form="import.sourceType">${["json", "csv", "wordpress", "medium"].map((type) => `<option value="${type}" ${forms.import.sourceType === type ? "selected" : ""}>${type}</option>`).join("")}</select></label>
        <label><span>Duplicates</span><select data-production-form="import.duplicateMode">${["skip", "replace", "unique"].map((mode) => `<option value="${mode}" ${forms.import.duplicateMode === mode ? "selected" : ""}>${mode}</option>`).join("")}</select></label>
        <label><span>Default status</span><select data-production-form="import.defaultStatus">${["draft", "published", "scheduled"].map((status) => `<option value="${status}" ${forms.import.defaultStatus === status ? "selected" : ""}>${status}</option>`).join("")}</select></label>
        <label><span>Default author</span><input data-production-form="import.defaultAuthor" value="${escapeHtml(forms.import.defaultAuthor)}" /></label>
        <label><span>Default topic</span><input data-production-form="import.defaultTopic" value="${escapeHtml(forms.import.defaultTopic)}" /></label>
        <label class="file-field"><span>Upload export file</span><input id="contentImportFile" type="file" accept=".json,.csv,.xml,.rss,.txt,text/csv,application/json,text/xml" /></label>
        <label class="wide-field"><span>Import content</span><textarea data-production-form="import.content" rows="8" placeholder='JSON array, CSV with title/contentHtml columns, or WordPress/Medium RSS XML'>${escapeHtml(forms.import.content)}</textarea></label>
        <div class="settings-actions"><button class="secondary-button" data-action="preview-content-import">Preview import</button><button class="primary-button" data-action="run-content-import">Import stories</button></div>
        ${state.importPreview ? `<div class="installer-guide"><strong>${Number(state.importPreview.count || 0)} stories detected</strong><p>${Number(state.importPreview.duplicates || 0)} duplicate slugs found. Duplicate mode: ${escapeHtml(state.importPreview.duplicateMode || forms.import.duplicateMode)}. ${(state.importPreview.sample || []).map((item) => escapeHtml(item.title || "Untitled")).join(", ")}</p></div>` : ""}
        ${productionCleanupToolbar("imports", "import messages", suite.imports)}
        <div class="compact-list production-log-list">${suite.imports.map((item) => { const meta = safeJson(item.metadata_json, {}); return `<article><label class="production-record-check"><input type="checkbox" data-production-select="imports" value="${escapeHtml(item.id)}" ${cleanupSelection("imports").has(item.id) ? "checked" : ""} /></label><span><strong>${escapeHtml(item.source_type)}</strong><small>${meta.rolledBackAt ? "rolled back" : escapeHtml(item.status)} - ${Number(item.imported_count || 0)} imported${meta.skippedDuplicates ? ` - ${Number(meta.skippedDuplicates)} skipped` : ""}</small></span>${item.status === "processed" && !meta.rolledBackAt ? `<button class="secondary-button danger-button" data-rollback-import="${item.id}">Rollback</button>` : ""}</article>`; }).join("") || `<div class="empty-state">No import jobs yet.</div>`}</div>
      </article>

      <article class="work-panel production-panel">
        <div class="panel-title">${icon("gauge")}<h2>Cron dashboard</h2></div>
        <div class="settings-actions"><button class="primary-button" data-action="run-production-jobs">Run due jobs</button><button class="secondary-button" data-action="queue-payout-job">Queue payouts</button></div>
        ${productionCleanupToolbar("jobs", "job messages", suite.jobs.filter((job) => ["completed", "failed", "cancelled"].includes(job.status)))}
        <div class="compact-list production-log-list">${suite.jobs.map((job) => `<article><label class="production-record-check"><input type="checkbox" data-production-select="jobs" value="${escapeHtml(job.id)}" ${cleanupSelection("jobs").has(job.id) ? "checked" : ""} ${["completed", "failed", "cancelled"].includes(job.status) ? "" : "disabled"} /></label><span><strong>${escapeHtml(job.type)}</strong><small>${escapeHtml(job.status)}${job.run_at ? ` - ${new Date(job.run_at).toLocaleString("en-IN")}` : ""}</small>${job.last_error ? `<small>${escapeHtml(job.last_error)}</small>` : ""}</span></article>`).join("") || `<div class="empty-state">No background jobs queued.</div>`}</div>
      </article>

      <article class="work-panel production-panel">
        <div class="panel-title">${icon("card")}<h2>Abandoned checkout recovery</h2></div>
        ${productionCleanupToolbar("checkout", "checkout messages", suite.abandonedCheckouts)}
        <div class="compact-list production-log-list">${suite.abandonedCheckouts.map((item) => `<article><label class="production-record-check"><input type="checkbox" data-production-select="checkout" value="${escapeHtml(item.payment_id)}" ${cleanupSelection("checkout").has(item.payment_id) ? "checked" : ""} /></label><span><strong>${escapeHtml(item.payment_id)}</strong><small>${escapeHtml(item.event_type)} - ${new Date(item.created_at).toLocaleString("en-IN")}</small></span></article>`).join("") || `<div class="empty-state">No checkout recovery events yet.</div>`}</div>
      </article>

      <article class="work-panel production-panel wide-panel">
        <div class="panel-title">${icon("download")}<h2>Analytics export</h2></div>
        <div class="export-grid">${["users", "payments", "subscriptions", "stories", "comments", "ads", "payouts"].map((type) => `<button class="secondary-button" data-export-type="${type}">${icon("download", 14)}Export ${type}</button>`).join("")}</div>
      </article>
    </section>
  `);
}

function installerGuideText(step) {
  const text = {
    server: "Confirm SQLite, uploads, and storage are writable on Hostinger before opening traffic.",
    security: "Set APP_SECRET and CRON_SECRET, then save API keys inside each provider's settings box.",
    payments: "Configure Razorpay, PayU, Cashfree, and PayPal only for supported countries, then run live gateway tests.",
    email: "Add EMAIL_API_URL and EMAIL_API_KEY so verification, recovery, newsletters, and alerts can be delivered.",
    launch: "Create at least one admin, publish core pages, run background jobs, rebuild search, and verify backups.",
  };
  return text[step] || text.server;
}

function platformHealthTemplate() {
  const configuredPayments = Object.values(state.providerStatus.payments).filter(Boolean).length;
  const eventTotal = state.adminAnalytics.eventCounts.reduce((sum, item) => sum + Number(item.count || 0), 0);
  const rec = state.adminRecommendationStatus || {};
  const openModeration = state.operations.moderation.filter((item) => item.status !== "Resolved" && item.status !== "Dismissed").length;
  const openTickets = state.operations.tickets.filter((ticket) => ticket.status !== "Resolved" && ticket.status !== "Closed").length;
  const health = [["Publishing API", "Operational", `${publishedStories().length} published`], ["Payments", configuredPayments ? "Operational" : "Unavailable", `${configuredPayments}/4 configured`], ["Email delivery", state.providerStatus.email ? "Operational" : "Unavailable", state.providerStatus.email ? "Configured" : "No provider"], ["AI provider", state.providerStatus.ai ? "Operational" : "Unavailable", state.providerStatus.ai ? "Configured" : "No provider"], ["Push notifications", state.providerStatus.push ? "Operational" : "Unavailable", state.providerStatus.push ? "Configured" : "No VAPID keys"], ["Recommendations", Number(rec.profiles || 0) ? "Operational" : "Collecting", `${Number(rec.profiles || 0).toLocaleString("en-IN")} profiles · ${Number(rec.scores || 0).toLocaleString("en-IN")} scores`]];
  return adminShellTemplate("Platform health", "Monitor reliability, delivery, APIs, indexing, moderation load, recommendations, storage, and payment operations.", `
    <section class="health-banner"><span class="health-pulse"></span><div><strong>Health is derived from current configuration and database records</strong><p>Unavailable providers remain disabled until their server credentials are supplied.</p></div></section>
    <div class="health-service-grid">${health.map(([name, status, detail]) => `<article class="${status === "Unavailable" ? "degraded" : ""}"><span>${icon(status === "Operational" ? "check" : "gauge", 17)}</span><div><strong>${name}</strong><small>${status}</small></div><b>${detail}</b></article>`).join("")}</div>
    <div class="analytics-split"><section class="analytics-chart"><header><div><h2>Recorded engagement</h2><p>Events stored by the production analytics endpoint.</p></div><strong>${eventTotal} events</strong></header><div class="line-chart health-chart">${state.adminAnalytics.eventCounts.map((item) => `<i style="height:${Math.min(100, Math.max(8, Number(item.count) * 8))}%"><em>${escapeHtml(item.event_type)}</em></i>`).join("") || `<div class="empty-state">No engagement events recorded yet.</div>`}</div></section><section class="health-queue"><h2>Operational queues</h2>${[["Moderation backlog", openModeration], ["Support tickets", openTickets], ["Active subscriptions", state.adminAnalytics.activeSubscriptions], ["Payment revenue", state.adminAnalytics.revenue / 100], ["Recommendation signals", Number(rec.signals || 0)], ["Last model train", rec.lastTrainedAt ? new Date(rec.lastTrainedAt).toLocaleString("en-IN") : "Pending"]].map(([name, count]) => `<div><span><strong>${name}</strong><em>${count}</em></span></div>`).join("")}<button class="secondary-button" data-action="rebuild-recommendations">Rebuild recommendation model</button><button class="secondary-button" data-action="rebuild-search-index">Rebuild search index</button></section></div>
  `);
}

function adminSecurityTemplate() {
  return adminShellTemplate("Security and access", "Control authentication, role permissions, audit events, backups, recovery, and suspicious activity.", securityWorkspaceTemplate(true));
}

function sessionDeviceLabel(userAgent = "") {
  const browser = /Edg\//.test(userAgent) ? "Edge" : /Firefox\//.test(userAgent) ? "Firefox" : /Chrome\//.test(userAgent) ? "Chrome" : /Safari\//.test(userAgent) ? "Safari" : "Browser";
  const device = /Android/i.test(userAgent) ? "Android" : /iPhone|iPad/i.test(userAgent) ? "iOS" : /Mac OS/i.test(userAgent) ? "macOS" : /Windows/i.test(userAgent) ? "Windows" : "Device";
  return `${device} · ${browser}`;
}

function userAvatarTemplate(user = state.user, className = "profile-avatar") {
  const avatar = safeImageUrl(user?.avatarUrl || "");
  const initials = (user?.name || "User").split(" ").map((part) => part[0]).join("").slice(0, 2);
  return `<span class="${className}">${avatar ? `<img src="${escapeHtml(avatar)}" alt="" loading="lazy" decoding="async" />` : escapeHtml(initials || "U")}</span>`;
}

function securityWorkspaceTemplate(admin = false) {
  const emailVerified = Boolean(state.securitySettings.emailVerified || state.user?.emailVerified);
  const twoFactorEnabled = Boolean(state.securitySettings.twoFactorEnabled);
  const passkeys = state.securitySettings.passkeys || [];
  const score = 35 + (emailVerified ? 25 : 0) + (twoFactorEnabled ? 25 : 0) + (state.securitySessions.length ? 15 : 0);
  const sessions = state.securitySessions.length ? state.securitySessions : [];
  return `
    <section class="security-grid">
      <div class="security-main">
        <section class="security-score"><div><span>${icon("shield", 24)}</span><strong>Security score ${Math.min(100, score)}</strong><p>${twoFactorEnabled ? "Two-factor authentication is active for this account." : emailVerified ? "Email is verified. Add an authenticator app for stronger sign-in protection." : "Verify your email before enabling stronger recovery controls."}</p></div><button class="primary-button" data-action="${twoFactorEnabled ? "disable-totp" : "setup-totp"}">${twoFactorEnabled ? "Disable 2FA" : "Set up 2FA"}</button></section>
        <section class="security-controls">
          <article><span>${icon(emailVerified ? "check" : "lock", 16)}</span><div><strong>Email verification</strong><small>${emailVerified ? "Verified" : state.providerStatus.email ? "Send verification email" : "Use local verification link until email API is configured"}</small></div><button class="secondary-button" data-action="request-email-verification" ${emailVerified ? "disabled" : ""}>${emailVerified ? "Verified" : "Verify"}</button></article>
          <article><span>${icon(twoFactorEnabled ? "check" : "lock", 16)}</span><div><strong>Two-factor authentication</strong><small>${twoFactorEnabled ? "Authenticator app required during sign-in" : "Generate a secret, then confirm the 6-digit code"}</small></div><button class="secondary-button" data-action="${twoFactorEnabled ? "disable-totp" : "setup-totp"}">${twoFactorEnabled ? "Disable" : "Set up"}</button></article>
          <article><span>${icon("lock", 16)}</span><div><strong>Login alerts</strong><small>${state.providerStatus.email ? "Email provider available for alerts" : "Email API key required for delivery"}</small></div><button class="secondary-button" disabled>${state.providerStatus.email ? "Ready" : "Needs email API"}</button></article>
          <article><span>${icon(emailVerified ? "check" : "lock", 16)}</span><div><strong>Account recovery</strong><small>${emailVerified ? "Verified email can receive recovery links" : "Verify email first"}</small></div><button class="secondary-button" disabled>${emailVerified ? "Enabled" : "Unavailable"}</button></article>
        </section>
        <section class="session-panel"><header><h2>Passkeys</h2><button class="secondary-button" data-action="enable-passkey" ${emailVerified ? "" : "disabled"}>Add passkey</button></header>${passkeys.map((passkey) => `<article><span>${icon(passkey.needsReRegistration ? "gauge" : "lock", 16)}</span><div><strong>${escapeHtml(passkey.credentialId || passkey.id)}</strong><small>${passkey.needsReRegistration ? "Legacy passkey - remove and add it again to enable login" : `Created ${new Date(passkey.createdAt).toLocaleString()}${passkey.lastUsedAt ? ` - Last used ${new Date(passkey.lastUsedAt).toLocaleString()}` : ""}`}</small></div><button class="text-button" data-passkey-delete="${passkey.id}">Remove</button></article>`).join("") || `<div class="empty-state">No passkeys are registered yet.</div>`}</section>
        <section class="session-panel"><header><h2>Sessions and devices</h2><button class="secondary-button" data-action="signout-other-sessions" ${sessions.length > 1 ? "" : "disabled"}>Sign out others</button></header>${sessions.map((session) => `<article><span>${icon("gauge", 16)}</span><div><strong>${escapeHtml(sessionDeviceLabel(session.user_agent))}</strong><small>${escapeHtml(session.ip_address || "Unknown network")} · Last active ${new Date(session.last_seen_at).toLocaleString()}</small></div>${session.id === state.currentSessionId ? `<b>Current</b>` : `<button class="text-button" data-session-revoke="${session.id}">Revoke</button>`}</article>`).join("") || `<div class="empty-state">No active sessions could be loaded.</div>`}</section>
      </div>
      ${admin ? permissionMatrixTemplate() : ""}
      <aside class="audit-panel"><h2>${admin ? "Security status" : "Recent security activity"}</h2><article><span></span><div><strong>${sessions.length} active session${sessions.length === 1 ? "" : "s"}</strong><small>Loaded from the session database</small><time>${new Date().toLocaleString()}</time></div></article><article><span></span><div><strong>Email ${emailVerified ? "verified" : "not verified"}</strong><small>${escapeHtml(state.user?.email || "")}</small><time>Account status</time></div></article>${admin ? `<div class="backup-state"><strong>Backup verification</strong><span>Creates a SQLite backup copy and verifies it can be opened.</span><button class="secondary-button" data-action="verify-backup">Run verification</button><small>${escapeHtml(state.securityMessage || "No recent backup verification in this session.")}</small></div>` : ""}</aside>
    </section>
  `;
}

function permissionMatrixTemplate() {
  return `<section class="session-panel"><header><h2>Role permissions</h2><button class="secondary-button" data-action="create-permission-rule">Add permission</button></header>${state.adminPermissions.map((item) => `<article><span>${icon(Number(item.allowed) ? "check" : "lock", 16)}</span><div><strong>${escapeHtml(item.role)} - ${escapeHtml(item.permission)}</strong><small>${Number(item.allowed) ? "Allowed" : "Denied"}${item.updated_at ? ` - Updated ${new Date(item.updated_at).toLocaleString("en-IN")}` : ""}</small></div><button class="text-button" data-action="create-permission-rule" data-role="${escapeHtml(item.role)}" data-permission="${escapeHtml(item.permission)}">${Number(item.allowed) ? "Edit" : "Enable"}</button></article>`).join("") || `<div class="empty-state">No custom role permissions have been stored yet.</div>`}</section>`;
}

function securityCenterTemplate() {
  return `<main class="account-center"><header><h1>Security</h1><p>Protect your account, review devices, and manage recovery methods.</p></header>${state.securityMessage ? `<div class="payment-message">${escapeHtml(state.securityMessage)}</div>` : ""}${securityWorkspaceTemplate(false)}</main>`;
}

function aboutPageTemplate() {
  return `<main class="account-center"><header><h1>About ${escapeHtml(siteName())}</h1><p>${escapeHtml(siteName())} is a publishing and membership platform for thoughtful stories, independent writers, publications, and reader-first communities.</p></header>
    <section class="privacy-layout"><div class="privacy-controls">
      <section><h2>What we do</h2><p>We help readers discover useful writing, save and continue articles, follow writers and topics, and support creators through memberships, tips, and paid publications.</p></section>
      <section><h2>For writers</h2><p>Writers get publishing tools, editorial workflows, analytics, newsletters, scheduled posts, reader engagement, and payout records from one workspace.</p></section>
      <section><h2>For members</h2><p>Members get personalized reading, privacy controls, saved articles, reading history, subscriptions, and account security tools.</p></section>
    </div><aside class="privacy-actions"><h2>Public links</h2><button data-route="/terms">${icon("link", 16)}<span><strong>Terms</strong><small>Platform rules and account conditions</small></span></button><button data-route="/privacy">${icon("shield", 16)}<span><strong>Privacy</strong><small>Data controls and preferences</small></span></button><button data-route="/support">${icon("comment", 16)}<span><strong>Support</strong><small>Help and contact options</small></span></button></aside></section>
  </main>`;
}

function contactPageTemplate() {
  const contactEmail = state.gatewaySettings.contactEmail || "support@inkriver.local";
  return `<main class="account-center"><header><h1>Contact us</h1><p>Reach the ${escapeHtml(siteName())} team for publishing support, membership help, partnerships, advertising, and platform operations.</p></header>
    <section class="privacy-layout"><div class="privacy-controls">
      <section><h2>General support</h2><p>Use the support center for account, payment, subscription, security, publishing, or technical questions.</p><button class="primary-button" data-route="/support">${icon("comment", 16)}Open support center</button></section>
      <section><h2>Email</h2><p>Send detailed requests, legal notices, or partnership enquiries to <strong>${escapeHtml(contactEmail)}</strong>.</p><a class="secondary-button contact-mail-link" href="mailto:${escapeHtml(contactEmail)}">${icon("mail", 16)}Email us</a></section>
      <section><h2>For creators and advertisers</h2><p>Writers, publications, sponsors, and media partners can contact us for onboarding, campaign setup, paid memberships, or payout questions.</p></section>
    </div><aside class="privacy-actions"><h2>Quick links</h2><button data-route="/about">${icon("link", 16)}<span><strong>About us</strong><small>What ${escapeHtml(siteName())} does</small></span></button><button data-route="/security">${icon("lock", 16)}<span><strong>Security</strong><small>Account protection</small></span></button><button data-route="/privacy">${icon("shield", 16)}<span><strong>Privacy</strong><small>Data controls</small></span></button></aside></section>
  </main>`;
}

function termsPageTemplate() {
  const contactEmail = state.gatewaySettings.contactEmail || "support@nitross.com";
  return `<main class="legal-page">
    <header class="legal-hero"><span class="eyebrow">Legal · Public</span><h1>Terms of use</h1><p>These terms explain the rules for accessing and using ${escapeHtml(siteName())}, including reading, publishing, memberships, business profiles, digital resources, payments, and community participation.</p><div class="legal-meta"><span>Last updated 9 November 2026</span><span>Applies to visitors and account holders</span></div></header>
    <section class="legal-highlight-grid" aria-label="Terms summary"><article>${icon("check", 20)}<strong>Use the platform lawfully</strong><p>Respect people, intellectual property, security, and applicable law.</p></article><article>${icon("pen", 20)}<strong>Own what you publish</strong><p>You remain responsible for content, disclosures, permissions, and accuracy.</p></article><article>${icon("card", 20)}<strong>Review payment terms</strong><p>Prices, billing periods, taxes, renewals, and provider terms are shown before payment.</p></article></section>
    <section class="legal-layout">
      <nav class="legal-toc" aria-label="Terms sections"><strong>On this page</strong>${[["acceptance","Acceptance"],["accounts","Accounts"],["platform","Platform services"],["content","Publishing and content"],["community","Community conduct"],["commerce","Memberships and payments"],["creators","Creator earnings"],["business","Profiles and resources"],["technology","AI and third parties"],["intellectual-property","Intellectual property"],["privacy-compliance","Privacy and cookies"],["enforcement","Moderation and termination"],["availability","Availability and liability"],["law","Governing law"],["changes","Changes and contact"]].map(([id,label]) => `<a href="#${id}">${label}</a>`).join("")}</nav>
      <div class="legal-document">
        <article id="acceptance"><span>01</span><h2>Acceptance and eligibility</h2><p>By visiting, creating an account, purchasing, publishing, or otherwise using ${escapeHtml(siteName())}, you agree to these terms and the Privacy Policy. If you do not agree, do not use the platform.</p><p>You must be legally capable of entering into these terms. If you are under 18, a parent or lawful guardian must consent to and supervise your use where required by law. We may restrict features involving payments, publishing, business listings, or personal-data processing when age or authority cannot be appropriately verified.</p></article>
        <article id="accounts"><span>02</span><h2>Accounts, identity, and security</h2><p>Provide accurate information, keep it current, protect your password and recovery methods, and promptly report suspected unauthorised access. You are responsible for activity performed through your account unless applicable law provides otherwise.</p><p>Do not impersonate another person, create deceptive accounts, transfer an account without permission, share credentials to bypass plan limits, or interfere with authentication, sessions, passkeys, two-factor authentication, or role permissions.</p></article>
        <article id="platform"><span>03</span><h2>Platform services and feature access</h2><p>${escapeHtml(siteName())} may provide public stories, personalised recommendations, saved reading, translations, audio, comments, publications, newsletters, business-network profiles, digital resources, memberships, creator tools, analytics, advertising, moderation, and support. Availability can depend on account status, role, plan, geography, device, provider configuration, and editorial approval.</p><p>Feature descriptions are not a guarantee that every feature will always be available. We may improve, replace, limit, pause, or discontinue features for security, legal, operational, or product reasons.</p></article>
        <article id="content"><span>04</span><h2>Publishing, licences, and editorial standards</h2><p>You retain ownership of content you submit. You grant ${escapeHtml(siteName())} a worldwide, non-exclusive, royalty-free licence to host, reproduce, format, adapt for accessibility and device display, distribute, promote, index, and make that content available through the platform and its configured channels for operating and promoting the service. This licence ends when content is removed, except for lawful retention, backups, prior distributions, and records needed to protect rights or comply with law.</p><p>You must have the rights and permissions required for text, images, media, data, trademarks, and personal information you publish. Disclose sponsorships, conflicts, affiliate relationships, AI assistance where appropriate, and material corrections. We may edit presentation, request evidence or corrections, add labels, decline publication, reduce distribution, or remove content under editorial and moderation policies.</p></article>
        <article id="community"><span>05</span><h2>Community conduct and prohibited use</h2><p>Do not use the platform for unlawful activity; threats or harassment; hate or targeted abuse; sexual exploitation; fraud; spam; malware; scraping that disrupts service; deceptive engagement; plagiarism; privacy violations; infringement; dangerous misinformation; or attempts to evade moderation, payment, access, or security controls.</p><p>Comments, messages, reports, reviews, and business claims must be genuine and relevant. Do not submit false complaints, manipulate metrics, disclose another person’s private information, or upload material that creates avoidable security or legal risk.</p></article>
        <article id="commerce"><span>06</span><h2>Memberships, purchases, billing, and refunds</h2><p>Before payment, review the displayed price, currency, billing period, taxes, discount conditions, included capabilities, renewal terms, and gateway details. Payments may be processed by third-party providers whose terms also apply. Access starts only after successful server-side payment verification.</p><p>Recurring memberships continue for the selected period until cancelled where recurring billing is enabled. Cancellation generally stops future renewal and does not automatically reverse a completed charge. Refunds, failed payments, chargebacks, gifts, tips, discounts, and taxes are handled according to the displayed offer, applicable law, and payment-provider rules. Nothing in these terms limits mandatory consumer rights.</p></article>
        <article id="creators"><span>07</span><h2>Creator access, analytics, and earnings</h2><p>Publishing and earning tools may require identity, role, editorial, membership, tax, payout, or account checks. Analytics and earnings figures can be estimated, delayed, adjusted for invalid activity, refunds, chargebacks, taxes, provider fees, moderation outcomes, or corrected attribution.</p><p>Creators are responsible for accurate payout and tax information and for complying with advertising, endorsement, intellectual-property, and professional obligations. No minimum audience, revenue, distribution, ranking, or payout is guaranteed.</p></article>
        <article id="business"><span>08</span><h2>Business profiles and digital resources</h2><p>Company and founder profiles must be accurate, authorised, and supported by appropriate evidence. Claiming or editing a profile does not imply endorsement, verification, investment advice, or a commercial relationship with ${escapeHtml(siteName())}.</p><p>Resource owners must have the right to sell or share uploaded templates, prompts, files, guides, and tools. Buyers receive only the access or licence described on the resource page. Do not redistribute, resell, or remove attribution unless the stated licence permits it.</p></article>
        <article id="technology"><span>09</span><h2>AI-assisted features, translations, and external services</h2><p>AI assistance, summaries, recommendations, translations, audio, search, and automated checks may be incomplete or inaccurate. Review outputs before relying on or publishing them. Do not submit confidential or sensitive information to an AI feature unless the interface expressly supports that use.</p><p>OAuth, payments, email, push notifications, hosting, analytics, AI, media, and other integrations may be operated by third parties. Their services, availability, and independent terms or privacy practices are outside our direct control.</p></article>
        <article id="intellectual-property"><span>10</span><h2>Intellectual property and reports</h2><p>The platform software, interface, brand, original editorial material, and related rights belong to ${escapeHtml(siteName())} or its licensors. These terms do not grant permission to copy the service, misuse trademarks, reverse engineer protected components, or create a competing database through unauthorised extraction.</p><p>If you believe content infringes your rights, provide the work identified, the allegedly infringing material, your contact details, your authority, and a good-faith statement through the configured contact or support channel. We may request verification and take proportionate action.</p></article>
        <article id="privacy-compliance"><span>10A</span><h2>Privacy, cookies, and jurisdiction-specific law</h2><p>Our handling of personal data is described in the Privacy Policy. For people in India, we design relevant processing and rights workflows around the Digital Personal Data Protection Act, 2023 and rules as their provisions commence. Where the EU General Data Protection Regulation applies to an individual or processing activity, we apply its principles and an appropriate lawful basis; where the UK GDPR and Data Protection Act 2018 apply, we follow the corresponding UK framework. Other local privacy, consumer, communications, and children’s laws may also apply according to location and activity.</p><p>Essential storage may be used for security, sign-in, checkout, fraud prevention, and requested functionality. Optional analytics, personalisation, and advertising storage stays disabled until a visitor makes a choice where consent is required. Visitors can accept, reject, or configure optional categories with comparable controls and reopen Cookie settings from the footer.</p><p>No statement in these terms removes a mandatory privacy right. If local law provides stronger protection than these terms, that protection continues to apply.</p></article>        <article id="enforcement"><span>11</span><h2>Moderation, suspension, and termination</h2><p>We may investigate reports and take proportionate action, including warnings, labels, reach limits, content removal, feature restrictions, payout holds, account suspension, or termination. Urgent action may be taken to protect users, evidence, the platform, or legal compliance.</p><p>You may stop using the service and request account deletion through available privacy controls. Some records may be retained for unresolved transactions, fraud prevention, security, legal claims, tax, accounting, moderation integrity, or other lawful requirements.</p></article>
        <article id="availability"><span>12</span><h2>Availability, disclaimers, and responsibility</h2><p>The service is provided on an “as available” basis. We work to maintain a reliable and secure platform but do not promise uninterrupted availability, error-free content, permanent storage, or that every story, profile, recommendation, AI output, business claim, or user submission is accurate.</p><p>To the extent permitted by law, ${escapeHtml(siteName())} is not responsible for indirect, incidental, special, or consequential loss arising from use of the platform. Our aggregate responsibility will not exceed the amount you paid directly to ${escapeHtml(siteName())} for the affected service during the preceding twelve months, except where a limitation is prohibited by law.</p></article>
        <article id="law"><span>13</span><h2>Governing law and disputes</h2><p>These terms are governed by the laws of India. Before starting formal proceedings, contact us and allow a reasonable opportunity to resolve the issue. Courts and tribunals having jurisdiction under applicable Indian law will govern unresolved disputes. Mandatory consumer, data-protection, and statutory rights remain unaffected.</p></article>
        <article id="changes"><span>14</span><h2>Changes, notices, and contact</h2><p>We may update these terms when the service, law, or risk environment changes. Material updates will be communicated through an appropriate platform notice, account message, or email where required. Continued use after an effective update means the revised terms apply, subject to applicable law.</p><p>Questions or legal notices can be sent to <a href="mailto:${escapeHtml(contactEmail)}">${escapeHtml(contactEmail)}</a>. For account-specific help, sign in and open Support from your dashboard.</p><div class="legal-related"><button data-route="/privacy-policy">${icon("shield", 16)}Read the Privacy Policy</button><button data-route="/support">${icon("comment", 16)}Open Support</button></div></article>
      </div>
    </section>
  </main>`;
}

function privacyCenterTemplate() {
  if (!state.user) return publicPrivacyPolicyTemplate();
  const connectedAccounts = ["google", "facebook"].map((provider) => ({
    provider,
    name: provider === "google" ? "Google" : "Facebook",
    account: state.socialAccounts.find((item) => item.provider === provider),
  }));
  return `<main class="account-center"><header><h1>Privacy center</h1><p>Control your data, cookies, recommendations, connected accounts, and account lifecycle.</p></header>
    ${state.privacyMessage ? `<div class="payment-message">${escapeHtml(state.privacyMessage)}</div>` : ""}
    <section class="privacy-layout"><div class="privacy-controls">
      ${privacyToggleTemplate("Personalized recommendations", "personalized", "Use reading activity, follows, saves, and interests to rank your feed.", state.preferences.personalized)}
      ${privacyToggleTemplate("Activity tracking", "tracking", "Store reading progress, history, and engagement signals.", state.preferences.tracking)}
      <section><h2>Cookie preferences</h2><p>Essential cookies remain enabled for security and account access.</p>${Object.entries(state.preferences.cookies).map(([key, value]) => `<label><span><strong>${key[0].toUpperCase()+key.slice(1)}</strong><small>${key === "essential" ? "Required for sign-in and payments" : "Optional measurement and personalization"}</small></span><input type="checkbox" data-cookie="${key}" ${value ? "checked" : ""} ${key === "essential" ? "disabled" : ""}></label>`).join("")}</section>
      <section><h2>Connected accounts</h2>${connectedAccounts.map(({ provider, name, account }) => `<article><span>${name[0]}</span><div><strong>${name}</strong><small>${account ? `Connected · ${escapeHtml(account.email || "")}` : state.providerStatus.social[provider] ? "Available to connect" : "Provider not configured"}</small></div><button class="secondary-button" ${account ? `data-social-disconnect="${provider}"` : `data-social-login="${provider}"`} ${!account && !state.providerStatus.social[provider] ? "disabled" : ""}>${account ? "Disconnect" : "Connect"}</button></article>`).join("")}</section>
      <section><h2>Mobile app preferences</h2>${[["offlineSavedArticles", "Offline saved articles", "Cache saved stories for the PWA reader"], ["backgroundSync", "Background sync", "Queue reading events while offline"], ["pushDigest", "Push digest", "Receive configured publication and membership alerts"]].map(([key, label, help]) => `<label><span><strong>${label}</strong><small>${help}</small></span><input type="checkbox" data-pwa-setting="${key}" ${state.pwaSettings[key] ? "checked" : ""}></label>`).join("")}<button class="secondary-button wide-button" data-action="save-pwa-settings">Save mobile preferences</button></section>
    </div><aside class="privacy-actions"><h2>Your data</h2><button data-action="download-data">${icon("link", 16)}<span><strong>Download your data</strong><small>Articles, comments, history, follows, and account details</small></span></button><button data-action="clear-history">${icon("eye", 16)}<span><strong>Clear reading history</strong><small>Remove opened stories and saved reading positions</small></span></button><button class="danger-zone" data-action="request-account-deletion">${icon("close", 16)}<span><strong>Delete account</strong><small>Start the verified account deletion process</small></span></button><button data-route="/privacy-policy">${icon("shield", 16)}<span><strong>Privacy Policy</strong><small>How ${escapeHtml(siteName())} handles personal data</small></span></button><div class="privacy-note">Privacy changes are recorded in your security activity log.</div></aside></section>
  </main>`;
}

function publicPrivacyPolicyTemplate() {
  const contactEmail = state.gatewaySettings.contactEmail || "privacy@nitross.com";
  return `<main class="legal-page">
    <header class="legal-hero privacy"><span class="eyebrow">Privacy · Public</span><h1>How Nitross handles personal data</h1><p>This policy explains what personal data we process, why we process it, how we protect it, and the choices and rights available to people who visit or use ${escapeHtml(siteName())}.</p><div class="legal-meta"><span>Last updated 9 November 2026</span><span>Designed for the DPDP Act, 2023 and notified rules</span></div></header>
    <section class="legal-highlight-grid" aria-label="Privacy commitments"><article>${icon("eye", 20)}<strong>Purpose before collection</strong><p>We describe why data is needed and limit processing to relevant purposes.</p></article><article>${icon("shield", 20)}<strong>Reasonable safeguards</strong><p>We use layered access, session, operational, and technical protections.</p></article><article>${icon("users", 20)}<strong>Rights and choices</strong><p>You can seek access, correction, erasure, consent withdrawal, and grievance help.</p></article></section>
    <section class="legal-layout">
      <nav class="legal-toc" aria-label="Privacy sections"><strong>On this page</strong>${[["scope","Scope"],["data","Data we process"],["purposes","Why we process it"],["consent","Consent and choices"],["cookies","Cookies"],["sharing","Sharing and processors"],["retention","Retention and erasure"],["security-safeguards","Security"],["breaches","Data breaches"],["rights","Your rights"],["children","Children"],["transfers","International processing"],["global-privacy","Global frameworks"],["grievances","Grievances"],["updates-privacy","Updates"]].map(([id,label]) => `<a href="#${id}">${label}</a>`).join("")}</nav>
      <div class="legal-document">
        <article id="scope"><span>01</span><h2>Scope and our role</h2><p>This policy applies to ${escapeHtml(siteName())} websites, progressive web app experiences, accounts, stories, publications, memberships, comments, business profiles, resources, creator tools, communications, and support services that link to it.</p><p>For personal data whose purpose and means we determine, ${escapeHtml(siteName())} acts as the Data Fiduciary under India’s Digital Personal Data Protection Act, 2023. Some providers process data for us as Data Processors; others, such as payment or OAuth providers, may independently determine parts of their processing.</p></article>
        <article id="data"><span>02</span><h2>Personal data we may process</h2><ul><li><strong>Account and identity:</strong> name, email, username, profile details, role, verification state, connected-account identifiers, and authentication records.</li><li><strong>Content and community:</strong> stories, drafts, media, comments, messages, reports, follows, lists, profile claims, support requests, and attachments you submit.</li><li><strong>Reading and preference data:</strong> interests, saves, reading progress and history, recommendations, language, theme, accessibility settings, cookie choices, and communication preferences.</li><li><strong>Commerce and creator records:</strong> plan, orders, invoices, transaction references, discount use, subscriptions, tips, earnings, payout status, tax-related details, and resource access. Full payment credentials are ordinarily handled by configured payment providers rather than stored by Nitross.</li><li><strong>Device and security data:</strong> IP address, user agent, session identifiers, device/browser details, sign-in events, passkey identifiers, security activity, error logs, and anti-abuse signals.</li><li><strong>Business data:</strong> company or founder information, professional contact details, ownership or role claims, verification evidence, and public profile material.</li></ul></article>
        <article id="purposes"><span>03</span><h2>Why we process personal data</h2><p>We process relevant data to create and secure accounts; provide requested content and features; remember preferences; personalise feeds where enabled; process verified transactions; administer memberships and resource access; operate creator, publication, business-network, moderation, and support workflows; communicate service and security information; prevent abuse and fraud; measure and improve performance; maintain records; resolve disputes; and comply with law.</p><p>Processing is based on consent where consent is required, on data voluntarily provided for a requested purpose, on other legitimate uses recognised by applicable law, or on processing required or authorised by law. We do not seek consent for data that is unnecessary for the stated purpose.</p></article>
        <article id="consent"><span>04</span><h2>Notice, consent, and your choices</h2><p>Where consent is the basis, we aim to present a clear notice describing the personal data, specific purpose, service enabled, and a way to exercise rights or raise a grievance. Consent should be free, specific, informed, unconditional, unambiguous, and given through a clear affirmative action.</p><p>You may withdraw consent as easily as reasonably possible through available account settings, privacy controls, unsubscribe actions, or by contacting us. Withdrawal does not make earlier lawful processing invalid and may prevent a feature that needs that data from continuing. Processing required by law or for unresolved transactions, security, or legal claims may continue where permitted.</p></article>
        <article id="cookies"><span>05</span><h2>Cookies, local storage, and similar technology</h2><p>Essential storage supports sign-in, sessions, security, payment state, preferences, and core operation. Optional analytics, personalisation, advertising, or push features are used according to their availability and your choices. Logged-in users can manage available cookie, recommendation, tracking, mobile, and communication settings in the Privacy Center.</p><p>Browser controls can remove or block storage, but disabling essential technology may break account access, saved preferences, payments, or other requested functionality.</p></article>
        <article id="sharing"><span>06</span><h2>When data may be shared</h2><p>We may share only relevant data with configured infrastructure, hosting, database, payment, email, push, OAuth, analytics, AI, translation, media, fraud-prevention, professional-adviser, and support providers so they can perform defined services. Provider availability and identities can change as platform configuration evolves.</p><p>We may also disclose information when authorised or required by law, to protect people or platform security, to investigate abuse or fraud, during a business reorganisation with appropriate safeguards, or when you deliberately publish information to a public profile, story, comment, publication, or business listing. We do not treat the sale of personal data as a platform feature.</p></article>
        <article id="retention"><span>07</span><h2>Retention, deletion, and backups</h2><p>We keep personal data only while needed for the stated purpose or another lawful requirement. Retention can vary for account records, content, transactions, invoices, payouts, security logs, moderation evidence, support cases, legal claims, backups, and regulatory obligations.</p><p>When the purpose ends and retention is not legally necessary, we erase or de-identify relevant data and instruct applicable processors to do the same. Account deletion may be verified and delayed where necessary to prevent fraud, complete transactions, preserve evidence, meet tax or accounting duties, or comply with law. Backup copies age out through controlled retention cycles rather than being individually edited immediately.</p></article>
        <article id="security-safeguards"><span>08</span><h2>How we protect personal data</h2><p>We use safeguards appropriate to the nature and risk of processing, including role-based access, authentication and session controls, password protection, optional passkeys and two-factor authentication, input validation, audit and security records, provider credential separation, database and backup procedures, moderation controls, and transport security when the service is deployed over HTTPS.</p><p>No online system is risk-free. Protect your credentials, enable available account protections, keep recovery information current, and report suspicious activity promptly. Security details may be limited where disclosure would weaken protection.</p></article>
        <article id="breaches"><span>09</span><h2>Personal data breaches</h2><p>We maintain processes to assess, contain, investigate, document, and remediate suspected personal-data breaches. Where the DPDP Act, notified rules, or another applicable law requires it, we will notify affected Data Principals and the Data Protection Board of India in the prescribed form and timeframe, including known impact and protective steps.</p></article>
        <article id="rights"><span>10</span><h2>Your data rights</h2><p>Subject to applicable law and the notified commencement timeline, you may request: a summary of personal data being processed and processing activities; information about relevant sharing; correction, completion, or updating; erasure when retention is no longer necessary; withdrawal of consent; grievance redressal; and nomination of another individual to exercise rights in the event of death or incapacity.</p><p>We may verify identity and authority before fulfilling a request. Requests should be accurate and genuine; the DPDP Act also requires Data Principals not to impersonate, suppress material information, submit false or frivolous grievances, or provide inauthentic information when exercising rights.</p><div class="legal-callout"><strong>Account holders</strong><p>Sign in to use the Privacy Center for available downloads, history controls, preferences, connected accounts, and account deletion.</p><button class="primary-button" data-route="/login">Sign in to Privacy Center</button></div></article>
        <article id="children"><span>11</span><h2>Children and lawful guardians</h2><p>Under the DPDP Act, a child is an individual under 18. Before processing a child’s personal data where the law requires it, verifiable consent of a parent or lawful guardian must be obtained. We do not intend to process children’s data in a way likely to harm well-being or to use tracking, behavioural monitoring, or targeted advertising directed at children where prohibited.</p><p>If you believe a child has provided personal data without appropriate authority, contact us so we can review and take suitable action. Certain account, payment, publishing, or business features may be restricted when age or guardian authority cannot be verified.</p></article>
        <article id="transfers"><span>12</span><h2>Processing outside India</h2><p>Some configured service providers may process data outside India. Where this occurs, we will apply contractual, technical, and organisational safeguards appropriate to the service and follow any country or territory restrictions notified by the Central Government, as well as any other Indian law providing a higher level of protection or transfer restriction.</p></article>
        <article id="global-privacy"><span>12A</span><h2>India, EEA, UK, and global privacy frameworks</h2><p><strong>India:</strong> the DPDP Act framework uses consent and recognised legitimate uses, with notice, security, breach response, grievance, access-related, correction, erasure, and nomination obligations applying according to notified commencement. References to GDPR do not replace India’s DPDP framework.</p><p><strong>European Economic Area:</strong> where the EU GDPR applies, processing must rely on an applicable lawful basis such as consent, contract, legal obligation, vital interests, public task, or legitimate interests balanced against individual rights. We apply the principles of lawfulness, fairness and transparency; purpose limitation; data minimisation; accuracy; storage limitation; integrity and confidentiality; and accountability. Applicable rights can include information, access, rectification, erasure, restriction, portability, objection, withdrawal of consent, and safeguards concerning solely automated decisions. Individuals may also complain to their competent supervisory authority.</p><p><strong>United Kingdom:</strong> where UK data-protection law applies, corresponding UK GDPR and Data Protection Act rights and lawful-basis requirements are respected. Where required, restricted transfers use an applicable adequacy route, contractual safeguard, or lawful exception.</p><p><strong>International transfers:</strong> when GDPR-covered personal data is made available outside the EEA or UK, we assess the transfer mechanism and use applicable safeguards, such as an adequacy decision or approved contractual clauses, together with supplementary technical and organisational measures where needed. India-related transfers remain subject to restrictions notified under Indian law.</p><p>Rights and obligations depend on the user’s location, our establishment and targeting, the processing purpose, and applicable exemptions. Where legally required, we will publish details of an EU/UK representative or data-protection contact and complete any required data-protection impact assessment.</p></article>
        <article id="grievances"><span>13</span><h2>Questions, rights requests, and grievances</h2><p>Contact our privacy response point at <a href="mailto:${escapeHtml(contactEmail)}">${escapeHtml(contactEmail)}</a> with the account email, the right or concern involved, and enough detail to investigate. Do not send passwords, one-time codes, or unnecessary identity documents by ordinary email.</p><p>We will acknowledge and address grievances through the mechanism and period applicable to us. The DPDP framework generally requires a Data Principal to first use the Data Fiduciary’s grievance process before approaching the Data Protection Board of India.</p><div class="legal-related"><a href="https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf" target="_blank" rel="noopener noreferrer">Official DPDP Act</a><a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf" target="_blank" rel="noopener noreferrer">Official DPDP Rules</a><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj" target="_blank" rel="noopener noreferrer">Official EU GDPR</a><a href="https://www.edpb.europa.eu/sme-data-protection-guide_en" target="_blank" rel="noopener noreferrer">EDPB guidance</a></div></article>
        <article id="updates-privacy"><span>14</span><h2>Policy changes and phased commencement</h2><p>The DPDP Act and Rules have provisions that commence according to government notifications and a phased timeline. We will update platform practices, notices, controls, and this policy as applicable obligations take effect or our processing changes.</p><p>Material policy updates will be communicated through an appropriate website, account, or email notice where required. The “Last updated” date identifies the current published version.</p></article>
      </div>
    </section>
  </main>`;
}

function privacyToggleTemplate(title, key, description, enabled) {
  return `<section><label><span><strong>${title}</strong><small>${description}</small></span><input type="checkbox" data-privacy-toggle="${key}" ${enabled ? "checked" : ""}></label></section>`;
}

function adminTemplate() {
  const publishedCount = state.stories.filter((story) => story.status === "published").length;
  const draftCount = state.stories.length - publishedCount;
  const seoConfigured = [state.siteSeo.homepageSeoTitle, state.siteSeo.homepageMetaDescription, state.siteSeo.organizationName]
    .filter((value) => String(value || "").trim()).length;
  const moderationOpen = state.operations.moderation.filter((item) => item.status !== "Resolved" && item.status !== "Dismissed");
  return `
    ${adminShellTemplate("Dashboard", "A focused overview of publishing, members, revenue, moderation, and search health.", `
      <section class="dashboard-grid">
        ${metricTemplate("users", "Users", state.users.length.toLocaleString("en-IN"), `${state.users.filter((user) => user.status === "active").length} active`)}
        ${metricTemplate("pen", "Published blogs", String(publishedCount), `${draftCount} drafts`)}
        ${metricTemplate("card", "Collected revenue", formatINR(Math.round(state.adminAnalytics.revenue / 100)), `${state.adminAnalytics.activeSubscriptions} active subscriptions`)}
        ${metricTemplate("chart", "SEO setup", `${seoConfigured}/3`, state.siteSeo.enableSchema ? "Schema enabled" : "Schema disabled")}
      </section>
      <section class="admin-overview-grid">
        ${adminShortcutTemplate("pen", "Blog management", "Edit, draft, publish, delete, and review every story.", "/admin/blogs", `${state.stories.length} posts`)}
        ${adminShortcutTemplate("users", "User management", "Search members and manage roles, plans, suspensions, or deletion.", "/admin/users", `${state.users.length} users`)}
        ${adminShortcutTemplate("gauge", "Site SEO", "Control search appearance, sitemaps, schema, robots, and verification.", "/admin/seo", "Site-wide")}
        ${adminShortcutTemplate("card", "Pricing & plans", "Create plans and control exactly which platform features each tier unlocks.", "/admin/pricing", `${state.plans.length} plans`)}
        ${adminShortcutTemplate("gauge", "Settings", "Manage payments, currencies, menus, publications, and social sign-in.", "/admin/settings", "Platform")}
      </section>
      <section class="admin-dashboard-columns">
        <div class="work-panel">
          <div class="panel-title">${icon("filter")}<h2>Moderation queue</h2></div>
          ${moderationOpen.slice(0, 5).map((item) => `<div class="queue-row"><div><strong>${escapeHtml(item.subject)}</strong><span>${item.risk} risk - ${item.status}</span></div><button class="secondary-button" data-resolve-mod="${item.id}">Resolve</button></div>`).join("") || `<div class="empty-state">No open moderation cases.</div>`}
        </div>
        <div class="work-panel">
          <div class="panel-title">${icon("spark")}<h2>Ad inventory</h2></div>
          ${["Leaderboard", "Medium rectangle", "Native story", "Mobile sticky"].map((slot) => `<div class="inventory-row"><span>${slot}</span><strong>Available</strong></div>`).join("")}
          <button class="full-button" data-route="/">View live placements</button>
        </div>
      </section>
    `)}
  `;
}

function adminShellTemplate(title, description, content, actions = "") {
  let navItems = [
    ["chart", "Dashboard", "/admin"],
    ["pen", "Blogs", "/admin/blogs"],
    ["bookmark", "Resources", "/admin/resources"],
    ["spark", "Creator studio", "/admin/creator"],
    ["users", "Users", "/admin/users"],
    ["card", "Pricing & plans", "/admin/pricing"],
    ["gauge", "Business network", "/admin/business-network"],
    ["shield", "Moderation", "/admin/moderation"],
    ["link", "Copyright", "/admin/copyright"],
    ["comment", "Support", "/admin/support"],
    ["spark", "Production", "/admin/production"],
    ["gauge", "Platform health", "/admin/health"],
    ["lock", "Security", "/admin/security"],
    ["gauge", "Site SEO", "/admin/seo"],
    ["card", "Settings", "/admin/settings"],
  ];
  if (state.user?.role === "moderator") navItems = [["gauge", "Business network", "/admin/business-network"]];
  return `
    <main class="admin-app">
      <aside class="admin-sidebar">
        <div class="admin-sidebar-brand">
          <span class="admin-sidebar-brand-icon">${icon("shield", 20)}</span>
          <span>
            <strong>${state.user?.role === "moderator" ? "Moderator console" : "Admin console"}</strong>
            <small>${escapeHtml(siteName())} operations</small>
          </span>
        </div>
        <div class="admin-sidebar-heading">Workspace</div>
        <nav aria-label="Admin navigation">
          ${navItems.map(([iconName, label, route]) => `
            <button class="admin-nav-item ${state.path === route || (route !== "/admin" && state.path.startsWith(route)) ? "active" : ""}" data-route="${route}">
              <span class="admin-nav-icon">${icon(iconName, 18)}</span>
              <span>${label}</span>
            </button>
            ${route === "/admin/seo" ? `<div class="admin-subnav"><button class="${state.path === "/admin/seo/audit" ? "active" : ""}" data-route="/admin/seo/audit">${icon("search", 14)}<span>SEO audit</span></button></div>` : ""}
          `).join("")}
        </nav>
        <div class="admin-sidebar-footer">
          <button class="admin-sidebar-site-link" data-route="/">
            ${icon("eye", 17)}
            <span>View live site</span>
          </button>
          <div class="admin-sidebar-account">
            <span class="admin-sidebar-avatar">A</span>
            <span>
              <strong>${escapeHtml(state.user?.name || "Administrator")}</strong>
              <small>${state.user?.role === "moderator" ? "Business review access" : "Full access"}</small>
            </span>
          </div>
        </div>
      </aside>
      <section class="admin-main">
        <header class="admin-page-header">
          <div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div>
          ${actions}
        </header>
        ${content}
      </section>
    </main>
  `;
}

function adminShortcutTemplate(iconName, title, description, route, meta) {
  return `
    <button class="admin-shortcut" data-route="${route}">
      <span>${icon(iconName, 20)}</span>
      <strong>${title}</strong>
      <p>${description}</p>
      <small>${meta}</small>
    </button>
  `;
}

function adminResourcesTemplate() {
  const totals = state.adminResources.reduce((sum, item) => ({ owners: sum.owners + item.owners, downloads: sum.downloads + item.downloads, views: sum.views + item.views, revenue: sum.revenue + item.revenue }), { owners: 0, downloads: 0, views: 0, revenue: 0 });
  return adminShellTemplate("Resources", "Publish free and paid digital products, manage protected delivery, versions, ownership, and performance.", `<section class="dashboard-grid">${metricTemplate("bookmark", "Resources", String(state.adminResources.length), `${state.adminResources.filter((item) => item.status === "published").length} published`)}${metricTemplate("users", "Acquisitions", totals.owners.toLocaleString("en-IN"), "Active entitlements")}${metricTemplate("upload", "Protected access", totals.downloads.toLocaleString("en-IN"), `${totals.views.toLocaleString("en-IN")} page views`)}${metricTemplate("money", "Resource revenue", resourceMoney(totals.revenue), "Captured purchases")}</section>${state.resourceMessage ? `<div class="payment-message">${escapeHtml(state.resourceMessage)}</div>` : ""}<section class="work-panel admin-resources-panel"><div class="admin-resource-table"><div class="admin-resource-row head"><span>Resource</span><span>Price</span><span>Status</span><span>Owners</span><span>Accesses</span><span>Revenue</span><span>Actions</span></div>${state.adminResources.map((item) => `<div class="admin-resource-row"><span class="admin-resource-name">${item.thumbnailUrl ? `<img src="${escapeHtml(item.thumbnailUrl)}" alt="" />` : `<i>${icon("bookmark", 18)}</i>`}<span><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.category)} · ${escapeHtml(item.type)} · v${escapeHtml(item.version)}</small></span></span><span>${item.priceType === "free" ? "Free" : resourceMoney(item.price, item.currency)}</span><span><i class="status-pill">${escapeHtml(item.status)}</i>${item.accessDisabled ? `<small>Access disabled</small>` : ""}</span><span>${item.owners}</span><span>${item.downloads}</span><span>${resourceMoney(item.revenue, item.currency)}</span><span class="admin-resource-actions"><button class="secondary-button" data-route="/admin/resources/edit/${item.id}">Edit</button><button class="text-button danger" data-resource-archive="${item.id}">Archive</button></span></div>`).join("") || `<div class="empty-state">No resources yet. Add your first protected digital resource.</div>`}</div></section>`, `<button class="secondary-button" data-route="/resources">${icon("eye", 15)}View marketplace</button><button class="primary-button" data-route="/admin/resources/new">${icon("upload", 15)}Add new resource</button>`);
}

async function inspectAdminResource(resourceId) {
  try { state.adminResourceDetail = await apiRequest(`/api/admin/resources/${encodeURIComponent(resourceId)}`); render(); }
  catch (error) { state.resourceMessage = error.message; render(); }
}

function adminResourceDetailTemplate(detail) {
  const resource = detail.resource;
  return `<div class="modal-backdrop"><section class="resource-owner-modal" role="dialog" aria-modal="true" aria-labelledby="resource-owner-title"><button class="modal-close" data-action="close-resource-owners" aria-label="Close">${icon("close", 18)}</button><span class="eyebrow">Ownership & security</span><h2 id="resource-owner-title">${escapeHtml(resource.name)}</h2><div class="resource-owner-summary"><span><strong>${detail.owners.length}</strong> entitlement records</span><span><strong>${detail.versions.length}</strong> versions</span><span><strong>${detail.accessLogs.length}</strong> recent access events</span></div><h3>Users with access</h3><div class="resource-owner-list">${detail.owners.map((owner) => `<article><span><strong>${escapeHtml(owner.name)}</strong><small>${escapeHtml(owner.email)} · ${escapeHtml(owner.acquisition_type)} · ${new Date(owner.acquired_at).toLocaleDateString("en-IN")}</small></span><i class="status-pill">${escapeHtml(owner.status)}</i><button class="secondary-button ${owner.status === "active" ? "danger" : ""}" data-resource-entitlement="${resource.id}" data-resource-owner="${owner.user_id}" data-entitlement-status="${owner.status === "active" ? "revoked" : "active"}">${owner.status === "active" ? "Revoke" : "Restore"}</button></article>`).join("") || `<div class="empty-state">No one owns this resource yet.</div>`}</div><details><summary>Versions and release files</summary><div class="resource-security-list">${detail.versions.map((version) => `<span><strong>Version ${escapeHtml(version.version)}</strong><small>${escapeHtml(version.original_filename || "External resource")} · ${new Date(version.created_at).toLocaleString("en-IN")}</small></span>`).join("") || "No uploaded versions."}</div></details><details><summary>Recent access log</summary><div class="resource-security-list">${detail.accessLogs.slice(0, 50).map((log) => `<span><strong>${escapeHtml(log.action)} · ${escapeHtml(log.outcome)}</strong><small>${escapeHtml(log.user_id || "Unauthenticated")} · ${escapeHtml(log.ip_address || "Unknown IP")} · ${new Date(log.created_at).toLocaleString("en-IN")}</small></span>`).join("") || "No access attempts recorded."}</div></details></section></div>`;
}

function adminResourceEditorTemplate() {
  const editingId = state.path.startsWith("/admin/resources/edit/") ? decodeURIComponent(state.path.split("/").pop() || "") : "";
  if (editingId && state.resourceEditor.id !== editingId) {
    const item = state.adminResources.find((resource) => resource.id === editingId);
    if (item) state.resourceEditor = { ...emptyResourceEditor(), ...item, previewImagesText: (item.previewImages || []).join("\n"), tagsText: (item.tags || []).join(", "), includesText: (item.includes || []).join("\n"), regularPrice: Number(item.regularPrice || 0) / 100, discountedPrice: item.discountedPrice === null ? "" : Number(item.discountedPrice) / 100 };
  }
  const f = state.resourceEditor;
  const title = f.id ? "Edit resource" : "Add new resource";
  return adminShellTemplate(title, "Protected files are stored privately and delivered only after server-side entitlement checks.", `<form id="resourceAdminForm" class="resource-admin-editor"><section class="resource-editor-main"><div class="editor-panel"><div class="panel-title">${icon("pen")}<h2>Resource information</h2></div><div class="settings-form-grid"><label><span>Resource name</span><input name="name" value="${escapeHtml(f.name)}" maxlength="180" required /></label><label><span>Slug</span><input name="slug" value="${escapeHtml(f.slug)}" placeholder="generated-from-name" /></label><label class="wide"><span>Short description</span><textarea name="shortDescription" maxlength="320" rows="2" required>${escapeHtml(f.shortDescription)}</textarea></label><label class="wide"><span>Detailed description</span><textarea name="description" rows="8">${escapeHtml(f.description)}</textarea></label><label><span>Category</span><input name="category" value="${escapeHtml(f.category)}" list="resourceCategories" required /><datalist id="resourceCategories">${state.resourceCategories.map((item) => `<option value="${escapeHtml(item)}"></option>`).join("")}</datalist></label><label><span>Resource type / format</span><input name="type" value="${escapeHtml(f.type)}" list="resourceTypes" required /><datalist id="resourceTypes">${["document", "pdf", "image", "video", "prompt", "prompt-pack", "template", "spreadsheet", "checklist", "guide", "tool", "app", "file", "external"].map((item) => `<option value="${item}"></option>`).join("")}</datalist></label><label><span>Primary action</span><select name="accessKind">${[["download", "Download"], ["view", "View"], ["watch", "Watch"], ["copy", "View & copy"], ["open", "Open / access"]].map(([value, label]) => `<option value="${value}" ${f.accessKind === value ? "selected" : ""}>${label}</option>`).join("")}</select></label><label><span>Version</span><input name="version" value="${escapeHtml(f.version)}" maxlength="40" required /></label><label class="wide"><span>Who it is useful for</span><textarea name="audience" rows="3">${escapeHtml(f.audience)}</textarea></label><label class="wide"><span>Usage instructions</span><textarea name="instructions" rows="5">${escapeHtml(f.instructions)}</textarea></label><label><span>Tags</span><input name="tags" value="${escapeHtml(f.tagsText)}" placeholder="AI, marketing, productivity" /></label><label><span>What’s included (one per line)</span><textarea name="includes" rows="4">${escapeHtml(f.includesText)}</textarea></label></div></div><div class="editor-panel"><div class="panel-title">${icon("eye")}<h2>Media and previews</h2></div><div class="settings-form-grid"><label class="wide"><span>Thumbnail / featured image URL</span><input name="thumbnailUrl" value="${escapeHtml(f.thumbnailUrl)}" placeholder="/uploads/... or https://..." /></label><label class="wide"><span>Preview image URLs (one per line)</span><textarea name="previewImages" rows="4">${escapeHtml(f.previewImagesText)}</textarea></label><label class="wide"><span>Public sample URL (optional)</span><input name="sampleUrl" value="${escapeHtml(f.sampleUrl)}" placeholder="https://..." /></label></div></div><div class="editor-panel resource-file-panel"><div class="panel-title">${icon("lock")}<h2>Protected delivery</h2></div><div class="resource-private-callout">${icon("shield", 20)}<span><strong>Private storage only</strong>The original path is never included in public HTML or JSON. Uploads receive randomized internal identifiers.</span></div><label class="file-field"><span>${f.hasProtectedFile ? "Replace protected resource file" : "Protected resource file"}</span><input name="resourceFile" type="file" ${f.id || f.externalUrl ? "" : "required"} /></label>${f.originalFilename ? `<small>Current file: ${escapeHtml(f.originalFilename)} · ${Math.ceil(f.fileSize / 1024).toLocaleString("en-IN")} KB</small>` : ""}<label><span>Or external resource URL</span><input name="externalUrl" value="${escapeHtml(f.externalUrl)}" placeholder="https://..." /></label><label><span>Release notes for this version</span><textarea name="releaseNotes" rows="3">${escapeHtml(f.releaseNotes)}</textarea></label></div></section><aside class="resource-editor-sidebar"><section class="editor-panel"><div class="panel-title">${icon("money")}<h2>Pricing</h2></div><label><span>Access price</span><select name="priceType" id="resourcePriceType"><option value="free" ${f.priceType === "free" ? "selected" : ""}>Free</option><option value="paid" ${f.priceType === "paid" ? "selected" : ""}>Paid</option></select></label><label><span>Regular price</span><input name="regularPriceDisplay" type="number" min="0" step="0.01" value="${escapeHtml(f.regularPrice)}" /></label><label><span>Discounted price</span><input name="discountedPriceDisplay" type="number" min="0" step="0.01" value="${escapeHtml(f.discountedPrice)}" /></label><label><span>Currency</span><select name="currency"><option value="INR" ${f.currency === "INR" ? "selected" : ""}>INR</option><option value="USD" ${f.currency === "USD" ? "selected" : ""}>USD</option></select></label></section><section class="editor-panel"><div class="panel-title">${icon("shield")}<h2>Access controls</h2></div><label><span>Status</span><select name="status">${["draft", "published", "unpublished", "archived"].map((item) => `<option value="${item}" ${f.status === item ? "selected" : ""}>${item}</option>`).join("")}</select></label><label class="checkbox-field"><input name="singleUseLinks" type="checkbox" ${f.singleUseLinks ? "checked" : ""} /><span>Single-use access links</span></label><label class="checkbox-field"><input name="accessDisabled" type="checkbox" ${f.accessDisabled ? "checked" : ""} /><span>Temporarily disable access</span></label><label><span>Accesses per hour / user</span><input name="downloadLimitPerHour" type="number" min="1" max="500" value="${f.downloadLimitPerHour}" /></label><p class="settings-note">Every access link is user-bound, short-lived, and re-authorized. Revocation expires outstanding links immediately.</p></section>${state.resourceMessage ? `<div class="payment-message" role="status">${escapeHtml(state.resourceMessage)}</div>` : ""}<button class="primary-button wide-button" type="submit" ${state.resourceBusy ? "disabled" : ""}>${state.resourceBusy ? "Saving…" : f.id ? "Update resource" : "Create resource"}</button><button class="secondary-button wide-button" type="button" data-route="/admin/resources">Cancel</button></aside></form>`, `<button class="secondary-button" data-route="/admin/resources">${icon("chevronLeft", 15)}All resources</button>`);
}

async function saveAdminResource(form) {
  state.resourceBusy = true; state.resourceMessage = "Saving resource securely…"; render();
  const data = new FormData(form);
  data.set("regularPrice", String(Math.round(Number(data.get("regularPriceDisplay") || 0) * 100)));
  data.set("discountedPrice", data.get("discountedPriceDisplay") === "" ? "" : String(Math.round(Number(data.get("discountedPriceDisplay")) * 100)));
  data.set("accessDisabled", data.get("accessDisabled") ? "1" : "0"); data.set("singleUseLinks", data.get("singleUseLinks") ? "1" : "0");
  const id = state.resourceEditor.id;
  try { await apiRequest(id ? `/api/admin/resources/${encodeURIComponent(id)}` : "/api/admin/resources", { method: "POST", body: data }); await loadAdminResources(); await loadResources(); state.resourceEditor = emptyResourceEditor(); state.resourceMessage = id ? "Resource updated. Existing owners can access the latest eligible version." : "Resource created."; setRoute("/admin/resources"); }
  catch (error) { state.resourceMessage = error.message; state.resourceBusy = false; render(); }
}

function adminUsersTemplate() {
  return adminShellTemplate(
    "User management",
    "Search every account by name, email, or user ID and manage access from one dedicated workspace.",
    userManagementTemplate(),
  );
}

function adminCreateUserTemplate() {
  const form = state.adminCreateUserForm;
  const socialFields = [
    ["x", "X / Twitter"],
    ["linkedin", "LinkedIn"],
    ["facebook", "Facebook"],
    ["instagram", "Instagram"],
    ["youtube", "YouTube"],
  ];
  return adminShellTemplate(
    "Create user",
    "Create a full account profile with login access, role, subscription, public profile, social links, and profile photo.",
    `<form class="admin-create-user-page" id="adminCreateUserForm">
      ${state.adminCreateUserMessage ? `<div class="payment-message create-user-message">${escapeHtml(state.adminCreateUserMessage)}</div>` : ""}
      <section class="work-panel create-user-panel">
        <div class="panel-title">${icon("lock")}<h2>Account access</h2></div>
        <div class="settings-form-grid">
          <label><span>Full name</span><input data-admin-create-user="name" value="${escapeHtml(form.name)}" maxlength="80" autocomplete="off" required /></label>
          <label><span>Username</span><input data-admin-create-user="username" value="${escapeHtml(form.username)}" maxlength="30" placeholder="simple_username" autocomplete="off" /></label>
          <label><span>Email address</span><input data-admin-create-user="email" type="email" value="${escapeHtml(form.email)}" maxlength="254" autocomplete="off" required /></label>
          <label><span>Temporary password</span><input data-admin-create-user="temporaryPassword" type="password" value="${escapeHtml(form.temporaryPassword)}" minlength="10" maxlength="128" autocomplete="new-password" required /></label>
          <label><span>Role</span><select data-admin-create-user="role">${Object.keys(roleMap).map((role) => `<option value="${role}" ${form.role === role ? "selected" : ""}>${role}</option>`).join("")}</select></label>
          <label><span>Status</span><select data-admin-create-user="status">${["active", "suspended"].map((status) => `<option value="${status}" ${form.status === status ? "selected" : ""}>${status}</option>`).join("")}</select></label>
          <label><span>Subscription</span><select data-admin-create-user="subscription">${subscriptionOptions().map((plan) => `<option value="${escapeHtml(plan)}" ${form.subscription === plan ? "selected" : ""}>${escapeHtml(plan)}</option>`).join("")}</select></label>
          <label><span>Email verification</span><select data-admin-create-user="emailVerified"><option value="yes" ${form.emailVerified === "yes" ? "selected" : ""}>Mark verified</option><option value="no" ${form.emailVerified === "no" ? "selected" : ""}>Require verification</option></select></label>
        </div>
      </section>
      <section class="work-panel create-user-panel">
        <div class="panel-title">${icon("users")}<h2>Public profile</h2></div>
        <div class="create-user-profile-grid">
          <label class="file-field"><span>Profile photo</span><input id="adminUserAvatar" type="file" accept="image/jpeg,image/png,image/webp,image/gif" /></label>
          <label><span>Headline</span><input data-admin-create-user="headline" value="${escapeHtml(form.headline)}" maxlength="140" placeholder="Editor, analyst, founder, educator..." /></label>
          <label><span>Location</span><input data-admin-create-user="location" value="${escapeHtml(form.location)}" maxlength="120" placeholder="City, country" /></label>
          <label><span>Website</span><input data-admin-create-user="website" type="url" value="${escapeHtml(form.website)}" placeholder="https://example.com" /></label>
          <label class="wide-field"><span>About</span><textarea data-admin-create-user="bio" rows="6" maxlength="2000" placeholder="Short biography, credentials, writing focus, and background">${escapeHtml(form.bio)}</textarea></label>
          <label class="wide-field"><span>Expertise</span><textarea data-admin-create-user="expertiseText" rows="3" placeholder="Marketing, AI, Product strategy, Leadership">${escapeHtml(form.expertiseText)}</textarea></label>
        </div>
      </section>
      <section class="work-panel create-user-panel">
        <div class="panel-title">${icon("link")}<h2>Social profiles</h2></div>
        <div class="settings-form-grid">${socialFields.map(([key, label]) => `<label><span>${label}</span><input data-admin-create-user="${key}" value="${escapeHtml(form[key])}" placeholder="${key === "linkedin" ? "https://linkedin.com/in/name" : "username or profile URL"}" /></label>`).join("")}</div>
      </section>
      <div class="create-user-submit-bar">
        <span>${escapeHtml(state.adminCreateUserMessage || "The saved details will populate the user's account and public profile.")}</span>
        <button class="secondary-button" type="button" data-route="/admin/users">Cancel</button>
        <button class="primary-button" type="submit">${icon("users", 16)}Create user</button>
      </div>
    </form>`,
    `<button class="secondary-button" data-route="/admin/users">${icon("close", 16)}Back to users</button>`,
  );
}

function adminPricingTemplate() {
  const configuredFeatures = new Set(state.plans.flatMap((plan) => configuredPlanFeatureKeys(plan)));
  const subscriberCount = Number(state.adminAnalytics.activeSubscriptions || 0);
  return adminShellTemplate(
    "Pricing & plans",
    "Build membership tiers and enforce feature access across Nitross.",
    `<section class="dashboard-grid pricing-admin-metrics">
      ${metricTemplate("card", "Active plans", String(state.plans.length), "Available at checkout")}
      ${metricTemplate("users", "Active subscriptions", subscriberCount.toLocaleString("en-IN"), "Across all paid plans")}
      ${metricTemplate("check", "Plan features", String(configuredFeatures.size), `${state.planFeatureCatalog.length} available`)}
      ${metricTemplate("shield", "Enforcement", "Server-side", "Versioned entitlements")}
    </section>
    ${state.planMessage ? `<div class="payment-message plan-page-message" role="status">${escapeHtml(state.planMessage)}</div>` : ""}
    <section class="work-panel pricing-admin-panel">
      <header class="pricing-admin-intro"><div><span class="eyebrow">Membership catalog</span><h2>Plans</h2><p>Changes create a new entitlement version. Existing subscribers keep the version they purchased until their subscription changes.</p></div><button class="primary-button" data-action="new-plan">${icon("card", 16)}Create plan</button></header>
      <div class="pricing-plan-table" role="table" aria-label="Membership plans">
        <div class="pricing-plan-row head" role="row"><span>Plan</span><span>Price</span><span>Features</span><span>Status</span><span>Actions</span></div>
        ${state.plans.map((plan) => {
          const keys = configuredPlanFeatureKeys(plan);
          return `<article class="pricing-plan-row" role="row">
            <span class="pricing-plan-identity"><i>${icon("card", 17)}</i><span><strong>${escapeHtml(plan.name)}</strong><small>${escapeHtml(plan.note || "Membership plan")}</small></span></span>
            <span class="pricing-plan-price"><strong>${formatINR(normalizePlanPricing(plan).prices.month)}/mo</strong><small>${formatINR(normalizePlanPricing(plan).prices.year)} annually</small></span>
            <span class="pricing-feature-summary"><strong>${keys.length}</strong><small>enabled</small><span>${keys.slice(0, 3).map((key) => `<i>${escapeHtml(state.planFeatureCatalog.find((feature) => feature.key === key)?.name || key)}</i>`).join("")}${keys.length > 3 ? `<i>+${keys.length - 3} more</i>` : ""}</span></span>
            <span><i class="status-pill active">Active</i></span>
            <span class="pricing-plan-actions"><button class="secondary-button" data-edit-plan="${escapeHtml(plan.id)}">Edit</button><button class="text-button danger" data-delete-plan="${escapeHtml(plan.id)}">Delete</button></span>
          </article>`;
        }).join("") || `<div class="empty-state">No plans are available. Create the first membership plan.</div>`}
      </div>
    </section>`,
    `<button class="secondary-button" data-route="/pricing">${icon("eye", 15)}View public pricing</button><button class="primary-button" data-action="new-plan">${icon("card", 15)}Create plan</button>`,
  );
}

function planFeatureGroups() {
  const query = state.planFeatureSearch.trim().toLowerCase();
  const features = state.planFeatureCatalog.filter((feature) => !query || [feature.name, feature.description, feature.category].some((value) => String(value).toLowerCase().includes(query)));
  return Object.groupBy ? Object.groupBy(features, (feature) => feature.category) : features.reduce((groups, feature) => ({ ...groups, [feature.category]: [...(groups[feature.category] || []), feature] }), {});
}

function planCapabilityControlsTemplate(selected) {
  return `<section class="plan-capability-controls" aria-label="Limits for selected features">
    ${selected.has("content.paid_articles.read") ? `<div><label><span>Member-only story access</span><select id="planPaidArticleMode"><option value="quota" ${state.planForm.paidArticleMode === "quota" ? "selected" : ""}>Limited per billing cycle</option><option value="unlimited" ${state.planForm.paidArticleMode === "unlimited" ? "selected" : ""}>Unlimited</option></select></label>${state.planForm.paidArticleMode === "quota" ? `<label><span>Stories per billing cycle</span><input id="planPaidArticleLimit" type="number" min="1" value="${state.planForm.paidArticleLimit}" /></label>` : ""}</div>` : ""}
    ${selected.has("business.contacts.reveal") ? `<div><label><span>Business contact access</span><select id="planContactMode"><option value="quota" ${state.planForm.contactMode === "quota" ? "selected" : ""}>Monthly limit</option><option value="unlimited" ${state.planForm.contactMode === "unlimited" ? "selected" : ""}>Unlimited</option></select></label>${state.planForm.contactMode === "quota" ? `<label><span>Reveals per month</span><input id="planContactLimit" type="number" min="1" value="${state.planForm.contactLimit}" /></label>` : ""}</div>` : ""}
    ${selected.has("resources.included.access") ? `<div><label><span>Included resource scope</span><select id="planResourceMode"><option value="selected" ${state.planForm.resourceMode === "selected" ? "selected" : ""}>Selected resource IDs</option><option value="all_eligible" ${state.planForm.resourceMode === "all_eligible" ? "selected" : ""}>All subscription-eligible resources</option><option value="all_published" ${state.planForm.resourceMode === "all_published" ? "selected" : ""}>All published resources, including future</option></select></label>${state.planForm.resourceMode === "selected" ? `<label><span>Resource IDs</span><input id="planResourceIds" value="${escapeHtml(state.planForm.resourceIds)}" placeholder="RES-123, RES-456" /></label>` : ""}</div>` : ""}
  </section>`;
}

function adminPlanEditorTemplate() {
  const routePlanId = state.path.startsWith("/admin/pricing/edit/") ? decodeURIComponent(state.path.split("/").pop() || "") : "";
  let missingPlan = false;
  if (routePlanId && state.editingPlanId !== routePlanId) {
    const plan = state.plans.find((item) => item.id === routePlanId);
    if (plan) {
      state.editingPlanId = plan.id;
      state.planForm = planFormFromPlan(plan);
      state.planMessage = `Editing ${plan.name}`;
    } else missingPlan = true;
  }
  if (missingPlan) return adminShellTemplate("Plan not found", "This membership plan may have been removed.", `<div class="empty-state">Return to Pricing & plans and choose an available plan.</div>`, `<button class="secondary-button" data-route="/admin/pricing">${icon("chevronLeft", 15)}All plans</button>`);
  if (!routePlanId && state.editingPlanId) {
    state.editingPlanId = "";
    state.planForm = emptyPlanForm();
  }
  const selected = new Set(state.planForm.featureKeys || []);
  const groups = planFeatureGroups();
  const previewFeatures = state.planFeatureCatalog.filter((feature) => selected.has(feature.key));
  return adminShellTemplate(
    state.editingPlanId ? "Edit plan" : "Create plan",
    "Set the commercial details, then choose the exact capabilities members receive.",
    `<form id="planEditor" class="plan-page-editor" novalidate>
      <div class="plan-editor-main">
        ${state.planMessage ? `<div class="payment-message" role="status">${escapeHtml(state.planMessage)}</div>` : ""}
        <section class="work-panel plan-editor-section">
          <div class="plan-section-heading"><span>1</span><div><h2>Plan details</h2><p>These details appear on the public pricing and checkout pages.</p></div></div>
          <div class="plan-details-grid">
            <label><span>Plan name</span><input id="planName" value="${escapeHtml(state.planForm.name)}" placeholder="Growth" autocomplete="off" required /></label>
            <label><span>Monthly price in INR</span><input id="planMonthlyPrice" type="number" min="1" step="1" value="${state.planForm.monthlyPrice}" required /></label>
            <label><span>Annual price in INR</span><input id="planAnnualPrice" type="number" min="1" step="1" value="${state.planForm.annualPrice}" required /><small>Charged once per year. The pricing page calculates savings automatically.</small></label>
            <label><span>Short description</span><input id="planNote" value="${escapeHtml(state.planForm.note)}" placeholder="Best for growing teams" maxlength="300" /></label>
          </div>
        </section>
        <section class="work-panel plan-editor-section">
          <div class="plan-section-heading"><span>2</span><div><h2>Included features</h2><p>Every selection is enforced by the server and attached to this plan version.</p></div><strong>${selected.size} selected</strong></div>
          <label class="plan-feature-search">${icon("search", 16)}<span class="sr-only">Search platform features</span><input id="planFeatureSearch" value="${escapeHtml(state.planFeatureSearch)}" placeholder="Search all platform features" /></label>
          <div class="plan-feature-groups">
            ${Object.entries(groups).map(([category, features]) => `<fieldset><legend>${escapeHtml(category)}</legend><div>${features.map((feature) => `<label class="plan-feature-option ${selected.has(feature.key) ? "selected" : ""}"><input type="checkbox" data-plan-feature="${escapeHtml(feature.key)}" ${selected.has(feature.key) ? "checked" : ""} /><span class="plan-feature-check">${selected.has(feature.key) ? icon("check", 14) : ""}</span><span><strong>${escapeHtml(feature.name)}</strong><small>${escapeHtml(feature.description)}</small></span>${feature.valueType !== "boolean" ? `<i>${feature.valueType === "quota" ? "Limit configurable" : "Scope configurable"}</i>` : ""}</label>`).join("")}</div></fieldset>`).join("") || `<div class="empty-state">No platform features match “${escapeHtml(state.planFeatureSearch)}”.</div>`}
          </div>
          ${planCapabilityControlsTemplate(selected)}
        </section>
      </div>
      <aside class="plan-editor-sidebar">
        <section class="work-panel plan-preview-card"><span class="eyebrow">Live preview</span><h2 data-plan-preview-name>${escapeHtml(state.planForm.name || "Untitled plan")}</h2><p data-plan-preview-note>${escapeHtml(state.planForm.note || "Add a short description for this plan.")}</p><div class="plan-preview-price"><strong data-plan-preview-monthly>${formatINR(Number(state.planForm.monthlyPrice || 0))}</strong><span>/ month</span></div><small data-plan-preview-annual>${formatINR(Number(state.planForm.annualPrice || 0))} when billed annually</small><ul>${previewFeatures.slice(0, 7).map((feature) => `<li>${icon("check", 14)}${escapeHtml(feature.name)}</li>`).join("") || `<li class="muted">Select features to preview the plan.</li>`}</ul>${previewFeatures.length > 7 ? `<small>+${previewFeatures.length - 7} more included features</small>` : ""}</section>
        <section class="plan-save-card"><strong>${state.editingPlanId ? "Publish plan update" : "Create membership plan"}</strong><p>${state.editingPlanId ? "Current subscribers remain on their existing version." : "The plan becomes available on the pricing page after saving."}</p><button class="primary-button wide-button" type="button" data-action="save-plan">${state.editingPlanId ? "Save new version" : "Create plan"}</button><button class="secondary-button wide-button" type="button" data-route="/admin/pricing">Cancel</button></section>
      </aside>
    </form>`,
    `<button class="secondary-button" data-route="/admin/pricing">${icon("chevronLeft", 15)}All plans</button>`,
  );
}

function adminSettingsTemplate() {
  return adminShellTemplate(
    "Platform settings",
    "Manage payment credentials, currency conversion, menus, publications, and social login.",
    `<section class="admin-settings-stack">${publicationManagerTemplate()}${socialProfileManagerTemplate()}${menuManagementTemplate()}${gatewaySettingsTemplate()}</section>`,
  );
}

function menuManagementTemplate() {
  const menus = state.gatewaySettings.navigationMenus || defaultNavigationMenus;
  const renderMenu = (location, title) => {
    const items = Array.isArray(menus[location]) ? menus[location] : defaultNavigationMenus[location];
    return `<section class="menu-editor"><h3>${title}</h3><p class="settings-note">Choose a page or feature, edit its public label, and arrange the display order.</p>
      <div class="menu-editor-list">${items.map(([label, route], index) => `<article><span class="menu-order">${index + 1}</span><label><span>Label</span><input data-menu-label="${location}:${index}" value="${escapeHtml(label)}" maxlength="60" /></label><label><span>Destination</span><select data-menu-route="${location}:${index}">${availableNavigationDestinations().map(([optionLabel, optionRoute]) => `<option value="${optionRoute}" ${route === optionRoute ? "selected" : ""}>${escapeHtml(optionLabel)} · ${escapeHtml(optionRoute)}</option>`).join("")}</select></label><div class="menu-editor-actions"><button class="secondary-button" data-menu-move="${location}:${index}:-1" ${index === 0 ? "disabled" : ""}>Up</button><button class="secondary-button" data-menu-move="${location}:${index}:1" ${index === items.length - 1 ? "disabled" : ""}>Down</button><button class="secondary-button danger-button" data-menu-remove="${location}:${index}">Remove</button></div></article>`).join("") || `<div class="empty-state">No links in this menu.</div>`}</div>
      <div class="settings-actions"><select data-menu-add-select="${location}">${availableNavigationDestinations().map(([label, route]) => `<option value="${route}">${escapeHtml(label)} · ${escapeHtml(route)}</option>`).join("")}</select><button class="secondary-button" data-menu-add="${location}">Add link</button></div></section>`;
  };
  return `<div class="work-panel menu-management-panel"><div class="panel-title">${icon("menu", 18)}<h2>Header & footer menus</h2></div><div class="menu-management-grid">${renderMenu("header", "Header menu")}${renderMenu("footer", "Footer menu")}</div><div class="settings-actions"><button class="primary-button" data-action="save-gateway-settings">Save menu arrangement</button><span>${state.gatewaySettingsSaved ? "Menu arrangement saved" : "Changes appear publicly after saving."}</span></div></div>`;
}

function publicationManagerTemplate() {
  const form = state.publicationForm;
  return `
    <div class="work-panel">
      <div class="panel-title">${icon("pen")}<h2>Publications</h2></div>
      <p class="settings-note">Create publication hubs that writers can publish under and readers can follow.</p>
      <div class="gateway-settings-grid">
        <label><span>Name</span><input data-publication-field="name" value="${escapeHtml(form.name)}" placeholder="Publication name" /></label>
        <label><span>Slug</span><input data-publication-field="slug" value="${escapeHtml(form.slug)}" placeholder="publication-slug" /></label>
        <label><span>Status</span><select data-publication-field="status">${["active", "paused", "archived"].map((status) => `<option value="${status}" ${form.status === status ? "selected" : ""}>${status}</option>`).join("")}</select></label>
        <label><span>Logo URL</span><input data-publication-field="logoUrl" value="${escapeHtml(form.logoUrl)}" placeholder="https://example.com/logo.png" /></label>
        <label class="wide-field"><span>Description</span><textarea data-publication-field="description" placeholder="Describe the publication">${escapeHtml(form.description)}</textarea></label>
      </div>
      <div class="settings-actions"><button class="primary-button" data-action="save-publication">${state.editingPublicationId ? "Update publication" : "Create publication"}</button><button class="secondary-button" data-action="reset-publication-form">Clear form</button></div>
      <div class="promotion-list publication-admin-list">
        ${state.publications.map((pub) => {
          const assignedStories = state.stories.filter((story) => (story.publication || "").toLowerCase() === pub.name.toLowerCase());
          const publishedCount = assignedStories.filter((story) => story.status === "published").length;
          const draftCount = assignedStories.filter((story) => story.status !== "published").length;
          return `
          <article>
            <span><strong>${escapeHtml(pub.name)}</strong><small>/publications/${escapeHtml(pub.slug)} · ${escapeHtml(pub.status || "active")} · ${publishedCount} published · ${draftCount} draft/review</small></span>
            <button class="secondary-button" data-route="/publications/${escapeHtml(pub.slug)}">View</button>
            <button class="secondary-button" data-edit-publication="${escapeHtml(pub.slug)}">Edit</button>
            <button class="secondary-button" data-publication-members="${escapeHtml(pub.slug)}">Members</button>
            <button class="danger-text" data-delete-publication="${escapeHtml(pub.slug)}">Archive</button>
          </article>
        `;
        }).join("") || `<div class="empty-state">No publications have been created yet.</div>`}
      </div>
    </div>
  `;
}

function adminBlogsTemplate() {
  return adminShellTemplate(
    "Blog management",
    "Manage published stories and drafts without mixing editorial work into the main dashboard.",
    blogListTemplate(),
    `<div class="admin-header-actions"><button class="secondary-button" data-route="/admin/blogs/categories">${icon("filter", 16)}Categories</button><button class="primary-button" data-route="/admin/blogs/new">${icon("pen", 16)}Create new blog</button></div>`,
  );
}

function adminCategoriesTemplate() {
  return adminShellTemplate(
    "Blog categories",
    "Create and organize reusable categories for blog posts, public filters, category URLs, and search appearance.",
    categoryManagementTemplate(),
    `<button class="secondary-button" data-route="/admin/blogs">${icon("pen", 16)}Back to blogs</button>`,
  );
}

function categoryManagementTemplate() {
  return `
    <section class="category-management-layout">
      <form class="category-editor-panel" id="categoryEditor">
        <div class="panel-title">${icon("filter")}<h2>${state.editingCategoryId ? "Edit category" : "Create category"}</h2></div>
        <label><span>Name</span><input id="categoryName" value="${escapeHtml(state.categoryForm.name)}" placeholder="Category name" /></label>
        <label><span>Slug</span><input id="categorySlug" value="${escapeHtml(state.categoryForm.slug)}" placeholder="category-slug" /></label>
        <label><span>Description</span><textarea id="categoryDescription" placeholder="What belongs in this category?">${escapeHtml(state.categoryForm.description)}</textarea></label>
        <label><span>Visual tone</span><select id="categoryColor">${["mint", "blue", "rose", "amber"].map((color) => `<option value="${color}" ${state.categoryForm.color === color ? "selected" : ""}>${color}</option>`).join("")}</select></label>
        <div class="category-seo-fields">
          <strong>Search appearance</strong>
          <label><span>SEO title</span><input id="categorySeoTitle" value="${escapeHtml(state.categoryForm.seoTitle)}" placeholder="Category title for search results" /></label>
          <label><span>Meta description</span><textarea id="categoryMetaDescription" placeholder="Category description for search results">${escapeHtml(state.categoryForm.metaDescription)}</textarea></label>
        </div>
        <div class="settings-actions">
          <button class="primary-button" type="button" data-action="save-category">${state.editingCategoryId ? "Update category" : "Create category"}</button>
          <button class="secondary-button" type="button" data-action="reset-category-form">Clear form</button>
        </div>
        <span class="form-message">${escapeHtml(state.categoryMessage || "Categories appear in the blog editor and public topic filters.")}</span>
      </form>
      <div class="category-list-panel">
        <div class="category-table-header"><span>Category</span><span>Posts</span><span>Search preview</span><span>Actions</span></div>
        ${state.categories.map((category) => {
          const count = state.stories.filter((story) => story.topic === category.name).length;
          return `
            <article class="category-row">
              <div class="category-identity">
                <span class="category-swatch ${category.color}"></span>
                <div><strong>${escapeHtml(category.name)}</strong><small>/${escapeHtml(category.slug)}</small><p>${escapeHtml(category.description || "No description")}</p></div>
              </div>
              <strong class="category-count">${count}</strong>
              <div class="category-search-preview"><strong>${escapeHtml(category.seoTitle)}</strong><span>${escapeHtml(category.metaDescription || category.description)}</span></div>
              <div class="category-actions">
                <button class="secondary-button" data-edit-category="${category.id}">Edit</button>
                <button class="secondary-button danger-button" data-delete-category="${category.id}">Delete</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function userManagementTemplate() {
  const users = filteredUsers();
  const activeCount = state.users.filter((user) => user.status === "active").length;
  const suspendedCount = state.users.length - activeCount;
  return `
    <div class="work-panel user-management-panel">
      <div class="panel-title">${icon("users")}<h2>User management</h2></div>
      <div class="user-search-row">
        <label>
          <span>Search users</span>
          <input id="userSearch" value="${state.userSearch}" placeholder="Search by name, email, or user ID" />
        </label>
        <button class="primary-button" data-route="/admin/users/new">${icon("users", 15)}Create user</button>
        <div class="user-counts">
          <span><strong>${state.users.length}</strong><em>Total users</em></span>
          <span><strong>${activeCount}</strong><em>Active</em></span>
          <span><strong>${suspendedCount}</strong><em>Suspended</em></span>
        </div>
      </div>
      <div class="user-admin-list">
        ${users.length ? users.map((user) => `
          <article class="user-admin-row">
            <div class="user-identity">
              <strong>${user.name}</strong>
              <span>${user.email}</span>
              <small>${user.id} - Joined ${user.joined}</small>
            </div>
            <span class="status-pill ${user.status === "suspended" ? "suspended" : ""}">${user.status}</span>
            <div class="user-controls">
              <label>
                <span>Role</span>
                <select data-user-role="${user.id}">
                  ${Object.keys(roleMap).map((role) => `<option value="${role}" ${user.role === role ? "selected" : ""}>${role}</option>`).join("")}
                </select>
              </label>
              <label>
                <span>Subscription</span>
                <select data-user-subscription="${user.id}">
                  ${subscriptionOptions().map((planName) => `<option value="${planName}" ${user.subscription === planName ? "selected" : ""}>${planName}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="user-actions">
              <button class="secondary-button" data-toggle-user-status="${user.id}">${user.status === "suspended" ? "Restore" : "Suspend"}</button>
              <button class="secondary-button danger-button" data-delete-user="${user.id}">Delete</button>
            </div>
          </article>
        `).join("") : `<div class="empty-users">No users match that search.</div>`}
      </div>
      <div class="settings-actions"><span>${state.userMessage || "Search, promote, suspend, delete, or manage subscriptions from one place."}</span></div>
    </div>
  `;
}

function blogListTemplate() {
  const publishedCount = state.stories.filter((story) => story.status === "published").length;
  const reviewCount = state.stories.filter((story) => ["review", "approved"].includes(story.status)).length;
  const scheduledCount = state.stories.filter((story) => story.status === "scheduled").length;
  const draftCount = state.stories.filter((story) => !["published", "review", "approved", "scheduled"].includes(story.status)).length;
  const query = state.adminBlogQuery.trim().toLowerCase();
  const matchingStories = filteredAdminStories(query);
  const perPage = 20;
  const totalPages = Math.max(1, Math.ceil(matchingStories.length / perPage));
  state.adminBlogPage = Math.max(1, Math.min(totalPages, state.adminBlogPage));
  const pageStories = matchingStories.slice((state.adminBlogPage - 1) * perPage, state.adminBlogPage * perPage);
  return `
    <section class="blog-list-page">
      <div class="list-summary">
        <span><strong>${state.stories.length}</strong>Total</span>
        <span><strong>${publishedCount}</strong>Published</span>
        <span><strong>${reviewCount}</strong>In review</span>
        <span><strong>${scheduledCount}</strong>Scheduled</span>
        <span><strong>${draftCount}</strong>Drafts</span>
      </div>
      ${state.blogMessage ? `<div class="payment-message">${escapeHtml(state.blogMessage)}</div>` : ""}
      <form class="admin-blog-search" id="adminBlogSearchForm">
        <label><span>Search blogs</span><div>${icon("search", 16)}<input id="adminBlogSearch" value="${escapeHtml(state.adminBlogQuery)}" placeholder="Search title, slug, author, topic, or status" /></div></label>
        <label><span>Publication status</span><select id="adminBlogStatus"><option value="all" ${state.adminBlogStatus === "all" ? "selected" : ""}>All articles</option><option value="published" ${state.adminBlogStatus === "published" ? "selected" : ""}>Published</option><option value="unpublished" ${state.adminBlogStatus === "unpublished" ? "selected" : ""}>Unpublished</option></select></label>
        <button class="primary-button" type="submit">${icon("search", 15)}Search</button>
        <button class="secondary-button" type="button" data-action="clear-admin-blog-search">Reset</button>
      </form>
      <div class="admin-blog-result-meta"><span>${matchingStories.length.toLocaleString("en-IN")} matching ${matchingStories.length === 1 ? "entry" : "entries"}</span><span>20 per page</span></div>
      <div class="blog-admin-list" id="adminBlogResults">
        ${pageStories.map((story) => blogAdminRowTemplate(story)).join("") || `<div class="business-admin-no-results"><span>${icon("search", 24)}</span><h3>No matching blogs</h3><p>Try a different title, author, topic, slug, or status.</p><button class="secondary-button" data-action="clear-admin-blog-search">Clear search</button></div>`}
      </div>
      ${numberedPaginationTemplate(state.adminBlogPage, totalPages, "data-admin-blog-page", "Admin blog pages")}
    </section>
  `;
}

function filteredAdminStories(query = state.adminBlogQuery.trim().toLowerCase()) {
  return state.stories.filter((story) => {
    const matchesStatus = state.adminBlogStatus === "all"
      || (state.adminBlogStatus === "published" ? story.status === "published" : story.status !== "published");
    const matchesQuery = !query || `${story.title} ${story.slug} ${story.author} ${story.topic} ${story.status}`.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });
}

function blogAdminRowTemplate(story) {
  const imageUrl = safeImageUrl(story.imageUrl);
  const viewUrl = story.status === "published"
    ? `/stories/${encodeURIComponent(story.slug)}`
    : `/admin/blogs/preview/${encodeURIComponent(story.slug)}`;
  const workflow = {
    draft: [["review", "Submit review"], ["published", "Publish"]],
    review: [["approved", "Approve"], ["draft", "Return draft"]],
    approved: [["scheduled", "Schedule"], ["published", "Publish"]],
    scheduled: [["published", "Publish now"], ["draft", "Unschedule"]],
    published: [["draft", "Unpublish"]],
  };
  return `
    <article class="blog-admin-row">
      <div class="blog-admin-media ${story.color} ${imageUrl ? "has-image" : ""}">
        ${imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="" loading="lazy" decoding="async" />` : `<span>${escapeHtml(story.topic)}</span>`}
      </div>
      <div class="blog-admin-copy">
        <strong>${escapeHtml(story.title)}</strong>
        <span>/${escapeHtml(story.slug)} - ${escapeHtml(story.topic)} - ${escapeHtml(story.readTime)}</span>
        <small>${escapeHtml(story.dek)}</small>
      </div>
      <span class="status-pill ${story.status === "draft" ? "draft" : ""}">${escapeHtml(story.status)}${story.scheduledAt ? `<small>${escapeHtml(story.scheduledAt)}</small>` : ""}</span>
      <div class="blog-admin-actions">
        <button class="secondary-button" data-edit-blog="${story.id}">Edit</button>
        <a class="secondary-button" href="${escapeHtml(viewUrl)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(story.title)} in a new tab">View</a>
        <button class="secondary-button" data-action="view-story-revisions" data-story-slug="${escapeHtml(story.slug)}">Revisions</button>
        ${(workflow[story.status] || workflow.draft).map(([status, label]) => `<button class="secondary-button" data-blog-status="${story.id}" data-next-status="${status}">${label}</button>`).join("")}
        <button class="secondary-button danger-button" data-delete-blog="${story.id}">Delete</button>
      </div>
    </article>
  `;
}

function blogEditorPageTemplate() {
  const isEditing = Boolean(state.editingBlogId);
  const formImage = safeImageUrl(state.blogForm.imageUrl);
  const seo = state.blogForm.seo;
  const score = postSeoScore();
  return adminShellTemplate(
    isEditing ? "Edit blog" : "Create new blog",
    "Write and format the article, manage its media, and complete search and social metadata before publishing.",
    `
      <section class="post-editor-layout">
        <div class="post-editor-main">
          <div class="editor-title-fields">
            <input id="blogTitle" class="post-title-input" value="${escapeHtml(state.blogForm.title)}" placeholder="Add title" aria-label="Blog title" />
            <div class="slug-editor">
              <span>${window.location.origin}/stories/</span>
              <input id="blogSlug" value="${escapeHtml(state.blogForm.slug)}" placeholder="story-url-slug" aria-label="Pretty URL slug" />
            </div>
            <textarea id="blogDek" class="post-excerpt-input" placeholder="Write a concise excerpt for feeds and previews" aria-label="Blog excerpt">${escapeHtml(state.blogForm.dek)}</textarea>
          </div>
          <div class="rich-editor-shell">
            ${richEditorToolbarTemplate()}
            <div id="richBlogEditor" class="rich-blog-editor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Blog content">${sanitizeRichHtml(state.blogForm.contentHtml)}</div>
          </div>
          <section class="editor-panel">
            <div class="panel-title">${icon("eye")}<h2>Featured image</h2></div>
            <div class="featured-image-controls">
              <label><span>Image URL</span><input id="blogImageUrl" value="${escapeHtml(state.blogForm.imageUrl)}" placeholder="https://example.com/image.jpg" /></label>
              <label class="file-field"><span>Upload image</span><input id="blogImageFile" type="file" accept="image/png,image/jpeg,image/gif,image/webp" /></label>
              ${state.mediaMessage ? `<div class="payment-message">${escapeHtml(state.mediaMessage)}</div>` : ""}
              ${formImage ? `<div class="blog-image-preview"><img src="${escapeHtml(formImage)}" alt="" loading="lazy" decoding="async" /><button class="secondary-button" type="button" data-action="remove-blog-image">Remove image</button></div>` : ""}
              ${state.mediaAssets.length ? `<div class="media-picker"><strong>Recent uploads</strong>${state.mediaAssets.slice(0, 8).map((asset) => `<button type="button" data-media-url="${escapeHtml(asset.url)}"><img src="${escapeHtml(asset.url)}" alt="" loading="lazy" decoding="async" /><span>${escapeHtml(asset.originalName)}</span></button>`).join("")}</div>` : ""}
            </div>
          </section>
          ${interactiveEditorTemplate()}
          ${aiCreatorPanelTemplate()}
          ${postSeoEditorTemplate(seo, score)}
        </div>
        <aside class="post-editor-sidebar">
          <section class="editor-panel publish-panel">
            <div class="panel-title">${icon("play")}<h2>Publish</h2></div>
            <div class="publish-status"><span>Status</span><strong>${isEditing ? escapeHtml(state.stories.find((story) => story.id === state.editingBlogId)?.status || "draft") : "New draft"}</strong></div>
            <button class="primary-button wide-button" data-action="save-blog-published">${isEditing ? "Update and publish" : "Publish blog"}</button>
            <button class="secondary-button wide-button" data-action="save-blog-review">Submit for review</button>
            <button class="secondary-button wide-button" data-action="save-blog-approved">Save as approved</button>
            <button class="secondary-button wide-button" data-action="save-blog-scheduled">Schedule</button>
            <button class="secondary-button wide-button" data-action="save-blog-draft">Save as draft</button>
            <button class="text-button wide-button" data-route="/admin/blogs">Cancel</button>
            ${state.blogMessage ? `<div class="payment-message">${escapeHtml(state.blogMessage)}</div>` : ""}
          </section>
          <section class="editor-panel post-settings-panel">
            <div class="panel-title">${icon("filter")}<h2>Post settings</h2></div>
            <label><span>Author</span><input id="blogAuthor" value="${escapeHtml(state.blogForm.author)}" placeholder="Author name" /></label>
            <label><span>Author role</span><input id="blogRole" value="${escapeHtml(state.blogForm.role)}" placeholder="Publication or role" /></label>
            <label><span>Publication</span><input id="blogPublication" list="publicationOptions" value="${escapeHtml(state.blogForm.publication)}" placeholder="Publication name" /></label>
            <datalist id="publicationOptions">${state.publications.map((publication) => `<option value="${escapeHtml(publication.name)}"></option>`).join("")}</datalist>
            <label><span>Topic</span><select id="blogTopic">${categoryNames().map((topic) => `<option value="${escapeHtml(topic)}" ${state.blogForm.topic === topic ? "selected" : ""}>${escapeHtml(topic)}</option>`).join("")}</select></label>
            <label><span>Tags</span><input id="blogTags" value="${escapeHtml(state.blogForm.tagsText)}" placeholder="AI, workflow, research" /></label>
            <label><span>Read time</span><input id="blogReadTime" value="${escapeHtml(state.blogForm.readTime)}" placeholder="6 min read" /></label>
            <label><span>Visual tone</span><select id="blogColor">${["mint", "blue", "rose", "amber"].map((color) => `<option value="${color}" ${state.blogForm.color === color ? "selected" : ""}>${color}</option>`).join("")}</select></label>
            <label class="checkbox-field"><input id="blogPremium" type="checkbox" ${state.blogForm.premium ? "checked" : ""} /><span>Member-only paywall</span></label>
          </section>
          ${draftCollaborationTemplate()}
        </aside>
      </section>
    `,
  );
}

function draftCollaborationTemplate() {
  const slug = state.blogForm.slug || "";
  if (!state.editingBlogId) return `<section class="editor-panel"><div class="panel-title">${icon("comment")}<h2>Collaboration</h2></div><p class="settings-note">Save the draft once to start threaded editorial notes.</p></section>`;
  return `<section class="editor-panel collaboration-panel">
    <div class="panel-title">${icon("comment")}<h2>Draft collaboration</h2></div>
    <label><span>Note type</span><select id="draftNoteType">${["comment", "suggestion", "approval", "blocker"].map((type) => `<option value="${type}" ${state.draftNoteType === type ? "selected" : ""}>${type}</option>`).join("")}</select></label>
    <label><span>Note</span><textarea id="draftNoteBody" rows="4" placeholder="Add editorial feedback, source requests, or approval notes">${escapeHtml(state.draftNoteBody)}</textarea></label>
    <button class="primary-button wide-button" data-action="add-draft-note" data-story-slug="${escapeHtml(slug)}">Add note</button>
    <div class="compact-list">${state.draftNotes.map((note) => `<article><span><strong>${escapeHtml(note.note_type || "comment")} - ${escapeHtml(note.user_name || "Team")}</strong><small>${escapeHtml(note.body || "")}</small><small>${escapeHtml(note.status || "open")} - ${note.created_at ? new Date(note.created_at).toLocaleString("en-IN") : ""}</small></span><div>${note.status === "open" ? `<button class="secondary-button" data-draft-note-status="${note.id}" data-story-slug="${escapeHtml(slug)}" data-next-status="resolved">Resolve</button><button class="secondary-button" data-draft-note-status="${note.id}" data-story-slug="${escapeHtml(slug)}" data-next-status="dismissed">Dismiss</button>` : ""}</div></article>`).join("") || `<div class="empty-state">No collaboration notes yet.</div>`}</div>
  </section>`;
}

function interactiveEditorTemplate() {
  return `
    <section class="editor-panel interactive-editor-panel">
      <div class="interactive-editor-heading">
        <div class="panel-title">${icon("comment")}<h2>Interactive blocks</h2></div>
        <div class="interactive-add-actions">
          <button class="secondary-button" data-add-interactive="poll">${icon("chart", 15)}Add poll</button>
          <button class="secondary-button" data-add-interactive="survey">${icon("comment", 15)}Add survey</button>
          <button class="secondary-button" data-add-interactive="calculator">${icon("chart", 15)}Add calculator</button>
          <button class="secondary-button" data-add-interactive="dashboard">${icon("chart", 15)}Add dashboard</button>
          <button class="secondary-button" data-add-interactive="quiz">${icon("check", 15)}Add quiz</button>
        </div>
      </div>
      <p class="settings-note">Polls, surveys, quizzes, calculators, and dashboards appear after the article body. Calculators update locally as readers adjust numeric inputs.</p>
      <div class="interactive-editor-list">
        ${state.blogForm.interactiveBlocks.length ? state.blogForm.interactiveBlocks.map((block, index) => `
          <article class="interactive-editor-card ${escapeHtml(block.type)}">
            <header class="interactive-editor-card-header">
              <span class="interactive-editor-type">${icon(block.type === "poll" ? "chart" : block.type === "survey" ? "comment" : "check", 15)}${block.type}</span>
              <button class="secondary-button danger-button" data-remove-interactive="${index}">Remove</button>
            </header>
            <div class="interactive-editor-fields">
              <label class="wide-field"><span>Question</span><input data-interactive-field="${index}:question" value="${escapeHtml(block.question)}" /></label>
              ${["calculator", "dashboard"].includes(block.type) ? `<label class="wide-field"><span>Numeric inputs (JSON: key, label, default, min, max, step)</span><textarea data-interactive-field="${index}:inputs">${escapeHtml(JSON.stringify(block.inputs, null, 2))}</textarea></label><label class="wide-field"><span>Results (JSON: label, formula, prefix, suffix, decimals). Formulas support input keys, numbers, + - * / and parentheses.</span><textarea data-interactive-field="${index}:outputs">${escapeHtml(JSON.stringify(block.outputs, null, 2))}</textarea></label>` : `<label class="wide-field"><span>Options, one per line</span><textarea data-interactive-field="${index}:options">${escapeHtml((block.options || []).join("\n"))}</textarea></label>`}
              ${block.type === "quiz" ? `<label><span>Correct option</span><select data-interactive-field="${index}:correctIndex">${block.options.map((option, optionIndex) => `<option value="${optionIndex}" ${block.correctIndex === optionIndex ? "selected" : ""}>${optionIndex + 1}. ${escapeHtml(option)}</option>`).join("")}</select></label><label><span>Answer explanation</span><textarea data-interactive-field="${index}:explanation">${escapeHtml(block.explanation || "")}</textarea></label>` : ""}
              ${block.type === "survey" ? `<label class="checkbox-field interactive-check"><input type="checkbox" data-interactive-field="${index}:multiple" ${block.multiple ? "checked" : ""} /><span>Allow multiple answers</span></label>` : ""}
            </div>
          </article>
        `).join("") : `<div class="empty-state">No interactive blocks yet. Add a poll, survey, quiz, calculator, or dashboard to invite reader participation.</div>`}
      </div>
    </section>
  `;
}

function aiCreatorPanelTemplate() {
  if (!featureEnabled("ai")) return featureDisabledMessage("AI editorial tools");
  const assistantTools = [
    ["outline", "Brainstorm outline"], ["headline", "Improve headline"], ["summary", "Summarize draft"],
    ["tone", "Change tone"], ["simplify", "Simplify text"], ["excerpt", "Generate excerpt"], ["weakness", "Find weak sections"],
  ];
  const reviewChecks = ["Grammar", "Readability", "Duplication", "Claims", "Broken links", "Accessibility", "Brand voice", "Policy"];
  return `<section class="editor-panel ai-creator-panel">
    <div class="ai-panel-header"><div class="panel-title">${icon("spark")}<div><h2>AI editorial studio</h2><p>${state.providerStatus.ai ? "Suggestions remain optional and visible until you choose to apply them." : "Configure the server AI provider to run editorial tools."}</p></div></div><div class="segmented-control"><button class="${state.aiPanel === "assistant" ? "active" : ""}" data-ai-panel="assistant">Writing assistant</button><button class="${state.aiPanel === "review" ? "active" : ""}" data-ai-panel="review">Quality review</button><button class="${state.aiPanel === "metadata" ? "active" : ""}" data-ai-panel="metadata">Smart metadata</button></div></div>
    ${state.aiPanel === "assistant" ? `<div class="ai-tools">${assistantTools.map(([id,label]) => `<button data-ai-tool="${id}" ${state.providerStatus.ai ? "" : "disabled"}>${icon("spark", 14)}${label}</button>`).join("")}</div>` : ""}
    ${state.aiPanel === "review" ? `<div class="quality-review-grid">${reviewChecks.map((label) => {
      const task = `review-${label.toLowerCase().replace(" ", "-")}`;
      const review = state.aiReviewResults[task];
      return `<article class="${review?.status === "passed" ? "passed" : review ? "needs-review" : ""}"><span>${icon(review?.status === "passed" ? "check" : "gauge", 15)}</span><div><strong>${label}</strong><small>${review ? `${review.status === "passed" ? "Passed" : "Needs review"} - ${new Date(review.createdAt).toLocaleString("en-IN")}` : "Not run"}</small></div><button data-ai-tool="${task}" ${state.providerStatus.ai ? "" : "disabled"}>${review ? "Run again" : "Run check"}</button></article>`;
    }).join("")}</div>` : ""}
    ${state.aiPanel === "metadata" ? `<div class="metadata-suggestions"><section><strong>Related internal links</strong>${publishedStories().filter((story) => story.topic === state.blogForm.topic).slice(0,3).map((story) => `<button data-smart-value="link:${story.slug}">${icon("link",14)}${escapeHtml(story.title)}</button>`).join("") || `<span>No related published stories found.</span>`}</section><button class="primary-button" data-ai-tool="generate-seo" ${state.providerStatus.ai ? "" : "disabled"}>Generate metadata suggestions</button></div>` : ""}
    ${state.aiRunning ? `<div class="ai-result loading"><span></span>Reviewing the draft…</div>` : state.aiResult ? `<div class="ai-result"><header><strong>AI suggestion</strong><span>Nothing changes until you apply it.</span></header><p>${escapeHtml(state.aiResult)}</p><div><button class="primary-button" data-action="apply-ai-result">Apply suggestion</button><button class="secondary-button" data-action="dismiss-ai-result">Dismiss</button></div></div>` : ""}
  </section>`;
}

function richEditorToolbarTemplate() {
  return `
    <div class="rich-editor-toolbar" role="toolbar" aria-label="Text formatting">
      <select id="editorBlockFormat" aria-label="Text style">
        <option value="p">Paragraph</option>
        <option value="h2">Heading 2</option>
        <option value="h3">Heading 3</option>
        <option value="h4">Heading 4</option>
      </select>
      <button type="button" data-editor-command="bold" title="Bold" aria-label="Bold"><strong>B</strong></button>
      <button type="button" data-editor-command="italic" title="Italic" aria-label="Italic"><em>I</em></button>
      <button type="button" data-editor-command="underline" title="Underline" aria-label="Underline"><u>U</u></button>
      <button type="button" data-editor-command="strikeThrough" title="Strikethrough" aria-label="Strikethrough"><s>S</s></button>
      <span class="toolbar-divider"></span>
      <button type="button" data-editor-command="insertUnorderedList" title="Bulleted list" aria-label="Bulleted list">• List</button>
      <button type="button" data-editor-command="insertOrderedList" title="Numbered list" aria-label="Numbered list">1. List</button>
      <button type="button" data-editor-command="formatBlock" data-editor-value="blockquote" title="Quote" aria-label="Insert quote">“”</button>
      <button type="button" data-editor-insert="link" title="Insert link" aria-label="Insert link">${icon("link", 16)}</button>
      <button type="button" data-editor-insert="image" title="Insert image" aria-label="Insert image">${icon("eye", 16)}</button>
      <button type="button" data-editor-insert="table" title="Insert table" aria-label="Insert table">Table</button>
      <span class="toolbar-divider"></span>
      <button type="button" data-editor-command="undo" title="Undo" aria-label="Undo">↶</button>
      <button type="button" data-editor-command="redo" title="Redo" aria-label="Redo">↷</button>
      <button type="button" data-editor-command="removeFormat" title="Clear formatting" aria-label="Clear formatting">Clear</button>
    </div>
  `;
}

function postSeoEditorTemplate(seo, score) {
  const previewTitle = seo.seoTitle || state.blogForm.title || "SEO title preview";
  const previewDescription = seo.metaDescription || state.blogForm.dek || "Your meta description will appear here.";
  const previewSlug = state.blogForm.slug || "story-url-slug";
  return `
    <section class="post-seo-panel">
      <div class="seo-panel-header">
        <div><h2>Post SEO</h2><p>Search appearance, keyphrases, indexing, schema, breadcrumbs, and social sharing.</p></div>
        <div class="seo-score ${score >= 80 ? "good" : score >= 50 ? "okay" : "poor"}"><strong>${score}</strong><span>SEO score</span></div>
      </div>
      <div class="search-preview">
        <small>${escapeHtml(window.location.origin)} › stories › ${escapeHtml(previewSlug)}</small>
        <strong>${escapeHtml(previewTitle)}</strong>
        <p>${escapeHtml(previewDescription)}</p>
      </div>
      <div class="seo-section-grid">
        <fieldset class="seo-fieldset">
          <legend>Focus and search appearance</legend>
          ${seoField("Focus keyphrase", "seoFocusKeyphrase", seo.focusKeyphrase, "primary phrase")}
          ${seoField("Additional keyphrases / keywords", "seoAdditionalKeyphrases", seo.additionalKeyphrases, "keyword one, keyword two")}
          ${seoField("SEO title", "seoTitle", seo.seoTitle, "Title shown in search results")}
          ${seoTextarea("Meta description", "seoMetaDescription", seo.metaDescription, "Aim for a clear 120-160 character summary")}
          <div class="field-counters"><span>Title: ${seo.seoTitle.length}/60</span><span>Description: ${seo.metaDescription.length}/160</span></div>
        </fieldset>
        <fieldset class="seo-fieldset">
          <legend>Advanced indexing</legend>
          ${seoField("Canonical URL", "seoCanonicalUrl", seo.canonicalUrl, "https://example.com/original-page")}
          ${seoCheckbox("Allow search engines to index this post", "seoRobotsIndex", seo.robotsIndex)}
          ${seoCheckbox("Allow search engines to follow links", "seoRobotsFollow", seo.robotsFollow)}
          ${seoCheckbox("Mark as cornerstone content", "seoCornerstone", seo.cornerstone)}
          <label><span>Maximum snippet length</span><input id="seoMaxSnippet" type="number" value="${seo.maxSnippet}" /></label>
          <label><span>Maximum image preview</span><select id="seoMaxImagePreview">${["none", "standard", "large"].map((value) => `<option value="${value}" ${seo.maxImagePreview === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
          <label><span>Maximum video preview seconds</span><input id="seoMaxVideoPreview" type="number" value="${seo.maxVideoPreview}" /></label>
        </fieldset>
        <fieldset class="seo-fieldset">
          <legend>Schema and breadcrumbs</legend>
          <label><span>Page type</span><select id="seoSchemaPageType">${["WebPage", "AboutPage", "ContactPage", "FAQPage", "ProfilePage", "CollectionPage"].map((value) => `<option value="${value}" ${seo.schemaPageType === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
          <label><span>Article type</span><select id="seoSchemaArticleType">${["Article", "BlogPosting", "NewsArticle", "TechArticle", "ScholarlyArticle"].map((value) => `<option value="${value}" ${seo.schemaArticleType === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
          ${seoField("Breadcrumb title", "seoBreadcrumbTitle", seo.breadcrumbTitle, "Short navigation title")}
        </fieldset>
        <fieldset class="seo-fieldset">
          <legend>Social appearance</legend>
          ${seoField("Social title", "seoSocialTitle", seo.socialTitle, "Title for Facebook, LinkedIn, X, and WhatsApp")}
          ${seoTextarea("Social description", "seoSocialDescription", seo.socialDescription, "Description for shared cards")}
          ${seoField("Social image URL", "seoSocialImage", seo.socialImage, "https://example.com/social-image.jpg")}
        </fieldset>
      </div>
    </section>
  `;
}

function seoField(label, id, value, placeholder = "") {
  return `<label><span>${label}</span><input id="${id}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" /></label>`;
}

function seoTextarea(label, id, value, placeholder = "") {
  return `<label><span>${label}</span><textarea id="${id}" placeholder="${escapeHtml(placeholder)}">${escapeHtml(value)}</textarea></label>`;
}

function seoCheckbox(label, id, checked) {
  return `<label class="checkbox-field"><input id="${id}" type="checkbox" ${checked ? "checked" : ""} /><span>${label}</span></label>`;
}

function adminSeoTemplate() {
  const seo = state.siteSeo;
  return adminShellTemplate(
    "Site SEO",
    `Control how ${siteName()} appears in search engines, social networks, structured data, feeds, and webmaster platforms.`,
    `
      <form class="site-seo-form" id="siteSeoForm">
        <fieldset class="seo-settings-section">
          <legend>Site basics and homepage</legend>
          <div class="settings-form-grid">
            ${siteSeoField("Site title", "siteTitle", seo.siteTitle)}
            ${siteSeoField("Tagline", "tagline", seo.tagline)}
            ${siteSeoField("Title separator", "titleSeparator", seo.titleSeparator)}
            ${siteSeoField("Homepage SEO title", "homepageSeoTitle", seo.homepageSeoTitle)}
            ${siteSeoTextarea("Homepage meta description", "homepageMetaDescription", seo.homepageMetaDescription)}
            ${siteSeoField("Default social image URL", "defaultSocialImage", seo.defaultSocialImage)}
          </div>
        </fieldset>
        <fieldset class="seo-settings-section">
          <legend>Site representation and Knowledge Graph</legend>
          <div class="settings-form-grid">
            <label><span>Site represents</span><select data-site-seo="representationType"><option value="organization" ${seo.representationType === "organization" ? "selected" : ""}>Organization</option><option value="person" ${seo.representationType === "person" ? "selected" : ""}>Person</option></select></label>
            ${siteSeoField("Organization name", "organizationName", seo.organizationName)}
            ${siteSeoField("Alternate organization name", "alternateName", seo.alternateName)}
            ${siteSeoField("Organization logo URL", "organizationLogo", seo.organizationLogo)}
            ${siteSeoField("Person name", "personName", seo.personName)}
            ${siteSeoField("Facebook page", "facebookPage", seo.facebookPage)}
            ${siteSeoField("X profile", "xProfile", seo.xProfile)}
            ${siteSeoField("LinkedIn page", "linkedinPage", seo.linkedinPage)}
          </div>
        </fieldset>
        <fieldset class="seo-settings-section">
          <legend>Content search appearance</legend>
          <div class="settings-form-grid">
            ${siteSeoField("Post title template", "postTitleTemplate", seo.postTitleTemplate)}
            ${siteSeoField("Post description template", "postDescriptionTemplate", seo.postDescriptionTemplate)}
            ${siteSeoField("Category title template", "categoryTitleTemplate", seo.categoryTitleTemplate)}
            ${siteSeoField("Category description template", "categoryDescriptionTemplate", seo.categoryDescriptionTemplate)}
          </div>
          <div class="settings-toggle-grid">
            ${siteSeoCheckbox("Show posts in search results", "indexPosts", seo.indexPosts)}
            ${siteSeoCheckbox("Show categories in search results", "indexCategories", seo.indexCategories)}
            ${siteSeoCheckbox("Show tags in search results", "indexTags", seo.indexTags)}
            ${siteSeoCheckbox("Index author archives", "indexAuthorArchives", seo.indexAuthorArchives)}
            ${siteSeoCheckbox("Index date archives", "indexDateArchives", seo.indexDateArchives)}
          </div>
        </fieldset>
        <fieldset class="seo-settings-section">
          <legend>XML sitemap and breadcrumbs</legend>
          <div class="settings-toggle-grid">
            ${siteSeoCheckbox("Enable XML sitemap", "enableXmlSitemap", seo.enableXmlSitemap)}
            ${siteSeoCheckbox("Include posts", "sitemapPosts", seo.sitemapPosts)}
            ${siteSeoCheckbox("Include pages", "sitemapPages", seo.sitemapPages)}
            ${siteSeoCheckbox("Include categories", "sitemapCategories", seo.sitemapCategories)}
            ${siteSeoCheckbox("Include tags", "sitemapTags", seo.sitemapTags)}
            ${siteSeoCheckbox("Enable breadcrumbs", "enableBreadcrumbs", seo.enableBreadcrumbs)}
          </div>
          <div class="settings-form-grid">
            ${siteSeoField("Breadcrumb separator", "breadcrumbSeparator", seo.breadcrumbSeparator)}
            ${siteSeoField("Home label", "breadcrumbHomeLabel", seo.breadcrumbHomeLabel)}
          </div>
        </fieldset>
        <fieldset class="seo-settings-section">
          <legend>Webmaster verification</legend>
          <div class="settings-form-grid">
            ${siteSeoField("Google verification code", "googleVerification", seo.googleVerification)}
            ${siteSeoField("Bing verification code", "bingVerification", seo.bingVerification)}
            ${siteSeoField("Pinterest verification code", "pinterestVerification", seo.pinterestVerification)}
            ${siteSeoField("Yandex verification code", "yandexVerification", seo.yandexVerification)}
          </div>
        </fieldset>
        <fieldset class="seo-settings-section">
          <legend>Robots, feeds, and schema defaults</legend>
          <div class="settings-form-grid">
            ${siteSeoTextarea("robots.txt editor", "robotsTxt", seo.robotsTxt)}
            ${siteSeoTextarea("Content before each RSS post", "rssBefore", seo.rssBefore)}
            ${siteSeoTextarea("Content after each RSS post", "rssAfter", seo.rssAfter)}
            <label><span>Default page schema</span><select data-site-seo="defaultPageSchema">${["WebPage", "AboutPage", "ContactPage", "CollectionPage"].map((value) => `<option value="${value}" ${seo.defaultPageSchema === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
            <label><span>Default article schema</span><select data-site-seo="defaultArticleSchema">${["Article", "BlogPosting", "NewsArticle", "TechArticle"].map((value) => `<option value="${value}" ${seo.defaultArticleSchema === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
          </div>
        </fieldset>
        <fieldset class="seo-settings-section">
          <legend>SEO features</legend>
          <div class="settings-toggle-grid">
            ${siteSeoCheckbox("SEO analysis", "enableSeoAnalysis", seo.enableSeoAnalysis)}
            ${siteSeoCheckbox("Readability analysis", "enableReadabilityAnalysis", seo.enableReadabilityAnalysis)}
            ${siteSeoCheckbox("Cornerstone content", "enableCornerstone", seo.enableCornerstone)}
            ${siteSeoCheckbox("Open Graph metadata", "enableOpenGraph", seo.enableOpenGraph)}
            ${siteSeoCheckbox("Schema output", "enableSchema", seo.enableSchema)}
            ${siteSeoCheckbox("Generate llms.txt", "enableLlmsTxt", seo.enableLlmsTxt)}
          </div>
        </fieldset>
        <fieldset class="seo-settings-section">
          <legend>Production SEO artifacts</legend>
          <p class="settings-note">These records are served from the database for crawler files such as robots.txt and sitemap.xml.</p>
          <div class="settings-actions">
            <button class="secondary-button" type="button" data-action="open-seo-artifact" data-url="/sitemap.xml">Open sitemap</button>
            <button class="secondary-button" type="button" data-action="open-seo-artifact" data-url="/robots.txt">Open robots.txt</button>
            <button class="primary-button" type="button" data-action="save-custom-robots">Publish robots.txt</button>
          </div>
          <div class="promotion-list">${state.seoArtifacts.map((artifact) => `<article><span><strong>${escapeHtml(artifact.key)}</strong><small>${escapeHtml(artifact.mime_type || "text/plain")} - ${artifact.updated_at ? new Date(artifact.updated_at).toLocaleString("en-IN") : "not published"}</small></span></article>`).join("") || `<div class="empty-state">No SEO artifacts have been published yet.</div>`}</div>
        </fieldset>
        <div class="sticky-settings-actions">
          <button class="primary-button" type="button" data-action="save-site-seo">Save SEO settings</button>
          <span>${escapeHtml(state.siteSeoMessage || "Settings save locally; robots.txt and sitemap artifacts publish to the production database.")}</span>
        </div>
      </form>
    `,
  );
}

function adminSeoAuditTemplate() {
  const rows = state.productionSuite.seoAudit || [];
  const average = rows.length ? Math.round(rows.reduce((sum, row) => sum + Number(row.score || 0), 0) / rows.length) : 0;
  const issueCount = rows.reduce((sum, row) => sum + (row.issues || []).length, 0);
  return adminShellTemplate(
    "SEO audit",
    "Review story-level search issues, metadata quality, and optimization scores from the Site SEO workspace.",
    `<section class="seo-audit-page">
      <div class="operations-summary">
        <article><span>Audited stories</span><strong>${rows.length}</strong></article>
        <article><span>Average score</span><strong>${average}</strong></article>
        <article><span>Total issues</span><strong>${issueCount}</strong></article>
        <article><span>Clean stories</span><strong>${rows.filter((row) => !(row.issues || []).length).length}</strong></article>
      </div>
      <div class="work-panel">
        <div class="panel-title">${icon("search")}<h2>Story SEO audit</h2></div>
        <div class="ops-table compact-ops seo-audit-table"><div class="ops-table-head"><span>Story</span><span>Issues</span><span>Score</span></div>${rows.map((row) => `<div class="ops-table-row"><strong>${escapeHtml(row.title)}</strong><span>${escapeHtml((row.issues || []).join(", ") || "Clean")}</span><b class="${Number(row.score || 0) >= 80 ? "good-score" : Number(row.score || 0) >= 50 ? "okay-score" : "poor-score"}">${Number(row.score || 0)}</b></div>`).join("") || `<div class="empty-state">No published stories found for audit.</div>`}</div>
      </div>
    </section>`,
    `<div class="admin-header-actions"><button class="secondary-button" data-route="/admin/seo">${icon("gauge", 16)}SEO settings</button><button class="secondary-button" data-action="refresh-production-suite">${icon("refresh", 16)}Refresh audit</button></div>`,
  );
}

function siteSeoField(label, key, value) {
  return `<label><span>${label}</span><input data-site-seo="${key}" value="${escapeHtml(value)}" /></label>`;
}

function siteSeoTextarea(label, key, value) {
  return `<label class="wide-field"><span>${label}</span><textarea data-site-seo="${key}">${escapeHtml(value)}</textarea></label>`;
}

function siteSeoCheckbox(label, key, checked) {
  return `<label class="checkbox-field"><input data-site-seo="${key}" type="checkbox" ${checked ? "checked" : ""} /><span>${label}</span></label>`;
}

function providerCredentialFieldsTemplate(provider, fields) {
  const stored = new Set((state.providerCredentials || []).filter((item) => item.provider === provider && item.enabled).map((item) => item.key));
  return `<div class="provider-credential-fields">${fields.map(([key, label]) => {
    const secret = /(secret|salt|api_key|token|private)/.test(key);
    return `<label><span>${escapeHtml(label)}</span><input type="${secret ? "password" : "text"}" data-provider-input="${provider}" data-provider-key="${key}" autocomplete="new-password" placeholder="${stored.has(key) ? "Stored securely — leave blank to keep" : "Enter value"}" /></label>`;
  }).join("")}</div><div class="provider-card-actions"><button class="primary-button" data-save-provider="${provider}">Save configuration</button><button class="secondary-button" data-test-provider="${provider}">Test</button></div>`;
}

function gatewaySettingsTemplate() {
  return `<div class="work-panel gateway-settings-panel">
    <div class="panel-title">${icon("card")}<h2>Provider configuration</h2></div>
    <p class="settings-note">Enter credentials inside the provider they belong to. Values use encrypted server-side storage and are never returned to the browser after saving.</p>
    <div class="gateway-settings-grid">
      ${paymentGateways.map((gateway) => `<fieldset class="gateway-fieldset"><legend>${gateway.name}</legend><small>${gateway.serverNote}</small>
        <button class="toggle-row" data-payment-gateway-toggle="${gateway.id}" aria-pressed="${state.gatewaySettings.paymentGatewayEnabled?.[gateway.id] !== false}"><span>${state.gatewaySettings.paymentGatewayEnabled?.[gateway.id] !== false ? "Gateway enabled" : "Gateway disabled"}</span><span class="toggle ${state.gatewaySettings.paymentGatewayEnabled?.[gateway.id] !== false ? "on" : ""}"><span></span></span></button>
        <div class="gateway-status ${state.providerStatus.payments[gateway.id] ? "ready" : "needs-key"}"><strong>${state.providerStatus.payments[gateway.id] ? "Credentials configured" : "Credentials missing"}</strong><span>${state.gatewaySettings.paymentGatewayEnabled?.[gateway.id] === false ? "Disabled for all new checkouts" : "Available when required credentials are saved"}</span></div>
        ${providerCredentialFieldsTemplate(gateway.id, [...gateway.fields, ...state.plans.map((plan) => [`plan_${plan.id.toLowerCase()}`, `${plan.name} recurring plan ID`])])}</fieldset>`).join("")}
      ${serviceProviders.map((provider) => {
        const ready = provider.id === "openai" ? state.providerStatus.ai : provider.id === "google" || provider.id === "facebook" ? state.providerStatus.social[provider.id] : state.providerStatus[provider.id];
        const toggle = provider.id === "google" || provider.id === "facebook" ? `<button class="toggle-row" data-boolean-setting="${provider.id}LoginEnabled" aria-pressed="${state.gatewaySettings[`${provider.id}LoginEnabled`] !== false}"><span>${provider.id === "google" ? "Google" : "Facebook"} login ${state.gatewaySettings[`${provider.id}LoginEnabled`] !== false ? "enabled" : "disabled"}</span><span class="toggle ${state.gatewaySettings[`${provider.id}LoginEnabled`] !== false ? "on" : ""}"><span></span></span></button>` : "";
        return `<fieldset class="gateway-fieldset"><legend>${provider.name}</legend><small>${provider.note}</small>${toggle}<div class="gateway-status ${ready ? "ready" : "needs-key"}"><strong>${ready ? "Configured" : "Credentials missing"}</strong></div>${providerCredentialFieldsTemplate(provider.id, provider.fields)}</fieldset>`;
      }).join("")}
    </div>
    ${state.providerTestMessage ? `<div class="payment-message">${escapeHtml(state.providerTestMessage)}</div>` : ""}
    <div class="settings-actions"><button class="primary-button" data-action="save-gateway-settings">Save provider preferences</button><button class="secondary-button" data-action="refresh-rates">Test currency API</button><span>${state.gatewaySettingsSaved ? "Provider preferences saved" : "Credential changes are saved per provider."}</span></div>
  </div>${adCampaignManagerTemplate()}${discountManagerTemplate()}${payoutManagerTemplate()}${translationManagerTemplate()}`;
}

function socialProfilePlatforms() {
  return [
    { id: "facebook", name: "Facebook", icon: "f", prefix: "https://facebook.com/" },
    { id: "instagram", name: "Instagram", icon: "IG", prefix: "https://instagram.com/" },
    { id: "x", name: "X", icon: "X", prefix: "https://x.com/" },
    { id: "linkedin", name: "LinkedIn", icon: "in", prefix: "https://linkedin.com/company/" },
    { id: "youtube", name: "YouTube", icon: "YT", prefix: "https://youtube.com/@" },
    { id: "threads", name: "Threads", icon: "Th", prefix: "https://threads.net/@" },
    { id: "telegram", name: "Telegram", icon: "Tg", prefix: "https://t.me/" },
    { id: "whatsapp", name: "WhatsApp", icon: "WA", prefix: "https://wa.me/" },
  ];
}

function socialProfileManagerTemplate() {
  const profiles = state.gatewaySettings.socialProfiles || {};
  return `<div class="work-panel social-profile-panel">
    <div class="panel-title">${icon("link")}<h2>Footer social links</h2></div>
    <p class="settings-note">Enter only the username, handle, company slug, channel handle, or WhatsApp number. Filled profiles appear as themed icons in the public footer.</p>
    <div class="social-profile-grid">
      ${socialProfilePlatforms().map((platform) => `<label><span><b class="social-admin-icon">${escapeHtml(platform.icon)}</b>${escapeHtml(platform.name)}</span><input data-social-profile="${platform.id}" value="${escapeHtml(profiles[platform.id] || "")}" placeholder="${platform.id === "whatsapp" ? "919876543210" : "inkriver"}" /></label>`).join("")}
    </div>
    <label><span>Contact email</span><input data-setting="contactEmail" value="${escapeHtml(state.gatewaySettings.contactEmail || "")}" placeholder="support@example.com" /></label>
    <div class="settings-actions"><button class="primary-button" data-action="save-gateway-settings">Save footer links</button><span>${state.gatewaySettingsSaved ? "Footer links saved" : "Only filled profiles will appear publicly."}</span></div>
  </div>`;
}

function adCampaignManagerTemplate() {
  if (!featureEnabled("ads")) return `<div class="work-panel">${featureDisabledMessage("Advertisement campaigns")}</div>`;
  const placementLabel = { leaderboard: "Leaderboard", square: "Square", native: "Native story" };
  return `<div class="work-panel"><div class="panel-title">${icon("spark")}<h2>Advertisement campaigns</h2></div><p class="settings-note">Campaigns shown here are served into live ad placements and record impressions and clicks.</p><div class="settings-actions"><button class="primary-button" data-action="create-ad-campaign">Create ad campaign</button><button class="secondary-button" data-action="refresh-commerce">Refresh ad stats</button></div><div class="promotion-list">${state.adCampaigns.length ? state.adCampaigns.map((campaign) => `<article><span><strong>${escapeHtml(campaign.name)}</strong><small>${escapeHtml(placementLabel[campaign.placement] || campaign.placement)} · ${escapeHtml(campaign.sponsor)} · ${Number(campaign.impressions || 0).toLocaleString("en-IN")} views · ${Number(campaign.clicks || 0).toLocaleString("en-IN")} clicks</small></span><b>${escapeHtml(campaign.status)}</b><button class="toggle ${campaign.status === "active" ? "active" : ""}" data-toggle-ad="${campaign.id}" aria-label="Toggle ${escapeHtml(campaign.name)}"><span></span></button></article>`).join("") : `<div class="empty-state">No ad campaigns have been created yet.</div>`}</div></div>`;
}

function discountManagerTemplate() {
  if (!featureEnabled("discounts")) return `<div class="work-panel">${featureDisabledMessage("Discounts and promotions")}</div>`;
  return `<div class="work-panel"><div class="panel-title">${icon("card")}<h2>Discounts and promotions</h2></div><p class="settings-note">Active coupon rules are enforced both when checkout previews the discount and when payment is captured.</p><div class="settings-actions"><button class="primary-button" data-action="create-discount">Create discount code</button></div>${discountOffersListTemplate()}</div>`;
}

function payoutManagerTemplate() {
  return `<div class="work-panel"><div class="panel-title">${icon("money")}<h2>Writer payouts</h2></div><p class="settings-note">Verified payout accounts can be batched from paid tips and sent through a configured payout provider.</p><div class="settings-actions"><button class="primary-button" data-action="create-payout">Create payout batch</button></div><div class="member-two-column"><div><h3>Payout accounts</h3><div class="promotion-list">${state.payoutAccounts.length ? state.payoutAccounts.map((account) => `<article><span><strong>${escapeHtml(account.name || account.account_holder)}</strong><small>${escapeHtml(account.email || "")} · ${escapeHtml(account.bank_name || "Provider")} · ${escapeHtml(String(account.status || "").replaceAll("_", " "))}</small></span><button class="secondary-button" data-verify-payout-account="${account.user_id}" ${account.status === "verified" ? "disabled" : ""}>${account.status === "verified" ? "Verified" : "Verify"}</button></article>`).join("") : `<div class="empty-state">Writers will appear here after they add payout details.</div>`}</div></div><div><h3>Payout batches</h3><div class="promotion-list">${state.adminPayouts.length ? state.adminPayouts.map((payout) => `<article><span><strong>${escapeHtml(payout.writer_name || payout.writer_user_id)}</strong><small>${escapeHtml(payout.id)} · ${new Date(payout.created_at).toLocaleDateString()}</small></span><b>${formatINR(Number(payout.amount || 0) / 100)}</b><select data-payout-status="${payout.id}">${["pending", "processing", "paid", "failed", "cancelled"].map((status) => `<option value="${status}" ${payout.status === status ? "selected" : ""}>${status}</option>`).join("")}</select><button class="secondary-button" data-execute-payout="${payout.id}" ${["paid", "processing"].includes(payout.status) ? "disabled" : ""}>Execute</button></article>`).join("") : `<div class="empty-state">No payout batches have been created yet.</div>`}</div></div></div></div>`;
}

function translationManagerTemplate() {
  const translatedCount = Object.values(state.translations || {}).reduce((sum, locales) => sum + Object.keys(locales || {}).length, 0);
  return `<div class="work-panel"><div class="panel-title">${icon("spark")}<h2>Article translations</h2></div><p class="settings-note">Published articles are translated once with OpenAI, stored, and served from the database when readers choose a configured language.</p><div class="gateway-status ${state.providerStatus.ai ? "ready" : "needs-key"}"><strong>${state.providerStatus.ai ? "OpenAI configured" : "OpenAI key missing"}</strong><span>${state.providerStatus.ai ? `${translatedCount} saved translations available` : "Save an API key in the OpenAI provider box above."}</span></div><div class="promotion-list">${state.translationLanguages.map((item) => `<article><span><strong>${escapeHtml(item.language)}</strong><small>${escapeHtml(item.locale)}</small></span><button class="secondary-button danger-button" data-remove-translation-language="${escapeHtml(item.locale)}">Remove</button></article>`).join("")}</div><div class="settings-actions"><button class="secondary-button" data-action="add-translation-language">Add language</button><button class="primary-button" data-action="run-translation-backfill" ${state.providerStatus.ai ? "" : "disabled"}>Translate published articles</button><span>${state.translationLanguages.length} translation languages configured</span></div></div>`;
}

function dashboardHeaderTemplate(title, locked = false) {
  return `
    <section class="dashboard-header">
      <div><h1>${title}</h1><p>Signed in as ${escapeHtml(state.user?.name || "Reader")} · ${escapeHtml(state.user?.role || "reader")}</p></div>
      <button class="secondary-button" data-action="open-account">${icon("users", 15)}Account</button>
    </section>
  `;
}

function metricTemplate(iconName, label, value, delta) {
  return `<article class="metric-card"><span>${icon(iconName, 19)}</span><small>${label}</small><strong>${value}</strong><em>${delta}</em></article>`;
}

function toggleTemplate(label, key, checked) {
  return `<button class="toggle-row" data-toggle="${key}" aria-pressed="${checked}"><span>${label}</span><span class="toggle ${checked ? "on" : ""}"><span></span></span></button>`;
}

function adTemplate(size, label) {
  if (!featureEnabled("ads") || hasPlanFeature("experience.ad_free")) return "";
  const campaign = state.adCampaigns.find((item) => item.placement === size && item.status === "active");
  if (!campaign) return `<aside class="ad-block ${size}" aria-label="${label}"><span>Ad slot</span><strong>No active campaign</strong></aside>`;
  const impressionKey = `${campaign.id}:${size}:${state.path}`;
  if (!state.observedAds.has(impressionKey)) {
    state.observedAds.add(impressionKey);
    window.setTimeout(() => recordAdEvent(campaign.id, "impression", size), 0);
  }
  return `<aside class="ad-block ${size}" aria-label="${label}"><span>Sponsored by ${escapeHtml(campaign.sponsor)}</span><strong>${escapeHtml(campaign.headline)}</strong>${campaign.creativeUrl ? `<img src="${escapeHtml(campaign.creativeUrl)}" alt="" loading="lazy" decoding="async" />` : ""}<button data-ad-click="${campaign.id}" data-ad-url="${escapeHtml(campaign.targetUrl)}">${icon("link", 14)}Visit sponsor</button></aside>`;
}

function recordAdEvent(campaignId, eventType, placement, storySlug = "") {
  apiRequest("/api/ads/events", {
    method: "POST",
    body: JSON.stringify({ campaignId, eventType, placement, storySlug }),
  }).catch(() => {});
}

function checkoutPlanFromRoute() {
  if (!state.path.startsWith("/checkout/")) return null;
  const [, , planId, routePeriod] = state.path.split("/");
  const plan = state.plans.find((item) => item.id === decodeURIComponent(planId || ""));
  return plan ? planOffer(plan, routePeriod === "month" ? "month" : "year") : null;
}

function checkoutPageTemplate() {
  const plan = checkoutPlanFromRoute() || state.checkoutPlan;
  if (!plan) return notFoundTemplate();
  state.checkoutPlan = plan;
  const gateways = visiblePaymentGateways();
  const gateway = gateways.find((item) => item.id === state.gateway) || gateways[0];
  const configured = Boolean(gateway && state.providerStatus.payments[gateway.id]);
  const features = configuredPlanFeatureKeys(plan).map((key) => state.planFeatureCatalog.find((item) => item.key === key)?.name).filter(Boolean).slice(0, 6);
  const finalPrice = state.checkoutDiscount ? Math.max(0, plan.price - (state.checkoutDiscount.discountAmount / 100)) : plan.price;
  const step = Math.max(1, Math.min(3, Number(state.checkoutStep) || 1));
  const stepContent = step === 1
    ? `<section class="checkout-stage"><span class="eyebrow">Step 1 · Order</span><h1>Review your membership</h1><p>Confirm the plan and billing period before choosing how to pay.</p><article class="checkout-plan-review"><div><span>${icon("spark", 20)}</span><div><strong>${escapeHtml(plan.name)}</strong><small>${plan.period === "year" ? "Annual membership · paid once for 12 months" : "Monthly membership · billed each month"}</small></div></div><strong>${formatMoneyFromINR(plan.price)}</strong></article><div class="checkout-benefits"><h2>Included with this plan</h2><ul>${features.map((feature) => `<li>${icon("check", 15)}${escapeHtml(feature)}</li>`).join("") || `<li>${icon("check", 15)}Membership features shown on the pricing page</li>`}</ul></div><div class="checkout-stage-actions"><button class="secondary-button" data-route="/pricing">Change plan</button><button class="primary-button" data-checkout-next="2">Continue to payment ${icon("chevronRight", 15)}</button></div></section>`
    : step === 2
      ? `<section class="checkout-stage"><span class="eyebrow">Step 2 · Payment</span><h1>Choose a payment method</h1><p>Available partners depend on your location and the server’s live configuration.</p><div class="checkout-account-row">${icon("users", 18)}<span><strong>${escapeHtml(state.user?.name || "Nitross member")}</strong><small>${escapeHtml(state.user?.email || "Authenticated account")}</small></span><b>Signed in</b></div><fieldset class="checkout-gateway-grid"><legend>Secure payment partner</legend>${gateways.map((item) => `<button type="button" class="gateway-card ${state.gateway === item.id ? "active" : ""}" data-gateway="${item.id}" aria-pressed="${state.gateway === item.id}">${pricingGatewayLogo(item)}<span><small>${escapeHtml(item.type)}</small><b>${state.providerStatus.payments[item.id] ? "Available" : "Not configured"}</b></span></button>`).join("") || `<div class="empty-state">No payment gateway is currently enabled.</div>`}</fieldset>${gateway ? `<div class="gateway-status ${configured ? "ready" : "needs-key"}"><strong>${escapeHtml(gateway.name)} ${configured ? "is ready" : "needs server configuration"}</strong><span>${configured ? "Your order is created server-side before secure provider handoff." : "This provider cannot accept payment until its environment credentials are configured."}</span><small>${escapeHtml(gateway.serverNote)}</small></div>` : ""}${featureEnabled("discounts") ? `<label class="discount-field"><span>Discount code</span><div><input id="discountCode" value="${escapeHtml(state.checkoutDiscountCode)}" placeholder="Enter code" autocomplete="off" /><button class="secondary-button" data-action="apply-discount" ${state.checkoutDiscountCode.trim() ? "" : "disabled"}>Apply</button></div></label>` : ""}${state.paymentMessage ? `<div class="payment-message" role="status">${escapeHtml(state.paymentMessage)}</div>` : ""}<div class="checkout-stage-actions"><button class="secondary-button" data-checkout-back="1">Back</button><button class="primary-button" data-checkout-next="3" ${configured ? "" : "disabled"}>Review order ${icon("chevronRight", 15)}</button></div></section>`
      : `<section class="checkout-stage"><span class="eyebrow">Step 3 · Review</span><h1>Confirm and continue securely</h1><p>Nitross creates the order, then your selected provider completes payment in its secure experience.</p><div class="checkout-final-review"><div><span>Account</span><strong>${escapeHtml(state.user?.email || "Sign in required")}</strong></div><div><span>Membership</span><strong>${escapeHtml(plan.name)} · ${escapeHtml(plan.period)}</strong></div><div><span>Payment partner</span><strong>${escapeHtml(gateway?.name || "Unavailable")}</strong></div><div><span>Amount due</span><strong>${formatMoneyFromINR(finalPrice)}</strong></div></div><label class="checkout-legal-confirm"><input type="checkbox" id="checkoutTermsAccepted" ${state.checkoutTermsAccepted ? "checked" : ""}><span>I agree to the <button type="button" data-route="/terms">Terms of use</button> and acknowledge the <button type="button" data-route="/privacy-policy">Privacy Policy</button>, billing period, and renewal information shown here.</span></label>${paypalRestrictedForCurrentUser() ? `<div class="payment-message">PayPal is not available for India. Choose Razorpay, PayU, or Cashfree.</div>` : ""}${state.paymentMessage ? `<div class="payment-message" role="status">${escapeHtml(state.paymentMessage)}</div>` : ""}<div class="checkout-stage-actions"><button class="secondary-button" data-checkout-back="2">Back</button><button class="primary-button checkout-pay-button" data-payment-submit="${escapeHtml(plan.id)}" ${configured && state.user && state.checkoutTermsAccepted ? "" : "disabled"}>${icon("lock", 15)}Continue to ${escapeHtml(gateway?.name || "payment provider")}</button></div><small class="checkout-security-note">${icon("shield", 14)}Membership activates only after server-side payment verification.</small></section>`;
  return `<main class="checkout-page"><header class="checkout-page-header"><button class="brand compact" data-route="/" aria-label="${escapeHtml(siteName())} home"><span class="brand-mark">${escapeHtml(siteInitials())}</span><span>${escapeHtml(siteName())}</span></button><span>${icon("lock", 14)}Secure checkout</span></header><div class="checkout-progress" aria-label="Checkout progress">${[[1,"Order"],[2,"Payment"],[3,"Review"]].map(([number,label]) => `<button data-checkout-jump="${number}" class="${step === number ? "active" : step > number ? "complete" : ""}" ${number > step ? "disabled" : ""}><i>${step > number ? icon("check", 13) : number}</i><span>${label}</span></button>`).join("")}</div><div class="checkout-layout">${stepContent}<aside class="checkout-order-summary"><span>Order summary</span><h2>${escapeHtml(plan.name)}</h2><p>${plan.period === "year" ? "12 months of membership access" : "Monthly membership access"}</p><div><span>Subtotal</span><strong>${formatMoneyFromINR(plan.price)}</strong>${state.checkoutDiscount ? `<span>Discount · ${escapeHtml(state.checkoutDiscount.code)}</span><strong>- ${formatMoneyFromINR(state.checkoutDiscount.discountAmount / 100)}</strong>` : ""}<span>Taxes</span><strong>Calculated by provider</strong></div><footer><span>Total due</span><strong>${formatMoneyFromINR(finalPrice)}</strong><small>Base price ${formatINR(finalPrice)} · display currency may use configured exchange rates</small></footer><ul><li>${icon("shield", 14)}Server-verified access</li><li>${icon("lock", 14)}Secure provider handoff</li><li>${icon("refresh", 14)}Manage membership in dashboard</li></ul></aside></div></main>`;
}

function authPageTemplate() {
  const registering = state.path === "/register";
  state.authMode = registering ? "register" : "login";
  const providers = enabledSocialProviders();
  const switchRoute = registering ? "/login" : "/register";
  const switchLabel = registering ? "Already a member?" : "New to Nitross?";
  const switchAction = registering ? "Sign in" : "Create an account";
  const heading = registering ? "Your next chapter starts here." : "Welcome back to better ideas.";
  const intro = state.authorIntent
    ? "Continue your author path and unlock a thoughtful place to publish, learn, and grow."
    : registering
      ? "Join a community built around useful stories, ambitious builders, and work worth sharing."
      : "Pick up where you left off with your saved stories, subscriptions, and personal dashboard.";
  const socialButtons = providers.length
    ? providers.map((provider) => `<button class="auth-page-social ${provider.id}" data-social-login="${provider.id}" ${state.providerStatus.social[provider.id] ? "" : "disabled"}><span>${socialProviderLogo(provider.id)}</span>Continue with ${provider.name}</button>`).join("")
    : "";

  if (state.user) {
    return `<main class="auth-page auth-page-signed-in">
      <section class="auth-signed-in-card" aria-labelledby="auth-account-title">
        <button class="auth-wordmark dark" data-route="/" aria-label="${escapeHtml(siteName())} home">${escapeHtml(siteName())}<span>.</span></button>
        <span class="auth-kicker">You’re already signed in</span>
        <h1 id="auth-account-title">Welcome, ${escapeHtml(state.user.name.split(" ")[0])}.</h1>
        <p>Continue to your dashboard or return to the latest stories.</p>
        <div class="auth-signed-in-actions"><button class="primary-button" data-route="${state.user.role === "admin" ? "/admin" : "/dashboard"}">Open dashboard ${icon("chevronRight", 16)}</button><button class="secondary-button" data-route="/">Explore stories</button></div>
      </section>
    </main>`;
  }

  const credentialContent = !registering && state.authStep === "two-factor"
    ? `<span class="auth-kicker">Secure verification</span>
       <h1 id="auth-page-title">Verify it’s you.</h1>
       <p class="auth-page-intro">Enter the current code from your authenticator app, or use one of your recovery codes.</p>
       <form class="auth-page-form" id="authForm">
         ${state.loginMessage ? `<div class="payment-message auth-message" role="alert">${escapeHtml(state.loginMessage)}</div>` : ""}
         <label for="authTwoFactorCode"><span>Authenticator or recovery code</span><input id="authTwoFactorCode" name="twoFactorCode" inputmode="numeric" autocomplete="one-time-code" maxlength="20" value="${escapeHtml(state.authForm.twoFactorCode || "")}" autofocus required /></label>
         <button class="primary-button wide-button auth-page-submit" type="submit" ${state.authBusy ? "disabled" : ""}>${state.authBusy ? "Verifying…" : "Verify and sign in"}${icon("chevronRight", 16)}</button>
       </form>
       <button class="text-button auth-page-back" data-action="back-to-login">${icon("chevronLeft", 15)}Back to email and password</button>`
    : `<span class="auth-kicker">${registering ? "Create account" : "Sign in"}</span>
       <h1 id="auth-page-title">${heading}</h1>
       <p class="auth-page-intro">${intro}</p>
       <form class="auth-page-form" id="authForm">
         ${state.loginMessage ? `<div class="payment-message auth-message" role="alert">${escapeHtml(state.loginMessage)}</div>` : ""}
         ${registering ? `<label for="authName"><span>Full name</span><input id="authName" name="name" autocomplete="name" maxlength="80" value="${escapeHtml(state.authForm.name)}" placeholder="Your name" autofocus required /></label>` : ""}
         <label for="authEmail"><span>Email address</span><input id="authEmail" name="email" type="email" autocomplete="email" maxlength="254" value="${escapeHtml(state.authForm.email)}" placeholder="you@example.com" ${registering ? "" : "autofocus"} required /></label>
         <label for="authPassword"><span>Password</span><div class="auth-page-password"><input id="authPassword" name="password" type="${state.authPasswordVisible ? "text" : "password"}" value="${escapeHtml(state.authForm.password)}" autocomplete="${registering ? "new-password" : "current-password"}" minlength="10" maxlength="128" placeholder="At least 10 characters" required /><button type="button" data-action="toggle-auth-password" aria-label="${state.authPasswordVisible ? "Hide password" : "Show password"}">${state.authPasswordVisible ? "Hide" : "Show"}</button></div></label>
         ${registering ? `<small class="auth-password-help">Use 10+ characters with uppercase, lowercase, and a number.</small><label class="auth-page-consent"><input type="checkbox" required /><span>I agree to the <button type="button" class="inline-link" data-route="/terms">terms</button> and <button type="button" class="inline-link" data-route="/privacy">privacy policy</button>.</span></label>` : `<div class="auth-page-options"><label><input id="authRememberMe" type="checkbox" ${state.authForm.rememberMe ? "checked" : ""} /><span>Remember me</span></label><button type="button" class="text-button" data-action="forgot-password">Forgot password?</button></div>`}
         <button class="primary-button wide-button auth-page-submit nitross-auth-submit" type="submit" ${state.authBusy ? "disabled" : ""}>${state.authBusy ? "Please wait…" : registering ? "Create my account" : "Sign in to Nitross"}${icon("chevronRight", 16)}</button>
       </form>
       ${!registering ? `<button class="auth-page-passkey" data-action="login-passkey" ${state.authBusy ? "disabled" : ""}>${icon("lock", 16)}Sign in with a passkey</button>` : ""}
       ${socialButtons ? `<div class="auth-page-divider"><span>Or continue with</span></div><div class="auth-page-socials">${socialButtons}</div>` : ""}
       <p class="auth-security-note">${icon("shield", 14)}Secure access. Thoughtful discovery. Your data stays yours.</p>`;

  return `<main class="auth-page ${registering ? "is-register" : "is-login"}">
    <section class="auth-story-panel" aria-label="About Nitross">
      <button class="auth-wordmark" data-route="/" aria-label="${escapeHtml(siteName())} home">${escapeHtml(siteName())}<span>.</span></button>
      <div class="auth-story-copy"><span>A place for builders</span><h2>Great ideas<br />start with<br /><em>curiosity.</em></h2><p>Learn from worth-reading stories, connect with builders, and move forward with confidence.</p></div>
      <small>Learn. Build. Grow.</small>
      <div class="auth-story-shape" aria-hidden="true"><i></i></div>
    </section>
    <section class="auth-form-panel" aria-labelledby="auth-page-title">
      <div class="auth-switch"><span>${switchLabel}</span><button data-route="${switchRoute}">${switchAction}</button></div>
      <div class="auth-form-wrap">${credentialContent}</div>
    </section>
  </main>`;
}

function loginTemplate() {
  if (state.resetToken) {
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="reset-title">
        <section class="checkout-modal auth-modal">
          <button class="close-button" data-action="close-login" aria-label="Close password reset">${icon("close")}</button>
          <h2 id="reset-title">Set a new password</h2>
          <p>Enter a new password for your ${escapeHtml(siteName())} account. Existing sessions will be signed out.</p>
          <form class="auth-form" id="resetPasswordForm">
            <label><span>New password</span><input id="resetPassword" name="password" type="password" autocomplete="new-password" minlength="10" maxlength="128" required /></label>
            <small>Use at least 10 characters.</small>
            <button class="primary-button wide-button" type="submit" ${state.authBusy ? "disabled" : ""}>${state.authBusy ? "Updating..." : "Reset password"}</button>
          </form>
          ${state.loginMessage ? `<div class="payment-message" role="alert">${state.loginMessage}</div>` : ""}
        </section>
      </div>
    `;
  }
  if (state.user) {
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="account-title">
        <section class="checkout-modal auth-modal">
          <button class="close-button" data-action="close-login" aria-label="Close account">${icon("close")}</button>
          <h2 id="account-title">Your account</h2>
          <div class="account-card">
            <strong>${escapeHtml(state.user.name)}</strong>
            <span>${escapeHtml(state.user.email)}</span>
            <small>${escapeHtml(state.user.role)} · ${escapeHtml(state.user.subscription)}</small>
          </div>
          <button class="primary-button wide-button" data-route="${state.user.role === "admin" ? "/admin" : "/dashboard"}">Open my dashboard</button>
          <button class="secondary-button wide-button" data-route="/me">View reader profile</button>
          <button class="secondary-button wide-button" data-action="logout">Sign out</button>
        </section>
      </div>
    `;
  }
  if (state.authMode === "login" && state.authStep === "two-factor") {
    return `<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="two-factor-title"><section class="checkout-modal auth-modal"><button class="close-button" data-action="close-login" aria-label="Close login">${icon("close")}</button><span class="auth-step-icon">${icon("shield", 22)}</span><h2 id="two-factor-title">Verify it’s you</h2><p>Your account has two-factor authentication enabled. Enter the current code from your authenticator app, or a recovery code.</p><form class="auth-form" id="authForm"><label><span>Authenticator or recovery code</span><input id="authTwoFactorCode" name="twoFactorCode" inputmode="numeric" autocomplete="one-time-code" maxlength="20" value="${escapeHtml(state.authForm.twoFactorCode || "")}" autofocus required /></label><button class="primary-button wide-button" type="submit" ${state.authBusy ? "disabled" : ""}>${state.authBusy ? "Verifying…" : "Verify and sign in"}</button></form><button class="text-button auth-forgot" data-action="back-to-login">Back to email and password</button>${state.loginMessage ? `<div class="payment-message" role="alert">${escapeHtml(state.loginMessage)}</div>` : ""}</section></div>`;
  }
  const providers = enabledSocialProviders();
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <section class="checkout-modal auth-modal">
        <button class="close-button" data-action="close-login" aria-label="Close login">${icon("close")}</button>
        <div class="auth-tabs">
          <button class="${state.authMode === "login" ? "active" : ""}" data-auth-mode="login">Sign in</button>
          <button class="${state.authMode === "register" ? "active" : ""}" data-auth-mode="register">Create account</button>
        </div>
        <h2 id="login-title">${state.authMode === "register" ? `Create your ${escapeHtml(siteName())} account` : "Welcome back"}</h2>
        <p>${state.authorIntent ? "You are continuing the author path. A paid membership is required before writer access and earning tools are enabled." : state.authMode === "register" ? "Hone your entrepreneurial knack with worth-reading stories, a trusted business network, and helpful resources." : "Sign in to access your personal dashboard, reading history, subscriptions, and saved stories."}</p>
        <form class="auth-form" id="authForm">
          ${state.loginMessage ? `<div class="payment-message auth-message" role="alert">${escapeHtml(state.loginMessage)}</div>` : ""}
          ${state.authMode === "register" ? `<label><span>Full name</span><input id="authName" name="name" autocomplete="name" maxlength="80" value="${escapeHtml(state.authForm.name)}" required /></label>` : ""}
          <label><span>Email address</span><input id="authEmail" name="email" type="email" autocomplete="email" maxlength="254" value="${escapeHtml(state.authForm.email)}" required /></label>
          <label><span>Password</span><div class="password-field"><input id="authPassword" name="password" type="${state.authPasswordVisible ? "text" : "password"}" value="${escapeHtml(state.authForm.password)}" autocomplete="${state.authMode === "register" ? "new-password" : "current-password"}" minlength="10" maxlength="128" required /><button type="button" class="password-toggle" data-action="toggle-auth-password" aria-label="${state.authPasswordVisible ? "Hide password" : "Show password"}">${state.authPasswordVisible ? "Hide" : "Show"}</button></div></label>
          ${state.authMode === "login" ? `<label class="auth-remember"><input id="authRememberMe" type="checkbox" ${state.authForm.rememberMe ? "checked" : ""} /><span>Remember me on this device</span></label>` : ""}
          ${state.authMode === "register" ? `<small>Use at least 10 characters with uppercase, lowercase, and a number.</small>` : ""}
          <button class="primary-button wide-button nitross-auth-submit" type="submit" ${state.authBusy ? "disabled" : ""}>${state.authBusy ? "Please wait…" : state.authMode === "register" ? "Create secure account" : "Sign in"}</button>
        </form>
        ${state.authMode === "login" ? `<button class="secondary-button wide-button" data-action="login-passkey" ${state.authBusy ? "disabled" : ""}>${icon("lock", 15)}Sign in with passkey</button>` : ""}
        ${state.authMode === "login" ? `<button class="text-button auth-forgot" data-action="forgot-password">Forgot password?</button>` : ""}
        <div class="auth-divider"><span>or</span></div>
        <div class="social-login-list">
          ${
            providers.length
              ? providers.map((provider) => `
                <button class="social-login-button ${provider.id}" data-social-login="${provider.id}">
                  <span>${socialProviderLogo(provider.id)}</span>
                  Continue with ${provider.name}
                  <small>${state.providerStatus.social[provider.id] ? "Secure OAuth sign-in" : "Unavailable until server credentials are configured"}</small>
                </button>
              `).join("")
              : `<div class="empty-state">Social login is disabled by the admin. Enable Google, Facebook, or both from the Admin dashboard.</div>`
          }
        </div>
      </section>
    </div>
  `;
}

function openAdminModal(type, fields = {}) {
  state.adminModal = { type, fields };
  render();
}

function discountModalFieldsTemplate(fields) {
  const discountType = fields.discountType === "amount" ? "amount" : "percent";
  const active = fields.active !== false;
  return `
    <div class="discount-form-grid">
      <label class="discount-code-field"><span>Coupon code</span><input data-modal-field="code" value="${escapeHtml(fields.code ?? "")}" maxlength="48" autocomplete="off" autocapitalize="characters" placeholder="WELCOME20" /><small>3–48 letters, numbers, hyphens, or underscores.</small></label>
      <label><span>Discount type</span><select data-modal-field="discountType"><option value="percent" ${discountType === "percent" ? "selected" : ""}>Percentage off</option><option value="amount" ${discountType === "amount" ? "selected" : ""}>Fixed amount off</option></select></label>
      <label><span>Discount value</span><div class="discount-value-input"><b>${discountType === "amount" ? "₹" : "%"}</b><input data-modal-field="discountValue" type="number" min="${discountType === "amount" ? "0.01" : "1"}" max="${discountType === "percent" ? "100" : "1000000"}" step="${discountType === "amount" ? "0.01" : "1"}" value="${escapeHtml(fields.discountValue ?? "")}" inputmode="decimal" /></div><small>${discountType === "amount" ? "Enter the value in rupees." : "Between 1% and 100%."}</small></label>
      <label><span>Membership plan</span><select data-modal-field="appliesToPlanId"><option value="">All membership plans</option>${state.plans.map((plan) => `<option value="${escapeHtml(plan.id)}" ${fields.appliesToPlanId === plan.id ? "selected" : ""}>${escapeHtml(plan.name)}</option>`).join("")}</select></label>
      <label><span>Audience label</span><input data-modal-field="audience" value="${escapeHtml(fields.audience ?? "All readers")}" maxlength="120" placeholder="New members" /><small>Used to identify the campaign internally.</small></label>
      <label><span>Maximum redemptions</span><input data-modal-field="maxRedemptions" type="number" min="1" step="1" value="${escapeHtml(fields.maxRedemptions ?? "")}" placeholder="Unlimited" /><small>Leave blank for no limit.</small></label>
      <label><span>Starts at</span><input data-modal-field="startsAt" type="datetime-local" value="${escapeHtml(fields.startsAt ?? "")}" /></label>
      <label><span>Ends at</span><input data-modal-field="endsAt" type="datetime-local" value="${escapeHtml(fields.endsAt ?? "")}" /></label>
      <label class="discount-description-field"><span>Offer description</span><textarea data-modal-field="description" maxlength="500" rows="3" placeholder="What this promotion is for">${escapeHtml(fields.description ?? "")}</textarea></label>
      <label class="discount-active-field"><input data-modal-field="active" type="checkbox" ${active ? "checked" : ""} /><span><strong>Offer active</strong><small>Inactive offers cannot be applied at checkout.</small></span></label>
    </div>
  `;
}

function adminModalTemplate() {
  const { type, fields } = state.adminModal;
  const configs = {
    ad: { title: "Create ad campaign", action: "submit-admin-modal-ad", fields: [["name", "Campaign name"], ["sponsor", "Sponsor"], ["headline", "Headline"], ["targetUrl", "Target URL"], ["placement", "Placement"]] },
    discount: { title: fields.id ? `Edit ${fields.code}` : "Create discount offer", action: "submit-admin-modal-discount", fields: [] },
    user: { title: "Create user", action: "submit-admin-modal-user", fields: [["name", "Full name"], ["email", "Email"], ["password", "Temporary password"], ["role", "Role"], ["subscription", "Subscription"], ["status", "Status"]] },
    geoip: { title: "Configure IP intelligence", action: "submit-admin-modal-geoip", fields: [["apiUrl", "API URL with {ip}"], ["apiKey", "API key"]] },
    translationLanguage: { title: "Add translation language", action: "submit-admin-modal-language", fields: [["language", "Language name"], ["locale", "Locale code"]] },
    payout: { title: "Create writer payout", action: "submit-admin-modal-payout", fields: [["writerUserId", "Writer user ID"]] },
    segment: { title: "Create audience segment", action: "submit-admin-modal-segment", fields: [["name", "Segment name"], ["rules", "Audience rule"]] },
    moderationTerm: { title: "Add moderation rule", action: "submit-admin-modal-moderation-term", fields: [["term", "Word or phrase"], ["kind", "Rule type"], ["action", "Action"]] },
    permissionRule: { title: "Role permission", action: "submit-admin-modal-permission", fields: [["role", "Role"], ["permission", "Permission key"], ["allowed", "Allowed yes/no"]] },
    evidence: { title: "Add moderation evidence", action: "submit-admin-modal-evidence", fields: [["reference", "URL, hash, license, or storage reference"]] },
    scheduleBlog: { title: "Schedule blog", action: "submit-admin-modal-schedule-blog", fields: [["scheduledAt", "Publish date/time"]] },
    scheduleStatus: { title: "Schedule status change", action: "submit-admin-modal-schedule-status", fields: [["blogId", "Blog ID"], ["scheduledAt", "Publish date/time"]] },
    payoutAccount: { title: "Payout account", action: "submit-admin-modal-payout-account", fields: [["accountHolder", "Account holder"], ["bankName", "Bank/provider"], ["payoutMethod", "Method"], ["accountReference", "Account/UPI/reference"], ["taxIdReference", "Tax reference"]] },
    gift: { title: "Gift membership", action: "submit-admin-modal-gift", fields: [["recipientEmail", "Recipient email"], ["months", "Months"], ["message", "Message"], ["deliverAt", "Delivery date"]] },
    copyright: { title: "Create copyright case", action: "submit-admin-modal-copyright", fields: [["subject", "Subject"], ["targetId", "Article slug, URL, or content identifier"]] },
    newsletterSuppression: { title: "Suppress newsletter email", action: "submit-admin-modal-newsletter-suppression", fields: [["email", "Email"], ["reason", "Reason"]] },
    editorLink: { title: "Insert link", action: "submit-admin-modal-editor-link", fields: [["url", "URL"], ["text", "Link text"]] },
    editorImage: { title: "Insert image", action: "submit-admin-modal-editor-image", fields: [["url", "Image URL"], ["alt", "Alt text"]] },
    segmentRule: { title: "Add segment rule", action: "submit-admin-modal-segment-rule", fields: [["kind", "Rule kind"], ["criterion", "Condition"]] },
    publicationMember: { title: "Publication member", action: "submit-admin-modal-publication-member", fields: [["publicationId", "Publication ID"], ["operation", "Operation add/invite/remove"], ["identifier", "Email or user ID"], ["role", "Role"]] },
    revisionRestore: { title: "Restore revision", action: "submit-admin-modal-revision-restore", fields: [["storySlug", "Story slug"], ["revisionId", "Revision ID"]] },
    totpEnable: { title: "Enable authenticator app", action: "submit-admin-modal-totp-enable", fields: [["secret", "Authenticator secret"], ["code", "6-digit code"]] },
  };
  const config = configs[type];
  if (!config) return "";
  const editorImageExtras = type === "editorImage" ? `<div class="editor-image-choice">
    <label class="file-field inline-upload-card"><span>Upload image</span><input id="editorInlineImageFile" type="file" accept="image/png,image/jpeg,image/gif,image/webp" /></label>
    <div class="image-choice-divider"><span></span><b>or</b><span></span></div>
    <p class="settings-note">Paste an image URL below to insert an externally hosted image.</p>
    ${state.mediaMessage ? `<div class="payment-message">${escapeHtml(state.mediaMessage)}</div>` : ""}
  </div>` : "";
  const formFields = type === "discount"
    ? discountModalFieldsTemplate(fields)
    : `<div class="settings-form-grid">${config.fields.map(([key, label]) => `<label><span>${escapeHtml(label)}</span><input data-modal-field="${key}" value="${escapeHtml(fields[key] || "")}" /></label>`).join("")}</div>`;
  const submitLabel = state.adminModal.submitting ? "Saving…" : type === "discount" ? (fields.id ? "Save changes" : "Create offer") : "Save";
  return `<div class="modal-backdrop" role="dialog" aria-modal="true">
    <section class="checkout-modal admin-form-modal ${type === "discount" ? "discount-form-modal" : ""}">
      <button class="close-button" data-action="close-admin-modal" aria-label="Close">${icon("close")}</button>
      <h2>${escapeHtml(config.title)}</h2>
      ${fields._summary ? `<p class="settings-note">${escapeHtml(fields._summary)}</p>` : ""}
      ${editorImageExtras}
      ${state.adminModal.error ? `<div class="payment-message form-error" role="alert">${escapeHtml(state.adminModal.error)}</div>` : ""}
      ${formFields}
      <div class="settings-actions"><button class="primary-button" data-action="${config.action}" ${state.adminModal.submitting ? "disabled" : ""}>${submitLabel}</button><button class="secondary-button" data-action="close-admin-modal" ${state.adminModal.submitting ? "disabled" : ""}>Cancel</button></div>
    </section>
  </div>`;
}

function onboardingTemplate() {
  const selectedCount = state.onboardingSelection.size;
  if (state.onboardingStep === "plans") return onboardingPlansTemplate();
  return `
    <div class="modal-backdrop onboarding-backdrop" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <section class="onboarding-modal">
        <div class="onboarding-progress"><span></span><span></span><span></span></div>
        <div class="onboarding-heading">
          <span class="onboarding-mark">${icon("spark", 22)}</span>
          <div>
            <small>Welcome to ${escapeHtml(siteName())}</small>
            <h2 id="onboarding-title">What do you want to read?</h2>
            <p>Choose at least three interests. Your feed will start here, then adapt as you read, save, like, share, or ask to see less.</p>
          </div>
        </div>
        <div class="onboarding-interest-grid">
          ${state.categories.map((category) => {
            const selected = state.onboardingSelection.has(category.name);
            return `
              <button class="onboarding-interest ${selected ? "selected" : ""}" data-onboarding-interest="${escapeHtml(category.name)}" aria-pressed="${selected}">
                <span class="onboarding-interest-visual ${category.color}">${escapeHtml(category.name.slice(0, 2).toUpperCase())}</span>
                <span><strong>${escapeHtml(category.name)}</strong><small>${escapeHtml(category.description)}</small></span>
                <span class="onboarding-interest-check">${selected ? icon("check", 15) : ""}</span>
              </button>
            `;
          }).join("")}
        </div>
        <div class="onboarding-footer">
          <div>
            <strong>${selectedCount} selected</strong>
            <span>${escapeHtml(state.onboardingMessage || (selectedCount < 3 ? `Choose ${3 - selectedCount} more to continue` : "Your first personalized feed is ready"))}</span>
          </div>
          <button class="primary-button" data-action="complete-onboarding" ${selectedCount < 3 ? "disabled" : ""}>Continue ${icon("trend", 16)}</button>
        </div>
      </section>
    </div>
  `;
}

function onboardingPlansTemplate() {
  const paidPlans = state.plans.filter((plan) => Number(plan.price || 0) > 0);
  return `
    <div class="modal-backdrop onboarding-backdrop" role="dialog" aria-modal="true" aria-labelledby="onboarding-plans-title">
      <section class="onboarding-modal onboarding-plans-modal">
        <div class="onboarding-progress plans"><span></span><span></span><span></span></div>
        <div class="onboarding-heading">
          <span class="onboarding-mark">${icon("card", 22)}</span>
          <div>
            <small>Membership options</small>
            <h2 id="onboarding-plans-title">${state.authorIntent ? "Choose a paid plan to activate author access" : "Choose how you want to read"}</h2>
            <p>${state.authorIntent ? "Author and earning tools require an active paid membership. You can still continue as a free reader and upgrade later." : "Paid plans unlock member stories and support the publishing community. You can also continue with the free reader plan."}</p>
          </div>
        </div>
        <div class="onboarding-plan-grid">
          ${paidPlans.map((plan) => { const features = configuredPlanFeatureKeys(plan).map((key) => state.planFeatureCatalog.find((feature) => feature.key === key)?.name).filter(Boolean); return `<article class="onboarding-plan-card"><div><strong>${escapeHtml(plan.name)}</strong><span>${formatMoneyFromINR(plan.price)} / ${escapeHtml(plan.period)}</span></div><ul>${features.slice(0, 4).map((feature) => `<li>${icon("check", 13)}${escapeHtml(feature)}</li>`).join("")}</ul><button class="primary-button" data-onboarding-plan="${escapeHtml(plan.id)}">Choose ${escapeHtml(plan.name)}</button></article>`; }).join("")}
          <article class="onboarding-plan-card free"><div><strong>Free reader</strong><span>No paid membership now</span></div><ul><li>${icon("check", 13)}Browse public stories</li><li>${icon("check", 13)}Explore resources and profiles</li><li>${icon("check", 13)}Upgrade later from your dashboard</li></ul><button class="secondary-button" data-action="skip-onboarding-plan">Continue free</button></article>
        </div>
        <div class="onboarding-footer">
          <div><strong>${state.authorIntent ? "Paid plan required for author access" : "Membership is optional"}</strong><span>${escapeHtml(state.onboardingMessage || "You can change plans anytime from the membership dashboard.")}</span></div>
          <button class="secondary-button" data-action="skip-onboarding-plan">Skip for now</button>
        </div>
      </section>
    </div>
  `;
}

function footerTemplate() {
  const links = state.gatewaySettings.navigationMenus?.footer || defaultNavigationMenus.footer;
  const profiles = state.gatewaySettings.socialProfiles || {};
  const socialLinks = socialProfilePlatforms().map((platform) => {
    const username = String(profiles[platform.id] || "").trim().replace(/^@+/, "");
    if (!username) return null;
    const clean = platform.id === "whatsapp" ? username.replace(/[^\d]/g, "") : username.replace(/^https?:\/\/[^/]+\//i, "").replace(/^@+/, "");
    if (!clean) return null;
    return { ...platform, url: platform.prefix + encodeURIComponent(clean).replace(/%2F/g, "/") };
  }).filter(Boolean);
  return `
    <footer class="site-footer">
      <button class="brand compact" data-route="/"><span class="brand-mark">${escapeHtml(siteInitials())}</span><span>${escapeHtml(siteName())}</span></button>
      <div class="footer-links">
        ${links.map(([label, route]) => `<button data-route="${escapeHtml(route)}">${escapeHtml(label)}</button>`).join("")}
        <button data-action="open-cookie-settings">Cookie settings</button>
      </div>
      ${socialLinks.length ? `<div class="footer-social" aria-label="Social media links">${socialLinks.map((item) => `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.name)}" title="${escapeHtml(item.name)}"><span>${escapeHtml(item.icon)}</span></a>`).join("")}</div>` : ""}
    </footer>
  `;
}

function persistCookieConsent(categories) {
  const normalized = {
    essential: true,
    analytics: Boolean(categories.analytics),
    personalization: Boolean(categories.personalization),
    advertising: Boolean(categories.advertising),
  };
  state.cookieConsent = { version: cookieConsentVersion, decided: true, savedAt: new Date().toISOString(), categories: normalized };
  state.cookieDraft = { ...normalized };
  state.cookieConsentOpen = false;
  state.cookiePreferencesOpen = false;
  state.preferences.cookies = { ...normalized };
  state.preferences.tracking = normalized.analytics;
  state.preferences.personalized = normalized.personalization;
  localStorage.setItem("nitross-cookie-consent", JSON.stringify(state.cookieConsent));
  persistProductState("preferences", state.preferences);
}

function cookieConsentTemplate() {
  if (!state.cookieConsentOpen && !state.cookiePreferencesOpen) return "";
  if (state.cookiePreferencesOpen) {
    const categories = [
      ["essential", "Essential", "Required for security, sign-in, checkout, fraud prevention, and remembering this consent choice."],
      ["analytics", "Analytics", "Helps us understand page performance and improve Nitross using measurement data."],
      ["personalization", "Personalization", "Uses reading activity and interests to tailor recommendations and remember optional preferences."],
      ["advertising", "Advertising", "Supports relevant campaign measurement and advertising features when configured."],
    ];
    return `<div class="cookie-preferences-backdrop" role="dialog" aria-modal="true" aria-labelledby="cookie-preferences-title"><section class="cookie-preferences-panel"><header><span>${icon("shield", 20)}</span><div><small>Privacy choices</small><h2 id="cookie-preferences-title">Choose what Nitross may use</h2><p>Optional categories stay off until you choose them. You can change this decision anytime from the footer.</p></div></header><div class="cookie-category-list">${categories.map(([key, title, copy]) => `<label><span><strong>${title}</strong><small>${copy}</small></span><input type="checkbox" data-cookie-draft="${key}" ${state.cookieDraft[key] ? "checked" : ""} ${key === "essential" ? "disabled" : ""}></label>`).join("")}</div><div class="cookie-panel-links"><button data-route="/privacy-policy">Read Privacy Policy</button><span>Choice stored for this browser</span></div><footer><button class="secondary-button" data-action="cookie-reject">Reject optional</button><button class="primary-button" data-action="cookie-save">Save choices</button><button class="secondary-button" data-action="cookie-accept">Accept all</button></footer></section></div>`;
  }
  return `<aside class="cookie-consent-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-consent-title"><div class="cookie-consent-icon">${icon("shield", 21)}</div><div class="cookie-consent-copy"><span>YOUR PRIVACY, YOUR CHOICE</span><h2 id="cookie-consent-title">Control how Nitross uses cookies</h2><p>Essential storage keeps the site secure and working. Analytics, personalization, and advertising remain optional. <button data-route="/privacy-policy">Learn more</button></p></div><div class="cookie-consent-actions"><button class="secondary-button" data-action="cookie-reject">Reject optional</button><button class="secondary-button" data-action="cookie-manage">Manage choices</button><button class="secondary-button" data-action="cookie-accept">Accept all</button></div></aside>`;
}

function setMetaTag(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
}

function applyDocumentSeo() {
  const story = selectedStoryForCurrentRoute();
  const storyPreview = state.path.startsWith("/admin/blogs/preview/");
  const category = state.categories.find((item) => state.path === `/topics/${item.slug}`);
  const resource = state.path.startsWith("/resources/") ? state.resources.find((item) => state.path === `/resources/${item.slug}`) : null;
  const businessProfile = state.path.startsWith("/companies/") || state.path.startsWith("/founders/") ? state.businessProfile : null;
  const companyProfile = Boolean(businessProfile && state.path.startsWith("/companies/"));
  const businessName = businessProfile ? (companyProfile ? businessProfile.name : businessProfile.full_name) : "";
  const publication = state.path.startsWith("/publications/") ? state.publications.find((item) => state.path === `/publications/${item.slug}`) : null;
  const writerProfile = cleanProfileRouteSlug(state.path) ? profileForSlug(cleanProfileRouteSlug(state.path)) : null;
  const marketplace = state.path === "/resources";
  const authRoute = state.path === "/login" || state.path === "/register";
  const termsRoute = state.path.startsWith("/terms");
  const publicPrivacyRoute = state.path === "/privacy-policy" || (state.path.startsWith("/privacy") && !state.user);
  const checkoutRoute = state.path.startsWith("/checkout/");
  const privateAccountRoute = state.path.startsWith("/security") || state.path.startsWith("/support") || checkoutRoute;
  const notFound = Boolean(document.querySelector(".not-found-page")) || (state.path.startsWith("/resources/") && !resource) || ((state.path.startsWith("/companies/") || state.path.startsWith("/founders/")) && !businessProfile && !state.businessProfileLoading);
  const seo = story?.seo || {};
  const businessDefaultTitle = businessProfile ? (companyProfile ? `${businessName}: Founders, Company Profile, Products & Business Overview | ${siteName()}` : `${businessName}: Founder Profile, Companies & Biography | ${siteName()}`) : "";
  const businessDefaultDescription = businessProfile ? (companyProfile ? businessProfile.description || businessProfile.tagline : businessProfile.biography || businessProfile.headline) : "";
  const title = notFound ? `Page not found · ${siteName()}` : authRoute ? `${state.path === "/register" ? "Create account" : "Sign in"} · ${siteName()}` : checkoutRoute ? `Secure checkout · ${siteName()}` : termsRoute ? `Terms of use · ${siteName()}` : publicPrivacyRoute ? `Privacy Policy · ${siteName()}` : story ? `${storyPreview ? "Preview: " : ""}${seo.seoTitle || story.title}` : resource ? (resource.seoTitle || `${resource.name} · ${siteName()} Resources`) : businessProfile ? (businessProfile.seo_title || businessDefaultTitle) : publication ? `${publication.name} | ${siteName()}` : writerProfile ? `${writerProfile.name}: Writer Profile | ${siteName()}` : marketplace ? `Resources Marketplace · ${siteName()}` : category ? category.seoTitle : configuredSiteText(state.siteSeo.homepageSeoTitle);
  const description = notFound ? `The requested page could not be found on ${siteName()}.` : authRoute ? (state.path === "/register" ? `Create a ${siteName()} account to save stories, join the community, and access your dashboard.` : `Sign in to ${siteName()} to continue reading, manage subscriptions, and access saved stories.`) : termsRoute ? `Read the rules for accounts, publishing, memberships, payments, creator tools, business profiles, resources, and community use on ${siteName()}.` : publicPrivacyRoute ? `Learn what personal data ${siteName()} processes, why it is used, how it is protected, and the privacy choices and rights available to you.` : story ? (seo.metaDescription || story.dek) : resource ? (resource.metaDescription || resource.shortDescription) : businessProfile ? (businessProfile.meta_description || businessDefaultDescription) : publication ? publication.description : writerProfile ? writerProfile.bio : marketplace ? `Discover free and paid templates, prompts, guides, tools, and digital resources from ${siteName()}.` : category ? (category.metaDescription || category.description) : configuredSiteText(state.siteSeo.homepageMetaDescription);
  document.title = title;
  setMetaTag('meta[name="description"]', { name: "description", content: description });
  [["google-site-verification", state.siteSeo.googleVerification], ["msvalidate.01", state.siteSeo.bingVerification], ["p:domain_verify", state.siteSeo.pinterestVerification], ["yandex-verification", state.siteSeo.yandexVerification]].forEach(([name, content]) => {
    if (content) setMetaTag(`meta[name="${name}"]`, { name, content });
  });
  setMetaTag('meta[name="robots"]', {
    name: "robots",
    content: notFound ? "noindex,follow" : authRoute || privateAccountRoute ? "noindex,follow" : storyPreview ? "noindex,nofollow" : story ? `${seo.robotsIndex === false ? "noindex" : "index"},${seo.robotsFollow === false ? "nofollow" : "follow"},max-snippet:${seo.maxSnippet ?? -1},max-image-preview:${seo.maxImagePreview || "large"},max-video-preview:${seo.maxVideoPreview ?? -1}` : businessProfile && businessProfile.robots_index === false ? "noindex,follow" : resource && resource.robotsIndex === false ? "noindex,follow" : "index,follow",
  });
  setMetaTag('meta[property="og:title"]', { property: "og:title", content: story ? (seo.socialTitle || title) : resource ? (resource.socialTitle || title) : businessProfile ? (businessProfile.social_title || title) : title });
  setMetaTag('meta[property="og:description"]', { property: "og:description", content: story ? (seo.socialDescription || description) : resource ? (resource.socialDescription || description) : businessProfile ? (businessProfile.social_description || description) : description });
  setMetaTag('meta[property="og:type"]', { property: "og:type", content: story ? "article" : resource ? "product" : companyProfile ? "business.business" : "website" });
  setMetaTag('meta[name="twitter:title"]', { name: "twitter:title", content: story ? (seo.socialTitle || title) : resource ? (resource.socialTitle || title) : businessProfile ? (businessProfile.social_title || title) : title });
  setMetaTag('meta[name="twitter:description"]', { name: "twitter:description", content: story ? (seo.socialDescription || description) : resource ? (resource.socialDescription || description) : businessProfile ? (businessProfile.social_description || description) : description });
  const socialImage = story ? (seo.socialImage || story.imageUrl) : resource ? (resource.socialImageUrl || resource.thumbnailUrl) : businessProfile ? (businessProfile.social_image_url || (companyProfile ? businessProfile.logo_url : businessProfile.image_url)) : state.siteSeo.defaultSocialImage;
  if (socialImage) {
    setMetaTag('meta[property="og:image"]', { property: "og:image", content: socialImage });
    setMetaTag('meta[name="twitter:image"]', { name: "twitter:image", content: socialImage });
  }
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = story && seo.canonicalUrl ? seo.canonicalUrl : resource?.canonicalUrl || businessProfile?.canonical_url || window.location.href.split("?")[0];
  setMetaTag('meta[property="og:url"]', { property: "og:url", content: canonical.href });
  document.getElementById("inkriver-schema")?.remove();
  const serverSchema = document.getElementById("nitross-server-schema");
  const preserveServerSchema = Boolean(serverSchema && state.path === initialServerPath);
  if (!preserveServerSchema) serverSchema?.remove();
  if (state.siteSeo.enableSchema && !storyPreview && !preserveServerSchema) {
    const schema = document.createElement("script");
    schema.id = "inkriver-schema";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify(story ? {
      "@context": "https://schema.org",
      "@type": seo.schemaArticleType || "Article",
      headline: story.title,
      description,
      image: story.imageUrl || undefined,
      author: { "@type": "Person", name: story.author },
      mainEntityOfPage: seo.canonicalUrl || storyUrl(story),
    } : resource ? {
      "@context": "https://schema.org", "@type": "Product", name: resource.name, description,
      image: resource.thumbnailUrl || undefined, category: resource.category, sku: resource.id,
      offers: { "@type": "Offer", priceCurrency: resource.currency, price: Number(resource.price || 0) / 100, availability: "https://schema.org/InStock", url: `${window.location.origin}/resources/${resource.slug}` },
    } : businessProfile ? {
      "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: {
        "@type": companyProfile ? "Organization" : "Person", name: businessName, description,
        image: socialImage || undefined, url: canonical.href,
      },
    } : category ? {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: category.name,
      description,
      url: `${window.location.origin}/topics/${category.slug}`,
    } : {
      "@context": "https://schema.org",
      "@type": state.siteSeo.representationType === "person" ? "Person" : "Organization",
      name: configuredSiteText(state.siteSeo.representationType === "person" ? state.siteSeo.personName : state.siteSeo.organizationName),
      alternateName: state.siteSeo.alternateName || undefined,
      logo: state.siteSeo.organizationLogo || undefined,
      url: window.location.origin,
    });
    document.head.appendChild(schema);
  }
}

async function runAiTool(tool) {
  state.aiRunning = true;
  state.aiResult = "";
  render();
  try {
    const payload = await apiRequest("/api/ai/assist", {
      method: "POST",
      body: JSON.stringify({
        task: tool,
        slug: state.blogForm.slug || slugifyBlogSlug(state.blogForm.title || state.draft.title || "draft"),
        title: state.blogForm.title || state.draft.title,
        excerpt: state.blogForm.dek || state.draft.subtitle,
        content: state.blogForm.contentHtml || "",
      }),
    });
    state.aiResult = payload.result || "The AI provider returned an empty response.";
    if (payload.review) state.aiReviewResults[payload.review.task] = payload.review;
  } catch (error) {
    state.aiResult = `AI unavailable: ${error.message}`;
  } finally {
    state.aiRunning = false;
    render();
  }
}

function render() {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.lang = state.preferences.locale || "en-IN";
  document.documentElement.dir = state.preferences.locale.startsWith("ar") ? "rtl" : "ltr";
  document.documentElement.style.setProperty("--reader-scale", `${state.preferences.textScale / 100}`);
  document.body.classList.toggle("focus-reading", state.preferences.focusMode && state.path.startsWith("/stories/"));
  document.body.classList.toggle("reader-sans", state.preferences.fontFamily === "sans");
  document.getElementById("root").innerHTML = appTemplate();
  document.querySelector(".resource-detail-page .resource-security-note")?.remove();
  bindInputs();
  applyDocumentSeo();
  const selectedStory = state.stories.find((story) => story.status === "published" && state.path.includes(`/stories/${story.slug}`));
  if (selectedStory) {
    beginArticleSession(selectedStory);
    loadArticleInsight(selectedStory);
    if (state.pendingResumeSlug === selectedStory.slug) {
      const position = state.readingHistory.find((entry) => entry.slug === selectedStory.slug)?.position || 0;
      state.pendingResumeSlug = "";
      window.setTimeout(() => {
        const article = document.querySelector(".article-page");
        if (article) window.scrollTo({ top: window.scrollY + article.getBoundingClientRect().top + position, behavior: "smooth" });
      }, 60);
    }
  }
}

function bindInputs() {
  document.querySelectorAll(".admin-resource-row:not(.head)").forEach((row) => {
    const ownerCell = row.children[3];
    const resourceId = row.querySelector("[data-resource-archive]")?.dataset.resourceArchive;
    if (!ownerCell || !resourceId) return;
    ownerCell.classList.add("admin-resource-owner-cell"); ownerCell.tabIndex = 0; ownerCell.title = "View owners and access logs"; ownerCell.setAttribute("role", "button"); ownerCell.setAttribute("aria-label", `View ${ownerCell.textContent.trim()} resource owners`);
    const open = () => inspectAdminResource(resourceId);
    ownerCell.addEventListener("click", open); ownerCell.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
  });
  const resourceAdminForm = document.getElementById("resourceAdminForm");
  const thumbnailUrlInput = resourceAdminForm?.querySelector('input[name="thumbnailUrl"]');
  if (thumbnailUrlInput) {
    const uploadLabel = document.createElement("label");
    uploadLabel.className = "wide resource-thumbnail-upload";
    uploadLabel.innerHTML = '<span>Upload thumbnail / featured image</span><input name="thumbnailFile" type="file" accept="image/jpeg,image/png,image/webp,image/gif" /><small>JPG, PNG, WebP, or GIF · Maximum 8 MB</small><img class="resource-thumbnail-preview" alt="Thumbnail preview" hidden />';
    thumbnailUrlInput.closest("label")?.after(uploadLabel);
    const fileInput = uploadLabel.querySelector('input[type="file"]');
    const preview = uploadLabel.querySelector(".resource-thumbnail-preview");
    let previewObjectUrl = "";
    if (thumbnailUrlInput.value.trim()) { preview.src = thumbnailUrlInput.value.trim(); preview.hidden = false; }
    thumbnailUrlInput.addEventListener("input", () => { if (fileInput?.files?.length) return; const url = thumbnailUrlInput.value.trim(); preview.hidden = !url; if (url) preview.src = url; else preview.removeAttribute("src"); });
    fileInput?.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (!file) { const url = thumbnailUrlInput.value.trim(); preview.hidden = !url; if (url) preview.src = url; else preview.removeAttribute("src"); return; }
      if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
      previewObjectUrl = URL.createObjectURL(file); preview.src = previewObjectUrl; preview.hidden = false;
    });
  }
  resourceAdminForm?.addEventListener("submit", (event) => { event.preventDefault(); saveAdminResource(event.currentTarget); });
  document.getElementById("resourceSearch")?.addEventListener("input", (event) => { state.resourceFilters.q = event.target.value; render(); document.getElementById("resourceSearch")?.focus(); });
  [["resourceCategoryFilter", "category"], ["resourceTypeFilter", "type"], ["resourcePriceFilter", "price"], ["resourceSort", "sort"]].forEach(([id, key]) => document.getElementById(id)?.addEventListener("change", (event) => { state.resourceFilters[key] = event.target.value; render(); }));
  document.getElementById("adminBlogSearch")?.addEventListener("input", (event) => {
    state.adminBlogQuery = event.target.value;
  });
  document.getElementById("adminBlogStatus")?.addEventListener("change", (event) => {
    state.adminBlogStatus = event.target.value;
    state.adminBlogPage = 1;
    render();
  });
  document.getElementById("adminBlogSearchForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    state.adminBlogPage = 1;
    render();
  });
  document.getElementById("businessAdminSearch")?.addEventListener("input", (event) => {
    state.businessAdminFilters.q = event.target.value;
  });
  document.getElementById("businessAdminSearchForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    state.businessAdminFilters.page = 1;
    loadBusinessAdmin();
  });
  document.getElementById("businessAdminTypeFilter")?.addEventListener("change", (event) => {
    state.businessAdminFilters.profileType = event.target.value;
    if (event.target.value === "person") state.businessAdminFilters.industry = "";
    state.businessAdminFilters.page = 1;
    loadBusinessAdmin();
  });
  document.getElementById("businessAdminIndustryFilter")?.addEventListener("change", (event) => {
    state.businessAdminFilters.industry = event.target.value;
    state.businessAdminFilters.page = 1;
    loadBusinessAdmin();
  });
  document.getElementById("businessAdminStatusFilter")?.addEventListener("change", (event) => {
    state.businessAdminFilters.status = event.target.value;
    state.businessAdminFilters.page = 1;
    loadBusinessAdmin();
  });
  document.getElementById("businessNetworkSearch")?.addEventListener("input", (event) => {
    state.businessNetwork.q = event.target.value;
  });
  document.getElementById("businessNetworkSearch")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      state.businessNetwork.page = 1;
      loadBusinessNetwork();
    }
  });
  document.getElementById("businessIndustryFilter")?.addEventListener("change", (event) => {
    state.businessNetwork.industry = event.target.value;
    state.businessNetwork.page = 1;
    loadBusinessNetwork();
  });
  document.querySelectorAll("[data-business-field]").forEach((field) => {
    const update = (event) => { state.businessForm[event.target.dataset.businessField] = event.target.value; };
    field.addEventListener("input", update);
    field.addEventListener("change", (event) => {
      update(event);
      if (["logo_url", "image_url"].includes(event.target.dataset.businessField)) render();
    });
  });
  document.querySelectorAll("[data-business-checkbox]").forEach((field) => {
    field.addEventListener("change", (event) => {
      state.businessForm[event.target.dataset.businessCheckbox] = event.target.checked;
    });
  });
  document.getElementById("businessProfileImageFile")?.addEventListener("change", (event) => {
    uploadBusinessProfileImage(event.target.files?.[0]);
  });
  document.querySelectorAll("[data-business-link-role]").forEach((field) => {
    field.addEventListener("input", (event) => {
      const link = state.businessForm.links?.[Number(event.target.dataset.businessLinkRole)];
      if (link) link.roleTitle = event.target.value;
    });
  });
  document.querySelectorAll("[data-business-link-founder]").forEach((field) => {
    field.addEventListener("change", (event) => {
      const link = state.businessForm.links?.[Number(event.target.dataset.businessLinkFounder)];
      if (link) link.isFounder = event.target.checked;
    });
  });
  document.getElementById("businessLinkSearch")?.addEventListener("input", (event) => {
    state.businessLinkQuery = event.target.value;
    window.clearTimeout(state.businessLinkTimer);
    state.businessLinkTimer = window.setTimeout(async () => {
      if (state.businessLinkQuery.trim().length < 2) {
        state.businessLinkSuggestions = [];
        render();
        return;
      }
      try {
        const targetType = state.businessEditorType === "company" ? "founders" : "companies";
        const payload = await apiRequest(`/api/business-network/suggest?type=${targetType}&q=${encodeURIComponent(state.businessLinkQuery.trim())}`);
        const linkedIds = new Set((state.businessForm.links || []).map((item) => item.id));
        state.businessLinkSuggestions = (payload.profiles || []).filter((item) => !linkedIds.has(item.id));
      } catch (error) {
        state.businessMessage = error.message;
      }
      render();
      document.getElementById("businessLinkSearch")?.focus();
    }, 220);
  });
  document.getElementById("businessProfileForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    saveBusinessProfile();
  });
  document.getElementById("businessClaimForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    submitBusinessOverlay(event.currentTarget, true);
  });
  document.getElementById("businessSuggestionForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    submitBusinessOverlay(event.currentTarget, false);
  });
  const authForm = document.getElementById("authForm");
  authForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    submitAuthentication();
  });
  const adminCreateUserForm = document.getElementById("adminCreateUserForm");
  adminCreateUserForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    submitAdminCreateUser();
  });
  document.querySelectorAll("[data-admin-create-user]").forEach((field) => {
    field.addEventListener("input", (event) => {
      state.adminCreateUserForm[event.target.dataset.adminCreateUser] = event.target.value;
    });
    field.addEventListener("change", (event) => {
      state.adminCreateUserForm[event.target.dataset.adminCreateUser] = event.target.value;
    });
  });
  const resetPasswordForm = document.getElementById("resetPasswordForm");
  resetPasswordForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    submitPasswordReset();
  });
  document.getElementById("resetPassword")?.addEventListener("input", (event) => {
    state.resetPassword = event.target.value;
  });
  document.getElementById("blogImageFile")?.addEventListener("change", (event) => {
    uploadBlogImage(event.target.files?.[0]);
  });
  document.getElementById("editorInlineImageFile")?.addEventListener("change", (event) => {
    uploadBlogImage(event.target.files?.[0], "inline");
  });
  document.querySelectorAll("[data-media-url]").forEach((button) => {
    button.addEventListener("click", () => {
      state.blogForm.imageUrl = button.dataset.mediaUrl || "";
      state.blogForm.seo.socialImage = state.blogForm.seo.socialImage || state.blogForm.imageUrl;
      state.mediaMessage = "Media asset attached to this post.";
      render();
    });
  });
  [["authName", "name"], ["authEmail", "email"], ["authPassword", "password"], ["authTwoFactorCode", "twoFactorCode"]].forEach(([id, key]) => {
    document.getElementById(id)?.addEventListener("input", (event) => {
      state.authForm[key] = event.target.value;
    });
  });
  document.getElementById("authRememberMe")?.addEventListener("change", (event) => {
    state.authForm.rememberMe = event.target.checked;
  });
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      state.query = event.target.value;
      state.homePage = 1;
      state.searchOpen = true;
      state.serverSearchSuggestions = [];
      scheduleServerSearch(true);
      render();
      const next = document.getElementById("searchInput");
      next?.focus();
      next?.setSelectionRange(state.query.length, state.query.length);
    });
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        state.searchOpen = false;
        setRoute("/search");
      }
      if (event.key === "Escape") {
        state.searchOpen = false;
        render();
      }
    });
  }
  const searchPageInput = document.getElementById("searchPageInput");
  searchPageInput?.addEventListener("input", (event) => {
    state.query = event.target.value;
    state.serverSearchResults = [];
    state.serverSearchKey = "";
    scheduleServerSearch(false);
    render();
    const next = document.getElementById("searchPageInput");
    next?.focus();
    next?.setSelectionRange(state.query.length, state.query.length);
  });
  document.querySelectorAll("[data-search-filter]").forEach((field) => {
    field.addEventListener("change", (event) => {
      state.searchFilters[event.target.dataset.searchFilter] = event.target.value;
      state.serverSearchResults = [];
      state.serverSearchKey = "";
      scheduleServerSearch(false);
      render();
    });
  });
  const historySearch = document.getElementById("historySearch");
  historySearch?.addEventListener("input", (event) => {
    state.historyQuery = event.target.value;
    render();
    const next = document.getElementById("historySearch");
    next?.focus();
    next?.setSelectionRange(state.historyQuery.length, state.historyQuery.length);
  });
  const segmentSearch = document.getElementById("segmentSearch");
  segmentSearch?.addEventListener("input", (event) => {
    state.segmentQuery = event.target.value;
    render();
    const next = document.getElementById("segmentSearch");
    next?.focus();
    next?.setSelectionRange(state.segmentQuery.length, state.segmentQuery.length);
  });
  document.getElementById("tipCommission")?.addEventListener("input", (event) => {
    state.creatorTools.tipCommission = Math.max(0, Math.min(30, Number(event.target.value) || 0));
  });
  document.getElementById("discountCode")?.addEventListener("input", (event) => {
    state.checkoutDiscountCode = event.target.value.toUpperCase();
    state.checkoutDiscount = null;
  });
  document.getElementById("tipsEnabled")?.addEventListener("change", (event) => {
    state.creatorTools.tipsEnabled = event.target.checked;
  });
  document.querySelectorAll("[data-privacy-toggle]").forEach((field) => field.addEventListener("change", (event) => {
    state.preferences[event.target.dataset.privacyToggle] = event.target.checked;
    persistProductState("preferences", state.preferences);
    render();
  }));
  document.querySelectorAll("[data-cookie]").forEach((field) => field.addEventListener("change", (event) => {
    const categories = { ...state.preferences.cookies, [event.target.dataset.cookie]: event.target.checked, essential: true };
    persistCookieConsent(categories);
    render();
  }));
  document.querySelectorAll("[data-cookie-draft]").forEach((field) => field.addEventListener("change", (event) => {
    state.cookieDraft[event.target.dataset.cookieDraft] = event.target.checked;
  }));
  document.getElementById("checkoutTermsAccepted")?.addEventListener("change", (event) => {
    state.checkoutTermsAccepted = event.target.checked;
    render();
  });
  document.querySelectorAll("[data-pwa-setting]").forEach((field) => field.addEventListener("change", (event) => {
    state.pwaSettings[event.target.dataset.pwaSetting] = event.target.checked;
  }));
  document.querySelector("[data-locale]")?.addEventListener("change", (event) => {
    const story = state.stories.find((item) => item.status === "published" && state.path.includes(`/stories/${item.slug}`));
    if (story) selectArticleLanguage(story, event.target.value);
  });
  const commentDraft = document.getElementById("commentDraft");
  commentDraft?.addEventListener("input", (event) => {
    state.commentDraft = event.target.value;
  });
  document.getElementById("commentSort")?.addEventListener("change", (event) => {
    state.commentSort = event.target.value;
    render();
  });
  const userSearchInput = document.getElementById("userSearch");
  if (userSearchInput) {
    userSearchInput.addEventListener("input", (event) => {
      state.userSearch = event.target.value;
      window.clearTimeout(state.userSearchTimer);
      state.userSearchTimer = window.setTimeout(() => loadAdminUsers(), 220);
    });
  }

  document.getElementById("draftTitle")?.addEventListener("input", (event) => {
    state.draft.title = event.target.value;
  });
  document.getElementById("draftSubtitle")?.addEventListener("input", (event) => {
    state.draft.subtitle = event.target.value;
  });
  document.getElementById("draftBody")?.addEventListener("input", (event) => {
    state.draft.body = event.target.value;
  });
  document.getElementById("draftTopic")?.addEventListener("change", (event) => {
    state.draft.topic = event.target.value;
  });
  const planBindings = [
    ["planName", "name"],
    ["planMonthlyPrice", "monthlyPrice"],
    ["planAnnualPrice", "annualPrice"],
    ["planNote", "note"],
    ["planPaidArticleMode", "paidArticleMode"],
    ["planPaidArticleLimit", "paidArticleLimit"],
    ["planContactMode", "contactMode"],
    ["planContactLimit", "contactLimit"],
    ["planResourceMode", "resourceMode"],
    ["planResourceIds", "resourceIds"],
  ];
  planBindings.forEach(([id, key]) => {
    document.getElementById(id)?.addEventListener("input", (event) => {
      state.planForm[key] = ["monthlyPrice", "annualPrice", "paidArticleLimit", "contactLimit"].includes(key) ? Number(event.target.value) : event.target.value;
      if (key === "name") document.querySelector("[data-plan-preview-name]").textContent = state.planForm.name || "Untitled plan";
      if (key === "note") document.querySelector("[data-plan-preview-note]").textContent = state.planForm.note || "Add a short description for this plan.";
      if (key === "monthlyPrice") document.querySelector("[data-plan-preview-monthly]").textContent = formatINR(Number(state.planForm.monthlyPrice || 0));
      if (key === "annualPrice") document.querySelector("[data-plan-preview-annual]").textContent = `${formatINR(Number(state.planForm.annualPrice || 0))} when billed annually`;
      if (["paidArticleMode", "contactMode", "resourceMode"].includes(key)) render();
    });
    document.getElementById(id)?.addEventListener("change", (event) => {
      state.planForm[key] = ["monthlyPrice", "annualPrice", "paidArticleLimit", "contactLimit"].includes(key) ? Number(event.target.value) : event.target.value;
      if (["paidArticleMode", "contactMode", "resourceMode"].includes(key)) render();
    });
  });
  document.querySelectorAll("[data-plan-feature]").forEach((field) => {
    field.addEventListener("change", (event) => {
      const selected = new Set(state.planForm.featureKeys || []);
      event.target.checked ? selected.add(event.target.dataset.planFeature) : selected.delete(event.target.dataset.planFeature);
      state.planForm.featureKeys = [...selected];
      state.planMessage = "";
      render();
    });
  });
  document.getElementById("planFeatureSearch")?.addEventListener("input", (event) => {
    state.planFeatureSearch = event.target.value;
    const caret = event.target.selectionStart;
    render();
    const replacement = document.getElementById("planFeatureSearch");
    replacement?.focus();
    replacement?.setSelectionRange(caret, caret);
  });
  const categoryBindings = [
    ["categoryName", "name"],
    ["categorySlug", "slug"],
    ["categoryDescription", "description"],
    ["categoryColor", "color"],
    ["categorySeoTitle", "seoTitle"],
    ["categoryMetaDescription", "metaDescription"],
  ];
  categoryBindings.forEach(([id, key]) => {
    const field = document.getElementById(id);
    const update = (event) => {
      state.categoryForm[key] = event.target.value;
    };
    field?.addEventListener("input", update);
    field?.addEventListener("change", update);
  });
  const blogBindings = [
    ["blogTitle", "title"],
    ["blogSlug", "slug"],
    ["blogDek", "dek"],
    ["blogAuthor", "author"],
    ["blogRole", "role"],
    ["blogPublication", "publication"],
    ["blogTags", "tagsText"],
    ["blogTopic", "topic"],
    ["blogReadTime", "readTime"],
    ["blogColor", "color"],
    ["blogImageUrl", "imageUrl"],
  ];
  blogBindings.forEach(([id, key]) => {
    const field = document.getElementById(id);
    const update = (event) => {
      state.blogForm[key] = event.target.value;
    };
    field?.addEventListener("input", update);
    field?.addEventListener("change", update);
  });
  document.getElementById("blogPremium")?.addEventListener("change", (event) => {
    state.blogForm.premium = event.target.checked;
  });
  document.getElementById("writerBlogAds")?.addEventListener("change", (event) => {
    state.blogForm.ads = event.target.checked;
  });
  document.getElementById("writerBlogEarning")?.addEventListener("change", (event) => {
    state.blogForm.earning = event.target.checked;
  });
  document.getElementById("draftNoteType")?.addEventListener("change", (event) => {
    state.draftNoteType = event.target.value;
  });
  document.getElementById("draftNoteBody")?.addEventListener("input", (event) => {
    state.draftNoteBody = event.target.value;
  });
  document.querySelectorAll("[data-calculator-block]").forEach((card) => {
    const story = state.stories.find((item) => item.slug === card.dataset.calculatorStory);
    const block = story?.interactiveBlocks?.find((item) => item.id === card.dataset.calculatorBlock);
    if (!block) return;
    card.addEventListener("input", () => updateArticleCalculator(card, block));
    updateArticleCalculator(card, block);
  });
  document.querySelectorAll("[data-interactive-field]").forEach((field) => {
    const update = (event) => {
      const [indexText, key] = event.target.dataset.interactiveField.split(":");
      const block = state.blogForm.interactiveBlocks[Number(indexText)];
      if (!block) return;
      if (["inputs", "outputs"].includes(key)) {
        try {
          const value = JSON.parse(event.target.value);
          if (!Array.isArray(value)) throw new Error("Expected array");
          block[key] = value;
          event.target.setCustomValidity("");
        } catch { event.target.setCustomValidity("Enter a valid JSON array before saving."); event.target.reportValidity(); }
      }
      else if (key === "options") block.options = event.target.value.split("\n").map((option) => option.trim()).filter(Boolean);
      else if (key === "correctIndex") block.correctIndex = Number(event.target.value);
      else if (key === "multiple") block.multiple = event.target.checked;
      else block[key] = event.target.value;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  const richEditor = document.getElementById("richBlogEditor");
  richEditor?.addEventListener("input", (event) => {
    state.blogForm.contentHtml = event.currentTarget.innerHTML;
  });
  document.getElementById("editorBlockFormat")?.addEventListener("change", (event) => {
    richEditor?.focus();
    document.execCommand("formatBlock", false, event.target.value);
    state.blogForm.contentHtml = richEditor?.innerHTML || "";
  });
  document.querySelectorAll("[data-editor-command]").forEach((button) => {
    button.addEventListener("click", () => {
      richEditor?.focus();
      document.execCommand(button.dataset.editorCommand, false, button.dataset.editorValue || null);
      state.blogForm.contentHtml = richEditor?.innerHTML || "";
    });
  });
  document.querySelectorAll("[data-editor-insert]").forEach((button) => {
    button.addEventListener("click", () => {
      richEditor?.focus();
      const type = button.dataset.editorInsert;
      if (type === "link") {
        return openAdminModal("editorLink", { url: "https://", text: window.getSelection()?.toString() || "" });
      }
      if (type === "image") {
        return openAdminModal("editorImage", {});
      }
      if (type === "table") {
        document.execCommand("insertHTML", false, "<table><thead><tr><th>Heading 1</th><th>Heading 2</th></tr></thead><tbody><tr><td>Cell</td><td>Cell</td></tr><tr><td>Cell</td><td>Cell</td></tr></tbody></table><p><br></p>");
      }
      state.blogForm.contentHtml = richEditor?.innerHTML || "";
    });
  });
  const seoBindings = [
    ["seoFocusKeyphrase", "focusKeyphrase"],
    ["seoAdditionalKeyphrases", "additionalKeyphrases"],
    ["seoTitle", "seoTitle"],
    ["seoMetaDescription", "metaDescription"],
    ["seoCanonicalUrl", "canonicalUrl"],
    ["seoMaxSnippet", "maxSnippet"],
    ["seoMaxImagePreview", "maxImagePreview"],
    ["seoMaxVideoPreview", "maxVideoPreview"],
    ["seoSchemaPageType", "schemaPageType"],
    ["seoSchemaArticleType", "schemaArticleType"],
    ["seoBreadcrumbTitle", "breadcrumbTitle"],
    ["seoSocialTitle", "socialTitle"],
    ["seoSocialDescription", "socialDescription"],
    ["seoSocialImage", "socialImage"],
  ];
  seoBindings.forEach(([id, key]) => {
    const field = document.getElementById(id);
    const update = (event) => {
      state.blogForm.seo[key] = ["maxSnippet", "maxVideoPreview"].includes(key) ? Number(event.target.value) : event.target.value;
    };
    field?.addEventListener("input", update);
    field?.addEventListener("change", update);
  });
  [
    ["seoRobotsIndex", "robotsIndex"],
    ["seoRobotsFollow", "robotsFollow"],
    ["seoCornerstone", "cornerstone"],
  ].forEach(([id, key]) => {
    document.getElementById(id)?.addEventListener("change", (event) => {
      state.blogForm.seo[key] = event.target.checked;
    });
  });
  document.querySelectorAll("[data-site-seo]").forEach((field) => {
    const update = (event) => {
      state.siteSeo[event.target.dataset.siteSeo] = event.target.type === "checkbox" ? event.target.checked : event.target.value;
      state.siteSeoMessage = "";
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-currency-select]").forEach((select) => {
    select.addEventListener("change", (event) => {
      state.currency = event.target.value;
      localStorage.setItem("inkriver-currency", state.currency);
      if (!state.rates[state.currency] && state.rateStatus !== "Updating live rates...") {
        fetchCurrencyRates();
      } else {
        render();
      }
    });
  });
  document.querySelectorAll("[data-setting]").forEach((field) => {
    const update = (event) => {
      state.gatewaySettings[event.target.dataset.setting] = event.target.value;
      state.gatewaySettingsSaved = false;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-social-profile]").forEach((field) => {
    const update = (event) => {
      state.gatewaySettings.socialProfiles = state.gatewaySettings.socialProfiles || {};
      state.gatewaySettings.socialProfiles[event.target.dataset.socialProfile] = event.target.value;
      state.gatewaySettingsSaved = false;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-support-form]").forEach((field) => {
    const update = (event) => {
      state.supportTicketForm[event.target.dataset.supportForm] = event.target.value;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-support-reply]").forEach((field) => {
    const update = (event) => {
      state.supportReply[event.target.dataset.supportReply] = event.target.value;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-production-form]").forEach((field) => {
    const update = (event) => {
      const [group, key] = event.target.dataset.productionForm.split(".");
      if (!state.productionForms[group]) return;
      state.productionForms[group][key] = event.target.value === "true" ? true : event.target.value === "false" ? false : event.target.value;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-account-field]").forEach((field) => {
    const update = (event) => {
      state.accountForm[event.target.dataset.accountField] = event.target.value;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-menu-label], [data-menu-route]").forEach((field) => {
    const update = (event) => {
      const binding = event.target.dataset.menuLabel || event.target.dataset.menuRoute;
      const [location, rawIndex] = binding.split(":");
      const index = Number(rawIndex);
      state.gatewaySettings.navigationMenus ||= structuredClone(defaultNavigationMenus);
      const item = state.gatewaySettings.navigationMenus[location]?.[index];
      if (!item) return;
      if (event.target.dataset.menuLabel) item[0] = event.target.value;
      else item[1] = event.target.value;
      state.gatewaySettingsSaved = false;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-account-social]").forEach((field) => {
    const update = (event) => {
      state.accountForm.socialLinks ||= {};
      state.accountForm.socialLinks[event.target.dataset.accountSocial] = event.target.value;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-communication-preference]").forEach((field) => {
    field.addEventListener("change", (event) => {
      state.preferences.communication ||= { ...defaultCommunicationPreferences };
      state.preferences.communication[event.target.dataset.communicationPreference] = event.target.checked;
    });
  });
  document.querySelectorAll("[data-tax-setting]").forEach((field) => {
    const update = (event) => {
      const key = event.target.dataset.taxSetting;
      state.productionSuite.taxSettings[key] = key === "taxRate" ? Number(event.target.value || 0) : event.target.value;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-modal-field]").forEach((field) => {
    const update = (event) => {
      const key = event.target.dataset.modalField;
      state.adminModal.fields[key] = event.target.type === "checkbox" ? event.target.checked : event.target.value;
      state.adminModal.error = "";
      if (state.adminModal.type === "discount" && key === "discountType" && event.type === "change") render();
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.getElementById("contentImportFile")?.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    state.productionForms.import.content = await file.text();
    const name = file.name.toLowerCase();
    if (name.endsWith(".csv")) state.productionForms.import.sourceType = "csv";
    else if (name.endsWith(".xml") || name.endsWith(".rss")) state.productionForms.import.sourceType = name.includes("medium") ? "medium" : "wordpress";
    else state.productionForms.import.sourceType = "json";
    state.importPreview = null;
    render();
  });
  document.getElementById("profilePhotoInput")?.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const payload = await apiRequest("/api/me/avatar", { method: "POST", body: formData });
      if (payload.user) state.user = payload.user;
      state.userMessage = "Profile photo updated.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  });
  document.querySelectorAll("[data-publication-field]").forEach((field) => {
    const update = (event) => {
      state.publicationForm[event.target.dataset.publicationField] = event.target.value;
    };
    field.addEventListener("input", update);
    field.addEventListener("change", update);
  });
  document.querySelectorAll("[data-user-role]").forEach((select) => {
    select.addEventListener("change", (event) => {
      updateUser(event.target.dataset.userRole, { role: event.target.value });
    });
  });
  document.querySelectorAll("[data-production-select]").forEach((field) => {
    field.addEventListener("change", (event) => {
      const type = event.target.dataset.productionSelect;
      const id = event.target.value;
      const selection = cleanupSelection(type);
      event.target.checked ? selection.add(id) : selection.delete(id);
      render();
    });
  });
  document.querySelectorAll("[data-production-select-all]").forEach((field) => {
    field.addEventListener("change", (event) => {
      const type = event.target.dataset.productionSelectAll;
      const selection = cleanupSelection(type);
      selection.clear();
      let source = [];
      if (type === "deployment") source = state.productionSuite.deployment?.recent || [];
      if (type === "jobs") source = (state.productionSuite.jobs || []).filter((job) => ["completed", "failed", "cancelled"].includes(job.status));
      if (type === "imports") source = state.productionSuite.imports || [];
      if (type === "checkout") source = state.productionSuite.abandonedCheckouts || [];
      if (event.target.checked) source.map((item) => item.id || item.payment_id).filter(Boolean).forEach((id) => selection.add(id));
      render();
    });
  });
  document.querySelectorAll("[data-user-subscription]").forEach((select) => {
    select.addEventListener("change", (event) => {
      updateUser(event.target.dataset.userSubscription, { subscription: event.target.value });
    });
  });
  document.querySelectorAll("[data-payout-status]").forEach((select) => {
    select.addEventListener("change", async (event) => {
      try {
        await apiRequest(`/api/admin/payouts/${encodeURIComponent(event.target.dataset.payoutStatus)}`, {
          method: "PATCH",
          body: JSON.stringify({ status: event.target.value }),
        });
        await loadAdminCommerceData();
        state.userMessage = "Payout status updated.";
      } catch (error) {
        state.userMessage = error.message;
      }
      render();
    });
  });
}

document.addEventListener("click", async (event) => {
  const shareSignalTarget = event.target.closest("[data-share-signal]");
  if (shareSignalTarget) {
    const story = state.stories.find((item) => item.slug === shareSignalTarget.dataset.shareSignal);
    if (story) recordRecommendationActivity(story, "share");
  }

  const activeBusinessMenu = event.target.closest(".business-row-action-menu");
  document.querySelectorAll(".business-row-action-menu[open]").forEach((menu) => {
    if (menu !== activeBusinessMenu) menu.removeAttribute("open");
  });

  const target = event.target.closest("button");
  if (!target) return;

  const route = target.dataset.route;
  const topic = target.dataset.topic;
  const save = target.dataset.save;
  const notInterested = target.dataset.notInterested;
  const interestTopic = target.dataset.interestTopic;
  const onboardingInterest = target.dataset.onboardingInterest;
  const onboardingPlan = target.dataset.onboardingPlan;
  const followType = target.dataset.followType;
  const followValue = target.dataset.followValue;
  const resumeStory = target.dataset.resumeStory;
  const historyDelete = target.dataset.historyDelete;
  const interactiveStory = target.dataset.interactiveStory;
  const interactiveId = target.dataset.interactiveId;
  const interactiveOption = target.dataset.interactiveOption;
  const submitInteractive = target.dataset.submitInteractive;
  const resetInteractive = target.dataset.resetInteractive;
  const commentSubmit = target.dataset.commentSubmit;
  const commentReply = target.dataset.commentReply;
  const commentEdit = target.dataset.commentEdit;
  const commentLike = target.dataset.commentLike;
  const commentReport = target.dataset.commentReport;
  const commentPin = target.dataset.commentPin;
  const commentDelete = target.dataset.commentDelete;
  const addInteractive = target.dataset.addInteractive;
  const removeInteractive = target.dataset.removeInteractive;
  const copyLink = target.dataset.copyLink;
  const nativeShare = target.dataset.nativeShare;
  const clap = target.dataset.clap;
  const homePage = target.dataset.homePage;
  const adminBlogPage = target.dataset.adminBlogPage;
  const pricingPeriod = target.dataset.pricingPeriod;
  const checkout = target.dataset.checkout;
  const paymentSubmit = target.dataset.paymentSubmit;
  const checkoutNext = target.dataset.checkoutNext;
  const checkoutBack = target.dataset.checkoutBack;
  const checkoutJump = target.dataset.checkoutJump;
  const gateway = target.dataset.gateway;
  const translateStory = target.dataset.translateStory;
  const insightRetry = target.dataset.insightRetry;
  const paymentGatewayToggle = target.dataset.paymentGatewayToggle;
  const saveProvider = target.dataset.saveProvider;
  const menuMove = target.dataset.menuMove;
  const menuRemove = target.dataset.menuRemove;
  const menuAdd = target.dataset.menuAdd;
  const socialProvider = target.dataset.socialLogin;
  const socialDisconnect = target.dataset.socialDisconnect;
  const booleanSetting = target.dataset.booleanSetting;
  const editPlan = target.dataset.editPlan;
  const deletePlanId = target.dataset.deletePlan;
  const editPublication = target.dataset.editPublication;
  const publicationMembers = target.dataset.publicationMembers;
  const deletePublication = target.dataset.deletePublication;
  const editBlog = target.dataset.editBlog;
  const deleteBlogId = target.dataset.deleteBlog;
  const blogStatus = target.dataset.blogStatus;
  const nextStatus = target.dataset.nextStatus;
  const editCategory = target.dataset.editCategory;
  const deleteCategoryId = target.dataset.deleteCategory;
  const toggleUserStatus = target.dataset.toggleUserStatus;
  const deleteUserId = target.dataset.deleteUser;
  const toggle = target.dataset.toggle;
  const resolve = target.dataset.resolve;
  const action = target.dataset.action;
  const creatorTab = target.dataset.creatorTab;
  const calendarView = target.dataset.calendarView;
  const advanceCalendar = target.dataset.advanceCalendar;
  const opsFilter = target.dataset.opsFilter;
  const resolveMod = target.dataset.resolveMod;
  const aiPanel = target.dataset.aiPanel;
  const aiTool = target.dataset.aiTool;
  const smartValue = target.dataset.smartValue;
  const recommendationPanel = target.dataset.recommendationPanel;
  const actionStory = target.dataset.actionStory;
  const storySlug = target.dataset.storySlug;
  const readerMode = target.dataset.readerMode;
  const readerFont = target.dataset.readerFont;
  const readerScale = target.dataset.readerScale;
  const tipAmount = target.dataset.tipAmount;
  const tipStory = target.dataset.tipStory;
  const toggleAd = target.dataset.toggleAd;
  const toggleDiscount = target.dataset.toggleDiscount;
  const editDiscount = target.dataset.editDiscount;
  const deleteDiscount = target.dataset.deleteDiscount;
  const verifyPayoutAccount = target.dataset.verifyPayoutAccount;
  const executePayout = target.dataset.executePayout;
  const removeTranslationLanguage = target.dataset.removeTranslationLanguage;
  const addRule = target.dataset.addRule;
  const previewSegment = target.dataset.previewSegment;
  const useSegment = target.dataset.useSegment;
  const uploadEvidence = target.dataset.uploadEvidence;
  const authMode = target.dataset.authMode;
  const dashboardSection = target.dataset.dashboardSection;
  const sessionRevoke = target.dataset.sessionRevoke;
  const passkeyDelete = target.dataset.passkeyDelete;
  const adClick = target.dataset.adClick;
  const adUrl = target.dataset.adUrl;
  const testProvider = target.dataset.testProvider;
  const sendNewsletter = target.dataset.sendNewsletter;
  const ticketOpen = target.dataset.ticketOpen;
  const exportType = target.dataset.exportType;
  const inviteToken = target.dataset.inviteToken;
  const draftNoteStatus = target.dataset.draftNoteStatus;
  const installerStep = target.dataset.installerStep;
  const featurePreset = target.dataset.featurePreset;
  const rollbackImport = target.dataset.rollbackImport;
  const businessType = target.dataset.businessType;
  const businessPage = target.dataset.businessPage;
  const dashboardBusiness = target.dataset.dashboardBusiness;
  const businessEdit = target.dataset.businessEdit;
  const businessProfileType = target.dataset.businessProfileType;
  const businessClaim = target.dataset.businessClaim;
  const businessSuggest = target.dataset.businessSuggest;
  const addBusinessLink = target.dataset.addBusinessLink;
  const removeBusinessLink = target.dataset.removeBusinessLink;
  const businessAdminView = target.dataset.businessAdminView;
  const businessAdminPage = target.dataset.businessAdminPage;
  const businessAdminStatus = target.dataset.businessAdminStatus;
  const businessAdminDelete = target.dataset.businessAdminDelete;
  const businessReview = target.dataset.businessReview;
  const businessSubmissionReview = target.dataset.businessSubmissionReview;
  const notificationId = target.dataset.notificationId;
  const resourceAcquire = target.dataset.resourceAcquire;
  const resourceAccess = target.dataset.resourceAccess;
  const resourcePay = target.dataset.resourcePay;
  const resourceGateway = target.dataset.resourceGateway;
  const resourceArchive = target.dataset.resourceArchive;
  const resourceEntitlement = target.dataset.resourceEntitlement;
  const resourceOwner = target.dataset.resourceOwner;
  const storyUnlock = target.dataset.storyUnlock;
  const businessContactReveal = target.dataset.businessContactReveal;

  if (checkoutNext || checkoutBack || checkoutJump) {
    state.checkoutStep = Number(checkoutNext || checkoutBack || checkoutJump);
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    render();
    return;
  }
  if (action === "cookie-accept") { persistCookieConsent({ essential: true, analytics: true, personalization: true, advertising: true }); render(); return; }
  if (action === "cookie-reject") { persistCookieConsent({ essential: true, analytics: false, personalization: false, advertising: false }); render(); return; }
  if (action === "cookie-manage" || action === "open-cookie-settings") {
    state.cookieDraft = { ...state.cookieConsent.categories };
    state.cookieConsentOpen = false;
    state.cookiePreferencesOpen = true;
    render();
    return;
  }
  if (action === "cookie-save") { persistCookieConsent(state.cookieDraft); render(); return; }

  if (storyUnlock) { await unlockPaidStory(storyUnlock); return; }
  if (businessContactReveal) { await revealBusinessContact(businessContactReveal); return; }
  if (resourceAcquire) { await acquireResource(resourceAcquire); return; }
  if (resourceAccess) { await accessResource(resourceAccess); return; }
  if (resourcePay) { await payForResource(resourcePay); return; }
  if (resourceGateway) { state.gateway = resourceGateway; render(); return; }
  if (resourceArchive) {
    if (!window.confirm("Archive this resource and immediately disable outstanding access links?")) return;
    try { await apiRequest(`/api/admin/resources/${encodeURIComponent(resourceArchive)}`, { method: "DELETE" }); await loadAdminResources(); state.resourceMessage = "Resource archived and access disabled."; }
    catch (error) { state.resourceMessage = error.message; }
    render(); return;
  }
  if (resourceEntitlement && resourceOwner) {
    const status = target.dataset.entitlementStatus;
    const reason = status === "revoked" ? (window.prompt("Reason for revoking this user's access:", "Administrative review") ?? "") : "";
    if (status === "revoked" && reason === "") return;
    try { await apiRequest(`/api/admin/resources/${encodeURIComponent(resourceEntitlement)}/entitlements/${encodeURIComponent(resourceOwner)}`, { method: "PATCH", body: JSON.stringify({ status, reason }) }); await inspectAdminResource(resourceEntitlement); await loadAdminResources(); state.resourceMessage = status === "revoked" ? "Resource access revoked and outstanding links expired." : "Resource access restored."; }
    catch (error) { state.resourceMessage = error.message; }
    render(); return;
  }
  if (action === "close-resource-checkout") { state.resourceCheckout = null; state.resourceMessage = ""; state.resourceBusy = false; render(); return; }
  if (action === "close-resource-owners") { state.adminResourceDetail = null; render(); return; }

  if (notificationId) {
    try {
      await apiRequest("/api/me/notifications/read", { method: "PATCH", body: JSON.stringify({ id: notificationId }) });
      const notification = state.notifications.find((item) => item.id === notificationId);
      if (notification && !notification.read_at) {
        notification.read_at = new Date().toISOString();
        state.unreadNotifications = Math.max(0, state.unreadNotifications - 1);
      }
      setRoute(target.dataset.notificationRoute || "/notifications");
    } catch (error) {
      state.userMessage = error.message;
      render();
    }
    return;
  }

  if (businessType) {
    state.businessNetwork.type = businessType;
    state.businessNetwork.industry = "";
    state.businessNetwork.page = 1;
    state.businessNetwork.profiles = [];
    loadBusinessNetwork();
    return;
  }

  if (businessPage) {
    const page = Number(businessPage);
    if (!Number.isInteger(page) || page < 1 || page > state.businessNetwork.totalPages || page === state.businessNetwork.page) return;
    state.businessNetwork.page = page;
    await loadBusinessNetwork();
    document.getElementById("businessResults")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    return;
  }

  if (dashboardBusiness) {
    state.dashboardSection = "business";
    state.businessEditorType = dashboardBusiness;
    state.businessEditingId = "";
    state.businessEditingAdmin = false;
    state.businessImageUploading = false;
    state.businessForm = emptyBusinessForm(dashboardBusiness);
    setRoute("/dashboard");
    loadMyBusinessProfiles();
    return;
  }

  if (action === "search-business-network") {
    state.businessNetwork.page = 1;
    loadBusinessNetwork();
    return;
  }

  if (action === "list-business-profile") {
    if (state.user) {
      continueBusinessListingIntent();
    } else {
      state.pendingBusinessListing = true;
      sessionStorage.setItem("inkriver-business-listing-intent", "1");
      state.authMode = "register";
      state.loginOpen = true;
      state.loginMessage = "Create an account or sign in to list a company or founder profile.";
      render();
    }
    return;
  }

  if (action === "create-company-profile" || action === "create-founder-profile") {
    const type = action === "create-company-profile" ? "company" : "person";
    state.businessEditorType = type;
    state.businessEditingId = "";
    state.businessEditingAdmin = state.path.startsWith("/admin/business-network");
    state.businessImageUploading = false;
    state.businessForm = emptyBusinessForm(type);
    state.businessLinkQuery = "";
    state.businessLinkSuggestions = [];
    state.businessMessage = "";
    render();
    return;
  }

  if (action === "close-business-editor") {
    state.businessEditorType = "";
    state.businessEditingId = "";
    state.businessEditingAdmin = false;
    state.businessImageUploading = false;
    state.businessMessage = "";
    render();
    return;
  }

  if (businessEdit && businessProfileType) {
    const editingFromAdmin = state.path.startsWith("/admin/business-network");
    const type = businessProfileType === "company" ? "company" : "person";
    const candidates = type === "company" ? state.myBusinessProfiles.companies : state.myBusinessProfiles.founders;
    let profile = state.businessProfile?.id === businessEdit ? state.businessProfile : null;
    try {
      const plural = type === "company" ? "companies" : "founders";
      const detailPath = editingFromAdmin ? `/api/admin/business-network/${plural}/${encodeURIComponent(businessEdit)}` : `/api/me/${plural}/${encodeURIComponent(businessEdit)}`;
      const payload = await apiRequest(detailPath);
      profile = payload.profile;
    } catch (error) {
      profile = profile || candidates.find((item) => item.id === businessEdit);
      if (!profile) state.businessMessage = error.message;
    }
    if (profile) {
      state.dashboardSection = "business";
      state.businessEditorType = type;
      state.businessEditingId = profile.id;
      state.businessEditingAdmin = editingFromAdmin;
      state.businessImageUploading = false;
      state.businessForm = profileToBusinessForm(profile, type);
      state.businessLinkQuery = "";
      state.businessLinkSuggestions = [];
      if (editingFromAdmin) render();
      else setRoute("/dashboard");
    }
    return;
  }

  if (businessClaim) {
    if (!state.user) {
      state.loginOpen = true;
      state.loginMessage = "Sign in before claiming a business profile.";
      render();
      return;
    }
    state.businessOverlay = { type: "claim", profileType: businessProfileType, profileId: businessClaim, profileName: target.dataset.businessProfileName || "this profile", message: "" };
    render();
    return;
  }

  if (businessSuggest) {
    state.businessOverlay = { type: "suggestion", profileType: businessProfileType, profileId: businessSuggest, profileName: target.dataset.businessProfileName || "this profile", message: "" };
    render();
    return;
  }

  if (action === "close-business-overlay") {
    state.businessOverlay = { type: "", profileType: "", profileId: "", profileName: "", message: "" };
    render();
    return;
  }

  if (addBusinessLink) {
    if (!(state.businessForm.links || []).some((item) => item.id === addBusinessLink)) {
      state.businessForm.links = [...(state.businessForm.links || []), { id: addBusinessLink, name: target.dataset.linkName || "Linked profile", meta: target.dataset.linkMeta || "", roleTitle: "Founder", isFounder: true, isCurrent: true }];
    }
    state.businessLinkQuery = "";
    state.businessLinkSuggestions = [];
    render();
    return;
  }

  if (removeBusinessLink !== undefined) {
    state.businessForm.links = (state.businessForm.links || []).filter((_, index) => index !== Number(removeBusinessLink));
    render();
    return;
  }

  if (action === "remove-business-profile-image") {
    const imageKey = state.businessEditorType === "company" ? "logo_url" : "image_url";
    state.businessForm[imageKey] = "";
    state.businessMessage = state.businessEditingAdmin ? "Profile image removed. Save the profile to publish this change." : "Profile image removed. Submit the profile when you are ready for review.";
    render();
    return;
  }

  if (businessAdminView) {
    state.businessAdminView = businessAdminView;
    if (["profiles", "submissions"].includes(businessAdminView)) state.businessAdminFilters.page = 1;
    state.businessMessage = "";
    await loadBusinessAdmin();
    return;
  }

  if (businessAdminPage) {
    const page = Number(businessAdminPage);
    const totalPages = Number(state.businessAdmin.pagination?.totalPages || 1);
    if (!Number.isInteger(page) || page < 1 || page > totalPages || page === state.businessAdminFilters.page) return;
    state.businessAdminFilters.page = page;
    await loadBusinessAdmin();
    document.querySelector(".business-admin-directory")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    return;
  }

  if (action === "clear-business-admin-filters") {
    state.businessAdminFilters = { q: "", profileType: "all", industry: "", status: "", page: 1 };
    await loadBusinessAdmin();
    return;
  }

  if (businessAdminStatus && businessProfileType) {
    try {
      await apiRequest(`/api/admin/business-network/${businessProfileType === "company" ? "companies" : "founders"}/${encodeURIComponent(businessAdminStatus)}`, { method: "PATCH", body: JSON.stringify({ status: target.dataset.nextStatus }) });
      state.businessMessage = `Profile ${target.dataset.nextStatus}.`;
      await loadBusinessAdmin();
    } catch (error) {
      state.businessMessage = error.message;
      render();
    }
    return;
  }

  if (businessAdminDelete && businessProfileType) {
    if (!window.confirm("Permanently delete this business profile and all of its links?")) return;
    try {
      await apiRequest(`/api/admin/business-network/${businessProfileType === "company" ? "companies" : "founders"}/${encodeURIComponent(businessAdminDelete)}`, { method: "DELETE" });
      state.businessMessage = "Profile deleted.";
      await loadBusinessAdmin();
    } catch (error) {
      state.businessMessage = error.message;
      render();
    }
    return;
  }

  if (businessReview) {
    const reviewNote = window.prompt(`Optional note for the ${target.dataset.reviewStatus} email:`, "") ?? "";
    try {
      await apiRequest(`/api/admin/business-network/${target.dataset.reviewKind}/${encodeURIComponent(businessReview)}`, { method: "PATCH", body: JSON.stringify({ status: target.dataset.reviewStatus, reviewNote }) });
      state.businessMessage = `Review ${target.dataset.reviewStatus}.`;
      await loadBusinessAdmin();
    } catch (error) {
      state.businessMessage = error.message;
      render();
    }
    return;
  }

  if (businessSubmissionReview && businessProfileType) {
    const reviewNote = window.prompt(`Optional note for the ${target.dataset.reviewStatus} notification:`, "") ?? "";
    try {
      const plural = businessProfileType === "company" ? "companies" : "founders";
      await apiRequest(`/api/admin/business-network/submissions/${plural}/${encodeURIComponent(businessSubmissionReview)}`, { method: "PATCH", body: JSON.stringify({ status: target.dataset.reviewStatus, reviewNote }) });
      state.businessMessage = `Profile submission ${target.dataset.reviewStatus}.`;
      await loadBusinessAdmin();
    } catch (error) {
      state.businessMessage = error.message;
      render();
    }
    return;
  }

  if (dashboardSection) {
    const allowed = new Set(dashboardNavItems(state.user?.role || "reader").map((item) => item[2]));
    state.dashboardSection = allowed.has(dashboardSection) ? dashboardSection : "overview";
    render();
    if (state.dashboardSection === "business") loadMyBusinessProfiles();
    loadRouteData(state.path, state.dashboardSection).catch((error) => {
      state.userMessage = `Workspace data could not be loaded: ${error.message}`;
      render();
    });
  }

  if (installerStep) {
    state.installerStep = installerStep;
    render();
  }

  if (ticketOpen) {
    try {
      await loadSupportTicketDetail(ticketOpen);
      state.supportCreating = false;
    } catch (error) {
      state.supportMessage = error.message;
    }
    render();
    return;
  }

  if (featurePreset) {
    const existing = state.productionSuite.featureFlags.find((flag) => flag.key === featurePreset);
    let roleText = "";
    try { roleText = existing?.roles_json && existing.roles_json !== "[]" ? JSON.parse(existing.roles_json).join(",") : ""; } catch { roleText = ""; }
    state.productionForms.featureFlag = {
      key: featurePreset,
      description: existing?.description || `Controls the ${featurePreset.replaceAll("_", " ")} feature.`,
      enabled: existing ? Boolean(Number(existing.enabled)) : true,
      rolloutPercent: Number(existing?.rollout_percent ?? 100),
      rolesText: roleText,
      startsAt: existing?.starts_at || "",
      endsAt: existing?.ends_at || "",
      environment: existing?.environment || "all",
    };
    render();
    return;
  }

  if (action === "close-admin-modal") {
    state.adminModal = { type: "", fields: {} };
    render();
    return;
  }
  if (action === "toggle-auth-password") {
    state.authPasswordVisible = !state.authPasswordVisible;
    render();
    return;
  }
  if (action === "back-to-login") {
    state.authStep = "credentials";
    state.authForm.twoFactorCode = "";
    state.loginMessage = "";
    render();
    return;
  }
  if (action === "scroll-github-updates") {
    document.getElementById("github-updates-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (action === "create-ad-campaign") return openAdminModal("ad", { placement: "leaderboard" });
  if (action === "create-discount") return openAdminModal("discount", { discountType: "percent", discountValue: "10", audience: "All readers", active: true, appliesToPlanId: "", maxRedemptions: "", startsAt: "", endsAt: "", description: "" });
  if (editDiscount) {
    const discount = state.discounts.find((item) => item.id === editDiscount);
    if (discount) return openAdminModal("discount", {
      ...discount,
      discountValue: discount.discountType === "amount" ? String(Number(discount.discountValue || 0) / 100) : String(discount.discountValue || ""),
      maxRedemptions: discount.maxRedemptions ?? "",
      startsAt: discountDateTimeInput(discount.startsAt),
      endsAt: discountDateTimeInput(discount.endsAt),
    });
  }
  if (action === "create-admin-user") return setRoute("/admin/users/new");
  if (action === "configure-ip-intelligence") return openAdminModal("geoip", {});
  if (action === "add-translation-language") return openAdminModal("translationLanguage", {});
  if (action === "create-payout") return openAdminModal("payout", {});
  if (action === "create-segment") return openAdminModal("segment", {});
  if (action === "add-moderation-term") return openAdminModal("moderationTerm", { kind: "blocked_word", action: "review" });
  if (action === "create-permission-rule") return openAdminModal("permissionRule", { role: target.dataset.role || "moderator", permission: target.dataset.permission || "moderation.resolve", allowed: "yes" });
  if (uploadEvidence) return openAdminModal("evidence", { caseId: uploadEvidence });
  if (action === "save-blog-scheduled") return openAdminModal("scheduleBlog", { scheduledAt: new Date().toISOString().slice(0, 16) });
  if (action === "setup-payout-account") return openAdminModal("payoutAccount", {
    accountHolder: state.payoutAccount?.account_holder || state.user?.name || "",
    bankName: state.payoutAccount?.bank_name || "",
    payoutMethod: state.payoutAccount?.payout_method || "bank",
  });
  if (action === "gift-preview") return openAdminModal("gift", { months: "3", deliverAt: new Date().toISOString().slice(0, 10) });
  if (action === "create-copyright-case") return openAdminModal("copyright", {});
  if (action === "open-newsletter-suppression") return openAdminModal("newsletterSuppression", { reason: "admin" });
  if (addRule) return openAdminModal("segmentRule", { kind: addRule, criterion: "" });

  if (action?.startsWith("submit-admin-modal-")) {
    const fields = state.adminModal.fields || {};
    if (state.adminModal.submitting) return;
    if (action === "submit-admin-modal-discount") {
      state.adminModal.submitting = true;
      state.adminModal.error = "";
      render();
    }
    try {
      if (action === "submit-admin-modal-ad") {
        await apiRequest("/api/admin/ads", {
          method: "POST",
          body: JSON.stringify(fields),
        });
        await loadAdminCommerceData();
        state.userMessage = "Ad campaign created.";
      }
      if (action === "submit-admin-modal-discount") {
        const code = String(fields.code || "").trim().toUpperCase();
        if (!/^[A-Z0-9_-]{3,48}$/.test(code)) throw new Error("Use 3–48 letters, numbers, hyphens, or underscores for the coupon code.");
        const enteredValue = Number(fields.discountValue || 0);
        if (!Number.isFinite(enteredValue) || enteredValue <= 0) throw new Error("Enter a discount value greater than zero.");
        if (fields.discountType !== "amount" && enteredValue > 100) throw new Error("Percentage discounts cannot exceed 100%.");
        const maxRedemptions = fields.maxRedemptions === "" || fields.maxRedemptions == null ? null : Number(fields.maxRedemptions);
        if (maxRedemptions !== null && (!Number.isInteger(maxRedemptions) || maxRedemptions < 1)) throw new Error("Maximum redemptions must be a whole number of at least 1.");
        const startsAt = fields.startsAt ? new Date(fields.startsAt).toISOString() : "";
        const endsAt = fields.endsAt ? new Date(fields.endsAt).toISOString() : "";
        if (startsAt && endsAt && new Date(endsAt) <= new Date(startsAt)) throw new Error("End date must be later than the start date.");
        const payload = {
          ...fields,
          code,
          discountType: fields.discountType === "amount" ? "amount" : "percent",
          discountValue: fields.discountType === "amount" ? Math.round(enteredValue * 100) : Math.round(enteredValue),
          maxRedemptions,
          startsAt,
          endsAt,
          active: fields.active !== false,
        };
        await apiRequest(fields.id ? `/api/admin/discounts/${encodeURIComponent(fields.id)}` : "/api/admin/discounts", {
          method: fields.id ? "PATCH" : "POST",
          body: JSON.stringify(payload),
        });
        await loadAdminCommerceData();
        state.userMessage = fields.id ? `Coupon ${code} updated.` : `Coupon ${code} created.`;
      }
      if (action === "submit-admin-modal-user") {
        const payload = await apiRequest("/api/admin/users", {
          method: "POST",
          body: JSON.stringify(fields),
        });
        state.users = [payload.user, ...state.users.filter((user) => user.id !== payload.user.id)];
        state.userMessage = `User created: ${payload.user.email}`;
      }
      if (action === "submit-admin-modal-language") {
        const cleanLocale = String(fields.locale || "").trim();
        if (!fields.language?.trim() || !/^[a-z]{2,3}(-[A-Z]{2})?$/.test(cleanLocale) || cleanLocale === "en-IN") throw new Error("Use a valid new locale such as fr-FR, ta-IN, or de-DE.");
        const exists = state.translationLanguages.some((item) => item.locale === cleanLocale);
        if (!exists) state.translationLanguages.push({ locale: cleanLocale, language: fields.language.trim() });
        persistGatewaySettings();
        state.userMessage = exists ? "That language is already configured." : "Translation language added.";
      }
      if (action === "submit-admin-modal-geoip") {
        let payload = await apiRequest("/api/admin/provider-credentials", {
          method: "PUT",
          body: JSON.stringify({ provider: "geoip", key: "api_url", value: fields.apiUrl, environment: "production", enabled: true }),
        });
        payload = await apiRequest("/api/admin/provider-credentials", {
          method: "PUT",
          body: JSON.stringify({ provider: "geoip", key: "api_key", value: fields.apiKey, environment: "production", enabled: true }),
        });
        state.providerCredentials = payload.credentials || state.providerCredentials;
        state.providerStatus = payload.providers || state.providerStatus;
        state.providerTestMessage = "IP intelligence credentials saved.";
      }
      if (action === "submit-admin-modal-payout") {
        await apiRequest("/api/admin/payouts", {
          method: "POST",
          body: JSON.stringify({ writerUserId: fields.writerUserId }),
        });
        await loadAdminCommerceData();
        state.userMessage = "Payout batch created from unpaid writer tips.";
      }
      if (action === "submit-admin-modal-segment") {
        state.creatorTools.segments.push({ id: `seg-${Date.now()}`, name: fields.name || "New segment", rules: fields.rules || "", size: 0, channel: "Draft" });
        persistProductState("creator-tools", state.creatorTools);
        state.calendarMessage = "Audience segment saved.";
      }
      if (action === "submit-admin-modal-moderation-term") {
        const payload = await apiRequest("/api/admin/moderation/dictionary", {
          method: "POST",
          body: JSON.stringify({ term: fields.term, kind: fields.kind || "blocked_word", action: fields.action || "review" }),
        });
        state.moderationDictionary = payload.terms || state.moderationDictionary;
        state.userMessage = "Moderation rule saved.";
      }
      if (action === "submit-admin-modal-permission") {
        await apiRequest("/api/admin/security/policies", {
          method: "PUT",
          body: JSON.stringify({ permissions: [{ role: fields.role, permission: fields.permission, allowed: String(fields.allowed || "yes").toLowerCase() !== "no" }] }),
        });
        const payload = await apiRequest("/api/admin/permissions");
        state.adminPermissions = payload.permissions || state.adminPermissions;
        state.securityMessage = "Permission rule saved.";
      }
      if (action === "submit-admin-modal-evidence") {
        await apiRequest(`/api/admin/moderation/${encodeURIComponent(fields.caseId)}`, {
          method: "PATCH",
          body: JSON.stringify({ evidence: { type: "reference", value: fields.reference } }),
        });
        await loadAdminOperationalData();
        state.userMessage = "Evidence added.";
      }
      if (action === "submit-admin-modal-schedule-blog") {
        state.blogForm.scheduledAt = fields.scheduledAt || "";
        saveBlogFromForm("scheduled");
      }
      if (action === "submit-admin-modal-schedule-status") {
        const blog = state.stories.find((story) => story.id === fields.blogId);
        state.stories = state.stories.map((story) => (story.id === fields.blogId ? { ...story, status: "scheduled", scheduledAt: fields.scheduledAt || story.scheduledAt || "" } : story));
        state.blogMessage = `${blog?.title || "Blog"} moved to scheduled.`;
        persistBlogs();
      }
      if (action === "submit-admin-modal-payout-account") {
        await apiRequest("/api/me/payout-account", {
          method: "PUT",
          body: JSON.stringify(fields),
        });
        await loadWriterPayouts();
        state.userMessage = "Payout account saved for admin review.";
      }
      if (action === "submit-admin-modal-gift") {
        const monthlyPlan = state.plans.find((plan) => plan.period === "month") || state.plans[0];
        await startGatewayPayment(monthlyPlan, {
          kind: "gift",
          recipientEmail: fields.recipientEmail,
          months: Number(fields.months || 1),
          message: fields.message || "",
          deliverAt: fields.deliverAt || new Date().toISOString().slice(0, 10),
        });
      }
      if (action === "submit-admin-modal-copyright") {
        await apiRequest("/api/admin/moderation", {
          method: "POST",
          body: JSON.stringify({ targetType: "post", targetId: fields.targetId, kind: "copyright", subject: fields.subject, risk: "High" }),
        });
        await loadAdminOperationalData();
        state.userMessage = "Copyright case created.";
      }
      if (action === "submit-admin-modal-newsletter-suppression") {
        await apiRequest("/api/admin/newsletters/suppressions", {
          method: "POST",
          body: JSON.stringify({ email: fields.email, reason: fields.reason || "admin" }),
        });
        await loadProductionSuite();
        state.userMessage = "Newsletter email suppressed.";
      }
      if (action === "submit-admin-modal-editor-link") {
        const url = String(fields.url || "").trim();
        if (!/^(https?:|mailto:|\/|#)/i.test(url)) throw new Error("Use a valid URL, mailto link, path, or anchor.");
        state.blogForm.contentHtml += `<p><a href="${escapeHtml(url)}">${escapeHtml(fields.text || url)}</a></p>`;
        state.userMessage = "Link inserted.";
      }
      if (action === "submit-admin-modal-editor-image") {
        const safeUrl = safeImageUrl(fields.url);
        if (!safeUrl) throw new Error("Use a valid image URL.");
        state.blogForm.contentHtml += `<figure><img src="${escapeHtml(safeUrl)}" alt="${escapeHtml(fields.alt || "")}" loading="lazy" decoding="async" /></figure>`;
        state.userMessage = "Image inserted.";
      }
      if (action === "submit-admin-modal-segment-rule") {
        const criterion = String(fields.criterion || "").trim();
        if (!criterion) throw new Error("Rule condition is required.");
        state.creatorTools.segments.push({
          id: `seg-${Date.now()}`,
          name: `${fields.kind || "Rule"}: ${criterion}`,
          rules: `${fields.kind || "Rule"} is ${criterion}`,
          size: 0,
          channel: "Draft",
        });
        persistProductState("creator-tools", state.creatorTools);
        state.calendarMessage = "Audience rule saved as a draft segment.";
      }
      if (action === "submit-admin-modal-publication-member") {
        const operation = String(fields.operation || "add").toLowerCase();
        if (operation === "invite") {
          await apiRequest(`/api/admin/publications/${encodeURIComponent(fields.publicationId)}/invites`, {
            method: "POST",
            body: JSON.stringify({ email: fields.identifier, role: fields.role || "writer" }),
          });
        } else {
          const memberPath = operation === "remove" ? `/api/admin/publications/${encodeURIComponent(fields.publicationId)}/members/${encodeURIComponent(fields.identifier)}` : `/api/admin/publications/${encodeURIComponent(fields.publicationId)}/members`;
          await apiRequest(memberPath, {
            method: operation === "remove" ? "DELETE" : "POST",
            body: JSON.stringify({ userId: fields.identifier, email: fields.identifier, role: fields.role || "writer" }),
          });
        }
        await loadPlatformAddons();
        state.userMessage = "Publication membership updated.";
      }
      if (action === "submit-admin-modal-revision-restore") {
        const payload = await apiRequest(`/api/admin/stories/${encodeURIComponent(fields.storySlug)}/revisions/${encodeURIComponent(fields.revisionId)}/restore`, {
          method: "POST",
          body: "{}",
        });
        await hydratePlatformState();
        state.blogMessage = "Revision restored.";
      }
      if (action === "submit-admin-modal-totp-enable") {
        const enabled = await apiRequest("/api/me/security/totp/enable", {
          method: "POST",
          body: JSON.stringify({ code: String(fields.code || "").trim() }),
        });
        state.securityMessage = `Two-factor authentication enabled. Recovery codes: ${(enabled.recoveryCodes || []).join(", ")}`;
        await loadSecuritySettings();
      }
      state.adminModal = { type: "", fields: {} };
    } catch (error) {
      state.userMessage = error.message;
      state.adminModal.error = error.message;
      state.adminModal.submitting = false;
    }
    render();
    return;
  }

  if (adClick) {
    recordAdEvent(adClick, "click", "", state.path.startsWith("/stories/") ? state.path.split("/").pop() : "");
    if (adUrl && adUrl !== "#") window.open(adUrl, "_blank", "noopener,noreferrer");
  }

  if (passkeyDelete) {
    try {
      await apiRequest(`/api/me/security/passkeys/${encodeURIComponent(passkeyDelete)}`, { method: "DELETE" });
      await loadSecuritySettings();
      state.securityMessage = "Passkey removed from this account.";
    } catch (error) {
      state.securityMessage = error.message;
    }
    render();
  }

  if (executePayout) {
    try {
      const payload = await apiRequest(`/api/admin/payouts/${encodeURIComponent(executePayout)}/execute`, {
        method: "POST",
        body: "{}",
      });
      state.userMessage = `Payout transfer ${payload.transferId || executePayout} marked ${payload.status || "processing"}.`;
      await loadAdminCommerceData();
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (testProvider) {
    try {
      state.providerTestMessage = `Testing ${testProvider}...`;
      render();
      const payload = await apiRequest("/api/admin/providers/test", {
        method: "POST",
        body: JSON.stringify({ provider: testProvider }),
      });
      state.providerTestMessage = payload.ready
        ? `${testProvider} connection passed (${payload.mode || "configured"}).`
        : `${testProvider} connection failed: ${payload.error || "not configured"}`;
      await loadAdminCommerceData();
    } catch (error) {
      state.providerTestMessage = error.message;
    }
    render();
  }

  if (exportType) {
    window.open(`/api/admin/exports/${encodeURIComponent(exportType)}`, "_blank", "noopener,noreferrer");
  }

  if (action === "accept-publication-invite" && inviteToken) {
    try {
      const payload = await apiRequest("/api/publication-invites/accept", {
        method: "POST",
        body: JSON.stringify({ token: inviteToken }),
      });
      await loadPlatformAddons();
      state.userMessage = `Invite accepted${payload.publication ? ` for ${payload.publication}` : ""}.`;
      setRoute("/dashboard");
    } catch (error) {
      state.userMessage = error.message;
      render();
    }
  }

  if (sendNewsletter) {
    try {
      await apiRequest(`/api/admin/newsletters/${encodeURIComponent(sendNewsletter)}/send`, { method: "POST", body: "{}" });
      await loadProductionSuite();
      state.userMessage = "Newsletter send job queued.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "save-newsletter") {
    try {
      await apiRequest("/api/admin/newsletters", {
        method: "POST",
        body: JSON.stringify(state.productionForms.newsletter),
      });
      state.productionForms.newsletter = { title: "", subject: "", contentHtml: "", audience: "all", scheduledAt: "" };
      await loadProductionSuite();
      state.userMessage = "Newsletter saved.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "run-production-jobs") {
    try {
      const payload = await apiRequest("/api/admin/jobs/run", {
        method: "POST",
        body: JSON.stringify({ limit: 20 }),
      });
      await loadProductionSuite();
      const completed = Number(payload.completed || 0);
      const failed = Number(payload.failed || 0);
      state.userMessage = `${completed + failed} production jobs processed (${completed} completed, ${failed} failed).`;
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "refresh-production-suite") {
    await loadProductionSuite();
    state.userMessage = "Production data refreshed.";
    render();
  }

  const clearType = target.dataset.clearProduction;
  const clearAllType = target.dataset.clearProductionAll;
  if (clearType || clearAllType) {
    const type = clearType || clearAllType;
    const selection = cleanupSelection(type);
    const all = Boolean(clearAllType);
    if (!all && !selection.size) return;
    try {
      const payload = await apiRequest("/api/admin/production-records", {
        method: "DELETE",
        body: JSON.stringify({ type, all, ids: all ? [] : [...selection] }),
      });
      selection.clear();
      await loadProductionSuite();
      state.userMessage = `${payload.cleared || 0} production record${payload.cleared === 1 ? "" : "s"} cleared.`;
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "check-github-updates") {
    try {
      const payload = await apiRequest("/api/admin/deployment/check", {
        method: "POST",
        body: JSON.stringify(state.productionForms.deployment),
      });
      state.productionSuite.deployment = payload.deployment || {};
      state.productionForms.deployment.branch = state.productionSuite.deployment.branch || state.productionForms.deployment.branch;
      state.userMessage = `${(state.productionSuite.deployment.changedFiles || []).length} remote file changes detected.`;
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "run-github-update") {
    if (!window.confirm("Update the website and MCP checkouts from GitHub, run migrations, and roll back code if the update fails?")) return;
    try {
      const payload = await apiRequest("/api/admin/deployment/update", {
        method: "POST",
        body: JSON.stringify(state.productionForms.deployment),
      });
      await loadProductionSuite();
      state.productionSuite.deployment = payload.deployment || state.productionSuite.deployment;
      state.userMessage = payload.update?.status === "success" ? "GitHub update completed and migrations ran." : "GitHub update finished.";
    } catch (error) {
      await loadProductionSuite().catch(() => {});
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "queue-payout-job") {
    try {
      await apiRequest("/api/admin/jobs", {
        method: "POST",
        body: JSON.stringify({ type: "payouts.execute", payload: { limit: 25 } }),
      });
      await loadProductionSuite();
      state.userMessage = "Payout execution job queued.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "export-installer-report") {
    window.open("/api/admin/installer/report", "_blank", "noopener,noreferrer");
  }

  if (action === "save-email-template") {
    try {
      await apiRequest("/api/admin/email-templates", {
        method: "PUT",
        body: JSON.stringify(state.productionForms.emailTemplate),
      });
      state.productionForms.emailTemplate = { key: "", subject: "", body: "", enabled: true };
      await loadProductionSuite();
      state.userMessage = "Email template saved.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "save-feature-flag") {
    try {
      await apiRequest("/api/admin/feature-flags", {
        method: "PUT",
        body: JSON.stringify(state.productionForms.featureFlag),
      });
      state.productionForms.featureFlag = { key: "", description: "", enabled: true, rolloutPercent: 100, rolesText: "", startsAt: "", endsAt: "", environment: "all" };
      await loadProductionSuite();
      state.userMessage = "Feature flag saved.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "save-tax-settings") {
    try {
      await apiRequest("/api/admin/tax-settings", {
        method: "PUT",
        body: JSON.stringify(state.productionSuite.taxSettings),
      });
      await loadProductionSuite();
      state.userMessage = "Tax and invoice settings saved.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "save-editorial-assignment") {
    try {
      await apiRequest("/api/admin/editorial-assignments", {
        method: "POST",
        body: JSON.stringify(state.productionForms.assignment),
      });
      state.productionForms.assignment = { storySlug: "", assigneeUserId: "", role: "editor", dueAt: "", priority: "Normal", notes: "" };
      await loadProductionSuite();
      state.userMessage = "Editorial assignment saved.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "preview-content-import") {
    try {
      state.importPreview = await apiRequest("/api/admin/imports/preview", {
        method: "POST",
        body: JSON.stringify(state.productionForms.import),
      });
      state.userMessage = "Import preview generated.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "run-content-import") {
    try {
      await apiRequest("/api/admin/imports", {
        method: "POST",
        body: JSON.stringify(state.productionForms.import),
      });
      state.productionForms.import = { sourceType: "json", content: "", duplicateMode: "skip", defaultStatus: "draft", defaultAuthor: "", defaultTopic: "" };
      state.importPreview = null;
      await hydratePlatformState();
      await loadProductionSuite();
      state.userMessage = "Content import completed and search index rebuilt.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (rollbackImport) {
    if (!window.confirm("Rollback this import and restore the story snapshot from before it ran?")) return;
    try {
      await apiRequest(`/api/admin/imports/${encodeURIComponent(rollbackImport)}/rollback`, { method: "POST", body: "{}" });
      await hydratePlatformState();
      await loadProductionSuite();
      state.userMessage = "Import rolled back and search index rebuilt.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }

  if (action === "add-draft-note" && storySlug) {
    try {
      await apiRequest(`/api/stories/${encodeURIComponent(storySlug)}/collaboration-notes`, {
        method: "POST",
        body: JSON.stringify({ noteType: state.draftNoteType, body: state.draftNoteBody }),
      });
      state.draftNoteBody = "";
      await loadDraftNotes(storySlug);
      state.blogMessage = "Collaboration note added.";
    } catch (error) {
      state.blogMessage = error.message;
    }
    render();
  }

  if (draftNoteStatus && storySlug) {
    try {
      await apiRequest(`/api/stories/${encodeURIComponent(storySlug)}/collaboration-notes/${encodeURIComponent(draftNoteStatus)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: target.dataset.nextStatus || "resolved" }),
      });
      await loadDraftNotes(storySlug);
      state.blogMessage = "Collaboration note updated.";
    } catch (error) {
      state.blogMessage = error.message;
    }
    render();
  }

  if (authMode) {
    state.authMode = authMode;
    state.authStep = "credentials";
    state.loginMessage = "";
      state.authForm.password = "";
      state.authForm.twoFactorCode = "";
    render();
  }

  if (creatorTab) {
    state.creatorTools.activeTab = creatorTab;
    persistProductState("creator-tools", state.creatorTools);
    render();
  }
  if (calendarView) {
    state.creatorTools.calendarView = calendarView;
    persistProductState("creator-tools", state.creatorTools);
    render();
  }
  if (advanceCalendar) {
    const order = ["Draft", "Review", "Approved", "Scheduled"];
    state.creatorTools.calendarItems = state.creatorTools.calendarItems.map((item) => item.id === advanceCalendar ? { ...item, status: order[Math.min(order.length - 1, order.indexOf(item.status) + 1)] } : item);
    persistProductState("creator-tools", state.creatorTools);
    render();
  }
  if (previewSegment) {
    const segment = state.creatorTools.segments.find((item) => item.id === previewSegment);
    if (segment) {
      try {
        const payload = await apiRequest("/api/admin/segments/preview", {
          method: "POST",
          body: JSON.stringify({ rules: segment.rules }),
        });
        segment.size = Number(payload.count || 0);
        state.calendarMessage = `${segment.name}: ${segment.size.toLocaleString("en-IN")} matched active readers from stored profiles and activity.`;
        persistProductState("creator-tools", state.creatorTools);
      } catch (error) {
        state.calendarMessage = error.message;
      }
      render();
    }
  }
  if (useSegment) {
    const segment = state.creatorTools.segments.find((item) => item.id === useSegment);
    if (segment) {
      segment.channel = "Active";
      state.calendarMessage = `${segment.name} is now available to campaigns and newsletter targeting.`;
      persistProductState("creator-tools", state.creatorTools);
      render();
    }
  }
  if (opsFilter) {
    state.opsFilter = opsFilter;
    render();
  }
  if (resolveMod) {
    try {
      await apiRequest(`/api/admin/moderation/${encodeURIComponent(resolveMod)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: "Resolved", assignToSelf: true }),
      });
      await loadAdminOperationalData();
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (aiPanel) {
    state.aiPanel = aiPanel;
    state.aiResult = "";
    render();
  }
  if (aiTool) {
    await runAiTool(aiTool);
  }
  if (smartValue) {
    const [type, value] = smartValue.split(":");
    if (type === "topic") state.blogForm.topic = value;
    if (type === "tag") state.blogForm.tagsText = [...new Set([...state.blogForm.tagsText.split(",").map((tag) => tag.trim()).filter(Boolean), value])].join(", ");
    if (type === "link") state.aiResult = `Suggested internal link: ${value}. Add it where the draft introduces a closely related concept.`;
    render();
  }
  if (recommendationPanel) {
    state.recommendationPanel = state.recommendationPanel === recommendationPanel ? "" : recommendationPanel;
    render();
  }
  if (actionStory && storySlug) {
    const story = state.stories.find((item) => item.slug === storySlug);
    if (story && actionStory === "more") recordRecommendationActivity(story, "more_like_this");
    if (story && actionStory === "less") recordRecommendationActivity(story, "less_like_this");
    if (story && actionStory === "hide-topic") {
      updateInterestPreference(story.topic, false);
      state.recommendation.hiddenStories = [...new Set([...state.recommendation.hiddenStories, ...state.stories.filter((item) => item.topic === story.topic).map((item) => item.slug)])];
      persistRecommendationProfile();
      if (state.user) sendRecommendationFeedback("hide_topic", story, { topic: story.topic });
    }
    if (story && actionStory === "unfollow-author" && isFollowing("writers", story.author)) toggleFollow("writers", story.author);
    state.recommendationPanel = "";
    render();
  }
  if (readerMode === "focus") {
    state.preferences.focusMode = !state.preferences.focusMode;
    persistProductState("preferences", state.preferences);
    render();
  }
  if (readerFont) {
    state.preferences.fontFamily = readerFont;
    persistProductState("preferences", state.preferences);
    render();
  }
  if (readerScale) {
    state.preferences.textScale = Math.max(80, Math.min(140, state.preferences.textScale + Number(readerScale)));
    persistProductState("preferences", state.preferences);
    render();
  }
  if (tipAmount) {
    state.tipAmount = Number(tipAmount);
    render();
  }
  if (tipStory) {
    const story = state.stories.find((item) => item.slug === tipStory);
    state.tipStory = tipStory;
    if (story) await startTipPayment(story);
  }
  if (sessionRevoke) {
    try {
      await apiRequest(`/api/me/sessions/${encodeURIComponent(sessionRevoke)}`, { method: "DELETE" });
      await loadSecuritySessions();
      state.securityMessage = "The selected session was revoked.";
    } catch (error) {
      state.securityMessage = error.message;
    }
    render();
  }

  if (route) {
    state.searchOpen = false;
    setRoute(route);
  }
  if (followType && followValue) {
    toggleFollow(followType, followValue);
    render();
  }
  if (resumeStory) {
    state.pendingResumeSlug = resumeStory;
    setRoute(`/stories/${resumeStory}`);
  }
  if (historyDelete) {
    removeHistoryEntry(historyDelete);
    render();
  }
  if (topic) {
    state.activeTopic = topic;
    render();
  }
  if (save) {
    if (!hasPlanFeature("library.reading.use")) return requestPlanFeatureUpgrade("Saved stories and reading history");
    const story = state.stories.find((item) => item.slug === save);
    const adding = !state.saved.has(save);
    adding ? state.saved.add(save) : state.saved.delete(save);
    persistSavedSlugs();
    if (adding) {
      navigator.serviceWorker?.controller?.postMessage({ type: "CACHE_ARTICLE", url: `/stories/${encodeURIComponent(save)}` });
    }
    if (story) recordRecommendationActivity(story, adding ? "save" : "unsave");
    render();
  }
  if (notInterested) {
    const story = state.stories.find((item) => item.slug === notInterested);
    if (story) {
      recordRecommendationActivity(story, "not_interested");
      state.recommendationMessage = `${story.title} will appear less often.`;
      if (state.path.includes(`/stories/${story.slug}`)) setRoute("/");
      else render();
    }
  }
  if (interestTopic) {
    const enabled = !state.recommendation.selectedInterests.includes(interestTopic);
    updateInterestPreference(interestTopic, enabled);
    state.recommendationMessage = enabled
      ? `${interestTopic} added. Your feed has been re-ranked.`
      : `${interestTopic} removed from your selected interests.`;
    render();
  }
  if (onboardingInterest) {
    state.onboardingSelection.has(onboardingInterest)
      ? state.onboardingSelection.delete(onboardingInterest)
      : state.onboardingSelection.add(onboardingInterest);
    state.onboardingMessage = "";
    render();
  }
  if (onboardingPlan) {
    const plan = state.plans.find((item) => item.id === onboardingPlan);
    if (plan) {
      state.checkoutPlan = planOffer(plan, "month");
      state.onboardingOpen = false;
      state.onboardingStep = "interests";
      state.paymentMessage = state.authorIntent ? "Complete a paid membership to activate author access." : "";
      state.checkoutStep = 1;
      state.checkoutTermsAccepted = false;
      setRoute(`/checkout/${encodeURIComponent(state.checkoutPlan.id)}/${state.checkoutPlan.period}`);
    }
  }
  if (interactiveStory && interactiveId && interactiveOption !== undefined) {
    if (!hasPlanFeature("content.interactive.use")) return requestPlanFeatureUpgrade("Polls, surveys, and quizzes");
    const key = `${interactiveStory}:${interactiveId}`;
    const optionIndex = Number(interactiveOption);
    const multiple = target.dataset.interactiveMultiple === "true";
    const current = state.pollResponses[key] || { selected: [], submitted: false };
    const selected = new Set(current.selected);
    if (multiple) selected.has(optionIndex) ? selected.delete(optionIndex) : selected.add(optionIndex);
    else {
      selected.clear();
      selected.add(optionIndex);
    }
    state.pollResponses[key] = { selected: [...selected], submitted: !multiple, answeredAt: new Date().toISOString() };
    persistPollResponses();
    render();
  }
  if (submitInteractive) {
    if (!hasPlanFeature("content.interactive.use")) return requestPlanFeatureUpgrade("Polls, surveys, and quizzes");
    if (state.pollResponses[submitInteractive]?.selected?.length) {
      state.pollResponses[submitInteractive].submitted = true;
      persistPollResponses();
      render();
    }
  }
  if (resetInteractive) {
    if (!hasPlanFeature("content.interactive.use")) return requestPlanFeatureUpgrade("Polls, surveys, and quizzes");
    delete state.pollResponses[resetInteractive];
    persistPollResponses();
    render();
  }
  if (commentSubmit) {
    await saveComment(commentSubmit);
    render();
  }
  if (commentReply) {
    state.commentReplyTo = commentReply;
    state.commentEditId = "";
    state.commentDraft = `@${(state.commentsByStory[state.path.split("/").pop()] || []).find((comment) => comment.id === commentReply)?.author || ""} `;
    render();
  }
  if (commentEdit) {
    const [storySlug, commentId] = commentEdit.split(":");
    const comment = (state.commentsByStory[storySlug] || []).find((item) => item.id === commentId);
    if (comment) {
      state.commentEditId = commentId;
      state.commentReplyTo = "";
      state.commentDraft = comment.text;
      render();
    }
  }
  if (commentLike || commentReport || commentPin || commentDelete) {
    const operation = commentLike ? "like" : commentReport ? "report" : commentPin ? "pin" : "delete";
    const value = commentLike || commentReport || commentPin || commentDelete;
    const [storySlug, commentId] = value.split(":");
    if (!state.user) {
      state.loginOpen = true;
      state.loginMessage = "Sign in to interact with comments.";
      render();
    } else {
      try {
        let payload;
        if (operation === "like") {
          payload = await apiRequest(`/api/comments/${encodeURIComponent(commentId)}/like`, { method: "POST", body: "{}" });
        } else if (operation === "delete") {
          payload = await apiRequest(`/api/comments/${encodeURIComponent(commentId)}`, { method: "DELETE" });
        } else {
          const current = (state.commentsByStory[storySlug] || []).find((comment) => comment.id === commentId);
          payload = await apiRequest(`/api/comments/${encodeURIComponent(commentId)}`, {
            method: "PATCH",
            body: JSON.stringify(operation === "report"
              ? { status: current?.reported ? "published" : "reported" }
              : { pinned: !current?.pinned }),
          });
        }
        state.commentsByStory[storySlug] = payload.comments || [];
      } catch (error) {
        state.userMessage = error.message;
      }
      render();
    }
  }
  if (addInteractive) {
    const options = addInteractive === "quiz" ? ["First answer", "Second answer", "Third answer"] : ["Option one", "Option two", "Option three"];
    state.blogForm.interactiveBlocks.push({
      id: `${addInteractive}-${Date.now()}`,
      type: addInteractive,
      question: addInteractive === "quiz" ? "What did readers learn from this article?" : "Ask your readers a question",
      options,
      ...(["calculator", "dashboard"].includes(addInteractive) ? {
        question: "Explore your revenue after costs",
        inputs: [{key: "revenue", label: "Revenue", default: 1000, min: 0, max: 1000000000, step: 1}, {key: "costs", label: "Costs", default: 200, min: 0, max: 1000000000, step: 1}],
        outputs: [{label: "Profit", formula: "revenue - costs", prefix: "", suffix: "", decimals: 2}],
      } : {}),
      multiple: addInteractive === "survey",
      correctIndex: 0,
      explanation: addInteractive === "quiz" ? "Explain why the answer is correct." : "",
    });
    render();
  }
  if (removeInteractive !== undefined) {
    state.blogForm.interactiveBlocks.splice(Number(removeInteractive), 1);
    render();
  }
  if (copyLink) {
    navigator.clipboard?.writeText(target.dataset.copyUrl);
    state.copiedShare = copyLink;
    const story = state.stories.find((item) => item.slug === copyLink);
    if (story) recordRecommendationActivity(story, "share");
    render();
  }
  if (nativeShare) {
    if (navigator.share) {
      navigator.share({
        title: target.dataset.shareTitle,
        text: target.dataset.shareText,
        url: target.dataset.shareUrl,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(target.dataset.shareUrl);
      state.copiedShare = nativeShare;
    }
    const story = state.stories.find((item) => item.slug === nativeShare);
    if (story) recordRecommendationActivity(story, "share");
    render();
  }
  if (clap) {
    await toggleStoryLike(clap);
  }
  if (homePage) {
    const page = Number(homePage);
    const totalPages = Math.max(1, Math.ceil(filteredStories().length / 20));
    if (Number.isInteger(page) && page >= 1 && page <= totalPages && page !== state.homePage) {
      state.homePage = page;
      render();
      document.getElementById("homeStoryResults")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
  }
  if (adminBlogPage) {
    const page = Number(adminBlogPage);
    const total = filteredAdminStories().length;
    const totalPages = Math.max(1, Math.ceil(total / 20));
    if (Number.isInteger(page) && page >= 1 && page <= totalPages && page !== state.adminBlogPage) {
      state.adminBlogPage = page;
      render();
      document.getElementById("adminBlogResults")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
  }
  if (pricingPeriod) {
    state.pricingBillingPeriod = pricingPeriod === "month" ? "month" : "year";
    state.checkoutDiscount = null;
    state.checkoutDiscountCode = "";
    render();
  }
  if (checkout) {
    const plan = state.plans.find((item) => item.id === checkout);
    state.checkoutPlan = plan ? planOffer(plan, target.closest("[data-checkout]")?.dataset.billingPeriod || state.pricingBillingPeriod) : null;
    if (!visiblePaymentGateways().some((item) => item.id === state.gateway)) state.gateway = visiblePaymentGateways()[0]?.id || "razorpay";
    state.paymentMessage = "";
    state.checkoutDiscount = null;
    state.checkoutDiscountCode = "";
    state.checkoutStep = 1;
    state.checkoutTermsAccepted = false;
    if (state.checkoutPlan) setRoute(`/checkout/${encodeURIComponent(state.checkoutPlan.id)}/${state.checkoutPlan.period}`);
  }
  if (paymentSubmit) {
    startGatewayPayment(state.checkoutPlan || planOffer(state.plans.find((item) => item.id === paymentSubmit)));
  }
  if (socialProvider) {
    socialLogin(socialProvider);
  }
  if (socialDisconnect) {
    const providerName = socialDisconnect === "google" ? "Google" : "Facebook";
    if (!window.confirm(`Disconnect ${providerName} from your account? Make sure you can sign in with your password or another connected provider.`)) return;
    try {
      await apiRequest(`/api/me/social-accounts/${encodeURIComponent(socialDisconnect)}`, { method: "DELETE" });
      state.socialAccounts = state.socialAccounts.filter((item) => item.provider !== socialDisconnect);
      state.privacyMessage = `${providerName} disconnected.`;
      state.userMessage = `${providerName} disconnected from your account.`;
    } catch (error) {
      state.privacyMessage = error.message;
      state.userMessage = error.message;
    }
    render();
  }
  if (paymentGatewayToggle) {
    state.gatewaySettings.paymentGatewayEnabled ||= {};
    state.gatewaySettings.paymentGatewayEnabled[paymentGatewayToggle] = state.gatewaySettings.paymentGatewayEnabled[paymentGatewayToggle] === false;
    state.gatewaySettingsSaved = false;
    persistGatewaySettings();
    render();
    return;
  }
  if (translateStory) {
    const story = state.stories.find((item) => item.slug === translateStory);
    if (story) selectArticleLanguage(story, target.dataset.translateLocale || state.preferences.locale);
    return;
  }
  if (insightRetry) {
    const story = state.stories.find((item) => item.slug === insightRetry);
    state.articleInsightAttempted.delete(insightRetry);
    state.articleInsightMessages[insightRetry] = "";
    if (story) loadArticleInsight(story);
    return;
  }
  if (saveProvider) {
    const fields = [...document.querySelectorAll(`[data-provider-input="${saveProvider}"]`)];
    const entries = fields.map((field) => ({ key: field.dataset.providerKey, value: field.value.trim() })).filter((entry) => entry.value);
    if (!entries.length) {
      state.providerTestMessage = `No new ${saveProvider} values entered. Stored values were left unchanged.`;
      render();
      return;
    }
    try {
      let payload;
      for (const entry of entries) {
        payload = await apiRequest("/api/admin/provider-credentials", { method: "PUT", body: JSON.stringify({ provider: saveProvider, key: entry.key, value: entry.value, environment: "production", enabled: true }) });
      }
      state.providerCredentials = payload?.credentials || state.providerCredentials;
      state.providerStatus = payload?.providers || state.providerStatus;
      state.providerTestMessage = `${saveProvider} configuration saved securely.`;
    } catch (error) {
      state.providerTestMessage = error.message;
    }
    render();
    return;
  }
  if (menuMove || menuRemove || menuAdd) {
    state.gatewaySettings.navigationMenus ||= structuredClone(defaultNavigationMenus);
    if (menuMove) {
      const [location, rawIndex, rawDirection] = menuMove.split(":");
      const items = state.gatewaySettings.navigationMenus[location];
      const index = Number(rawIndex);
      const destination = index + Number(rawDirection);
      if (items?.[index] && items?.[destination]) [items[index], items[destination]] = [items[destination], items[index]];
    }
    if (menuRemove) {
      const [location, rawIndex] = menuRemove.split(":");
      state.gatewaySettings.navigationMenus[location]?.splice(Number(rawIndex), 1);
    }
    if (menuAdd) {
      const select = document.querySelector(`[data-menu-add-select="${menuAdd}"]`);
      const route = select?.value || "/";
      const label = availableNavigationDestinations().find((item) => item[1] === route)?.[0] || "Link";
      state.gatewaySettings.navigationMenus[menuAdd] ||= [];
      state.gatewaySettings.navigationMenus[menuAdd].push([label, route]);
    }
    state.gatewaySettingsSaved = false;
    render();
    return;
  }
  if (booleanSetting) {
    state.gatewaySettings[booleanSetting] = state.gatewaySettings[booleanSetting] === false;
    state.gatewaySettingsSaved = false;
    render();
  }
  if (editPlan) {
    const plan = state.plans.find((item) => item.id === editPlan);
    if (plan) populatePlanForm(plan);
  }
  if (deletePlanId) {
    const plan = state.plans.find((item) => item.id === deletePlanId);
    if (!window.confirm(`Delete ${plan?.name || "this plan"} from future checkout? Existing subscriptions keep their current entitlement version.`)) return;
    deletePlan(deletePlanId);
  }
  if (editBlog) {
    const blog = state.stories.find((item) => item.id === editBlog);
    if (blog) populateBlogForm(blog);
  }
  if (deleteBlogId) {
    deleteBlog(deleteBlogId);
  }
  if (blogStatus && nextStatus) {
    setBlogStatus(blogStatus, nextStatus);
  }
  if (editCategory) {
    const category = state.categories.find((item) => item.id === editCategory);
    if (category) populateCategoryForm(category);
  }
  if (deleteCategoryId) {
    deleteCategory(deleteCategoryId);
  }
  if (toggleUserStatus) {
    const user = state.users.find((item) => item.id === toggleUserStatus);
    if (user) updateUser(toggleUserStatus, { status: user.status === "suspended" ? "active" : "suspended" });
  }
  if (deleteUserId) {
    deleteUser(deleteUserId);
  }
  if (gateway) {
    if (!visiblePaymentGateways().some((item) => item.id === gateway)) {
      state.paymentMessage = "That payment gateway is not available for your location.";
      render();
      return;
    }
    state.gateway = gateway;
    state.paymentMessage = "";
    render();
  }
  if (toggle) {
    state.draft[toggle] = !state.draft[toggle];
    render();
  }
  if (resolve !== undefined) {
    state.queue[Number(resolve)].status = "Resolved";
    render();
  }
  if (action === "toggle-menu") {
    state.mobileOpen = !state.mobileOpen;
    render();
  }
  if (action === "close-menu") {
    state.mobileOpen = false;
    render();
  }
  if (action === "toggle-theme") {
    state.theme = state.theme === "day" ? "night" : "day";
    localStorage.setItem("inkriver-theme", state.theme);
    render();
  }
  if (action === "toggle-notifications") {
    if (!state.user) {
      state.authMode = "login";
      state.authStep = "credentials";
      state.loginOpen = true;
      state.loginMessage = "Sign in to view your notifications.";
    } else {
      state.notificationOpen = !state.notificationOpen;
    }
    render();
  }
  if (action === "toggle-push") {
    await enablePushNotifications();
  }
  if (action === "mark-notifications-read") {
    try {
      await apiRequest("/api/me/notifications/read", { method: "PATCH", body: "{}" });
      await loadPlatformAddons();
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "cancel-subscription") {
    if (!window.confirm("Cancel the current subscription at the end of the billing period?")) return;
    try {
      const payload = await apiRequest("/api/me/subscription/cancel", { method: "POST", body: "{}" });
      if (payload.user) applyAuthenticatedUser(payload.user, false);
      await loadPlatformAddons();
      state.userMessage = "Subscription cancellation recorded.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "save-pwa-settings") {
    try {
      const payload = await apiRequest("/api/me/pwa/settings", {
        method: "PUT",
        body: JSON.stringify({ settings: state.pwaSettings }),
      });
      state.pwaSettings = { ...state.pwaSettings, ...(payload.settings || {}) };
      state.privacyMessage = "Mobile app preferences saved.";
    } catch (error) {
      state.privacyMessage = error.message;
    }
    render();
  }
  if (action === "save-publication") {
    const form = state.publicationForm;
    if (!form.name.trim()) {
      state.userMessage = "Publication name is required.";
      render();
      return;
    }
    const body = JSON.stringify({
      name: form.name.trim(),
      slug: (form.slug || slugifyBlogSlug(form.name)).trim(),
      description: form.description || "",
      logoUrl: form.logoUrl || "",
      status: form.status || "active",
    });
    try {
      if (state.editingPublicationId) {
        await apiRequest(`/api/admin/publications/${encodeURIComponent(state.editingPublicationId)}`, { method: "PATCH", body });
        state.userMessage = "Publication updated.";
      } else {
        await apiRequest("/api/admin/publications", { method: "POST", body });
        state.userMessage = "Publication created.";
      }
      state.editingPublicationId = "";
      state.publicationForm = emptyPublicationForm();
      await loadPlatformAddons();
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "reset-publication-form") {
    state.editingPublicationId = "";
    state.publicationForm = emptyPublicationForm();
    render();
  }
  if (editPublication) {
    const publication = state.publications.find((item) => item.slug === editPublication || item.id === editPublication);
    if (!publication) return;
    populatePublicationForm(publication);
  }
  if (publicationMembers) {
    const publication = state.publications.find((item) => item.slug === publicationMembers || item.id === publicationMembers);
    if (!publication) return;
    try {
      const payload = await apiRequest(`/api/admin/publications/${encodeURIComponent(publication.id || publication.slug)}/members`);
      const members = payload.members || [];
      const summary = members.length
        ? members.map((member) => `${member.userId} · ${member.name} · ${member.email} · ${member.role}`).join("\n")
        : "No members yet.";
      openAdminModal("publicationMember", {
        publicationId: publication.id || publication.slug,
        operation: "add",
        role: "writer",
        _summary: `Current members for ${publication.name}: ${summary}`,
      });
      return;
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (deletePublication) {
    const publication = state.publications.find((item) => item.slug === deletePublication || item.id === deletePublication);
    if (!publication || !window.confirm(`Archive ${publication.name}? Existing stories will remain published.`)) return;
    try {
      await apiRequest(`/api/admin/publications/${encodeURIComponent(publication.id || publication.slug)}`, { method: "DELETE" });
      await loadPlatformAddons();
      state.userMessage = "Publication archived.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "view-story-revisions" && storySlug) {
    try {
      const payload = await apiRequest(`/api/admin/stories/${encodeURIComponent(storySlug)}/revisions`);
      const revisions = payload.revisions || [];
      if (!revisions.length) {
        state.blogMessage = "No revisions are stored for this story yet.";
      } else {
        const summary = revisions.map((revision) => `${revision.id}: v${revision.revision_number} - ${revision.note || "Revision"} - ${new Date(revision.created_at).toLocaleString("en-IN")}`).join("\n");
        openAdminModal("revisionRestore", { storySlug, revisionId: revisions[0].id, _summary: summary });
        return;
      }
    } catch (error) {
      state.blogMessage = error.message;
    }
    render();
  }
  if (action === "save-custom-robots") {
    try {
      persistSiteSeo();
      const content = state.siteSeo.robotsTxt || `User-agent: *\nAllow: /\nSitemap: ${window.location.origin}/sitemap.xml\n`;
      const payload = await apiRequest("/api/admin/seo/artifacts", {
        method: "PUT",
        body: JSON.stringify({ key: "robots.txt", content, mimeType: "text/plain; charset=utf-8" }),
      });
      state.seoArtifacts = payload.artifacts || state.seoArtifacts;
      state.siteSeoMessage = "robots.txt published to the database.";
    } catch (error) {
      state.siteSeoMessage = error.message;
    }
    render();
  }
  if (action === "open-seo-artifact") {
    window.open(target.dataset.url || "/sitemap.xml", "_blank", "noopener,noreferrer");
  }
  if (action === "save-account-details") {
    try {
      const nextEmail = state.accountForm.email || state.user.email;
      let emailChangePassword = "";
      if (nextEmail.trim().toLowerCase() !== String(state.user.email || "").trim().toLowerCase()) {
        emailChangePassword = window.prompt("Enter your current password to confirm this email change:") || "";
        if (!emailChangePassword) throw new Error("Your current password is required to change your email address.");
      }
      state.profileSaving = true;
      render();
      const payload = await apiRequest("/api/me/account", {
        method: "PATCH",
        body: JSON.stringify({
          name: state.accountForm.name || state.user.name,
          email: nextEmail,
          username: state.accountForm.username || state.user.username || "",
          headline: state.accountForm.headline ?? state.user.headline ?? "",
          bio: state.accountForm.bio ?? state.user.bio ?? "",
          website: state.accountForm.website ?? state.user.website ?? "",
          location: state.accountForm.location ?? state.user.location ?? "",
          expertise: String(state.accountForm.expertise ?? (state.user.expertise || []).join(","))
            .split(",").map((item) => item.trim()).filter(Boolean),
          socialLinks: { ...(state.user.socialLinks || {}), ...(state.accountForm.socialLinks || {}) },
          currentPassword: emailChangePassword,
        }),
      });
      if (payload.user) state.user = payload.user;
      state.userMessage = payload.emailVerificationRequired ? "Profile saved. Please verify your new email address." : "Your profile changes are live.";
      await loadSecuritySettings();
    } catch (error) {
      state.userMessage = error.message;
    }
    state.profileSaving = false;
    render();
  }
  if (action === "change-account-password") {
    try {
      if ((state.accountForm.newPassword || "") !== (state.accountForm.confirmPassword || "")) throw new Error("New password and confirmation do not match.");
      state.profileSaving = true;
      render();
      await apiRequest("/api/me/password", {
        method: "POST",
        body: JSON.stringify({
          currentPassword: state.accountForm.currentPassword || "",
          newPassword: state.accountForm.newPassword || "",
        }),
      });
      state.accountForm.currentPassword = "";
      state.accountForm.newPassword = "";
      state.accountForm.confirmPassword = "";
      state.userMessage = "Password changed. Other sessions were signed out.";
    } catch (error) {
      state.userMessage = error.message;
    }
    state.profileSaving = false;
    render();
  }
  if (action === "save-communication-preferences") {
    try {
      state.profileSaving = true;
      render();
      await apiRequest("/api/me/documents/preferences", {
        method: "PUT",
        body: JSON.stringify({ value: state.preferences }),
      });
      state.userMessage = "Notification and communication preferences saved.";
    } catch (error) {
      state.userMessage = error.message;
    }
    state.profileSaving = false;
    render();
  }
  if (action === "remove-profile-photo") {
    try {
      const payload = await apiRequest("/api/me/avatar", { method: "DELETE" });
      if (payload.user) state.user = payload.user;
      state.userMessage = "Profile photo removed.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "save-writer-draft") {
    await saveWriterStory("draft");
  }
  if (action === "save-writer-review") {
    await saveWriterStory("review");
  }
  if (action === "login-passkey") {
    await loginWithPasskey();
  }
  if (action === "forgot-password") {
    await requestPasswordReset();
  }
  if (action === "rebuild-recommendations") {
    try {
      state.userMessage = "Rebuilding recommendation profiles...";
      render();
      const payload = await apiRequest("/api/admin/recommendations/rebuild", { method: "POST", body: "{}" });
      state.adminRecommendationStatus = await apiRequest("/api/admin/recommendations/status");
      state.userMessage = `Recommendation model rebuilt for ${payload.rebuilt || 0} users.`;
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "rebuild-search-index") {
    try {
      state.userMessage = "Rebuilding full-text search index...";
      render();
      const payload = await apiRequest("/api/admin/search/rebuild", { method: "POST", body: "{}" });
      state.searchStatus = `Indexed ${payload.indexed || 0} stories`;
      state.userMessage = state.searchStatus;
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "toggle-writer-preview") {
    state.draftPreview = !state.draftPreview;
    render();
  }
  if (action === "begin-author-flow") {
    await requestAuthorAccess(true);
  }
  if (action === "publish-writer-story") {
    await saveWriterStory("published");
  }
  if (action === "open-login" || action === "open-account") {
    state.mobileOpen = false;
    if (!state.user) state.authStep = "credentials";
    state.loginOpen = true;
    render();
  }
  if (action === "close-login") {
    state.loginOpen = false;
    state.authStep = "credentials";
    if (state.pendingBusinessListing) {
      state.pendingBusinessListing = false;
      sessionStorage.removeItem("inkriver-business-listing-intent");
    }
    state.resetToken = "";
    state.resetPassword = "";
    if (new URLSearchParams(window.location.search).get("reset_token")) window.history.replaceState({}, "", "/");
    render();
  }
  if (action === "logout") {
    await logoutUser();
  }
  if (action === "complete-onboarding") {
    if (state.onboardingStep === "plans") {
      state.onboardingOpen = false;
      state.onboardingStep = "interests";
      state.onboardingMessage = "";
      setRoute("/");
      return;
    }
    if (state.onboardingSelection.size < 3) {
      state.onboardingMessage = "Choose at least three interests to continue.";
      render();
    } else {
      const previous = new Set(state.recommendation.selectedInterests);
      [...state.onboardingSelection].forEach((topicName) => {
        if (!previous.has(topicName)) updateInterestPreference(topicName, true, "onboarding");
      });
      [...previous].forEach((topicName) => {
        if (!state.onboardingSelection.has(topicName)) updateInterestPreference(topicName, false, "onboarding");
      });
      state.recommendation.completedOnboarding = true;
      state.onboardingStep = "plans";
      state.onboardingMessage = "";
      state.recommendationMessage = "Your feed is ready and will keep learning from your reading activity.";
      persistRecommendationProfile();
      render();
    }
  }
  if (action === "skip-onboarding-plan") {
    state.onboardingOpen = false;
    state.onboardingStep = "interests";
    state.onboardingMessage = "";
    setRoute("/");
  }
  if (action === "reset-recommendations") {
    resetRecommendationProfile();
    render();
  }
  if (action === "apply-ai-result") {
    if (state.aiPanel === "metadata" || state.aiResult.startsWith("SEO title:")) {
      state.blogForm.seo.seoTitle = (state.blogForm.title || "Editorial strategy").slice(0, 58);
      state.blogForm.seo.metaDescription = (state.blogForm.dek || "A practical editorial guide for modern publishing teams.").slice(0, 155);
    } else if (state.aiResult.startsWith("Headline option:")) {
      state.blogForm.title = state.aiResult.replace("Headline option: ", "");
    } else if (state.aiResult.startsWith("Summary:")) {
      state.blogForm.dek = state.aiResult.replace("Summary: ", "");
    } else {
      state.blogForm.contentHtml = `${state.blogForm.contentHtml}<p>${escapeHtml(state.aiResult)}</p>`;
    }
    state.aiResult = "";
    state.blogMessage = "AI suggestion applied. You can continue editing or undo it manually.";
    render();
  }
  if (action === "dismiss-ai-result") {
    state.aiResult = "";
    render();
  }
  if (action === "add-calendar-item") {
    state.creatorTools.calendarItems.push({ id: `cal-${Date.now()}`, title: "Untitled scheduled story", type: "Post", status: "Draft", date: "2026-06-22", owner: state.user?.name || "Administrator", channel: "Web" });
    state.creatorTools.activeTab = "calendar";
    state.calendarMessage = "New draft added to 22 June. Open Pipeline view to advance it.";
    persistProductState("creator-tools", state.creatorTools);
    render();
  }
  if (action === "refresh-commerce") {
    await loadAdminCommerceData();
    state.userMessage = "Commerce data refreshed.";
    render();
  }
  if (toggleAd) {
    const campaign = state.adCampaigns.find((item) => item.id === toggleAd);
    if (campaign) {
      try {
        await apiRequest(`/api/admin/ads/${encodeURIComponent(campaign.id)}`, {
          method: "PATCH",
          body: JSON.stringify({ status: campaign.status === "active" ? "paused" : "active" }),
        });
        await loadAdminCommerceData();
        state.userMessage = "Ad campaign status updated.";
      } catch (error) {
        state.userMessage = error.message;
      }
      render();
    }
  }
  if (toggleDiscount) {
    const discount = state.discounts.find((item) => item.id === toggleDiscount);
    if (discount) {
      try {
        await apiRequest(`/api/admin/discounts/${encodeURIComponent(discount.id)}`, {
          method: "PATCH",
          body: JSON.stringify({ active: !discount.active }),
        });
        await loadAdminCommerceData();
        state.userMessage = "Discount status updated.";
      } catch (error) {
        state.userMessage = error.message;
      }
      render();
    }
  }
  if (deleteDiscount) {
    const discount = state.discounts.find((item) => item.id === deleteDiscount);
    if (discount && window.confirm(`Delete coupon ${discount.code}? It will stop working immediately. Existing redemption history will be preserved.`)) {
      try {
        await apiRequest(`/api/admin/discounts/${encodeURIComponent(discount.id)}`, { method: "DELETE" });
        await loadAdminCommerceData();
        state.userMessage = `Coupon ${discount.code} deleted.`;
      } catch (error) {
        state.userMessage = error.message;
      }
      render();
    }
  }
  if (verifyPayoutAccount) {
    try {
      await apiRequest(`/api/admin/payout-accounts/${encodeURIComponent(verifyPayoutAccount)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: "verified" }),
      });
      await loadAdminCommerceData();
      state.userMessage = "Payout account verified.";
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "run-translation-backfill") {
    try {
      const payload = await apiRequest("/api/admin/translations/run", { method: "POST", body: "{}" });
      state.userMessage = `Translation job queued: ${payload.jobId || "pending"}. Run background jobs or wait for cron processing.`;
    } catch (error) {
      state.userMessage = error.message;
    }
    render();
  }
  if (removeTranslationLanguage) {
    state.translationLanguages = state.translationLanguages.filter((item) => item.locale !== removeTranslationLanguage);
    if (state.preferences.locale === removeTranslationLanguage) state.preferences.locale = "en-IN";
    persistGatewaySettings();
    persistProductState("preferences", state.preferences);
    state.gatewaySettingsSaved = true;
    state.userMessage = "Translation language removed from future reader options.";
    render();
  }
  if (action === "request-email-verification") {
    try {
      const payload = await apiRequest("/api/me/security/email-verification", { method: "POST", body: "{}" });
      state.securityMessage = payload.verificationUrl
        ? `Verification link created: ${payload.verificationUrl}`
        : "Verification email sent.";
      await loadSecuritySettings();
    } catch (error) {
      state.securityMessage = error.message;
    }
    render();
  }
  if (action === "setup-totp") {
    try {
      const payload = await apiRequest("/api/me/security/totp/setup", { method: "POST", body: "{}" });
      openAdminModal("totpEnable", { secret: payload.secret || "", code: "" });
      state.securityMessage = "Add the secret to your authenticator app, then enter the 6-digit code.";
    } catch (error) {
      state.securityMessage = error.message;
      render();
    }
  }
  if (action === "disable-totp") {
    if (window.confirm("Disable two-factor authentication for this account?")) {
      try {
        await apiRequest("/api/me/security/totp", { method: "DELETE" });
        await loadSecuritySettings();
        state.securityMessage = "Two-factor authentication disabled.";
      } catch (error) {
        state.securityMessage = error.message;
      }
      render();
    }
  }
  if (action === "save-tip-settings") {
    persistProductState("creator-tools", state.creatorTools);
    state.calendarMessage = "Tip settings and payout commission saved.";
    render();
  }
  if (action === "export-analytics") {
    const headers = ["story", "slug", "event_type", "count", "average_value"];
    const storyTitle = Object.fromEntries(state.stories.map((story) => [story.slug, story.title]));
    const rows = state.adminAnalytics.storyCounts.map((item) => [
      storyTitle[item.story_slug] || item.story_slug,
      item.story_slug,
      item.event_type,
      item.count,
      item.average_value,
    ]);
    const escapeCsv = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    link.download = `inkriver-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    state.calendarMessage = "Analytics CSV exported from stored engagement records.";
    render();
  }
  if (action === "download-data") {
    try {
      const exportData = await apiRequest("/api/me/export");
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" }));
      link.download = "inkriver-data-export.json";
      link.click();
      URL.revokeObjectURL(link.href);
      state.privacyMessage = "Your complete server data export has been prepared.";
      state.userMessage = "Your account data download is ready.";
    } catch (error) {
      state.privacyMessage = error.message;
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "request-account-deletion") {
    const confirmed = window.confirm("Request deletion of your profile and account? You will have a 30-day recovery period before deletion is completed.");
    if (!confirmed) return;
    try {
      const payload = await apiRequest("/api/me/deletion-request", { method: "POST", body: "{}" });
      state.deletionRequest = { status: payload.status, requestedAt: payload.requestedAt, scheduledFor: payload.scheduledFor };
      const message = `Deletion requested. Scheduled for ${new Date(payload.scheduledFor).toLocaleDateString()} after identity verification.`;
      state.privacyMessage = message;
      state.userMessage = message;
    } catch (error) {
      state.privacyMessage = error.message;
      state.userMessage = error.message;
    }
    render();
  }
  if (action === "cancel-account-deletion") {
    if (!window.confirm("Cancel your account deletion request and keep your profile active?")) return;
    try {
      state.profileSaving = true;
      render();
      await apiRequest("/api/me/deletion-request", { method: "DELETE" });
      state.deletionRequest = null;
      state.userMessage = "Account deletion cancelled. Your profile will remain active.";
      state.privacyMessage = state.userMessage;
    } catch (error) {
      state.userMessage = error.message;
      state.privacyMessage = error.message;
    }
    state.profileSaving = false;
    render();
  }
  if (action === "verify-backup") {
    try {
      const payload = await apiRequest("/api/admin/security/backups/verify", { method: "POST", body: "{}" });
      state.securityMessage = `Backup ${payload.status}. ${Number(payload.details?.sizeBytes || 0).toLocaleString("en-IN")} bytes verified.`;
    } catch (error) {
      state.securityMessage = error.message;
    }
    render();
  }
  if (action === "enable-passkey") {
    try {
      if (!window.PublicKeyCredential || !navigator.credentials?.create) {
        throw new Error("This browser does not support passkey registration.");
      }
      const options = await apiRequest("/api/me/security/passkeys/challenge", { method: "POST", body: "{}" });
      const credential = await navigator.credentials.create({
        publicKey: {
          challenge: urlBase64ToUint8Array(options.challenge),
          rp: options.rp?.id && options.rp.id !== "localhost" ? options.rp : { name: options.rp?.name || siteName() },
          user: {
            id: urlBase64ToUint8Array(options.user.idEncoded),
            name: options.user.name,
            displayName: options.user.displayName,
          },
          pubKeyCredParams: [{ type: "public-key", alg: -7 }],
          authenticatorSelection: { userVerification: "preferred", residentKey: "preferred" },
          timeout: 60000,
          attestation: "none",
        },
      });
      await apiRequest("/api/me/security/passkeys", {
        method: "POST",
        body: JSON.stringify({
          credentialId: credential.id,
          rawId: arrayBufferToBase64Url(credential.rawId),
          clientDataJSON: arrayBufferToBase64Url(credential.response.clientDataJSON),
          attestationObject: arrayBufferToBase64Url(credential.response.attestationObject),
          transports: typeof credential.response.getTransports === "function" ? credential.response.getTransports() : [],
        }),
      });
      await loadSecuritySettings();
      state.securityMessage = "Passkey added to this account.";
    } catch (error) {
      state.securityMessage = error.message;
    }
    render();
  }
  if (action === "signout-other-sessions") {
    try {
      const payload = await apiRequest("/api/me/sessions/others", { method: "DELETE" });
      await loadSecuritySessions();
      state.securityMessage = `${payload.revoked} other session${payload.revoked === 1 ? "" : "s"} revoked.`;
    } catch (error) {
      state.securityMessage = error.message;
    }
    render();
  }
  if (action === "new-ticket") {
    if (!state.user) {
      state.loginOpen = true;
      state.loginMessage = "Sign in before creating a support request.";
    } else {
      state.supportCreating = true;
      state.supportSelectedTicketId = "";
      state.supportTicketDetail = null;
      state.supportMessage = "";
    }
    render();
  }
  if (action === "cancel-support-ticket") {
    state.supportCreating = false;
    state.supportTicketForm = { subject: "", category: "Account", priority: "Normal", details: "" };
    render();
  }
  if (action === "submit-support-ticket") {
    try {
      await submitSupportTicket();
    } catch (error) {
      state.supportMessage = error.message;
    }
    render();
  }
  if (action === "submit-support-reply") {
    try {
      await submitSupportReply();
    } catch (error) {
      state.supportMessage = error.message;
    }
    render();
  }
  if (action === "update-support-ticket") {
    try {
      await updateSupportTicketStatus();
    } catch (error) {
      state.supportMessage = error.message;
    }
    render();
  }
  if (action === "toggle-speech") {
    if (!hasPlanFeature("experience.audio_listening")) return requestPlanFeatureUpgrade("Listen to stories");
    const story = state.stories.find((item) => state.path.includes(`/stories/${item.slug}`));
    if (window.speechSynthesis?.speaking) {
      window.speechSynthesis.cancel();
      state.speechActive = false;
    } else if (story && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(`${story.title}. ${story.dek}. ${story.body.join(" ")}`);
      utterance.rate = state.preferences.speechRate;
      utterance.onend = () => { state.speechActive = false; render(); };
      window.speechSynthesis.speak(utterance);
      state.speechActive = true;
    }
    render();
  }
  if (action === "clear-history") {
    state.readingHistory = [];
    persistReadingHistory();
    render();
  }
  if (action === "clear-search-filters") {
    state.searchFilters = { topic: "all", author: "all", access: "all", maxMinutes: "all", sort: "relevance" };
    state.serverSearchResults = [];
    state.serverSearchKey = "";
    runServerSearch(false);
    render();
  }
  if (action === "cancel-comment") {
    state.commentDraft = "";
    state.commentReplyTo = "";
    state.commentEditId = "";
    render();
  }
  if (action === "refresh-rates") {
    fetchCurrencyRates();
  }
  if (action === "apply-discount") {
    if (!state.checkoutPlan) return;
    try {
      const amount = Math.round(convertedAmount(state.checkoutPlan.price) * 100);
      const payload = await apiRequest("/api/discounts/validate", {
        method: "POST",
        body: JSON.stringify({ code: state.checkoutDiscountCode, planId: state.checkoutPlan.id, amount }),
      });
      state.checkoutDiscount = payload.valid ? {
        code: payload.discount.code,
        discountAmount: payload.discountAmount,
        finalAmount: payload.finalAmount,
      } : null;
      state.paymentMessage = payload.valid ? "Discount applied to checkout." : "No discount applied.";
    } catch (error) {
      state.checkoutDiscount = null;
      state.paymentMessage = error.message;
    }
    render();
  }
  if (action === "save-gateway-settings") {
    persistGatewaySettings();
    state.gatewaySettingsSaved = true;
    render();
  }
  if (action === "save-plan") {
    savePlanFromForm();
  }
  if (action === "new-plan") {
    state.editingPlanId = "";
    state.planForm = emptyPlanForm();
    state.planFeatureSearch = "";
    state.planMessage = "";
    setRoute("/admin/pricing/new");
  }
  if (action === "reset-plan-form") {
    state.editingPlanId = "";
    state.planForm = emptyPlanForm();
    state.planMessage = "Form cleared.";
    render();
  }
  if (action === "save-blog-published") {
    saveBlogFromForm("published");
  }
  if (action === "save-blog-review") {
    saveBlogFromForm("review");
  }
  if (action === "save-blog-approved") {
    saveBlogFromForm("approved");
  }
  if (action === "save-blog-draft") {
    saveBlogFromForm("draft");
  }
  if (action === "reset-blog-form") {
    state.editingBlogId = "";
    state.blogForm = emptyBlogForm();
    state.blogMessage = "Blog form cleared.";
    render();
  }
  if (action === "clear-admin-blog-search") {
    state.adminBlogQuery = "";
    state.adminBlogStatus = "all";
    state.adminBlogPage = 1;
    render();
  }
  if (action === "remove-blog-image") {
    state.blogForm.imageUrl = "";
    state.blogMessage = "Image removed from the blog form.";
    render();
  }
  if (action === "save-category") {
    saveCategoryFromForm();
  }
  if (action === "reset-category-form") {
    state.editingCategoryId = "";
    state.categoryForm = emptyCategoryForm();
    state.categoryMessage = "Category form cleared.";
    render();
  }
  if (action === "save-site-seo") {
    persistSiteSeo();
    state.siteSeoMessage = "Site SEO settings saved.";
    render();
  }
  if (action === "close-checkout") {
    state.checkoutPlan = null;
    render();
  }
});

window.addEventListener("popstate", () => {
  finalizeArticleSession();
  const nextPath = window.location.pathname;
  const checkoutRoute = nextPath.startsWith("/checkout/");
  if ((nextPath === "/security" || nextPath === "/support" || checkoutRoute) && !state.user) {
    state.authReturnTo = nextPath;
    sessionStorage.setItem("nitross-auth-return", nextPath);
    state.authMode = "login";
    state.authStep = "credentials";
    state.loginOpen = false;
    state.loginMessage = checkoutRoute
      ? "Sign in or create an account first. We’ll bring you back to secure checkout with your selected plan."
      : nextPath === "/security"
        ? "Sign in to manage your account security."
        : "Sign in to contact support or track a request.";
    window.history.replaceState({}, "", "/login");
    state.path = "/login";
  } else if (nextPath === "/support" && state.user) {
    state.dashboardSection = "support";
    window.history.replaceState({}, "", "/dashboard");
    state.path = "/dashboard";
  } else if ((nextPath.startsWith("/dashboard") || nextPath === "/me" || nextPath === "/notifications") && !state.user) {
    window.history.replaceState({}, "", "/");
    state.path = "/";
    state.loginOpen = true;
    state.loginMessage = "Sign in to continue.";
  } else if (nextPath.startsWith("/admin") && state.user?.role !== "admin" && !(nextPath.startsWith("/admin/business-network") && state.user?.role === "moderator")) {
    window.history.replaceState({}, "", state.user ? "/dashboard" : "/");
    state.path = state.user ? "/dashboard" : "/";
  } else {
    state.path = nextPath;
  }
  render();
  if (state.path.startsWith("/business-network")) loadBusinessNetwork();
  if (state.path.startsWith("/companies/") || state.path.startsWith("/founders/")) loadBusinessProfileRoute();
  if (state.path.startsWith("/admin/business-network")) loadBusinessAdmin();
  loadRouteData(state.path).catch((error) => {
    state.userMessage = `Route data could not be loaded: ${error.message}`;
    render();
  });
});

window.addEventListener("scroll", trackArticleDepth, { passive: true });
window.addEventListener("beforeunload", finalizeArticleSession);
window.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (state.mobileOpen) {
    state.mobileOpen = false;
    render();
    return;
  }
  if (!state.preferences.focusMode || !state.path.startsWith("/stories/")) return;
  state.preferences.focusMode = false;
  persistProductState("preferences", state.preferences);
  render();
});

async function bootstrapApp() {
  persistCurrentUser();
  try {
    const payload = await apiRequest(`/api/auth/session?fresh=${Date.now()}`);
    if (payload.user) applyAuthenticatedUser(payload.user, false);
  } catch {
    state.user = null;
    state.role = "reader";
  }
  let criticalRouteLoaded = false;
  let criticalRoutePromise = Promise.resolve();
  if (state.path === "/business-network") {
    criticalRouteLoaded = true;
    criticalRoutePromise = loadBusinessNetwork();
  } else if (state.path.startsWith("/companies/") || state.path.startsWith("/founders/")) {
    criticalRouteLoaded = true;
    criticalRoutePromise = loadBusinessProfileRoute();
  } else if (state.path.startsWith("/admin/business-network")) {
    criticalRouteLoaded = true;
    criticalRoutePromise = loadBusinessAdmin();
  }
  try {
    await hydratePlatformState();
    await Promise.all([loadRecommendationFeed(), loadRouteData(state.path), criticalRoutePromise]);
  } catch (error) {
    state.userMessage = `Platform data could not be synchronized: ${error.message}`;
  }
  if (state.path === "/write") {
    state.blogForm = emptyBlogForm();
    state.blogForm.author = state.user?.name || "";
    state.blogForm.role = "Writer";
    state.blogForm.publication = siteName();
  }
  state.sessionReady = true;
  const checkoutRoute = state.path.startsWith("/checkout/");
  const accountOnlyRoute = state.path === "/security" || state.path === "/support" || checkoutRoute;
  const protectedUserRoute = state.path.startsWith("/dashboard") || state.path === "/me" || state.path === "/notifications" || accountOnlyRoute;
  const protectedAdminRoute = state.path.startsWith("/admin");
  if (protectedUserRoute && !state.user) {
    if (accountOnlyRoute) {
      state.authReturnTo = state.path;
      sessionStorage.setItem("nitross-auth-return", state.path);
      state.loginMessage = checkoutRoute
        ? "Sign in or create an account first. We’ll bring you back to secure checkout with your selected plan."
        : state.path === "/security"
          ? "Sign in to manage your account security."
          : "Sign in to contact support or track a request.";
      state.authMode = "login";
      state.authStep = "credentials";
      state.loginOpen = false;
      window.history.replaceState({}, "", "/login");
      state.path = "/login";
    } else {
      window.history.replaceState({}, "", "/");
      state.path = "/";
      state.loginOpen = true;
      state.loginMessage = "Sign in to continue.";
    }
  } else if (protectedAdminRoute && state.user?.role !== "admin" && !(state.path.startsWith("/admin/business-network") && state.user?.role === "moderator")) {
    const fallback = state.user ? "/dashboard" : "/";
    window.history.replaceState({}, "", fallback);
    state.path = fallback;
    state.loginOpen = !state.user;
    state.loginMessage = "Administrator access is required.";
  }
  if (state.path === "/support" && state.user) {
    state.dashboardSection = "support";
    state.path = "/dashboard";
    window.history.replaceState({}, "", "/dashboard");
  }
  if (state.user && state.pendingBusinessListing) {
    state.pendingBusinessListing = false;
    sessionStorage.removeItem("inkriver-business-listing-intent");
    state.onboardingOpen = false;
    state.dashboardSection = "business";
    state.businessEditorType = "";
    state.path = "/dashboard";
    window.history.replaceState({}, "", "/dashboard");
  }
  if (state.user && sessionStorage.getItem("inkriver-resource-return")) {
    const returnTo = sessionStorage.getItem("inkriver-resource-return");
    sessionStorage.removeItem("inkriver-resource-return");
    state.onboardingOpen = false;
    state.path = returnTo;
    window.history.replaceState({}, "", returnTo);
  }
  if (new URLSearchParams(window.location.search).get("login") === "required" && !state.user) {
    state.loginOpen = true;
    state.loginMessage = "Sign in to continue.";
    window.history.replaceState({}, "", "/");
  }
  if (state.resetToken) {
    state.loginOpen = true;
    state.loginMessage = "";
  }
  render();
  if (!criticalRouteLoaded && state.path.startsWith("/business-network")) loadBusinessNetwork();
  if (!criticalRouteLoaded && (state.path.startsWith("/companies/") || state.path.startsWith("/founders/"))) loadBusinessProfileRoute();
  if (!criticalRouteLoaded && state.path.startsWith("/admin/business-network")) loadBusinessAdmin();
  if (state.path.startsWith("/dashboard") && state.dashboardSection === "business") loadMyBusinessProfiles();
  fetchCurrencyRates();
}

bootstrapApp();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}
