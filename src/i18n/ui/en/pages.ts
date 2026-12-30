// src/i18n/ui/en/pages.ts - dictionnaire anglais, tranche "pages" : la copie propre a chaque page du site.
//
// Une page est un assemblage de sections, jamais un endroit ou l'on ecrit des
// phrases : les titres de hero, les descriptions meta et les libelles de
// formulaire vivent ici, et les composants n'affichent que ce qu'on leur passe.
//
// Can I Afford Japan? est le blog de voyage honnete de la famille Clarkson :
// des billets photo a l'appui sur ce que coute vraiment un voyage au Japon.
// Le registre est celui d'une famille qui montre ses recus, pas celui d'une
// page commerciale. Concret, chiffre quand c'est possible.

export const enPages = {
  // --- Accueil -------------------------------------------------------------
  home: {
    metaTitle: "Can I Afford Japan? - prices for an affordable Japan trip",
    metaDescription:
      "Honest, well-researched posts on what things cost in Japan: temples, food, transit, hotels, activities, and day trips, from the Clarkson family's trips and genuine research in between. Pricing, never invented.",
    eyebrow: "Can I Afford Japan?",
    heroTitle: "Japan prices from a family of five",
    heroAccent: "",
    heroLede:
      "{n} posts on hotels, food, trains, theme parks, and day trips, priced from our trips and current booking sites.",
    heroSearchLabel: "Search {n} posts",
    heroSearchPlaceholder: "Try Disney, ramen, trains",
    heroSearchButton: "Search",
    heroPopularLabel: "Top topics",
    heroAllPosts: "All posts",
    heroPrimary: "Start reading",
    heroSecondary: "About us",
    heroRecent: "Latest posts",
    featuredEyebrow: "Before you book",
    latestTitle: "Latest from our trips",
    latestAccent: "",
    latestLede: "",
    latestCta: "View all {n} posts",
    topicsTitle: "What we keep coming back to",
    topicsAccent: "coming back",
    topicsLede: "Tokyo, budget food, free attractions, transit, and day trips.",
    topicsCta: "See all topics",
    authorsTitle: "Who writes here",
    authorsAccent: "writes",
    authorsLede: "One family, five people, more trips to Japan than we can count.",
    authorsCta: "Meet the family",
    aboutTitle: "About the family",
    aboutAccent: "family",
    aboutLede:
      "Adam, Lindsay, and their three kids, Lily, Cora, and Harper. We travel to Japan a lot, and we're always looking for ways to save money on it.",
    aboutCta: "About us",
    bookPromoEyebrow: "Our guidebook",
    bookPromoTitle: "We wrote the Tokyo guide we wish we'd had",
    bookPromoLede:
      "A One-Week Worldschool Guide to Affordable Family Travel: Tokyo. A real 7-day itinerary, our full $2,524.74 balance sheet, and how we turned the week into worldschooling for our three girls.",
    bookPromoCta: "See what's inside",
  },

  // --- A propos ------------------------------------------------------------
  about: {
    metaTitle: "About us",
    metaDescription:
      "Adam, Lindsay, and their three girls have been full-time travelers since 2022, and Japan is the country they keep coming back to.",
    eyebrow: "About",
    title: "We keep coming back to Japan",
    accent: "Japan",
    lede:
      "Adam, Lindsay, and their three girls, Lily, Cora, and Harper. Full-time travelers since 2022, and Japan is the one place they never seem to leave for long.",
    storyTitle: "The short version",
    storyAccent: "short",
    storyParagraphs: [
      "In May 2022, Adam and Lindsay sold their house in Indiana, packed five bags, and left with three kids aged 6, 5, and 2. It was supposed to be a one year trip. Four years and more than 33 countries later, they're still going, worldschooling the girls along the way.",
      "Japan wasn't the first stop, but it's the one that stuck. After a first trip in 2022 and a longer one in 2023, they kept coming back: months at a time in Osaka and Fukuoka, repeat trips to Tokyo, enough visits that Japan is now Cora and Harper's favorite country in the world.",
      "This site is the prices from those trips. What a temple costs (nothing). What dinner costs. What a discount code gets you. No guessing.",
    ],
    stats: [
      { value: "33+", label: "Countries visited" },
      { value: "2022", label: "Traveling full time since" },
      { value: "5", label: "Of us" },
    ],
    familyTitle: "Meet the family",
    familyAccent: "family",
    familyLede: "Five people, one shared passport stamp collection.",
    madeTitle: "How we make this site",
    made: [
      "Most of what we write about, we've done ourselves. The prices, photos and stories come from our trips. When a post covers something we haven't done yet, like a hotel we haven't stayed in, it's written from research and current prices, and it never says we were there.",
      "We use AI to help with research, topic ideas, building the site and writing the posts. The trips, the photos, the receipts and the family are ours.",
    ],
    nikoTitle: "Niko",
    niko: [
      "Meet Niko (にこ), our family mascot and curious little travel companion. Her name is a nod to nikoniko, the Japanese expression for smiling, which is usually how you'll find her when there's somewhere new to explore.",
      "With her blue backpack and coral suitcase, she's happiest discovering Japan one neighborhood at a time. She has a soft spot for quiet side streets, little local shops, and getting off the train somewhere she's never been. Her sense of direction could use some work, but she considers that part of the trip.",
    ],
    family: [
      {
        name: "Adam",
        role: "Filming, editing, and the tech side",
        bio: "Background in software engineering, traded it for full-time travel in May 2022. Handles the camera and the code editor in roughly equal measure.",
        favorite: "Favorite country: Italy",
      },
      {
        name: "Lindsay",
        role: "Trip planning",
        bio: "Plans every itinerary the family runs, and now does the same for other families as a certified travel advisor.",
        favorite: "Favorite country: Japan",
      },
      {
        name: "Lily",
        role: "The eldest",
        bio: "Keeps a running rank of every country they've visited and will try anything on the menu at least once.",
        favorite: "Favorite country: England",
      },
      {
        name: "Cora",
        role: "The middle",
        bio: "Shy until she isn't, and once she decides you're her people, you're her people for life.",
        favorite: "Favorite country: Japan",
      },
      {
        name: "Harper",
        role: "The youngest",
        bio: "Was two years old when the family left Indiana and has never known anything else.",
        favorite: "Favorite country: Japan",
      },
    ],
    contactTitle: "Say hello",
    contactLede: "A question about a post, a price that's changed, or a place we should cover next? We'd like to hear it.",
    contactCta: "Email us",
    followTitle: "Follow along",
  },

  // --- Contact -------------------------------------------------------------
  // Le formulaire est complet et non monte : le theme ne choisit pas de
  // prestataire d'envoi a la place de son utilisateur. La copie, elle, est prete.
  contact: {
    metaTitle: "Contact",
    metaDescription: "Email the Clarkson family about a post, a price that's changed, a correction, or a place in Japan you'd like covered.",
    eyebrow: "Contact",
    title: "Get in touch",
    accent: "touch",
    lede: "A question, a correction, or a Japan tip to share? We'd love to hear from you.",
    directTitle: "Drop us a line",
    directLede: "Write to us at",
    directCta: "Email Adam & Lindsay",
    topicsTitle: "Good reasons to write",
    topics: [
      "A price in a post has changed since we wrote it.",
      "Something's wrong: a fact, a link, an opening time.",
      "A place or a question you'd like us to cover next.",
    ],
    followTitle: "Follow along",
    followLede: "Our trips, as they happen, on the Adam and Linds channels.",
  },


  // --- Sujets --------------------------------------------------------------
  topics: {
    metaTitle: "Topics",
    /** The topics index <title> in search results; metaTitle stays the breadcrumb label. */
    seoTitle: "Japan Travel Costs by Topic",
    metaDescription:
      "Every subject covered on Can I Afford Japan?: cities, budget food, free attractions, transit, and day trips.",
    eyebrow: "Topics",
    title: "What we keep coming back to",
    accent: "coming back",
    lede: "Cities, budget food, free attractions, transit, and day trips.",
    /** {count} vient du nombre d'articles publies dans le sujet. */
    countLabel: "{count} posts",
    countOne: "1 post",
    readTopic: "Read this topic",
    allTopics: "All topics",
    emptyTitle: "Nothing here yet",
    emptyLede: "",
  },

  // --- Auteurs -------------------------------------------------------------
  authors: {
    metaTitle: "Authors",
    metaDescription:
      "The people behind Can I Afford Japan?: who they are, and everything they've published here.",
    eyebrow: "Authors",
    title: "Who writes here",
    accent: "writes",
    lede: "Adam and Lindsay run this blog. The trips are the whole family's.",
    roleLabel: "Role",
    linksLabel: "Elsewhere",
    postsBy: "{name}",
    readAll: "Read everything by {name}",
    countLabel: "{count} posts",
    countOne: "1 post",
    emptyTitle: "Nothing here yet",
    emptyLede: "",
  },

  // --- Recherche -----------------------------------------------------------
  // La recherche tourne dans le navigateur sur un index construit au build :
  // zero requete, zero service tiers, et le theme reste 100% statique.
  search: {
    metaTitle: "Search",
    metaDescription: "Search every post on Can I Afford Japan? for places, prices and ideas.",
    eyebrow: "Search",
    title: "What are you looking for?",
    accent: "",
    lede: "Find places, prices, and ideas for your Japan trip.",
    placeholder: "Try Disney, ramen, trains",
    label: "Search the blog",
    button: "Search",
    shortcut: "Press / to search",
    clear: "Clear search",
    /** Shown before the first keystroke. {count} is the index size. */
    prompt: "{count} posts to search.",
    resultsLabel: "Search results",
    countLabel: "{count} results",
    countOne: "1 result",
    inTopic: "in {topic}",
    noResultsTitle: "Nothing in this box.",
    noResultsQuery: "We couldn't find any posts for",
    noResultsLede: "Try a shorter search, or explore somewhere new below.",
    noResultsCta: "Browse all posts",
  },

  // --- 404 -----------------------------------------------------------------
  notFound: {
    metaTitle: "Page not found",
    metaDescription: "This page doesn't exist. Head back to the home page or search the site.",
    title: "Oops. Wrong platform.",
    lede: "Even the best trips take a wrong turn.",
    ledeLine2: "This page is missing, but your Japan trip is still on track.",
    homeCta: "Back to the home page",
    exploreCta: "Explore Japan",
    searchPlaceholder: "What were you looking for?",
    searchLabel: "Search the site",
    postsCta: "Or browse all posts",
    imageAlt: "A cartoon calico cat with a suitcase studies a map on a station platform under a 404 sign, Mount Fuji and a bullet train behind.",
  },

  // --- Le guide Tokyo (livre) ------------------------------------------------
  // Ajoute 2026-12-30 a la demande du proprietaire : une page dediee au
  // guide Tokyo qu'Adam et Lindsay ont ecrit eux-memes, avec un lien vers
  // sa fiche Amazon. Contenu tire directement du PDF fourni par le
  // proprietaire (introduction, sommaire, chapitre budget), jamais invente.
  book: {
    metaTitle: "Our Tokyo Worldschool Guidebook",
    metaDescription:
      "A One-Week Worldschool Guide to Affordable Family Travel: Tokyo, our own guidebook. A real day-by-day itinerary, a full cost breakdown, and how we turned the week into worldschooling.",
    eyebrow: "The book",
    title: "A One-Week Worldschool Guide to Affordable Family Travel: Tokyo",
    lede: "Our own guidebook, not a licensed one: a real 7-day Tokyo itinerary, the exact costs from our trip, and how we turned it into a worldschooling week for our three girls.",
    stats: [
      { value: "$2,524.74", label: "What our family of five spent, 7 days" },
      { value: "7", label: "Day-by-day itinerary" },
      { value: "147", label: "Pages" },
    ],
    ctaPrimary: "Get the book on Amazon",
    ctaNote: "Paperback and ebook, see Amazon for current price and format.",
    insideTitle: "What's inside",
    insideLede: "The same chapters we'd want handed to us before our first Tokyo trip.",
    inside: [
      "Need to Know: visas, money, connectivity, safety and etiquette, and transit, before you land",
      "Tokyo neighborhood guides: Shinjuku-Shibuya, Asakusa-Ueno, Sumida-Skytree, Odaiba, Akihabara, and more",
      "A full 7-day worldschool itinerary, hour by hour, with what we actually paid for each stop",
      "Our complete budget breakdown: a full balance sheet, category by category, down to the yen",
      "A worldschooling guide: what it is, what it isn't, and how we actually do it as a family",
      "Teachable Moments, Journal Prompts, and Did You Know boxes built into every day of the trip",
    ],
    quoteTitle: "Why we wrote it",
    quote:
      "This guide won't overwhelm you with endless lists of Tokyo attractions and restaurants, and that's by design. What we've created instead is something we wish we'd had before our first visit: a realistic plan for families to experience Tokyo through a worldschooling lens, without getting overwhelmed or breaking the bank.",
    quoteAttribution: "From the book's introduction",
    budgetTitle: "The numbers, from our own balance sheet",
    budgetLede: "Every category from our actual 7-day trip, the same honesty this whole site runs on.",
    budgetRows: [
      { label: "Accommodation", value: "$1,230.88", note: "49% of the total" },
      { label: "Food and drink", value: "$670.28", note: "27% of the total" },
      { label: "Transportation", value: "$217.25", note: "9%, not counting international flights" },
      { label: "Activities and attractions", value: "$140.67", note: "6%" },
      { label: "Shopping and souvenirs", value: "$149.59", note: "6%" },
      { label: "Miscellaneous", value: "$116.05", note: "5%" },
    ],
    budgetTotal: "$2,524.74 total, $315.59 a day, $63.12 per person per day",
    galleryTitle: "A look inside",
    galleryLede: "Real pages from the book: the itinerary tables, the journal prompts, the neighborhood guides.",
    closingTitle: "Planning your own Tokyo trip?",
    closingLede: "Everything in the guide is also the starting point for the posts on this site, if you'd rather read it a page at a time.",
    closingCta: "Browse the blog",
  },

  // --- Privacy, terms and affiliate links ----------------------------------
  // One short page at /legal/ (merged 2026-11-10 from the old legal notice,
  // privacy policy and terms; /privacy/ and /terms/ redirect here). Plain
  // English on purpose, the site owner's brief: clean, compliant, easy to
  // understand. Keep it true to what the site really does: if a tracking
  // script, form or newsletter is ever added or removed, update this page.
  legal: {
    eyebrow: "Legal",
    title: "Privacy, terms and affiliate links",
    description:
      "Nothing to sign up for, no data sold, and some affiliate links. What that means for you, in plain English.",
    /** {date} is formatted by formatDate() in the page's language. */
    lastUpdated: "Last updated {date}",
    toc: "On this page",
    backToTop: "Back to top",
    sections: [
      {
        title: "The short version",
        body: "There's nothing to sign up for here: no accounts, no newsletter, no forms. We don't collect your name or email address unless you email us yourself, and we never sell or share anything about you.",
      },
      {
        title: "What happens when you visit",
        body: "The site is hosted by Cloudflare, which keeps standard server logs (IP address, browser, the page you asked for) to deliver pages and block abuse, like any web host. If you switch between light and dark mode, that choice is saved in your browser and never sent to us.",
      },
      {
        title: "Affiliate links and cookies",
        body: [
          "Many posts link to places where you can book or buy things: Klook, GetYourGuide, Expedia, Hotels.com, Viator, Amazon, eSIM and SIM providers like Holafly and Airalo, travel insurers, and a few others. These are affiliate links. If you book or buy through one, we may earn a commission, at no extra cost to you. As an Amazon Associate we earn from qualifying purchases.",
          "So partners can credit us for a booking, our affiliate networks (Impact and Partnerize) run small tracking scripts on this site, and a partner may set a cookie when you click through or use a booking widget in a post. Once you're on their site, their privacy policy and terms apply, not ours.",
          "Commissions never decide what we write about or recommend.",
        ],
      },
      {
        title: "Using what you read here",
        body: "Prices, opening hours and rules in Japan change. We share everything in good faith as a starting point for your planning, so check the current price before you book.",
      },
      {
        title: "Our posts and photos",
        body: "The posts and photos on this site belong to us. Quoting a bit with a link back is always fine. Ask us first before republishing a whole post or using our photos.",
      },
      {
        title: "How we use AI",
        body: "We use AI to help with research, topic ideas, building the site and writing the posts. Most of what we cover comes from our trips, and a post about something we haven't done is written from research and never claims we were there.",
      },
      {
        title: "Who we are and how to reach us",
        body: "Can I Afford Japan? is a family blog run by Adam and Lindsay Clarkson. For a question, a correction, or anything about your privacy, email us from the contact page.",
      },
    ],
  },
} as const;
