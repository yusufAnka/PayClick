export const currentUser = {
  name: "Musa Abdullahi",
  firstName: "Musa",
  phone: "0812 345 6789",
  avatar: "MA",
  bvnVerified: true,
  kycLevel: 3,
};

export const accounts = [
  {
    id: "gtb",
    bank: "GTBank",
    number: "0123456789",
    type: "savings",
    balance: 312500,
    color: "#FFF3E8",
    textColor: "#C85A00",
  },
  {
    id: "zen",
    bank: "Zenith",
    number: "2098765432",
    type: "current",
    balance: 280100,
    color: "#EAF1FF",
    textColor: "#1A56C4",
  },
  {
    id: "opa",
    bank: "OPay",
    number: "08031234567",
    type: "wallet",
    balance: 254720,
    color: "#EDF6EE",
    textColor: "#1A7A2E",
  },
];

export const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);

export const transactions = [
  {
    id: "t1",
    label: "Salary credit",
    bank: "GTBank",
    time: "09:14 AM",
    day: "Today",
    amount: 500000,
    type: "credit",
  },
  {
    id: "t2",
    label: "Transfer out",
    bank: "Zenith",
    time: "11:32 AM",
    day: "Today",
    amount: 80000,
    type: "debit",
  },
  {
    id: "t3",
    label: "Airtime purchase",
    bank: "OPay",
    time: "3:10 PM",
    day: "Yesterday",
    amount: 2000,
    type: "debit",
  },
  {
    id: "t4",
    label: "DSTV subscription",
    bank: "GTBank",
    time: "8:00 AM",
    day: "Yesterday",
    amount: 24500,
    type: "debit",
  },
  {
    id: "t5",
    label: "Cashback reward",
    bank: "OPay",
    time: "6:45 PM",
    day: "Yesterday",
    amount: 1200,
    type: "credit",
  },
  {
    id: "t6",
    label: "Kano Water Board",
    bank: "GTBank",
    time: "10:00 AM",
    day: "Mon 28 Apr",
    amount: 3200,
    type: "debit",
  },
  {
    id: "t7",
    label: "Transfer from Aisha",
    bank: "Zenith",
    time: "2:15 PM",
    day: "Mon 28 Apr",
    amount: 15000,
    type: "credit",
  },
];

export const contacts = [
  { id: "c1", name: "Fatima", initials: "FH", bank: "GTBank", number: "0123456789", color: "#D97A4B" },
  { id: "c2", name: "Sani", initials: "SD", bank: "Zenith", number: "2098765432", color: "#1A7A2E" },
  { id: "c3", name: "Ibrahim", initials: "IM", bank: "First Bank", number: "3345678901", color: "#7C5CBF" },
  { id: "c4", name: "Aisha", initials: "AB", bank: "UBA", number: "0456789012", color: "#C44B6B" },
  { id: "c5", name: "Yusuf", initials: "YM", bank: "Access", number: "0567890123", color: "#1A56C4" },
];

export const airtimeNetworks = [
  { id: "mtn", name: "MTN", color: "#FFC300" },
  { id: "airtel", name: "Airtel", color: "#E8001C" },
  { id: "glo", name: "Glo", color: "#128000" },
  { id: "9mobile", name: "9mobile", color: "#006E51" },
];

export const billCategories = [
  { id: "electricity", label: "Electricity", icon: "⚡", providers: ["AEDC", "EKEDC", "IBEDC", "PHEDC"] },
  { id: "cable", label: "Cable TV", icon: "📺", providers: ["DSTV", "GOtv", "Startimes"] },
  { id: "water", label: "Water", icon: "💧", providers: ["Kano Water Board", "RUGA Water Board", "Abuja Water Board"] },
  { id: "internet", label: "Internet", icon: "📶", providers: ["Spectranet", "Swift", "ipNX"] },
];

export const airtimeQuickAmounts = [100, 200, 500, 1000, 2000, 5000];
export const transferQuickAmounts = [1000, 2000, 5000, 10000, 20000, 50000];
