const express = require('express');
const cors = require('cors');
const { DatabaseSync } = require('node:sqlite');

class SQLite3DatabaseWrapper {
  constructor(dbPath, callback) {
    try {
      this.db = new DatabaseSync(dbPath);
      if (callback) {
        process.nextTick(() => callback(null));
      }
    } catch (err) {
      if (callback) {
        process.nextTick(() => callback(err));
      }
    }
  }

  serialize(callback) {
    callback();
  }

  run(sql, params, callback) {
    if (typeof params === 'function') {
      callback = params;
      params = [];
    }
    try {
      const stmt = this.db.prepare(sql);
      const info = stmt.run(...(params || []));
      if (callback) {
        const context = {
          lastID: info.lastInsertRowid,
          changes: info.changes
        };
        process.nextTick(() => callback.call(context, null));
      }
    } catch (err) {
      console.error(`Error executing db.run (${sql}):`, err);
      if (callback) {
        process.nextTick(() => callback(err));
      }
    }
    return this;
  }

  get(sql, params, callback) {
    if (typeof params === 'function') {
      callback = params;
      params = [];
    }
    try {
      const stmt = this.db.prepare(sql);
      const row = stmt.get(...(params || []));
      if (callback) {
        process.nextTick(() => callback(null, row));
      }
    } catch (err) {
      console.error(`Error executing db.get (${sql}):`, err);
      if (callback) {
        process.nextTick(() => callback(err));
      }
    }
    return this;
  }

  all(sql, params, callback) {
    if (typeof params === 'function') {
      callback = params;
      params = [];
    }
    try {
      const stmt = this.db.prepare(sql);
      const rows = stmt.all(...(params || []));
      if (callback) {
        process.nextTick(() => callback(null, rows));
      }
    } catch (err) {
      console.error(`Error executing db.all (${sql}):`, err);
      if (callback) {
        process.nextTick(() => callback(err));
      }
    }
    return this;
  }

  prepare(sql) {
    try {
      const stmt = this.db.prepare(sql);
      return {
        run: (...args) => {
          let callback;
          if (args.length > 0 && typeof args[args.length - 1] === 'function') {
            callback = args.pop();
          }
          try {
            const info = stmt.run(...args);
            if (callback) {
              const context = {
                lastID: info.lastInsertRowid,
                changes: info.changes
              };
              process.nextTick(() => callback.call(context, null));
            }
          } catch (err) {
            if (callback) {
              process.nextTick(() => callback(err));
            } else {
              throw err;
            }
          }
        },
        finalize: () => {
          // No-op
        }
      };
    } catch (err) {
      throw err;
    }
  }

  close(callback) {
    try {
      this.db.close();
      if (callback) {
        process.nextTick(() => callback(null));
      }
    } catch (err) {
      if (callback) {
        process.nextTick(() => callback(err));
      }
    }
  }
}

const sqlite3 = {
  Database: SQLite3DatabaseWrapper,
  verbose: () => sqlite3
};
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "dist")));

// Initialize SQLite database
const dbPath = path.join(__dirname, 'synthesia.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
    initDatabase();
  }
});

// Initial data definition to match frontend defaults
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
    mockRegisteredOffset: 15,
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
    mockRegisteredOffset: 114,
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
    mockRegisteredOffset: 59,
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

function initDatabase() {
  db.serialize(() => {
    // Create events table
    db.run(`
      CREATE TABLE IF NOT EXISTS events (
        id TEXT PRIMARY KEY,
        title TEXT,
        description TEXT,
        department TEXT,
        type TEXT,
        date TEXT,
        time TEXT,
        venue TEXT,
        maxParticipants INTEGER,
        mockRegisteredOffset INTEGER,
        deadline TEXT,
        posterUrl TEXT,
        tags TEXT,
        isTeam INTEGER,
        teamSize INTEGER,
        speakers TEXT,
        agenda TEXT,
        status TEXT
      )
    `);

    // Create registrations table
    db.run(`
      CREATE TABLE IF NOT EXISTS registrations (
        id TEXT PRIMARY KEY,
        eventId TEXT,
        fullName TEXT,
        email TEXT,
        phone TEXT,
        collegeDept TEXT,
        yearOfStudy TEXT,
        teamName TEXT,
        membersCount INTEGER,
        specialRequirements TEXT,
        registrationDate TEXT,
        status TEXT
      )
    `);

    // Seed events if empty
    db.get("SELECT COUNT(*) as count FROM events", (err, row) => {
      if (err) {
        console.error("Error checking events count:", err);
        return;
      }
      if (row.count === 0) {
        console.log("Seeding initial events...");
        const stmt = db.prepare(`
          INSERT INTO events (
            id, title, description, department, type, date, time, venue, 
            maxParticipants, mockRegisteredOffset, deadline, posterUrl, tags, 
            isTeam, teamSize, speakers, agenda, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        INITIAL_EVENTS.forEach((e) => {
          stmt.run(
            e.id,
            e.title,
            e.description,
            e.department,
            e.type,
            e.date,
            e.time,
            e.venue,
            e.maxParticipants,
            e.mockRegisteredOffset,
            e.deadline,
            e.posterUrl,
            JSON.stringify(e.tags),
            e.isTeam ? 1 : 0,
            e.teamSize,
            JSON.stringify(e.speakers),
            JSON.stringify(e.agenda),
            e.status
          );
        });
        stmt.finalize();
      }
    });

    // Seed registrations if empty
    db.get("SELECT COUNT(*) as count FROM registrations", (err, row) => {
      if (err) {
        console.error("Error checking registrations count:", err);
        return;
      }
      if (row.count === 0) {
        console.log("Seeding initial registrations...");
        const stmt = db.prepare(`
          INSERT INTO registrations (
            id, eventId, fullName, email, phone, collegeDept, yearOfStudy, 
            teamName, membersCount, specialRequirements, registrationDate, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        INITIAL_REGISTRATIONS.forEach((r) => {
          stmt.run(
            r.id,
            r.eventId,
            r.fullName,
            r.email,
            r.phone,
            r.collegeDept,
            r.yearOfStudy,
            r.teamName,
            r.membersCount,
            r.specialRequirements,
            r.registrationDate,
            r.status
          );
        });
        stmt.finalize();
      }
    });
  });
}

// REST APIs

// 1. GET /api/events
app.get('/api/events', (req, res) => {
  db.all("SELECT * FROM events", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    const events = rows.map(r => ({
      ...r,
      isTeam: r.isTeam === 1,
      tags: JSON.parse(r.tags || '[]'),
      speakers: JSON.parse(r.speakers || '[]'),
      agenda: JSON.parse(r.agenda || '[]')
    }));
    res.json(events);
  });
});

// 2. GET /api/registrations
app.get('/api/registrations', (req, res) => {
  db.all("SELECT * FROM registrations", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// 3. POST /api/events
app.post('/api/events', (req, res) => {
  const event = req.body;
  
  if (!event.id) {
    db.all("SELECT id FROM events", (err, ids) => {
      let nextId = "1";
      if (ids && ids.length > 0) {
        const numericIds = ids.map(item => parseInt(item.id)).filter(val => !isNaN(val));
        if (numericIds.length > 0) {
          nextId = String(Math.max(...numericIds) + 1);
        }
      }
      event.id = nextId;
      event.mockRegisteredOffset = 0;
      insertEvent(event, res);
    });
  } else {
    db.get("SELECT id FROM events WHERE id = ?", [event.id], (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (row) {
        const sql = `
          UPDATE events SET 
            title = ?, description = ?, department = ?, type = ?, date = ?, 
            time = ?, venue = ?, maxParticipants = ?, deadline = ?, 
            posterUrl = ?, tags = ?, isTeam = ?, teamSize = ?, 
            speakers = ?, agenda = ?, status = ?
          WHERE id = ?
        `;
        db.run(sql, [
          event.title,
          event.description,
          event.department,
          event.type,
          event.date,
          event.time,
          event.venue,
          parseInt(event.maxParticipants) || 100,
          event.deadline,
          event.posterUrl || '',
          JSON.stringify(event.tags || []),
          event.isTeam ? 1 : 0,
          parseInt(event.teamSize) || 1,
          JSON.stringify(event.speakers || []),
          JSON.stringify(event.agenda || []),
          event.status || 'Published',
          event.id
        ], function(err) {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json({ ...event, isTeam: !!event.isTeam });
        });
      } else {
        insertEvent(event, res);
      }
    });
  }
});

function insertEvent(event, res) {
  const sql = `
    INSERT INTO events (
      id, title, description, department, type, date, time, venue, 
      maxParticipants, mockRegisteredOffset, deadline, posterUrl, tags, 
      isTeam, teamSize, speakers, agenda, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(sql, [
    event.id,
    event.title,
    event.description,
    event.department,
    event.type,
    event.date,
    event.time,
    event.venue,
    parseInt(event.maxParticipants) || 100,
    event.mockRegisteredOffset || 0,
    event.deadline,
    event.posterUrl || '',
    JSON.stringify(event.tags || []),
    event.isTeam ? 1 : 0,
    parseInt(event.teamSize) || 1,
    JSON.stringify(event.speakers || []),
    JSON.stringify(event.agenda || []),
    event.status || 'Published'
  ], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ ...event, isTeam: !!event.isTeam });
  });
}

// 4. POST /api/registrations
app.post('/api/registrations', (req, res) => {
  const reg = req.body;
  
  if (!reg.id) {
    db.all("SELECT id FROM registrations", (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      let maxNum = 1000;
      if (rows && rows.length > 0) {
        rows.forEach(r => {
          const parts = r.id.split("-");
          const num = parseInt(parts[2]);
          if (!isNaN(num) && num > maxNum) {
            maxNum = num;
          }
        });
      }
      const nextNum = maxNum + 1;
      reg.id = `SYM-2025-${nextNum}`;
      
      const formatDate = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        const h = String(date.getHours()).padStart(2, '0');
        const min = String(date.getMinutes()).padStart(2, '0');
        return `${y}-${m}-${d} ${h}:${min}`;
      };
      
      reg.registrationDate = formatDate(new Date());
      reg.status = reg.status || 'Pending';
      insertRegistration(reg, res);
    });
  } else {
    db.get("SELECT id FROM registrations WHERE id = ?", [reg.id], (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (row) {
        const sql = `
          UPDATE registrations SET 
            eventId = ?, fullName = ?, email = ?, phone = ?, collegeDept = ?, 
            yearOfStudy = ?, teamName = ?, membersCount = ?, specialRequirements = ?, 
            status = ?
          WHERE id = ?
        `;
        db.run(sql, [
          reg.eventId,
          reg.fullName,
          reg.email,
          reg.phone,
          reg.collegeDept,
          reg.yearOfStudy,
          reg.teamName || '',
          parseInt(reg.membersCount) || 1,
          reg.specialRequirements || '',
          reg.status,
          reg.id
        ], function(err) {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json(reg);
        });
      } else {
        insertRegistration(reg, res);
      }
    });
  }
});

function insertRegistration(reg, res) {
  const sql = `
    INSERT INTO registrations (
      id, eventId, fullName, email, phone, collegeDept, yearOfStudy, 
      teamName, membersCount, specialRequirements, registrationDate, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(sql, [
    reg.id,
    reg.eventId,
    reg.fullName,
    reg.email,
    reg.phone,
    reg.collegeDept,
    reg.yearOfStudy,
    reg.teamName || '',
    parseInt(reg.membersCount) || 1,
    reg.specialRequirements || '',
    reg.registrationDate,
    reg.status
  ], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(reg);
  });
}

// 5. PUT /api/registrations/:id/status
app.put('/api/registrations/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const sql = "UPDATE registrations SET status = ? WHERE id = ?";
  db.run(sql, [status, id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: "Registration not found" });
      return;
    }
    db.get("SELECT * FROM registrations WHERE id = ?", [id], (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(row);
    });
  });
});

// Catch-all route to serve the React frontend index.html for any unknown requests
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
