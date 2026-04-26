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
  hpcnaVerified: boolean;
  hpcnaNumber?: string;
  yearsExperience?: number;
  languages?: string[];
  modes: string[];
  nextAvailable: string;
  profileStatus?: "draft" | "active" | "suspended";
}

export interface Session {
  id: string;
  therapistInitials: string;
  therapistName: string;
  specialty: string;
  dateTime: string;
  mode: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  // EFT Bridge
  referenceId?: string;
  paymentStatus?: "unpaid" | "pending_verification" | "paid" | "refunded";
  amount?: number;
  // Video Call
  meetingLink?: string;
  meetingProvider?: "google_meet" | "zoom";
  meetingId?: string;
  meetingPassword?: string;
}

export interface Patient {
  id: string;
  initials: string;
  name: string;
  age: number;
  concern: string;
  lastSession: string;
  nextSession: string;
  status: "active" | "new" | "paused";
  sessionsCompleted: number;
}

export interface VerificationItem {
  id: string;
  therapistName: string;
  therapistInitials: string;
  hpcnaNumber: string;
  documentRef: string;
  specialty: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  rejectionReason?: string;
}

export interface Transaction {
  id: string;
  referenceId: string;
  clientName: string;
  therapistName: string;
  therapistInitials: string;
  amount: number;
  serviceFee: number;
  therapistPayout: number;
  eftStatus: "pending" | "verified" | "failed";
  payoutStatus: "unclaimed" | "claimed" | "settled";
  dateTime: string;
}

// Namibian banks for EFT payouts
export const namibianBanks = [
  "Bank Windhoek",
  "FNB Namibia",
  "Nedbank Namibia",
  "Standard Bank Namibia",
  "Trustco Bank",
];

export const therapists: Therapist[] = [
  {
    id: "1",
    initials: "MK",
    name: "Dr. Martha Kandjii",
    title: "Clinical Specialist",
    location: "Windhoek",
    specialty: "Clinical Psychology",
    description: "Focusing on anxiety and corporate burnout management in high-stress environments. 15 years of dedicated practice.",
    price: 850,
    rating: 4.9,
    reviewCount: 127,
    available: true,
    hpcnaVerified: true,
    hpcnaNumber: "HPCNA-PSY-2020-0087",
    yearsExperience: 15,
    languages: ["English", "Afrikaans"],
    modes: ["Video Call", "In-Person"],
    nextAvailable: "Tomorrow, 09:00",
    profileStatus: "active",
  },
  {
    id: "2",
    initials: "VN",
    name: "Dr. V. Namupala",
    title: "Trauma Recovery",
    location: "Oshakati",
    specialty: "Trauma & Family Therapy",
    description: "Specialized support for family dynamics and trauma resolution with 12 years experience in northern Namibia.",
    price: 720,
    rating: 4.8,
    reviewCount: 89,
    available: true,
    hpcnaVerified: true,
    hpcnaNumber: "HPCNA-PSY-2018-0033",
    yearsExperience: 12,
    languages: ["English", "Oshiwambo"],
    modes: ["Video Call", "Phone Call"],
    nextAvailable: "Thu, 10:30",
    profileStatus: "active",
  },
  {
    id: "3",
    initials: "SS",
    name: "Dr. S. Shikongo",
    title: "Clinical Psychology",
    location: "Windhoek",
    specialty: "Clinical Psychology",
    description: "Compassionate approach to depression, anxiety, and personal growth. Fluent in Oshiwambo and English.",
    price: 900,
    rating: 5.0,
    reviewCount: 204,
    available: true,
    hpcnaVerified: true,
    hpcnaNumber: "HPCNA-PSY-2019-0042",
    yearsExperience: 8,
    languages: ["English", "Oshiwambo"],
    modes: ["Video Call", "In-Person"],
    nextAvailable: "Today, 14:00",
    profileStatus: "active",
  },
  {
    id: "4",
    initials: "KH",
    name: "Dr. K. Hengari",
    title: "Youth Counselor",
    location: "Swakopmund",
    specialty: "Adolescent Psychology",
    description: "Working with teens and young adults navigating identity, academic pressure, and family expectations.",
    price: 680,
    rating: 4.7,
    reviewCount: 56,
    available: true,
    hpcnaVerified: false,
    hpcnaNumber: "HPCNA-PSY-2024-0112",
    yearsExperience: 5,
    languages: ["English"],
    modes: ["Video Call"],
    nextAvailable: "Fri, 08:00",
    profileStatus: "draft",
  },
  {
    id: "5",
    initials: "AM",
    name: "Dr. A. Mwilima",
    title: "Grief Counselor",
    location: "Katima Mulilo",
    specialty: "Grief & Loss Counseling",
    description: "Supporting individuals through loss, bereavement, and life transitions with cultural sensitivity.",
    price: 650,
    rating: 4.9,
    reviewCount: 73,
    available: false,
    hpcnaVerified: false,
    hpcnaNumber: "HPCNA-PSY-2024-0098",
    yearsExperience: 9,
    languages: ["English", "Silozi"],
    modes: ["Video Call", "Phone Call"],
    nextAvailable: "Next Mon, 11:00",
    profileStatus: "draft",
  },
  {
    id: "6",
    initials: "TN",
    name: "Dr. T. Ndlovu",
    title: "Relationship Therapist",
    location: "Windhoek",
    specialty: "Couples & Relationship Therapy",
    description: "Helping couples rebuild trust, improve communication, and strengthen their bond. LGBTQ+ affirming.",
    price: 950,
    rating: 4.8,
    reviewCount: 112,
    available: true,
    hpcnaVerified: true,
    hpcnaNumber: "HPCNA-PSY-2017-0021",
    yearsExperience: 10,
    languages: ["English", "German"],
    modes: ["Video Call", "In-Person"],
    nextAvailable: "Wed, 15:00",
    profileStatus: "active",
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
    referenceId: "BM-10291",
    paymentStatus: "paid",
    amount: 900,
    meetingLink: "https://meet.google.com/bm-abc-defg-hij",
    meetingProvider: "google_meet",
    meetingId: "BM-GM-ABC123-XYZ9",
  },
  {
    id: "2",
    therapistInitials: "MK",
    therapistName: "Dr. Martha Kandjii",
    specialty: "Clinical Specialist",
    dateTime: "Thu, 10:30 (WAT)",
    mode: "In-Person",
    status: "pending",
    referenceId: "BM-10292",
    paymentStatus: "pending_verification",
    amount: 850,
  },
  {
    id: "3",
    therapistInitials: "TN",
    therapistName: "Dr. T. Ndlovu",
    specialty: "Relationship Therapist",
    dateTime: "Fri, 15:00 (WAT)",
    mode: "Video Call",
    status: "pending",
    referenceId: "BM-10293",
    paymentStatus: "unpaid",
    amount: 950,
    meetingLink: "https://zoom.us/j/BM123456789",
    meetingProvider: "zoom",
    meetingId: "BM-ZM-ZMN456-ABC7",
    meetingPassword: "bmX7k2pQ",
  },
  {
    id: "4",
    therapistInitials: "KH",
    therapistName: "Dr. K. Hengari",
    specialty: "Youth Counselor",
    dateTime: "Last Mon, 08:00 (WAT)",
    mode: "Video Call",
    status: "completed",
    referenceId: "BM-10288",
    paymentStatus: "paid",
    amount: 680,
    meetingLink: "https://meet.google.com/bm-xyz-abcd-efg",
    meetingProvider: "google_meet",
    meetingId: "BM-GM-OLD123-SESS",
  },
];

// Therapist's patients
export const patients: Patient[] = [
  {
    id: "1",
    initials: "JD",
    name: "John Doe",
    age: 34,
    concern: "Anxiety management",
    lastSession: "Yesterday",
    nextSession: "Today, 14:00",
    status: "active",
    sessionsCompleted: 8,
  },
  {
    id: "2",
    initials: "LM",
    name: "Lisa Mumbua",
    age: 28,
    concern: "Depression & self-esteem",
    lastSession: "3 days ago",
    nextSession: "Tomorrow, 09:00",
    status: "active",
    sessionsCompleted: 12,
  },
  {
    id: "3",
    initials: "PK",
    name: "Peter Kaurimuje",
    age: 42,
    concern: "Corporate burnout",
    lastSession: "1 week ago",
    nextSession: "Pending booking",
    status: "paused",
    sessionsCompleted: 4,
  },
  {
    id: "4",
    initials: "AN",
    name: "Aina Nangolo",
    age: 19,
    concern: "New patient - General assessment",
    lastSession: "N/A",
    nextSession: "Today, 16:00",
    status: "new",
    sessionsCompleted: 0,
  },
  {
    id: "5",
    initials: "BM",
    name: "Berta Muinjo",
    age: 55,
    concern: "Grief & loss",
    lastSession: "2 days ago",
    nextSession: "Fri, 11:00",
    status: "active",
    sessionsCompleted: 6,
  },
];

// Admin verification queue
export const verificationQueue: VerificationItem[] = [
  {
    id: "1",
    therapistName: "Dr. K. Hengari",
    therapistInitials: "KH",
    hpcnaNumber: "HPCNA-PSY-2024-0112",
    documentRef: "PSY-2024-0112",
    specialty: "Adolescent Psychology",
    submittedAt: "2 days ago",
    status: "pending",
  },
  {
    id: "2",
    therapistName: "Dr. A. Mwilima",
    therapistInitials: "AM",
    hpcnaNumber: "HPCNA-PSY-2024-0098",
    documentRef: "PSY-2024-0098",
    specialty: "Grief & Loss Counseling",
    submittedAt: "5 days ago",
    status: "pending",
  },
  {
    id: "3",
    therapistName: "Dr. T. Ndlovu",
    therapistInitials: "TN",
    hpcnaNumber: "HPCNA-PSY-2017-0021",
    documentRef: "PSY-2017-0021",
    specialty: "Couples & Relationship Therapy",
    submittedAt: "Reviewed Apr 20",
    status: "approved",
  },
];

// Admin financial transactions (EFT reconciliation)
export const transactions: Transaction[] = [
  {
    id: "1",
    referenceId: "BM-10291",
    clientName: "John Doe",
    therapistName: "Dr. S. Shikongo",
    therapistInitials: "SS",
    amount: 900,
    serviceFee: 45,
    therapistPayout: 855,
    eftStatus: "verified",
    payoutStatus: "settled",
    dateTime: "2 days ago",
  },
  {
    id: "2",
    referenceId: "BM-10292",
    clientName: "John Doe",
    therapistName: "Dr. Martha Kandjii",
    therapistInitials: "MK",
    amount: 850,
    serviceFee: 42,
    therapistPayout: 808,
    eftStatus: "pending",
    payoutStatus: "unclaimed",
    dateTime: "Today",
  },
  {
    id: "3",
    referenceId: "BM-10290",
    clientName: "Lisa Mumbua",
    therapistName: "Dr. Martha Kandjii",
    therapistInitials: "MK",
    amount: 850,
    serviceFee: 42,
    therapistPayout: 808,
    eftStatus: "verified",
    payoutStatus: "claimed",
    dateTime: "3 days ago",
  },
  {
    id: "4",
    referenceId: "BM-10289",
    clientName: "Peter Kaurimuje",
    therapistName: "Dr. V. Namupala",
    therapistInitials: "VN",
    amount: 720,
    serviceFee: 36,
    therapistPayout: 684,
    eftStatus: "verified",
    payoutStatus: "settled",
    dateTime: "5 days ago",
  },
  {
    id: "5",
    referenceId: "BM-10293",
    clientName: "Aina Nangolo",
    therapistName: "Dr. T. Ndlovu",
    therapistInitials: "TN",
    amount: 950,
    serviceFee: 47,
    therapistPayout: 903,
    eftStatus: "pending",
    payoutStatus: "unclaimed",
    dateTime: "Today",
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
