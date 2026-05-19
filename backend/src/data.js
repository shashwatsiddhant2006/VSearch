export const profiles = [
  {
    userId: "anushka",
    name: "Anushka Srivastava",
    headline: "Full Stack Developer | B.Tech CSE",
    bio: "First-year B.Tech CSE student building AI-powered web applications.",
    skills: ["React", "Node.js", "Gemini API", "C++", "Python"],
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCoFoaBTjJXS858MHbZ1EoKVubaTnRgbAZXyBW14-J9MMMw6Y36EPPzI3TyHY2vPR0PTh3Te5UuxqzyyIN2yACljytj_4JBq4PWZ5tgxuqgqgQQS9hmYaGlUI4B0Bu6YHx7HDyHwR5PFOSVx-n_Sz8iQy33W8mLHhsT1rvj27p0cfHHTdt9SJzD5H7IoXMg0yQu90vQeypGx18GQ5okA8-PhNHuFJJ0StRaMV-yTSgTi1j3slI7aKCMP4lGvTJ1urerDSK9Ob5GsevG",
    links: {
      github: "https://github.com",
      website: "#",
      portfolio: "#"
    }
  },
  {
    userId: "marcus-thorne",
    name: "Marcus Thorne",
    headline: "Systems Architect | Rust and WASM Engineer",
    bio: "Focused on systems programming, protocol design, and low-level performance.",
    skills: ["Rust", "C++", "WASM", "Node.js"],
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1cREH594pWagN6kdFC46bo9dKAcbwdXsXAZIvGNATmh3yFIjeWSIT5GaQoX0F74FmvXKYz_Jf8RgnRX9sQa1cmOWNnSUstrQjfO_ZY86KUntGEd9u4Q65k-c_gYiDO-ErdiLxZJh_SkQWENKy4eDNVDdvQgCsdnHS7SthytYvWy1HeTGnFSZhM7DXj4byoQnnrxGi7ori9YAF0tUG4du6joG0nWR0jqWjx6ycdRk6qXRqy-zo_a33vrvhpftc0QbYrg5dutUJYWs",
    links: {
      github: "https://github.com",
      website: "#",
      portfolio: "#"
    }
  },
  {
    userId: "sarah-chen",
    name: "Sarah Chen",
    headline: "Protocol Engineer | Cryptography and Web3",
    bio: "Building secure primitives for decentralized identity and trustless networks.",
    skills: ["Node.js", "Cryptography", "Solidity", "Web3"],
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAAO1-kAucdymS5MTiSPqBgMPIDTBWfBHK7mHPMaNOQ1wJHbV4qCjQ-aaPtbyPTQJP8Rkp3EUWFaZsx5z5DRCbSWDwr4Afag-aiVyUq5X9uwLrRtwcUxInSV6uQHgD4nIjUMi_QSyKVxgKajJ3M0ZYvkgAg8xvuDI3e5qs0Z1NB4gHJDSEGnPhOZ8v6vsddvF66mG-AwX2tva7AnN26nffRhVG-H8THZ2ldGkkspHBuOsUw26GCDx3U007Yx2eIjYxBQJQa6mPiyI",
    links: {
      github: "https://github.com",
      website: "#",
      portfolio: "#"
    }
  },
  {
    userId: "elena-vance",
    name: "Elena Vance",
    headline: "Lead Researcher | Decentralized Systems",
    bio: "Leading early-stage protocol projects focused on identity, privacy, and resilience.",
    skills: ["Rust", "Zero-Knowledge Proofs", "Distributed Systems", "React"],
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDsv6VOJMNXVX7szyrBjVwWiny24PiPI8G8kJffv2E7em6g7LMINYbFmZX7KtuRJEGnoYWvtCyf3hrIsiTp72rQczLNmxe8aPErwOEn7EEDsLqj7L4FNi_i7yg-4jlEdm5TTb28DuWj-XzJXWh6zCU_Mdk_XlIUGdiohs7UpAzd02blaQSyHgK6ZSTNWkFoU3sXFCx1g51M13Ct4PptnrOswjMluMkyF6NbIDbvbPIVT9d0p8Dvd_YOLN9Zt2nCzH61WLpB6mvPu9w",
    links: {
      github: "https://github.com",
      website: "#",
      portfolio: "#"
    }
  }
];

export const projects = [
  {
    id: "vsearch",
    title: "VSearch",
    description:
      "Academic social platform for student-faculty collaboration with project matching and targeted skill discovery.",
    status: "Live",
    icon: "school",
    tags: ["React", "Node.js", "GraphQL"],
    leadUserId: "anushka",
    openRoles: [
      { title: "Frontend Developer", skills: ["React", "Tailwind CSS"], hoursPerWeek: 6 },
      { title: "Backend Developer", skills: ["Node.js", "API Design"], hoursPerWeek: 8 }
    ],
    startedAt: "2026-03-10T09:00:00.000Z"
  },
  {
    id: "karuna",
    title: "Karuna",
    description:
      "Disaster relief coordination platform connecting volunteers with community needs in real time.",
    status: "Live",
    icon: "favorite",
    tags: ["React", "Node.js", "Maps API"],
    leadUserId: "anushka",
    openRoles: [
      { title: "Data Analyst", skills: ["Python", "GIS"], hoursPerWeek: 5 }
    ],
    startedAt: "2026-02-04T11:30:00.000Z"
  },
  {
    id: "neurallink-protocol",
    title: "NeuralLink Protocol",
    description:
      "Decentralized cross-chain identity verification layer built on trustless cryptography.",
    status: "Ongoing",
    icon: "hub",
    tags: ["Rust", "ZK Proofs", "Web3"],
    leadUserId: "elena-vance",
    openRoles: [
      { title: "UI/UX Designer", skills: ["Figma", "React"], hoursPerWeek: 5 },
      { title: "Backend Developer", skills: ["Rust", "Cryptography"], hoursPerWeek: 10 }
    ],
    startedAt: "2026-04-22T14:00:00.000Z"
  },
  {
    id: "blaze-db",
    title: "Blaze DB",
    description:
      "Ultra-fast key-value store optimized for modern SSD and non-volatile memory workloads.",
    status: "Ongoing",
    icon: "database",
    tags: ["C++", "Database", "Systems"],
    leadUserId: "marcus-thorne",
    openRoles: [
      { title: "Benchmark Engineer", skills: ["C++", "Linux"], hoursPerWeek: 7 }
    ],
    startedAt: "2026-01-19T08:15:00.000Z"
  }
];

export const notifications = [
  {
    id: 1,
    userId: "viewer",
    type: "project",
    message: "Dr. Sharma accepted your request to join the Deep Learning research project.",
    time: "2 hours ago",
    isRead: false,
    icon: "group_add"
  },
  {
    id: 2,
    userId: "viewer",
    type: "follow",
    message: "Rahul started following your profile.",
    time: "5 hours ago",
    isRead: false,
    icon: "person_add"
  },
  {
    id: 3,
    userId: "viewer",
    type: "job",
    message: "New opening for Frontend Developer in the Karuna team.",
    time: "1 day ago",
    isRead: true,
    icon: "work"
  },
  {
    id: 4,
    userId: "viewer",
    type: "system",
    message: "Your project \"VSearch\" reached 100 stars.",
    time: "2 days ago",
    isRead: true,
    icon: "star"
  }
];

export const communityPosts = [
  {
    id: 1,
    user: { name: "Priya Mehta", avatar: "https://i.pravatar.cc/150?img=47", time: "2 hours ago" },
    category: "Tech Help",
    title: "Arduino Uno not reading sensor values and returning zeros",
    body:
      "Working on an IoT project and DHT11 keeps returning 0. Wiring and library seem correct. Looking for debugging ideas.",
    upvotes: 24,
    comments: 8
  },
  {
    id: 2,
    user: { name: "Arnav Semwal", avatar: "https://i.pravatar.cc/150?img=12", time: "5 hours ago" },
    category: "Hackathons",
    title: "HackVIT registrations are now open",
    body:
      "HackVIT registrations are live. Teams of 2 to 4, 36 hours, tracks in AI, Web3, and sustainability.",
    upvotes: 112,
    comments: 34
  },
  {
    id: 3,
    user: { name: "Sneha Rao", avatar: "https://i.pravatar.cc/150?img=5", time: "1 day ago" },
    category: "Academics",
    title: "Best resources for CAT-1 Data Structures preparation",
    body:
      "Need help with graph algorithms including Dijkstra and Bellman-Ford. Requesting good playlists or notes.",
    upvotes: 47,
    comments: 19
  },
  {
    id: 4,
    user: { name: "Marcus Thorne", avatar: "https://i.pravatar.cc/150?img=33", time: "2 days ago" },
    category: "General",
    title: "Web3 meetup at Innovation Lab this Saturday",
    body:
      "Informal Web3 and DeFi meetup this Saturday at 3 PM with a guest speaker from a Polygon startup.",
    upvotes: 61,
    comments: 27
  }
];
