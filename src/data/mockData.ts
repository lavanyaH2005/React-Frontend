export type Department = "rooms" | "desks" | "parking";

export interface Resource {
  id: string;
  name: string;
  description: string;
  image: string;
  department: Department;
  availableTimes: string[];
  distance?: string;
  capacity?: number;
  floor?: string;
  slotNumber?: string;
  amenities?: string[];
}

export interface BookingRecord {
  id: string;
  resourceId: string;
  resourceName: string;
  department: Department;
  userId: string;
  userName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "confirmed" | "cancelled" | "waitlist";
  waitlistPosition?: number;
}

const ROOM_IMAGES = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571624436279-b272aff752b5?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
];

const DESK_IMAGES = [
  "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=400&h=300&fit=crop",
];

const PARKING_IMAGES = [
  "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1470224114660-3f6686c562eb?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1621929747188-0b4dc28498d6?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1545179405-dc638a48b8ae?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1604063165585-e79db0f1dc4a?w=400&h=300&fit=crop",
];

const TIME_SLOTS = [
  "08:00", "08:15", "08:30", "08:45",
  "09:00", "09:15", "09:30", "09:45",
  "10:00", "10:15", "10:30", "10:45",
  "11:00", "11:15", "11:30", "11:45",
  "12:00", "12:15", "12:30", "12:45",
  "13:00", "13:15", "13:30", "13:45",
  "14:00", "14:15", "14:30", "14:45",
  "15:00", "15:15", "15:30", "15:45",
  "16:00", "16:15", "16:30", "16:45",
  "17:00", "17:15", "17:30", "17:45",
  "18:00",
];

export { TIME_SLOTS };

function generateRooms(): Resource[] {
  const names = [
    "Summit Hall", "Innovation Lab", "Skyline Room", "Horizon Suite",
    "Echo Chamber", "Blueprint Studio", "Atlas Room", "Velocity Hub",
    "Zenith Lounge", "Nova Conference", "Apex Meeting Room", "Prism Space",
    "Cascade Room", "Elevate Suite", "Momentum Hall", "Synergy Lab",
    "Orbit Room", "Pinnacle Suite", "Vertex Hub", "Quantum Room",
  ];
  return names.map((name, i) => ({
    id: `ROOM-${String(i + 1).padStart(3, "0")}`,
    name,
    description: `A modern ${i % 2 === 0 ? "conference" : "meeting"} room equipped with ${i % 3 === 0 ? "video conferencing, whiteboard, and projector" : "smart TV, speaker system, and whiteboard"}. Ideal for ${Math.floor(Math.random() * 15 + 5)}-person meetings.`,
    image: ROOM_IMAGES[i % ROOM_IMAGES.length],
    department: "rooms" as Department,
    availableTimes: TIME_SLOTS.filter(() => Math.random() > 0.3),
    capacity: Math.floor(Math.random() * 20 + 4),
    floor: `Floor ${Math.floor(i / 4) + 1}`,
    distance: `${(Math.random() * 200 + 10).toFixed(0)}m from entrance`,
    amenities: ["WiFi", "Projector", "Whiteboard", ...(i % 2 === 0 ? ["Video Conf"] : ["Speaker"])],
  }));
}

function generateDesks(): Resource[] {
  const names = [
    "Focus Pod A1", "Creative Desk B2", "Quiet Zone C3", "Collab Station D4",
    "Window Seat E5", "Standing Desk F6", "Corner Booth G7", "Open Bay H8",
    "Executive Desk I9", "Hot Desk J10", "Tech Bench K11", "Ergonomic L12",
    "Sunrise Desk M13", "Garden View N14", "Loft Space O15", "Mezzanine P16",
    "Terrace Desk Q17", "Library Nook R18", "Hub Station S19", "Flex Desk T20",
  ];
  return names.map((name, i) => ({
    id: `DESK-${String(i + 1).padStart(3, "0")}`,
    name,
    description: `${i % 2 === 0 ? "A private" : "A shared"} workspace with ergonomic chair, ${i % 3 === 0 ? "dual monitor setup" : "adjustable desk"}, power outlets, and high-speed WiFi. Perfect for focused individual work.`,
    image: DESK_IMAGES[i % DESK_IMAGES.length],
    department: "desks" as Department,
    availableTimes: TIME_SLOTS.filter(() => Math.random() > 0.25),
    floor: `Floor ${Math.floor(i / 5) + 1}`,
    distance: `${(Math.random() * 150 + 5).toFixed(0)}m from elevator`,
    amenities: ["WiFi", "Power Outlet", ...(i % 2 === 0 ? ["Monitor", "Locker"] : ["Desk Lamp"])],
  }));
}

function generateParking(): Resource[] {
  const zones = ["A", "B", "C", "D"];
  return Array.from({ length: 20 }, (_, i) => {
    const zone = zones[i % zones.length];
    const num = Math.floor(i / 4) + 1;
    return {
      id: `PARK-${zone}${String(num).padStart(2, "0")}`,
      name: `Parking Slot ${zone}-${num}`,
      slotNumber: `${zone}-${num}`,
      description: `${i % 3 === 0 ? "Covered" : "Open"} parking slot in Zone ${zone}, ${i % 2 === 0 ? "near elevator access" : "near main entrance"}. ${i % 4 === 0 ? "EV charging available." : "Standard slot."}`,
      image: PARKING_IMAGES[i % PARKING_IMAGES.length],
      department: "parking" as Department,
      availableTimes: TIME_SLOTS.filter(() => Math.random() > 0.2),
      distance: `${(Math.random() * 300 + 20).toFixed(0)}m from building`,
      amenities: ["Covered", ...(i % 4 === 0 ? ["EV Charging"] : []), ...(i % 2 === 0 ? ["Security Camera"] : [])],
    };
  });
}

export const MOCK_ROOMS = generateRooms();
export const MOCK_DESKS = generateDesks();
export const MOCK_PARKING = generateParking();

export const ALL_RESOURCES: Resource[] = [...MOCK_ROOMS, ...MOCK_DESKS, ...MOCK_PARKING];

export function getResourcesByDepartment(dept: Department): Resource[] {
  switch (dept) {
    case "rooms": return MOCK_ROOMS;
    case "desks": return MOCK_DESKS;
    case "parking": return MOCK_PARKING;
  }
}

// Mock bookings
let mockBookings: BookingRecord[] = [
  { id: "BK-001", resourceId: "ROOM-001", resourceName: "Summit Hall", department: "rooms", userId: "3", userName: "Regular User", date: "2026-02-22", startTime: "10:00", endTime: "11:00", status: "confirmed" },
  { id: "BK-002", resourceId: "DESK-003", resourceName: "Quiet Zone C3", department: "desks", userId: "3", userName: "Regular User", date: "2026-02-22", startTime: "09:00", endTime: "12:00", status: "confirmed" },
  { id: "BK-003", resourceId: "PARK-A01", resourceName: "Parking Slot A-1", department: "parking", userId: "3", userName: "Regular User", date: "2026-02-21", startTime: "08:00", endTime: "18:00", status: "confirmed" },
];

export function getBookings(): BookingRecord[] {
  return [...mockBookings];
}

export function getBookingsByUser(userId: string): BookingRecord[] {
  return mockBookings.filter(b => b.userId === userId);
}

export function getBookingsByDepartment(dept: Department): BookingRecord[] {
  return mockBookings.filter(b => b.department === dept);
}

export function addBooking(booking: Omit<BookingRecord, "id">): BookingRecord {
  const newBooking = { ...booking, id: `BK-${String(mockBookings.length + 1).padStart(3, "0")}` };
  mockBookings = [...mockBookings, newBooking];
  return newBooking;
}

export function cancelBooking(bookingId: string): BookingRecord | null {
  const idx = mockBookings.findIndex(b => b.id === bookingId);
  if (idx === -1) return null;
  mockBookings = mockBookings.map(b => b.id === bookingId ? { ...b, status: "cancelled" } : b);
  return mockBookings[idx];
}

// Waitlist
let waitlists: Record<string, { userId: string; userName: string; timestamp: number }[]> = {};

export function getWaitlist(resourceId: string, date: string, time: string): typeof waitlists[string] {
  const key = `${resourceId}-${date}-${time}`;
  return waitlists[key] || [];
}

export function joinWaitlist(resourceId: string, date: string, time: string, userId: string, userName: string) {
  const key = `${resourceId}-${date}-${time}`;
  if (!waitlists[key]) waitlists[key] = [];
  waitlists[key].push({ userId, userName, timestamp: Date.now() });
  return waitlists[key].length;
}

export const DEPT_LABELS: Record<Department, string> = {
  rooms: "Conference Rooms",
  desks: "Individual Desks",
  parking: "Parking Slots",
};
