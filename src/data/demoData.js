// Session helpers
export const saveSession = (payload) => localStorage.setItem("rx-session", JSON.stringify(payload));
export const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem("rx-session") || "null");
  } catch {
    return null;
  }
};
export const clearSession = () => localStorage.removeItem("rx-session");

// Demo data
export const demoUsers = [
  {
    id: "U001",
    name: "Arun Kumar",
    rationNo: "RAT12345",
    email: "arun@example.com",
    mobile: "9876543210",
    aadhaar: "123456789012",
    role: "user",
    password: "user123"
  },
  {
    id: "U002",
    name: "Meena R",
    rationNo: "RAT54321",
    email: "meena@example.com",
    mobile: "9123456780",
    aadhaar: "987654321098",
    role: "user",
    password: "user123"
  },
  {
    id: "U003",
    name: "Vikram S",
    rationNo: "RAT55555",
    email: "vikram@example.com",
    mobile: "9000000001",
    aadhaar: "111122223333",
    role: "user",
    password: "user123"
  }
];

export const demoEmployees = [
  {
    id: "E001",
    name: "Sathish K",
    mobile: "9000011111",
    email:"abc@gmail.com",
    role: "staff",
    password: "staff123"
  },
  {
    id: "E002",
    name: "Priya M",
    mobile: "9000022222",
    email:"abc@.com",
    role: "staff",
    password: "staff123"
  }
];

export const demoAdmins = [
  {
    id: "A001",
    name: "Admin One",
    email: "admin1@rx.com",
    mobile: "9000090000",
    role: "admin",
    password: "admin123"
  }
];

export const demoProducts = [
  { id: "P001", name: "Rice (10kg)", price: 0, stock: 120, unit: "bag" },
  { id: "P002", name: "Wheat (5kg)", price: 0, stock: 95, unit: "bag" },
  { id: "P003", name: "Sugar (2kg)", price: 20, stock: 140, unit: "pack" },
  { id: "P004", name: "Kerosene (1L)", price: 15, stock: 60, unit: "bottle" },
  { id: "P005", name: "Dal (1kg)", price: 40, stock: 75, unit: "pack" }
];

export const demoTimeSlots = [
  { id: 1, year: 2025, month: "August", date: 25, start: "10:00", end: "11:00", status: "open" },
  { id: 2, year: 2025, month: "August", date: 26, start: "14:00", end: "15:00", status: "open" },
  { id: 3, year: 2025, month: "September", date: 5, start: "09:00", end: "10:00", status: "open" }
];

export const demoCardDetails = [
  { id: "C001", name: "Family Card - Kumar", members: 4, rationNo: "RAT12345" },
  { id: "C002", name: "Family Card - Meena", members: 3, rationNo: "RAT54321" },
  { id: "C003", name: "Family Card - Vikram", members: 5, rationNo: "RAT55555" },
  { id: "C004", name: "Family Card - Suresh", members: 2, rationNo: "RAT67890" },
  { id: "C005", name: "Family Card - Lakshmi", members: 6, rationNo: "RAT98765" }
];
