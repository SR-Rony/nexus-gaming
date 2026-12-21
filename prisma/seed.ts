import { PrismaClient, ReleaseStatus } from '@prisma/client';

const prisma = new PrismaClient();

const cover = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?w=800&q=80&auto=format&fit=crop`;
const hero = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?w=1920&q=80&auto=format&fit=crop`;

const GENRES = [
  'Action RPG',
  'First-Person Shooter',
  'Open World',
  'Racing',
  'Strategy',
  'Survival Horror',
  'Fighting',
  'Platformer',
  'Simulation',
  'Battle Royale',
];

const PLATFORMS = ['PC', 'PlayStation 5', 'Xbox Series X|S', 'Nintendo Switch', 'Mobile'];

const NEWS_CATEGORIES = ['Announcements', 'Reviews', 'Updates', 'Esports', 'Industry'];
const VIDEO_CATEGORIES = ['Trailers', 'Gameplay', 'Developer Diaries', 'Cinematics'];

const GAMES = [
  {
    title: 'Voidbreaker: Ascension',
    excerpt: 'A cosmic-horror action RPG where every choice fractures reality.',
    description:
      'Voidbreaker: Ascension drops players into the collapsing star system of Erebon, where an ancient signal has begun rewriting the laws of physics. Combining fluid melee combat with reality-warping abilities, players carve their own path through branching questlines that respond to their moral choices. Build a loadout from salvaged void-tech, recruit a crew of fractured survivors, and decide whether humanity\'s last colony deserves to be saved.',
    developer: 'Ember Reach Studios',
    publisher: 'Meridian Interactive',
    status: ReleaseStatus.RELEASED,
    rating: 9.1,
    featured: true,
    trending: true,
    genres: ['Action RPG', 'Open World'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
  },
  {
    title: 'Ironclad Protocol',
    excerpt: 'Tactical mech warfare where every second of downtime costs you the war.',
    description:
      'Command a customizable war-mech across a fractured Earth in Ironclad Protocol, a tactical FPS built around resource scarcity and squad-based strategy. Weld new armor plating mid-mission, reroute power between weapons and shields on the fly, and coordinate with up to three squadmates to take down colossal siege units.',
    developer: 'Forgehammer Games',
    publisher: 'Atlas Publishing',
    status: ReleaseStatus.RELEASED,
    rating: 8.7,
    featured: true,
    trending: true,
    genres: ['First-Person Shooter', 'Strategy'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
  },
  {
    title: 'Driftline Circuit',
    excerpt: 'Underground street racing across a neon-soaked megacity.',
    description:
      'Driftline Circuit puts you behind the wheel of fully-modifiable street machines racing through the sprawling, rain-slicked megacity of New Kowloon. A dynamic day/night economy shifts race payouts, police pressure, and rival crew activity, making every run a calculated risk.',
    developer: 'Redline Collective',
    publisher: 'Atlas Publishing',
    status: ReleaseStatus.RELEASED,
    rating: 8.3,
    featured: false,
    trending: true,
    genres: ['Racing', 'Open World'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S', 'Nintendo Switch'],
  },
  {
    title: 'Hollow Choir',
    excerpt: 'A survival horror descent into a monastery that remembers your sins.',
    description:
      'Trapped in the flooded halls of Saint Ysolde\'s Monastery, players must ration every match, bullet, and breath in Hollow Choir. The monastery reconfigures itself around your actions, punishing greed and rewarding restraint with a shifting, psychological horror experience unlike any linear haunted house.',
    developer: 'Pale Lantern Studio',
    publisher: 'Meridian Interactive',
    status: ReleaseStatus.RELEASED,
    rating: 8.9,
    featured: true,
    trending: false,
    genres: ['Survival Horror'],
    platforms: ['PC', 'PlayStation 5'],
  },
  {
    title: 'Sundered Crown',
    excerpt: 'Grand strategy across a fractured empire of five warring houses.',
    description:
      'Sundered Crown is a deep grand-strategy title where players inherit a crumbling throne and must rebuild it through diplomacy, siege warfare, and court intrigue. Every decision ripples across a living world simulation of five rival houses, each with their own ambitions and long memories.',
    developer: 'Longview Tactics',
    publisher: 'Northgate Games',
    status: ReleaseStatus.RELEASED,
    rating: 8.5,
    featured: false,
    trending: false,
    genres: ['Strategy'],
    platforms: ['PC'],
  },
  {
    title: 'Nightfall Arena: Reborn',
    excerpt: 'The legendary fighting franchise returns with a rebuilt combat engine.',
    description:
      'Nightfall Arena: Reborn rebuilds the beloved fighting series from the ground up with a frame-perfect new combat engine, 24 launch characters, and a rollback netcode built for competitive play. A revamped story mode weaves each character\'s arc into a single interconnected tournament saga.',
    developer: 'Kinetic Forge',
    publisher: 'Northgate Games',
    status: ReleaseStatus.RELEASED,
    rating: 9.0,
    featured: true,
    trending: true,
    genres: ['Fighting'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S', 'Nintendo Switch'],
  },
  {
    title: 'Glasswing',
    excerpt: 'A hand-painted platformer about a moth carrying the last ember of light.',
    description:
      'Glasswing follows a small mechanical moth navigating a decaying world of clockwork forests and drowned cathedrals, carrying the last ember capable of restarting the sun. Precision platforming meets a hauntingly beautiful hand-painted art style and an adaptive orchestral score.',
    developer: 'Papercut Interactive',
    publisher: 'Meridian Interactive',
    status: ReleaseStatus.RELEASED,
    rating: 9.3,
    featured: true,
    trending: false,
    genres: ['Platformer'],
    platforms: ['PC', 'Nintendo Switch', 'Mobile'],
  },
  {
    title: 'Harborline',
    excerpt: 'Build and manage a living coastal city, one tide at a time.',
    description:
      'Harborline is a deep city-builder and simulation game centered on managing a coastal settlement against rising tides, seasonal storms, and shifting trade routes. Balance zoning, sustainability, and citizen happiness as your harbor town grows into a maritime superpower.',
    developer: 'Tidewater Studio',
    publisher: 'Northgate Games',
    status: ReleaseStatus.RELEASED,
    rating: 8.2,
    featured: false,
    trending: false,
    genres: ['Simulation'],
    platforms: ['PC'],
  },
  {
    title: 'Last Signal',
    excerpt: '100 survivors. One shrinking safe zone. No second chances.',
    description:
      'Last Signal drops 100 players onto a storm-wracked archipelago where the safe zone doesn\'t just shrink — it floods. Master a growing arsenal of scavenged and craftable weapons while adapting to a map that changes every match.',
    developer: 'Redline Collective',
    publisher: 'Atlas Publishing',
    status: ReleaseStatus.RELEASED,
    rating: 8.0,
    featured: false,
    trending: true,
    genres: ['Battle Royale'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
  },
  {
    title: 'Voidbreaker: Ascension — Wraithbound',
    excerpt: 'The first major expansion adds a new region, class, and ending.',
    description:
      'Wraithbound expands Voidbreaker: Ascension with the frozen ruins of the Kesh Reliquary, a new Wraith-touched character class, and an alternate ending that reframes the entire base campaign\'s central mystery.',
    developer: 'Ember Reach Studios',
    publisher: 'Meridian Interactive',
    status: ReleaseStatus.RELEASED,
    rating: 8.8,
    featured: false,
    trending: false,
    genres: ['Action RPG'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
  },
  {
    title: 'Ashfall Horizon',
    excerpt: 'A sprawling open-world survival epic set after a supervolcanic winter.',
    description:
      'Ashfall Horizon casts players as a caravan leader guiding survivors across an ash-choked continent in the years following a supervolcanic eruption. Scavenge, farm under artificial light, and defend your caravan against raiders and mutated wildlife in a persistent, weather-driven world.',
    developer: 'Forgehammer Games',
    publisher: 'Atlas Publishing',
    status: ReleaseStatus.UPCOMING,
    rating: 0,
    featured: true,
    trending: true,
    genres: ['Survival Horror', 'Open World'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S'],
  },
  {
    title: 'Chrono Vale',
    excerpt: 'A time-looping open world where every NPC remembers every loop.',
    description:
      'Chrono Vale traps players in a single day repeating across a living valley town — except every villager remembers every version of every loop. Piece together a decades-spanning mystery by manipulating time itself, one relationship at a time.',
    developer: 'Longview Tactics',
    publisher: 'Northgate Games',
    status: ReleaseStatus.UPCOMING,
    rating: 0,
    featured: true,
    trending: false,
    genres: ['Open World', 'Action RPG'],
    platforms: ['PC', 'PlayStation 5'],
  },
  {
    title: 'Steelhaven Tactics',
    excerpt: 'Turn-based squad tactics inside a rebellion against an AI regime.',
    description:
      'Steelhaven Tactics is a turn-based tactics title set in a city governed by a rogue AI. Recruit and permadeath-manage a rebel squad, hack security systems mid-mission, and make irreversible choices that shape which districts remain free.',
    developer: 'Kinetic Forge',
    publisher: 'Northgate Games',
    status: ReleaseStatus.EARLY_ACCESS,
    rating: 7.9,
    featured: false,
    trending: false,
    genres: ['Strategy'],
    platforms: ['PC'],
  },
  {
    title: 'Wraithtrack',
    excerpt: 'Anti-gravity racing through the wreckage of a dead space elevator.',
    description:
      'Wraithtrack reimagines anti-gravity racing with tracks built from the collapsed remains of a orbital space elevator. Twelve pilots, weaponized boost systems, and a physics engine that rewards mastering every twist of debris-strewn track.',
    developer: 'Redline Collective',
    publisher: 'Atlas Publishing',
    status: ReleaseStatus.RELEASED,
    rating: 8.6,
    featured: false,
    trending: false,
    genres: ['Racing'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S', 'Nintendo Switch'],
  },
  {
    title: 'Orchard of Bone',
    excerpt: 'A folk-horror survival game set in a cursed harvest village.',
    description:
      'Orchard of Bone is a slow-burn folk-horror survival game set in a village bound by an ancient harvest pact. Tend crops by day and barricade against what the orchard sends by night, uncovering the ritual that could break the curse — or feed it.',
    developer: 'Pale Lantern Studio',
    publisher: 'Meridian Interactive',
    status: ReleaseStatus.UPCOMING,
    rating: 0,
    featured: false,
    trending: true,
    genres: ['Survival Horror', 'Simulation'],
    platforms: ['PC', 'PlayStation 5'],
  },
  {
    title: 'Nightfall Arena: Reborn — Season One',
    excerpt: 'Four new fighters and a ranked overhaul arrive for competitive season one.',
    description:
      'Season One brings four new fighters, a rebalanced ranked ladder, and a new stage set inside a collapsing coliseum to Nightfall Arena: Reborn, alongside the game\'s first official esports circuit.',
    developer: 'Kinetic Forge',
    publisher: 'Northgate Games',
    status: ReleaseStatus.RELEASED,
    rating: 8.9,
    featured: false,
    trending: true,
    genres: ['Fighting'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X|S', 'Nintendo Switch'],
  },
  {
    title: 'Cinderfall Express',
    excerpt: 'Pilot an armored train across a war-torn continent, station by station.',
    description:
      'Cinderfall Express casts players as the engineer and commander of an armored supply train, managing crew, cargo, and combat as they push through contested territory to relieve besieged frontier towns, one perilous station at a time.',
    developer: 'Forgehammer Games',
    publisher: 'Atlas Publishing',
    status: ReleaseStatus.RELEASED,
    rating: 8.1,
    featured: false,
    trending: false,
    genres: ['Strategy', 'Simulation'],
    platforms: ['PC'],
  },
  {
    title: 'Petal & Static',
    excerpt: 'A cozy platformer about a robot gardener rebuilding a dead greenhouse world.',
    description:
      'Petal & Static follows a small gardening robot slowly reviving an abandoned greenhouse space station, solving gentle physics puzzles and cultivating impossible flora across a beautifully lit, low-stakes platforming adventure.',
    developer: 'Papercut Interactive',
    publisher: 'Meridian Interactive',
    status: ReleaseStatus.RELEASED,
    rating: 9.0,
    featured: false,
    trending: false,
    genres: ['Platformer', 'Simulation'],
    platforms: ['PC', 'Nintendo Switch', 'Mobile'],
  },
];

const NEWS = [
  {
    title: 'Voidbreaker: Ascension Wins Studio of the Year at the Meridian Awards',
    category: 'Announcements',
    excerpt: 'Ember Reach Studios takes home the night\'s top honor for its cosmic-horror RPG.',
    content:
      'Ember Reach Studios capped off a milestone year with Studio of the Year honors for Voidbreaker: Ascension at last night\'s Meridian Awards. The win caps eighteen months of post-launch support that saw the game\'s player base triple following the Wraithbound expansion. Studio director Naomi Castell credited the win to the team\'s willingness to rebuild core systems mid-development rather than ship a compromised vision.',
  },
  {
    title: 'Ashfall Horizon Delayed to Spring, Forgehammer Games Confirms',
    category: 'Announcements',
    excerpt: 'The studio says the extra months will go toward refining the caravan AI systems.',
    content:
      'Forgehammer Games confirmed today that Ashfall Horizon has been pushed from its original winter window to next spring. In a statement, the studio said the delay is focused entirely on the caravan companion AI, which internal testing showed was breaking immersion during extended survival runs. No other systems are affected by the change.',
  },
  {
    title: 'Ironclad Protocol Review: Precision Warfare That Demands Patience',
    category: 'Reviews',
    excerpt: 'Forgehammer\'s mech shooter rewards careful players and punishes rushing in equal measure.',
    content:
      'Ironclad Protocol is not interested in making tactical mech combat easy, and that\'s precisely its appeal. Every engagement is a puzzle of power routing and armor management, and the squad-based mission design forces genuine coordination rather than lone-wolf heroics. The campaign runs long, occasionally too long, but the moment-to-moment combat rarely loses its edge.',
  },
  {
    title: 'Hollow Choir\'s Reactive Monastery Explained by Pale Lantern Studio',
    category: 'Industry',
    excerpt: 'Lead designer breaks down the procedural horror system behind the game\'s shifting halls.',
    content:
      'In a new developer deep-dive, Pale Lantern Studio\'s lead designer walked through the "Memory Engine" powering Hollow Choir\'s ever-changing monastery. Rather than scripting fixed scares, the system tracks dozens of player behaviors — how much light is used, how many enemies are avoided versus fought — and reassembles corridors and encounters to specifically target the player\'s demonstrated comfort zone.',
  },
  {
    title: 'Nightfall Arena: Reborn Esports Circuit Announced with $2M Prize Pool',
    category: 'Esports',
    excerpt: 'Kinetic Forge partners with three regional leagues for the game\'s first competitive season.',
    content:
      'Kinetic Forge unveiled the Nightfall Arena: Reborn Championship Circuit today, a season-long competitive structure spanning three regional leagues and culminating in a world championship carrying a combined $2 million prize pool. The circuit launches alongside the game\'s Season One update.',
  },
  {
    title: 'Glasswing Passes One Million Copies Sold',
    category: 'Industry',
    excerpt: 'Papercut Interactive\'s hand-painted platformer becomes the studio\'s best-selling title.',
    content:
      'Papercut Interactive announced that Glasswing has crossed one million copies sold across all platforms, making it the small studio\'s best-selling release to date. The team credited strong word-of-mouth and a series of free content updates for the milestone, including a recently added New Game Plus mode.',
  },
  {
    title: 'Driftline Circuit Patch 2.3 Overhauls Police Pursuit AI',
    category: 'Updates',
    excerpt: 'Redline Collective\'s latest update makes rival crews and cops react more dynamically to player reputation.',
    content:
      'Patch 2.3 for Driftline Circuit introduces a reworked reputation system where police response and rival crew aggression scale independently based on separate player behavior tracks. The update also adds twelve new vehicle liveries and fixes several collision issues around the harbor district.',
  },
  {
    title: 'Sundered Crown\'s Next DLC Focuses on the Fifth House\'s Origins',
    category: 'Announcements',
    excerpt: 'Longview Tactics teases a prequel campaign exploring House Vantry\'s rise to power.',
    content:
      'Longview Tactics revealed the next expansion for Sundered Crown will be a prequel campaign centered on House Vantry, the game\'s most secretive faction. The DLC promises new diplomatic mechanics themed around espionage and blackmail, expanding the grand strategy title\'s already deep court-intrigue systems.',
  },
  {
    title: 'Last Signal Introduces Ranked Solos Ahead of Season 4',
    category: 'Updates',
    excerpt: 'A dedicated ranked ladder arrives for solo players for the first time.',
    content:
      'Redline Collective\'s battle royale Last Signal is adding a dedicated ranked ladder for solo queue ahead of its fourth season, responding to years of community requests. The new mode uses a modified shrinking-flood zone tuned specifically for one-versus-one endgame scenarios.',
  },
  {
    title: 'Chrono Vale Gameplay Deep-Dive Shows Off the Memory Web System',
    category: 'Announcements',
    excerpt: 'Longview Tactics reveals how NPC memory persists across every time loop.',
    content:
      'A newly released gameplay deep-dive for the upcoming Chrono Vale shows off the "Memory Web," a system tracking how every villager\'s trust and suspicion evolve across repeated loops. Longview Tactics says the system required building a custom relationship-simulation engine from scratch.',
  },
  {
    title: 'Steelhaven Tactics Early Access Roadmap Revealed',
    category: 'Updates',
    excerpt: 'Kinetic Forge outlines a year of planned content for its tactics title.',
    content:
      'Kinetic Forge published a full early-access roadmap for Steelhaven Tactics, outlining four major content drops over the next year including a new rebel faction, expanded hacking mechanics, and a district-editor tool for community-made missions.',
  },
  {
    title: 'Industry Report: Mid-Size Studios Are Having Their Best Year Yet',
    category: 'Industry',
    excerpt: 'A new market analysis points to strong momentum for independent and mid-tier developers.',
    content:
      'A newly published industry report highlights a surge in commercial success among mid-size, independently funded studios over the past year, with several titles from smaller teams outperforming major-publisher releases in both review scores and long-tail sales.',
  },
  {
    title: 'Wraithtrack Adds Track Editor and Community Circuit Mode',
    category: 'Updates',
    excerpt: 'Redline Collective\'s anti-gravity racer gets a full community content toolkit.',
    content:
      'Wraithtrack\'s newest update introduces a full track editor alongside a rotating Community Circuit mode that features player-built tracks each week. Redline Collective says the top-voted community track will be officially added to ranked rotation each season.',
  },
  {
    title: 'Orchard of Bone Preview: Folk Horror That Trusts Its Silence',
    category: 'Reviews',
    excerpt: 'An early hands-on with Pale Lantern Studio\'s upcoming harvest horror title.',
    content:
      'An early preview build of Orchard of Bone reveals a game far more interested in dread than jump scares. The slow rhythm of farm work by day builds an unease that pays off in tense, quiet nights, and the ritual-based mystery at its core promises real narrative weight when the full game arrives.',
  },
  {
    title: 'Harborline\'s Seasonal Storm Update Adds Dynamic Flood Defense',
    category: 'Updates',
    excerpt: 'Tidewater Studio\'s city-builder gets a major new weather-driven challenge layer.',
    content:
      'Harborline\'s latest free update introduces dynamic seasonal storms that can flood unprotected districts, requiring players to invest in levees, drainage, and elevated construction. Tidewater Studio says the update fundamentally changes long-term city planning strategy.',
  },
];

const VIDEOS = [
  { title: 'Voidbreaker: Ascension — Launch Trailer', category: 'Trailers', duration: 142 },
  { title: 'Ironclad Protocol — Squad Tactics Gameplay', category: 'Gameplay', duration: 480 },
  { title: 'Driftline Circuit — Neon City Cinematic', category: 'Cinematics', duration: 95 },
  { title: 'Hollow Choir — Inside the Memory Engine', category: 'Developer Diaries', duration: 360 },
  { title: 'Sundered Crown — Court Intrigue Explained', category: 'Developer Diaries', duration: 410 },
  { title: 'Nightfall Arena: Reborn — Reveal Trailer', category: 'Trailers', duration: 128 },
  { title: 'Glasswing — Full Playthrough Highlights', category: 'Gameplay', duration: 540 },
  { title: 'Harborline — First Storm Season Gameplay', category: 'Gameplay', duration: 390 },
  { title: 'Last Signal — Season 4 Cinematic', category: 'Cinematics', duration: 110 },
  { title: 'Wraithbound Expansion — Official Trailer', category: 'Trailers', duration: 118 },
  { title: 'Ashfall Horizon — First Look Gameplay', category: 'Gameplay', duration: 300 },
  { title: 'Chrono Vale — Memory Web Deep Dive', category: 'Developer Diaries', duration: 420 },
  { title: 'Steelhaven Tactics — Early Access Trailer', category: 'Trailers', duration: 105 },
  { title: 'Wraithtrack — Track Editor Showcase', category: 'Gameplay', duration: 260 },
  { title: 'Orchard of Bone — Teaser Cinematic', category: 'Cinematics', duration: 88 },
];

const UNSPLASH_SEEDS = [
  '1542751371-adc38448a05e', '1552820728-8b83bb6b773f', '1511512578047-dfb367046420',
  '1493711662062-fa541adb3fc8', '1538481199705-c710c4e965fc', '1580327344181-c1163234e5a0',
  '1550745165-9bc0b252726f', '1509198397868-475647b2a1e5', '1519669556878-63bdad8a1a49',
  '1550684376-efcbd6e3f031', '1600861195091-690c92f1d2cb', '1587202372775-e229f172b9d7',
  '1531297484001-80022131f5a1', '1614294148960-9aa740632117', '1547082299-de196ea013d6',
  '1593305841991-05c297ba4575', '1585857066178-e2e2a468d3a1', '1552767059-ce182ead6c1b',
];

async function main() {
  console.log('Seeding database…');

  await prisma.$transaction([
    prisma.comment.deleteMany(),
    prisma.review.deleteMany(),
    prisma.wishlist.deleteMany(),
    prisma.gameRequirement.deleteMany(),
    prisma.gameFeature.deleteMany(),
    prisma.gameVideo.deleteMany(),
    prisma.gameImage.deleteMany(),
    prisma.gameGenre.deleteMany(),
    prisma.gamePlatform.deleteMany(),
    prisma.newsTag.deleteMany(),
    prisma.tag.deleteMany(),
    prisma.newsArticle.deleteMany(),
    prisma.newsCategory.deleteMany(),
    prisma.video.deleteMany(),
    prisma.videoCategory.deleteMany(),
    prisma.game.deleteMany(),
    prisma.genre.deleteMany(),
    prisma.platform.deleteMany(),
  ]);

  const genres = await Promise.all(
    GENRES.map((name) =>
      prisma.genre.create({
        data: { name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      })
    )
  );
  const platforms = await Promise.all(
    PLATFORMS.map((name) =>
      prisma.platform.create({
        data: { name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      })
    )
  );
  const newsCategories = await Promise.all(
    NEWS_CATEGORIES.map((name) =>
      prisma.newsCategory.create({
        data: { name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      })
    )
  );
  const videoCategories = await Promise.all(
    VIDEO_CATEGORIES.map((name) =>
      prisma.videoCategory.create({
        data: { name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      })
    )
  );

  const genreMap = new Map(genres.map((g) => [g.name, g.id]));
  const platformMap = new Map(platforms.map((p) => [p.name, p.id]));
  const newsCategoryMap = new Map(newsCategories.map((c) => [c.name, c.id]));
  const videoCategoryMap = new Map(videoCategories.map((c) => [c.name, c.id]));

  let seedIndex = 0;
  const nextSeed = () => UNSPLASH_SEEDS[seedIndex++ % UNSPLASH_SEEDS.length];

  for (const [i, g] of GAMES.entries()) {
    const slug = g.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const imgSeed = nextSeed();
    const daysOffset = g.status === ReleaseStatus.UPCOMING ? 90 + i * 5 : -(i * 17 + 3);

    const game = await prisma.game.create({
      data: {
        title: g.title,
        slug,
        description: g.description,
        excerpt: g.excerpt,
        developer: g.developer,
        publisher: g.publisher,
        releaseDate: new Date(Date.now() + daysOffset * 86400000),
        status: g.status,
        rating: g.rating,
        coverImage: cover(imgSeed),
        heroImage: hero(imgSeed),
        featured: g.featured,
        trending: g.trending,
        genres: {
          create: g.genres.map((name) => ({ genreId: genreMap.get(name)! })),
        },
        platforms: {
          create: g.platforms.map((name) => ({ platformId: platformMap.get(name)! })),
        },
        images: {
          create: Array.from({ length: 4 }).map((_, idx) => ({
            url: cover(nextSeed()),
            alt: `${g.title} screenshot ${idx + 1}`,
            order: idx,
          })),
        },
        videos: {
          create: [
            {
              title: `${g.title} — Official Trailer`,
              url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
              poster: hero(imgSeed),
              order: 0,
            },
          ],
        },
        features: {
          create: [
            { label: 'Full controller support' },
            { label: '4K HDR visuals' },
            { label: 'Cross-platform play' },
          ],
        },
        requirements: {
          create: [
            {
              tier: 'minimum',
              os: 'Windows 10 64-bit',
              cpu: 'Intel i5-8400 / AMD Ryzen 5 2600',
              gpu: 'GTX 1060 6GB / RX 580 8GB',
              ram: '8 GB',
              storage: '60 GB SSD',
            },
            {
              tier: 'recommended',
              os: 'Windows 11 64-bit',
              cpu: 'Intel i7-11700K / AMD Ryzen 7 5800X',
              gpu: 'RTX 3070 / RX 6800 XT',
              ram: '16 GB',
              storage: '60 GB NVMe SSD',
            },
          ],
        },
      },
    });
    console.log(`  ✓ game: ${game.title}`);
  }

  for (const [i, n] of NEWS.entries()) {
    const slug = n.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    await prisma.newsArticle.create({
      data: {
        title: n.title,
        slug,
        excerpt: n.excerpt,
        content: n.content,
        coverImage: cover(nextSeed()),
        author: ['Mara Solis', 'Devon Okafor', 'Priya Anand', 'Liam Foster'][i % 4],
        featured: i < 3,
        publishedAt: new Date(Date.now() - i * 2 * 86400000),
        categoryId: newsCategoryMap.get(n.category),
      },
    });
  }
  console.log(`  ✓ ${NEWS.length} news articles`);

  for (const [i, v] of VIDEOS.entries()) {
    const slug = v.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    await prisma.video.create({
      data: {
        title: v.title,
        slug,
        description: `Watch ${v.title.split('—')[0].trim()} in this official video.`,
        url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        poster: hero(nextSeed()),
        duration: v.duration,
        views: Math.floor(Math.random() * 900000) + 15000,
        featured: i < 3,
        publishedAt: new Date(Date.now() - i * 86400000),
        categoryId: videoCategoryMap.get(v.category),
      },
    });
  }
  console.log(`  ✓ ${VIDEOS.length} videos`);

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
