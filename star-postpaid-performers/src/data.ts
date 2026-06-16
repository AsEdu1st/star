import { StaffMember, CompetitionSettings } from "./types";

export const DEFAULT_STAFF: StaffMember[] = [
  {
    id: "1",
    name: "Kasun Perera",
    branch: "Colombo 03",
    count: 47,
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
  },
  {
    id: "2",
    name: "Nimesha Fernando",
    branch: "Nugegoda",
    count: 63,
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
  },
  {
    id: "3",
    name: "Tharaka Silva",
    branch: "Kandy",
    count: 31,
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces",
  },
  {
    id: "4",
    name: "Dilhara Jayasuriya",
    branch: "Colombo 03",
    count: 58,
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
  },
  {
    id: "5",
    name: "Sandun Rajapaksa",
    branch: "Nugegoda",
    count: 72,
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=faces",
  },
  {
    id: "6",
    name: "Chamara Wickramasinghe",
    branch: "Galle",
    count: 19,
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces",
  },
  {
    id: "7",
    name: "Amali Bandara",
    branch: "Kandy",
    count: 60,
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=faces",
  },
  {
    id: "8",
    name: "Pradeep Mendis",
    branch: "Galle",
    count: 44,
    img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop&crop=faces",
  },
];

export const DEFAULT_SETTINGS: CompetitionSettings = {
  targetCount: 60,
  endDate: (() => {
    // Default to the end of today or 3 days from now for active countdown demonstration
    const date = new Date();
    date.setDate(date.getDate() + 3); // Default 3 days from today
    return date.toISOString().split("T")[0];
  })(),
  title: "Star Postpaid Performers",
  companyName: "Softlogic International PVT LTD",
};
