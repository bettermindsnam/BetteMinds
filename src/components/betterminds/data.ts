export interface Therapist {
  id: string;
  initials: string;
  name: string;
  title: string;
  location: string;
  specialty: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  available: boolean;
  modes: string[];
  nextAvailable: string;
}

export interface Session {
  id: string;
  therapistInitials: string;
  therapistName: string;
  specialty: string;
  dateTime: string;
  mode: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
}

export const therapists: Therapist[] = [
  {
    id: "1",
    initials: "MK",
    name: "Dr. Martha Kandjii",
    title: "Clinical Specialist",
    location: "Windhoek",
    specialty: "Clinical Psychology",
    description:
      "Focusing on anxiety and corporate burnout management in high-stress environments. 15 years of dedicated practice.",
    price: 850,
    rating: 4.9,
    reviewCount: 127,
    available: true,
    modes: ["Video Call", "In-Person"],
    nextAvailable: "Tomorrow, 09:00",
  },
  {
    id: "2",
    initials: "VN",
    name: "Dr. V. Namupala",
    title: "Trauma Recovery",
    location: "Oshakati",
    specialty: "Trauma & Family Therapy",
    description:
      "Specialized support for family dynamics and trauma resolution with 12 years experience in northern Namibia.",
    price: 720,
    rating: 4.8,
    reviewCount: 89,
    available: true,
    modes: ["Video Call", "Phone Call"],
    nextAvailable: "Thu, 10:30",
  },
  {
    id: "3",
    initials: "SS",
    name: "Dr. S. Shikongo",
    title: "Clinical Psychology",
    location: "Windhoek",
    specialty: "Clinical Psychology",
    description:
      "Compassionate approach to depression, anxiety, and personal growth. Fluent in Oshiwambo and English.",
    price: 900,
    rating: 5.0,
    reviewCount: 204,
    available: true,
    modes: ["Video Call", "In-Person"],
    nextAvailable: "Today, 14:00",
  },
  {
    id: "4",
    initials: "KH",
    name: "Dr. K. Hengari",
    title: "Youth Counselor",
    location: "Swakopmund",
    specialty: "Adolescent Psychology",
    description:
      "Working with teens and young adults navigating identity, academic pressure, and family expectations.",
    price: 680,
    rating: 4.7,
    reviewCount: 56,
    available: true,
    modes: ["Video Call"],
    nextAvailable: "Fri, 08:00",
  },
  {
    id: "5",
    initials: "AM",
    name: "Dr. A. Mwilima",
    title: "Grief Counselor",
    location: "Katima Mulilo",
    specialty: "Grief & Loss Counseling",
    description:
      "Supporting individuals through loss, bereavement, and life transitions with cultural sensitivity.",
    price: 650,
    rating: 4.9,
    reviewCount: 73,
    available: false,
    modes: ["Video Call", "Phone Call"],
    nextAvailable: "Next Mon, 11:00",
  },
  {
    id: "6",
    initials: "TN",
    name: "Dr. T. Ndlovu",
    title: "Relationship Therapist",
    location: "Windhoek",
    specialty: "Couples & Relationship Therapy",
    description:
      "Helping couples rebuild trust, improve communication, and strengthen their bond. LGBTQ+ affirming.",
    price: 950,
    rating: 4.8,
    reviewCount: 112,
    available: true,
    modes: ["Video Call", "In-Person"],
    nextAvailable: "Wed, 15:00",
  },
];

export const sessions: Session[] = [
  {
    id: "1",
    therapistInitials: "SS",
    therapistName: "Dr. S. Shikongo",
    specialty: "Clinical Psychologist",
    dateTime: "Today, 14:00 (WAT)",
    mode: "Video Call",
    status: "confirmed",
  },
  {
    id: "2",
    therapistInitials: "MK",
    therapistName: "Dr. Martha Kandjii",
    specialty: "Clinical Specialist",
    dateTime: "Thu, 10:30 (WAT)",
    mode: "In-Person",
    status: "pending",
  },
  {
    id: "3",
    therapistInitials: "TN",
    therapistName: "Dr. T. Ndlovu",
    specialty: "Relationship Therapist",
    dateTime: "Fri, 15:00 (WAT)",
    mode: "Video Call",
    status: "pending",
  },
  {
    id: "4",
    therapistInitials: "KH",
    therapistName: "Dr. K. Hengari",
    specialty: "Youth Counselor",
    dateTime: "Last Mon, 08:00 (WAT)",
    mode: "Video Call",
    status: "completed",
  },
];

export const specialties = [
  "All Specialties",
  "Clinical Psychology",
  "Trauma & Family Therapy",
  "Adolescent Psychology",
  "Grief & Loss Counseling",
  "Couples & Relationship Therapy",
  "Corporate Burnout",
  "Anxiety Management",
];

export const locations = [
  "All Locations",
  "Windhoek",
  "Oshakati",
  "Swakopmund",
  "Katima Mulilo",
  "Walvis Bay",
];
