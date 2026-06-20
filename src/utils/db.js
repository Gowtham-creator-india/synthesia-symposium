// State Database management & Visual assets generators

const INITIAL_EVENTS = [
  {
    id: "1",
    title: "NexTech 2026",
    description: "Welcome to NexTech, the flagship technical symposium of the Computer Science Department. Engage in keynotes on artificial intelligence, cloud computing, and cybersecurity. Participate in paper presentations, coding contests, and research displays.",
    department: "CS Dept",
    type: "Technical",
    date: "2026-07-15",
    time: "09:00",
    venue: "Seminar Hall C, Block C",
    maxParticipants: 200,
    mockRegisteredOffset: 15, // To simulate realistic attendance without generating 200 rows
    deadline: "2026-07-12",
    posterUrl: "",
    tags: ["AI", "Coding", "CS", "Cybersecurity"],
    isTeam: false,
    teamSize: 1,
    speakers: [
      { name: "Dr. Angela Yu", bio: "AI Researcher at TechCorp. Former lead scientist with 15+ years researching neural networks.", photoUrl: "" },
      { name: "Prof. Alan Turing Jr", bio: "CSE Department Head, acclaimed author and researcher in computational complexity.", photoUrl: "" }
    ],
    agenda: [
      { time: "09:00 AM", activity: "Inaugural Keynote on GenAI & LLMs" },
      { time: "11:30 AM", activity: "Paper Presentations - Track A & B" },
      { time: "02:00 PM", activity: "Algorithm Coding Sprint" },
      { time: "04:00 PM", activity: "Valedictory & Prize Distribution" }
    ],
    status: "Published"
  },
  {
    id: "2",
    title: "Innovate X",
    description: "Innovate X is a national-level project exhibition showcasing the best undergraduate engineering projects in Electronics, IoT, and embedded systems. Present your working prototypes to industry leaders and win grand cash prizes.",
    department: "ECE Dept",
    type: "Technical",
    date: "2026-07-22",
    time: "09:30",
    venue: "Electronics Design Lab, Block A",
    maxParticipants: 150,
    mockRegisteredOffset: 8,
    deadline: "2026-07-19",
    posterUrl: "",
    tags: ["ECE", "IoT", "Robotics", "Hardware"],
    isTeam: true,
    teamSize: 4,
    speakers: [
      { name: "Rajesh Kumar", bio: "Hardware Architect at IoT Labs. Pioneer in ultra-low power microcontroller designs.", photoUrl: "" }
    ],
    agenda: [
      { time: "09:30 AM", activity: "Exhibition Floor Open to Public" },
      { time: "11:00 AM", activity: "First Round Pitching to Industry Judges" },
      { time: "02:30 PM", activity: "IoT Demonstration Session" },
      { time: "04:30 PM", activity: "Awards Ceremony" }
    ],
    status: "Published"
  },
  {
    id: "3",
    title: "BizPitch Challenge",
    description: "Have a revolutionary business idea? Pitch it to top venture capitalists and startup incubators at BizPitch Challenge. Learn the art of valuation, venture financing, and marketing from the industry veterans.",
    department: "MBA Dept",
    type: "Seminar",
    date: "2026-07-28",
    time: "10:00",
    venue: "MBA Auditorium, PG Block",
    maxParticipants: 100,
    mockRegisteredOffset: 5,
    deadline: "2026-07-25",
    posterUrl: "",
    tags: ["Business", "Pitching", "MBA", "Startups"],
    isTeam: true,
    teamSize: 3,
    speakers: [
      { name: "Sarah Jenkins", bio: "Managing Partner at Alpha VC. Funded and scaled over 25 consumer technology startups.", photoUrl: "" }
    ],
    agenda: [
      { time: "10:00 AM", activity: "Seminar: Pitching with Clarity by Sarah Jenkins" },
      { time: "11:45 AM", activity: "Elevator Pitch Round 1" },
      { time: "02:00 PM", activity: "Final Showdown & Q&A" },
      { time: "03:45 PM", activity: "VC Networking Meet" }
    ],
    status: "Published"
  },
  {
    id: "4",
    title: "RoboWars 2026",
    description: "Witness steel crush steel in the biggest combat robotics arena in the region. Build your bot to survive intense weapon strikes, flipping hazards, and push tests. Win the ultimate Robowarrior Trophy.",
    department: "Mechanical",
    type: "Cultural",
    date: "2026-08-05",
    time: "09:00",
    venue: "Open Air Arena, Campus Center",
    maxParticipants: 80,
    mockRegisteredOffset: 20,
    deadline: "2026-08-01",
    posterUrl: "",
    tags: ["Robotics", "Mechanical", "Combat", "Competition"],
    isTeam: true,
    teamSize: 5,
    speakers: [
      { name: "Commander Rex", bio: "Combat Robotics Champion and architect of the heavy-armor wedge bots.", photoUrl: "" }
    ],
    agenda: [
      { time: "09:00 AM", activity: "Safety Inspections & Weight Verification" },
      { time: "10:30 AM", activity: "Qualifying Grid Battles" },
      { time: "02:00 PM", activity: "Knockout Arena Matches" },
      { time: "04:00 PM", activity: "Grand Finale Combat" }
    ],
    status: "Published"
  },
  {
    id: "5",
    title: "DataHack",
    description: "A 24-hour sprint to build data-driven solutions for real-world issues. Use machine learning, data engineering, and visualization techniques to uncover patterns and create predictive models.",
    department: "CS Dept",
    type: "Workshop",
    date: "2026-08-10",
    time: "09:00",
    venue: "Advanced Computing Lab, Block D",
    maxParticipants: 120,
    mockRegisteredOffset: 114, // Sets seats to 116 (Filling Fast)
    deadline: "2026-08-08",
    posterUrl: "",
    tags: ["Data Science", "Hackathon", "ML", "Python"],
    isTeam: true,
    teamSize: 4,
    speakers: [
      { name: "Dr. Susan Zhang", bio: "Lead Data Scientist at NetInfo, specialising in natural language modeling.", photoUrl: "" }
    ],
    agenda: [
      { time: "09:00 AM", activity: "Problem Statements Released & Hack Begins" },
      { time: "01:00 PM", activity: "Tech Mentoring Checkpoint 1" },
      { time: "09:00 PM", activity: "Midnight Evaluation & Fun Sprints" },
      { time: "09:00 AM", activity: "Final Submissions & Jury Pitching" }
    ],
    status: "Published"
  },
  {
    id: "6",
    title: "CivEx Summit",
    description: "A comprehensive seminar focusing on smart materials, sustainable design, and modern bridge architecture. Includes case studies of seismic designs and green buildings.",
    department: "Civil Dept",
    type: "Seminar",
    date: "2026-08-18",
    time: "10:00",
    venue: "Civil Seminar Room, Block B",
    maxParticipants: 60,
    mockRegisteredOffset: 59, // Sets seats to 60/60 (Closed)
    deadline: "2026-08-15",
    posterUrl: "",
    tags: ["Civil", "Structures", "Green Tech", "Sustainability"],
    isTeam: false,
    teamSize: 1,
    speakers: [
      { name: "Prof. Carlos Cruz", bio: "Structural consultant for mega-tall towers with research in seismic isolators.", photoUrl: "" }
    ],
    agenda: [
      { time: "10:00 AM", activity: "Lecture: Modern Smart Concrete" },
      { time: "12:00 PM", activity: "Interactive Bridge Deflection Workshop" },
      { time: "02:30 PM", activity: "Keynote: Carbon-Neutral Building Blueprints" }
    ],
    status: "Published"
  }
];

const INITIAL_REGISTRATIONS = [
  {
    id: "SYM-2025-1001",
    eventId: "1",
    fullName: "John Doe",
    email: "john.doe@gmail.com",
    phone: "9876543210",
    collegeDept: "Computer Science",
    yearOfStudy: "3rd Year",
    teamName: "",
    membersCount: 1,
    specialRequirements: "No special requirements.",
    registrationDate: "2026-06-02 10:15",
    status: "Confirmed"
  },
  {
    id: "SYM-2025-1002",
    eventId: "2",
    fullName: "Jane Smith",
    email: "jane.smith@yahoo.com",
    phone: "8765432109",
    collegeDept: "Electronics & Communication",
    yearOfStudy: "4th Year",
    teamName: "Spark Coders",
    membersCount: 3,
    specialRequirements: "Requires extension board for prototype setup.",
    registrationDate: "2026-06-03 14:30",
    status: "Confirmed"
  },
  {
    id: "SYM-2025-1003",
    eventId: "3",
    fullName: "Alice Johnson",
    email: "alice.j@outlook.com",
    phone: "7654321098",
    collegeDept: "Business Administration",
    yearOfStudy: "2nd Year",
    teamName: "Synthesia Ventures",
    membersCount: 2,
    specialRequirements: "",
    registrationDate: "2026-06-04 11:22",
    status: "Pending"
  },
  {
    id: "SYM-2025-1004",
    eventId: "4",
    fullName: "Bob Brown",
    email: "bob.brown@gmail.com",
    phone: "6543210987",
    collegeDept: "Mechanical Engineering",
    yearOfStudy: "3rd Year",
    teamName: "Steel Gladiators",
    membersCount: 5,
    specialRequirements: "Need access to heavy power outlet (15A).",
    registrationDate: "2026-06-05 16:45",
    status: "Confirmed"
  },
  {
    id: "SYM-2025-1005",
    eventId: "5",
    fullName: "Charlie Davis",
    email: "charlie.d@gmail.com",
    phone: "5432109876",
    collegeDept: "Information Technology",
    yearOfStudy: "2nd Year",
    teamName: "Data Miners",
    membersCount: 4,
    specialRequirements: "",
    registrationDate: "2026-06-06 09:00",
    status: "Confirmed"
  },
  {
    id: "SYM-2025-1006",
    eventId: "5",
    fullName: "David Miller",
    email: "david.miller@gmail.com",
    phone: "4321098765",
    collegeDept: "Computer Science",
    yearOfStudy: "1st Year",
    teamName: "ML Rookies",
    membersCount: 4,
    specialRequirements: "",
    registrationDate: "2026-06-07 15:10",
    status: "Confirmed"
  },
  {
    id: "SYM-2025-1007",
    eventId: "6",
    fullName: "Emma Wilson",
    email: "emma.w@gmail.com",
    phone: "3210987654",
    collegeDept: "Civil Engineering",
    yearOfStudy: "4th Year",
    teamName: "",
    membersCount: 1,
    specialRequirements: "",
    registrationDate: "2026-06-08 12:05",
    status: "Confirmed"
  },
  {
    id: "SYM-2025-1008",
    eventId: "6",
    fullName: "Frank Taylor",
    email: "frank.t@gmail.com",
    phone: "2109876543",
    collegeDept: "Civil Engineering",
    yearOfStudy: "3rd Year",
    teamName: "",
    membersCount: 1,
    specialRequirements: "",
    registrationDate: "2026-06-08 17:35",
    status: "Cancelled"
  },
  {
    id: "SYM-2025-1009",
    eventId: "1",
    fullName: "Grace Thomas",
    email: "grace.t@gmail.com",
    phone: "1098765432",
    collegeDept: "Computer Science",
    yearOfStudy: "2nd Year",
    teamName: "",
    membersCount: 1,
    specialRequirements: "",
    registrationDate: "2026-06-09 10:40",
    status: "Pending"
  },
  {
    id: "SYM-2025-1010",
    eventId: "4",
    fullName: "Henry White",
    email: "henry.w@gmail.com",
    phone: "9988776655",
    collegeDept: "Automation Engineering",
    yearOfStudy: "4th Year",
    teamName: "CyberBots",
    membersCount: 4,
    specialRequirements: "",
    registrationDate: "2026-06-10 14:15",
    status: "Confirmed"
  }
];

const API_URL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && window.location.port !== '3001'
  ? 'http://localhost:3001/api'
  : '/api';

export const DB = {
  init: async () => {
    // Backend takes care of initialization and seeding
  },
  
  getEvents: async () => {
    const res = await fetch(`${API_URL}/events`);
    if (!res.ok) throw new Error("Failed to load events");
    return await res.json();
  },
  
  getEventById: async (id) => {
    const events = await DB.getEvents();
    return events.find(e => e.id === id);
  },
  
  saveEvent: async (event) => {
    const res = await fetch(`${API_URL}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });
    if (!res.ok) throw new Error("Failed to save event");
    return await res.json();
  },
  
  getRegistrations: async () => {
    const res = await fetch(`${API_URL}/registrations`);
    if (!res.ok) throw new Error("Failed to load registrations");
    return await res.json();
  },
  
  getRegistrationById: async (id) => {
    const regs = await DB.getRegistrations();
    return regs.find(r => r.id === id);
  },
  
  saveRegistration: async (reg) => {
    const res = await fetch(`${API_URL}/registrations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reg)
    });
    if (!res.ok) throw new Error("Failed to save registration");
    return await res.json();
  },
  
  updateRegistrationStatus: async (id, newStatus) => {
    const res = await fetch(`${API_URL}/registrations/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    if (!res.ok) throw new Error("Failed to update registration status");
    return await res.json();
  },
  
  getEventOccupancy: async (eventId) => {
    const events = await DB.getEvents();
    const regs = await DB.getRegistrations();
    const event = events.find(e => e.id === eventId);
    return getEventOccupancy(event, regs);
  }
};

export function getEventOccupancy(event, registrations) {
  if (!event) return { registered: 0, remaining: 0, statusBadge: "Closed" };
  const count = registrations.filter(r => r.eventId === event.id && r.status !== "Cancelled").length;
  
  const totalRegistered = event.mockRegisteredOffset + count;
  const remaining = Math.max(0, event.maxParticipants - totalRegistered);
  
  // Status Logic
  let statusBadge = "Open";
  const deadlineDate = new Date(event.deadline + "T23:59:59");
  const eventDate = new Date(event.date + "T23:59:59");
  const now = new Date();
  
  if (remaining <= 0 || now > deadlineDate || now > eventDate) {
    statusBadge = "Closed";
  } else if (remaining <= event.maxParticipants * 0.15) {
    statusBadge = "Filling Fast";
  } else if (diffDays(now, new Date(event.date)) > 30) {
    statusBadge = "Upcoming";
  }
  
  return {
    registered: totalRegistered,
    remaining: remaining,
    statusBadge: statusBadge
  };
};

export function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const h = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${h}:${min}`;
}

export function diffDays(d1, d2) {
  const diffTime = Math.abs(d2 - d1);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function formatSimpleDate(dateStr) {
  const d = new Date(dateStr);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

// Generate dynamic Vector SVGs to serve as posters
export function getPosterSvg(title, dept) {
  let gradientStart = "#4F46E5";
  let gradientEnd = "#0F1F3D";
  let accentColor = "#F59E0B";
  let gridColor = "rgba(255, 255, 255, 0.05)";
  
  if (dept === "CS Dept") {
    gradientStart = "#1E1B4B"; 
    gradientEnd = "#0F172A";   
    accentColor = "#A855F7";   // Purple
  } else if (dept === "ECE Dept") {
    gradientStart = "#311042"; 
    gradientEnd = "#0F172A";   
    accentColor = "#EC4899";   
  } else if (dept === "MBA Dept") {
    gradientStart = "#78350F"; 
    gradientEnd = "#1E293B";   
    accentColor = "#F59E0B";   
  } else if (dept === "Mechanical") {
    gradientStart = "#3C1F10"; 
    gradientEnd = "#0F172A";   
    accentColor = "#F97316";   
  } else if (dept === "Civil Dept") {
    gradientStart = "#064E3B"; 
    gradientEnd = "#1E293B";   
    accentColor = "#10B981";   
  }
  
  const titleWords = title.split(" ");
  const line1 = titleWords.slice(0, 2).join(" ") || "";
  const line2 = titleWords.slice(2).join(" ") || "";

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" width="100%" height="100%">
      <defs>
        <linearGradient id="grad-${dept.replace(/[^a-zA-Z]/g, '')}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${gradientStart};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${gradientEnd};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad-${dept.replace(/[^a-zA-Z]/g, '')})" />
      
      <g stroke="${gridColor}" stroke-width="1">
        <line x1="0" y1="40" x2="400" y2="40" />
        <line x1="0" y1="80" x2="400" y2="80" />
        <line x1="0" y1="120" x2="400" y2="120" />
        <line x1="0" y1="160" x2="400" y2="160" />
        <line x1="80" y1="0" x2="80" y2="200" />
        <line x1="160" y1="0" x2="160" y2="200" />
        <line x1="240" y1="0" x2="240" y2="200" />
        <line x1="320" y1="0" x2="320" y2="200" />
      </g>
      
      <circle cx="340" cy="60" r="40" fill="none" stroke="${accentColor}" stroke-opacity="0.15" stroke-width="8" />
      <circle cx="340" cy="60" r="18" fill="${accentColor}" fill-opacity="0.1" />
      <path d="M -10 140 L 90 90 L 190 120 L 290 50 L 410 100" fill="none" stroke="${accentColor}" stroke-opacity="0.08" stroke-width="3" />
      
      <text x="30" y="50" fill="${accentColor}" font-family="system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="1.8">${dept.toUpperCase()}</text>
      <text x="30" y="90" fill="#FFFFFF" font-family="'Playfair Display', Georgia, serif" font-size="26" font-weight="800">${line1}</text>
      <text x="30" y="125" fill="#FFFFFF" font-family="'Playfair Display', Georgia, serif" font-size="26" font-weight="800">${line2}</text>
      <text x="30" y="165" fill="#F9FAFB" fill-opacity="0.5" font-family="system-ui, sans-serif" font-size="10" font-weight="600" letter-spacing="1">CAMPUS SYMPOSIUM • 2026</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Generate dynamic campus map vectors
export function getVenueMapSvg(venue) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 240" width="100%" height="100%" style="background-color: #0F172A; border-radius: 8px;">
      <g stroke="rgba(255, 255, 255, 0.05)" stroke-width="1" stroke-dasharray="3 3">
        <line x1="0" y1="60" x2="500" y2="60" />
        <line x1="0" y1="120" x2="500" y2="120" />
        <line x1="0" y1="180" x2="500" y2="180" />
        <line x1="100" y1="0" x2="100" y2="240" />
        <line x1="200" y1="0" x2="200" y2="240" />
        <line x1="300" y1="0" x2="300" y2="240" />
        <line x1="400" y1="0" x2="400" y2="240" />
      </g>
      
      <rect x="40" y="40" width="420" height="30" fill="rgba(255,255,255,0.08)" rx="4" />
      <rect x="230" y="70" width="40" height="130" fill="rgba(255,255,255,0.08)" rx="4" />
      
      <rect x="50" y="85" width="130" height="85" fill="#1E293B" stroke="rgba(255,255,255,0.1)" stroke-width="2" rx="6" />
      <text x="115" y="130" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">BLOCK A & B</text>
      
      <rect x="320" y="85" width="130" height="85" fill="#1E293B" stroke="rgba(255,255,255,0.1)" stroke-width="2" rx="6" />
      <text x="385" y="130" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">BLOCK C & D</text>
      
      <circle cx="385" cy="125" r="20" fill="#A855F7" fill-opacity="0.25" />
      <circle cx="385" cy="125" r="8" fill="#A855F7" />
      
      <g transform="translate(376, 92) scale(0.7)">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#EF4444" />
      </g>
      
      <text x="250" y="220" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="12" font-weight="800" text-anchor="middle">CAMPUS LOCATION: ${venue.toUpperCase()}</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Generate dynamic user avatar placeholders
export function getAvatarSvg(initials) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%">
      <circle cx="40" cy="40" r="40" fill="#A855F7" fill-opacity="0.15" />
      <text x="40" y="46" fill="#A855F7" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle">${initials}</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
