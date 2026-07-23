export interface Opportunity {
  id: string;
  type: 'quest' | 'bounty' | 'gig' | 'grant' | 'event';
  title: string;
  description: string;
  organization: string;
  reward: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Expert';
  deadline: string;
  tags: string[];
  url?: string;
  date?: string; // For events
}

// In a real production scenario, this would come from the live Zero Authority DAO API / MongoDB.
// We are simulating the "live" backend database state here.
export let opportunitiesDb: Opportunity[] = [
  {
    id: "q1",
    type: "quest",
    title: "First Steps into Zero Authority",
    description: "Join the Discord, introduce yourself, and learn about the DAO's core principles to earn your first community badge.",
    organization: "Zero Authority DAO",
    reward: "100 XP + Explorer Badge",
    difficulty: "Beginner",
    deadline: "2026-12-31T23:59:59Z",
    tags: ["Onboarding", "Community"]
  },
  {
    id: "b1",
    type: "bounty",
    title: "Implement Gasless Transactions via Biconomy",
    description: "Integrate Biconomy into our main dApp to allow users to interact without paying gas fees directly.",
    organization: "Build DAO",
    reward: "$500 USDC",
    difficulty: "Expert",
    deadline: "2026-08-15T23:59:59Z",
    tags: ["Development", "Smart Contracts", "Web3"]
  },
  {
    id: "g1",
    type: "gig",
    title: "Senior Frontend React Engineer",
    description: "Looking for an experienced React developer to help build the next generation of our decentralized exchange interface.",
    organization: "DeFi Protocol X",
    reward: "$5,000 - $8,000 / mo",
    difficulty: "Expert",
    deadline: "2026-09-01T00:00:00Z",
    tags: ["Full-time", "Frontend", "React"]
  },
  {
    id: "gr1",
    type: "grant",
    title: "Public Goods Funding Round 4",
    description: "We are providing grants to open-source projects building foundational infrastructure for the Ethereum ecosystem.",
    organization: "Ethereum Foundation",
    reward: "Up to $50,000",
    deadline: "2026-10-01T00:00:00Z",
    tags: ["Funding", "Infrastructure", "Open Source"]
  },
  {
    id: "e1",
    type: "event",
    title: "Zero Authority DAO Global Hackathon",
    description: "A 48-hour sprint to build the next wave of decentralised applications. Prizes, networking, and mentorship.",
    organization: "Zero Authority DAO",
    reward: "$10,000 Prize Pool",
    deadline: "2026-11-20T00:00:00Z",
    date: "2026-11-18T09:00:00Z",
    tags: ["Hackathon", "Networking", "Building"]
  },
  {
    id: "q2",
    type: "quest",
    title: "Social Media Ambassador",
    description: "Create a thread explaining the benefits of Account Abstraction on X (Twitter).",
    organization: "Layer2 Network",
    reward: "50 Tokens",
    difficulty: "Beginner",
    deadline: "2026-08-01T23:59:59Z",
    tags: ["Marketing", "Content"]
  },
  {
    id: "b2",
    type: "bounty",
    title: "Design Landing Page for new NFT Collection",
    description: "We need a stunning, modern landing page design for our upcoming 'CyberPunks' collection.",
    organization: "Art3mis Studios",
    reward: "$800",
    difficulty: "Intermediate",
    deadline: "2026-08-10T23:59:59Z",
    tags: ["Design", "UI/UX", "NFT"]
  }
];

export function getAllOpportunities() {
  return opportunitiesDb;
}

export function searchOpportunities(query: string, type?: string) {
  let results = opportunitiesDb;
  
  if (type) {
    results = results.filter(op => op.type === type);
  }
  
  if (query) {
    const q = query.toLowerCase();
    results = results.filter(op => 
      op.title.toLowerCase().includes(q) || 
      op.description.toLowerCase().includes(q) ||
      op.tags.some(t => t.toLowerCase().includes(q))
    );
  }
  
  return results;
}
