/* ================================================================
   ADVERTOAST WEBSITE CONTENT: edit this file to update the site.
   ----------------------------------------------------------------
   • Change text between the "quotes". Keep the commas at line ends.
   • Prices are plain numbers (no $ or £ sign).
   • Offers: set  active: true  to show one; it hides itself after "ends".
   • Videos: add YouTube IDs (the part after youtu.be/ or /shorts/).
   • After saving on GitHub, the live site updates in about 1 minute.
   See "HOW TO UPDATE.md" for step-by-step help.
   ================================================================ */
window.CONTENT = {

  /* ---------- contact ---------- */
  contact: {
    email: "advertoast@gmail.com",     // ← your Advertoast email
    instagram: "advertoast",
    youtube: "Advertoast",
    whatsapp: "",                      // optional, e.g. "9198XXXXXXXX" (leave "" to hide)
    bookingUrl: "",                    // optional free Calendly / Cal.com link (leave "" to hide)
    replyTime: "Replies within 12 hours, Monday to Saturday."
  },

  /* ---------- top banner offers (only active + not expired ones show) ---------- */
  offers: [
    { active: true,  text: "🎁 Free 10-second sample video for your business. No card, no commitment.", button: "Claim yours", ends: "2026-12-31" },
    { active: false, text: "🎄 Holiday promo videos: order by Dec 10 for Christmas delivery.", button: "Book now", ends: "2026-12-10" },
    { active: false, text: "🚀 Launch offer: 20% off your first Promo Pro video with code TOAST20.", button: "Get it", ends: "2026-11-30" }
  ],

  /* ---------- hero ---------- */
  hero: {
    eyebrow: "Freshly Baked Marketing",
    title: "What do you need <em>built?</em>",
    text: "We make promo videos, Reels, Android apps, websites and WhatsApp booking agents for small businesses and startups in the US, UK and Europe. Tell us your idea tonight, and see a free sample by morning.",
    button: "Get a free sample",
    video: "media/intro-9x16.mp4"       // the phone in the hero plays this
  },

  /* ---------- who it's for (scrolling strip) ---------- */
  niches: ["Cafés", "Restaurants", "Med spas", "Dental clinics", "Gyms & studios", "Salons", "Real estate", "Shopify brands", "Apps & SaaS", "Startups"],

  /* ---------- ON / OFF SWITCHES (true = on, false = off) ---------- */
  switches: {
    payments: false,   // true = "Pay now" buttons appear on packages that have a pay: "https://…" link
    profile: false,    // true = shows the "About" section (edit it below)
    offers: true,      // top banner
    accepting: true    // false = "fully booked": buttons become "Join the waitlist"
  },

  profile: {
    name: "Nidhin",
    role: "Video editor, motion designer & builder · Advertoast",
    photo: "",         // e.g. "media/me.jpg" (leave "" to show initials)
    about: "7+ years of video editing. I run Advertoast as a remote studio: you send the brief in your evening, and work moves while you sleep.",
    facts: ["Based in India, serving the US, UK & Europe", "Replies within 12 hours, Monday to Saturday", "English"]
  },

  /* ---------- categories (on: false hides a category and its services) ---------- */
  categories: [
    { id: "video",    icon: "🎬", name: "Video",           on: true },
    { id: "web",      icon: "🌐", name: "Websites",        on: true },
    { id: "apps",     icon: "📲", name: "Android apps",    on: true },
    { id: "agents",   icon: "💬", name: "WhatsApp & AI",   on: true },
    { id: "monthly",  icon: "📅", name: "Monthly plans",   on: true },
    { id: "bundles",  icon: "🎁", name: "Bundles",         on: true }
  ],
  currencies: { USD: "$", GBP: "£", EUR: "€" },   // first one is the default

  /* ---------- services ----------
     hidden: true hides one service.  tags = extra words the search finds.
     Each package: p = [USD, GBP, EUR] · m = monthly fee on top · from: true = "starting from"
     per = "per month" etc. · d = delivery · pay = payment link (used only when switches.payments is true) */
  services: [
    { id: "reels", cat: "video", icon: "📱", title: "Reels, TikToks & Shorts", popular: true,
      text: "Your photos and clips turned into scroll-stopping vertical videos with motion text, music and your branding.",
      tags: "tiktok instagram youtube shorts social media vertical", video: "media/intro-9x16.mp4",
      packs: [
        { name: "Lite", p: [79,65,75], d: "3–5 business days", f: ["1 Reel, 10–15s","Made from your photos","Motion text + licensed music","1 revision"] },
        { name: "Basic",    p: [149,119,139], d: "3–5 business days", f: ["1 Reel, 15–20s","Made from your photos & clips","Motion text + licensed music","9:16 format","2 revisions"] },
        { name: "Standard", p: [349,279,329], d: "3–5 business days", f: ["3 Reels","Made from your photos & clips","Motion text + licensed music","9:16 format","2 revisions"] }
      ] },
    { id: "promo", cat: "video", icon: "🎬", title: "Promo video", popular: true,
      text: "A 30–45s ad for offers, launches and seasons.", tags: "advert ad commercial voiceover restaurant salon offer",
      packs: [
        { name: "Lite", p: [199,159,185], d: "3–5 business days", f: ["15–20s promo video","Music + captions","1 format","1 revision"] },
        { name: "Basic",    p: [349,279,329], d: "3–5 business days", f: ["30–45s promo video","Music + captions","1 format","2 revisions"] },
        { name: "Standard", p: [499,399,469], d: "3–5 business days", f: ["Everything in Basic","Natural voiceover","3 formats: 9:16, 1:1, 16:9"] },
        { name: "Premium",  p: [799,639,749], d: "3–5 business days", f: ["Everything in Standard","Script written for you","Custom motion graphics"] }
      ] },
    { id: "logo", cat: "video", icon: "🍞", title: "Logo animation",
      text: "An animated logo sting for your Reels, YouTube intro and website.", tags: "intro outro sting brand motion", video: "media/logo-9x16.mp4",
      packs: [
        { name: "Lite", p: [49,39,45], d: "3–5 business days", f: ["3-second simple logo animation","1 format","1 revision"] },
        { name: "Basic",    p: [99,79,89],    d: "3–5 business days", f: ["5-second logo animation","1 format","2 revisions"] },
        { name: "Standard", p: [179,139,169], d: "3–5 business days", f: ["Everything in Basic","Sound design"] },
        { name: "Premium",  p: [299,239,279], d: "3–5 business days", f: ["Everything in Standard","3 formats","Intro + outro versions"] }
      ] },
    { id: "launch", cat: "video", icon: "✨", title: "App & product launch video",
      text: "Clean UI-animation promos for apps, SaaS and products, the kind you see on Product Hunt and X.", tags: "saas startup product hunt explainer",
      packs: [
        { name: "Lite", p: [399,319,369], f: ["15–20s UI-animation video","Music","1 format","1 revision"] },
        { name: "Basic",    p: [699,549,649],   f: ["30–60s UI-animation video","Music & sound design","16:9 version","2 revisions"] },
        { name: "Standard", p: [999,799,929],   f: ["Everything in Basic","Script written for you","16:9 + 9:16 versions"] },
        { name: "Premium",  p: [1499,1199,1399], from: true, f: ["Custom length and style","Voiceover","Cut-downs for social"] }
      ] },
    { id: "website", cat: "web", icon: "🌐", title: "Business website", popular: true,
      text: "Fast, mobile-first websites with your own domain, contact forms and online booking where you need it.", tags: "landing page web design salon clinic booking gallery blog seo",
      packs: [
        { name: "Lite", p: [149,119,139], f: ["One-screen page with your links","Mobile-first design","WhatsApp or email button"] },
        { name: "Basic",    p: [299,239,279], f: ["1-page landing site","Mobile-first design","Contact form or WhatsApp button"] },
        { name: "Standard", p: [599,479,559], f: ["Up to 5 pages","Mobile-first design","Contact form"] },
        { name: "Premium",  p: [999,799,929], f: ["Everything in Standard","Online booking","Gallery + blog"] }
      ] },
    { id: "android", cat: "apps", icon: "📲", title: "Android business app",
      text: "Booking apps, client apps and business tools, published to your own Google Play account.", tags: "mobile app booking catalogue database login play store",
      packs: [
        { name: "Lite", p: [399,319,369], f: ["Simple info app, up to 3 screens","Published to your Google Play account (Google charges you a one-time $25)"] },
        { name: "Basic",    p: [799,639,749],     f: ["Catalogue / info app","Published to your Google Play account (Google charges you a one-time $25)","Store screenshots"] },
        { name: "Standard", p: [1999,1599,1859],  f: ["Login, bookings and database","Published to your Google Play account","Store screenshots"] },
        { name: "Premium",  p: [3999,3199,3719], from: true, f: ["Custom features","Scoped with you before we start"] }
      ] },
    { id: "whatsapp", cat: "agents", icon: "💬", title: "WhatsApp agent", popular: true,
      text: "A WhatsApp assistant that answers your customers, takes bookings and sends reminders.", tags: "chat bot automation booking reminder salon clinic ai",
      packs: [
        { name: "Lite", p: [199,159,185], m: [29,23,27], f: ["Menu-style auto replies","Runs on your own WhatsApp Business account","Meta message fees billed to you by Meta"] },
        { name: "Basic",    p: [399,319,369],    m: [49,39,46],   f: ["Answers common questions","Runs on your own WhatsApp Business account","Meta message fees billed to you by Meta"] },
        { name: "Standard", p: [799,639,749],    m: [99,79,92],   f: ["Everything in Basic","Takes bookings","Sends reminders"] },
        { name: "Premium",  p: [1299,1039,1209], m: [149,119,139], f: ["Everything in Standard","AI agent trained on your business","Hands over to you when needed"] }
      ] },
    { id: "chatbot", cat: "agents", icon: "🤖", title: "Website / Instagram chatbot",
      text: "A chatbot that answers common questions on your website or Instagram.", tags: "ai assistant dm faq",
      packs: [
        { name: "Lite", p: [149,119,139], f: ["Up to 10 FAQs","One channel: website or Instagram"] },
        { name: "Basic",    p: [299,239,279], f: ["Answers your FAQs","One channel: website or Instagram"] },
        { name: "Standard", p: [599,479,559], f: ["Everything in Basic","Collects leads","Hands over to you"] },
        { name: "Premium",  p: [999,799,929], from: true, f: ["Custom flows and integrations"] }
      ] },
    { id: "content", cat: "monthly", icon: "🗓️", title: "Monthly content", popular: true,
      text: "Fresh Reels every month, in a consistent brand style.", tags: "reels subscription social media retainer",
      packs: [
        { name: "Lite", p: [399,319,369], per: "per month", f: ["2 Reels every month","Consistent brand style","Cancel anytime"] }, { name: "Monthly", p: [749,599,699], per: "per month", f: ["4 Reels every month","Consistent brand style","Captions & hooks written for you","Cancel anytime"] } ] },
    { id: "web-care", cat: "monthly", icon: "🛠️", title: "Website care",
      text: "We keep your website healthy and up to date.", tags: "maintenance hosting seo updates",
      packs: [
        { name: "Basic",    p: [29,23,27], per: "per month", f: ["Hosting check","Small edits"] },
        { name: "Standard", p: [49,39,46], per: "per month", f: ["Everything in Basic","Monthly updates"] },
        { name: "Premium",  p: [99,79,92], per: "per month", f: ["Everything in Standard","SEO basics","Monthly report"] }
      ] },
    { id: "app-care", cat: "monthly", icon: "🔧", title: "App care",
      text: "Updates and fixes for your Android app.", tags: "maintenance android updates bugs",
      packs: [
        { name: "Basic",    p: [49,39,46],    per: "per month", f: ["Health check","Small fixes"] },
        { name: "Standard", p: [99,79,92],    per: "per month", f: ["Fixes + Android version updates"] },
        { name: "Premium",  p: [199,159,185], per: "per month", f: ["Fixes, updates and small new features"] }
      ] },
    { id: "salon", cat: "bundles", icon: "💇", title: "Salon / Spa Starter", popular: true,
      text: "Everything a salon needs to get booked online.", tags: "beauty spa barber booking bundle",
      packs: [ { name: "Bundle", p: [1199,959,1119], m: [99,79,92], f: ["Booking website","WhatsApp booking agent","1 promo Reel"] } ] },
    { id: "launch-kit", cat: "bundles", icon: "🚀", title: "Launch Kit",
      text: "Launch a product with a site and videos together.", tags: "startup bundle app website reels",
      packs: [ { name: "Bundle", p: [1499,1199,1399], f: ["Website","App launch video","4 Reels"] } ] },
    { id: "growth", cat: "monthly", icon: "📈", title: "Growth Monthly",
      text: "Content, website care and your WhatsApp agent in one monthly plan.", tags: "bundle retainer subscription",
      packs: [ { name: "Monthly", p: [899,719,839], per: "per month", f: ["4 Reels every month","Website care","WhatsApp agent hosting"] } ] }
  ],
  terms: "✅ 2 video revisions included (1 on Lite) · 50% upfront, 50% when you approve the preview · Card payment link or bank transfer (Wise) · Extras: additional format $29 · rush delivery +30%",

  /* ---------- work / portfolio ----------
     type: "youtube" → id: "VIDEO_ID"     (Shorts work too)
     type: "video"   → src: "media/file.mp4" (small files you upload to the site)
     type: "link"    → url: "https://www.instagram.com/reel/…" + image: "media/thumb.jpg"
     tag: "Client" or "Concept" (be honest: concept = made as a demo)          */
  work: [
    { type: "video", src: "media/intro-9x16.mp4", title: "Advertoast intro", tag: "Studio", format: "9x16" },
    { type: "video", src: "media/logo-9x16.mp4",  title: "Logo animation", tag: "Studio", format: "9x16" },
    { type: "link",  url: "https://www.instagram.com/reel/DXepCwhj7WA/", image: "", title: "Kensio Solar · promo Reel", tag: "Client", format: "9x16" },
    { type: "link",  url: "https://www.instagram.com/reel/DQKBfIekv3Q/", image: "", title: "Baleno Delta · car Reel", tag: "Client", format: "9x16" },
    { type: "youtube", id: "d7J0i4WLZd0", title: "Kenneth Sparks · client video", tag: "Client", format: "16x9" },
    { type: "youtube", id: "vXBm6Auk_hw", title: "Araashi Gaming · paid project", tag: "Client", format: "16x9" }
  ],

  /* ---------- process ---------- */
  steps: [
    { title: "Send the brief", text: "Logo, a few photos or clips, and what you're promoting. Email or DM is enough." },
    { title: "Draft by morning", text: "Thanks to the time difference, your first draft is waiting when you wake up." },
    { title: "Two revisions", text: "Change text, music or timing until it feels right." },
    { title: "Post everywhere", text: "Ready-to-post files for Instagram, TikTok, YouTube and your website." }
  ],

  /* ---------- reviews (add real ones as they come in) ---------- */
  reviews: [
    // { quote: "Fast, creative and easy to work with.", name: "Jane D.", business: "Example Café, Brooklyn" }
  ],

  /* ---------- FAQ ---------- */
  faq: [
    { q: "Where are you based?", a: "Advertoast is a remote studio based in India, working with clients in the US, UK and Europe. Everything happens over email or chat, and the time difference means your drafts arrive overnight." },
    { q: "Do I need to shoot anything?", a: "No. We can work from your existing photos, website or Instagram posts. If you have phone clips, even better." },
    { q: "Who owns the work?", a: "You do. Once the balance is paid, the final video, website or app is yours to use. Music is licensed for social media and web use." },
    { q: "How do I pay?", a: "50% upfront to start, 50% after you approve the watermarked preview. Pay by card with a secure payment link, or by bank transfer in USD, GBP or EUR via Wise." },
    { q: "What's the free sample?", a: "A 10-second video made from your public photos, or a one-screen website or WhatsApp demo, so you can see the style before paying anything. No card required." }
  ],

  /* ---------- footer ---------- */
  footer: {
    location: "Remote studio · Kozhikode, India · Serving the US, UK & Europe",
    privacy: "We only use business contact details that are publicly listed or that you send us, to talk about video projects. We never sell data. Reply \"stop\" to any email or write to us to be removed and have your details deleted."
  }
};
