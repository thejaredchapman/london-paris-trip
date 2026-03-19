const travelers = [
  {
    id: "jared",
    name: "Jared Chapman",
    shortName: "Jared",
    initial: "J",
    color: "#2b5797",
    origin: "LAX",
    airline: "TAP Portugal",
    confirmation: "CSOUCC",
    itineraryNumber: "73389479489043",
    cost: "$226.00",
    flightLegs: [
      { from: "LAX", to: "LIS", note: "TP 248 · 4:40 PM → 11:45 AM+1 · 11h 5m" },
      { from: "LIS", to: "LGW", note: "TP 1334 · 7:00 AM → 9:45 AM · 2h 45m" },
      { from: "LGW", to: "OPO", note: "TP 1331 · 9:15 PM → 11:40 PM · 2h 25m", return: true },
      { from: "OPO", to: "LIS", note: "TP 1935 · 10:30 PM → 11:20 PM · 50m", return: true },
      { from: "LIS", to: "LAX", note: "TP 249 · 3:05 PM → 7:30 PM · 12h 25m", return: true },
    ],
    arrival: { dayIndex: 1, time: "9:45 AM", airport: "LGW", label: "Gatwick" },
    departure: { dayIndex: 8, airport: "LGW", time: "9:15 PM", note: "LGW → OPO → LIS → LAX" },
    presentDays: [1, 2, 3, 4, 5, 6, 7, 8],
    airlineLink: "https://www.flytap.com/",
  },
  {
    id: "elias",
    name: "Elias Rios",
    shortName: "Elias",
    initial: "E",
    color: "#c0392b",
    origin: "ORD",
    airline: "American Airlines",
    confirmation: "IJGOAJ",
    flightLegs: [
      { from: "ORD", to: "LHR", note: "Direct to Heathrow" },
    ],
    arrival: { dayIndex: 1, time: "7:20 AM", airport: "LHR", label: "Heathrow" },
    departure: { dayIndex: 8, airport: "LHR", time: "12:15 PM", note: "LHR → ORD" },
    presentDays: [1, 2, 3, 4, 5, 6, 7, 8],
    airlineLink: "https://www.aa.com/",
  },
  {
    id: "devonte",
    name: "Devonte Washington",
    shortName: "Devonte",
    initial: "D",
    color: "#7b3fa0",
    origin: "ORD",
    airline: "Icelandair",
    confirmation: "BZRV3S",
    returnConfirmation: "C276HK",
    flightLegs: [
      { from: "ORD", to: "KEF", note: "Layover in Reykjavik" },
      { from: "KEF", to: "LGW", note: "Arrives Gatwick" },
      { from: "LGW", to: "KEF", note: "FI471 · 1:00 PM · 3h 15m" },
      { from: "KEF", to: "ORD", note: "FI853 · 4:25 PM · 6h 50m" },
    ],
    arrival: { dayIndex: 1, time: "11:45 AM", airport: "LGW", label: "Gatwick" },
    departure: { dayIndex: 8, airport: "LGW", time: "1:00 PM", note: "LGW → KEF → ORD (arrives 6:15 PM)" },
    presentDays: [1, 2, 3, 4, 5, 6, 7, 8],
    airlineLink: "https://www.icelandair.com/",
  },
  {
    id: "jordan",
    name: "Jordan Stafford",
    shortName: "Jordan",
    initial: "S",
    color: "#22853a",
    origin: "ORD",
    airline: "Icelandair",
    confirmation: "BZRV3S",
    returnConfirmation: "C276HK",
    flightLegs: [
      { from: "ORD", to: "KEF", note: "Layover in Reykjavik" },
      { from: "KEF", to: "LGW", note: "Arrives Gatwick" },
      { from: "LGW", to: "KEF", note: "FI471 · 1:00 PM · 3h 15m" },
      { from: "KEF", to: "ORD", note: "FI853 · 4:25 PM · 6h 50m" },
    ],
    arrival: { dayIndex: 1, time: "11:45 AM", airport: "LGW", label: "Gatwick" },
    departure: { dayIndex: 8, airport: "LGW", time: "1:00 PM", note: "LGW → KEF → ORD (arrives 6:15 PM)" },
    presentDays: [1, 2, 3, 4, 5, 6, 7, 8],
    airlineLink: "https://www.icelandair.com/",
  },
];

export function getTravelersForDay(dayIndex) {
  return travelers.filter((t) => t.presentDays.includes(dayIndex));
}

export function getArrivalsForDay(dayIndex) {
  return travelers
    .filter((t) => t.arrival.dayIndex === dayIndex)
    .sort((a, b) => {
      const timeA = parseTime(a.arrival.time);
      const timeB = parseTime(b.arrival.time);
      return timeA - timeB;
    });
}

export function getDeparturesForDay(dayIndex) {
  return travelers.filter((t) => t.departure.dayIndex === dayIndex);
}

function parseTime(timeStr) {
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return 0;
  let hours = parseInt(match[1]);
  const minutes = parseInt(match[2]);
  const period = match[3].toUpperCase();
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export default travelers;
