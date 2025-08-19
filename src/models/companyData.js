const companyData = {
  name: "Visijaya Insan Cemerlang",
  vision:
    "To build a service company which remains interfaced with changing global scenario, engaged in research and analysis and relevant inputs to deliver its expert services to commercial enterprises",
  mission:
    "We Shall offer a strong service support environment to our customers to any part the globe which will encompass Analysis, Design, technology, Service Support to provide user friendly and functional automation",
  history: [
    "Established on April 28, 2001",
    "Founded under Indonesia Jurisdiction as Visijaya Insan Cemerlang",
    "Continuous Growth & Innovation",
    "Growing with various Telecommunication and Data Communication Projects, serving major clients including Siemens, NSN, Ericsson, Telkomsel, XL, and Indosat",
  ],
  expertise: [
    "LOS Survey and Reporting",
    "SITAC until IMB Certificate & CME Work",
    "Installation, Test & Commissioning",
    "In Building Coverage Solutions",
    "Triple Play Services Implementation",
    "WiFi Project Solutions",
    "Network Optimization",
    "CCTV & Security Systems",
  ],
  experienceYears: 20,
  teamSize: 17,
  projectsCompleted: 100,
  contact: {
    address: "Jl. Melawai 22 Blok M Jakarta Selatan",
    phone: "021 7231005",
    mobile: "0812 9516 0907",
    email: ["wulanayuesti@gmail.com", "satmoko.bambang@gmail.com"],
    bank: "Bank Mandiri a.n. Visijaya Insan Cemerlang No. Rek: 136-00-105766-24",
    npwp: "02.043.862.8-505.000",
  },
};

const projects = [
  {
    id: 1,
    title: "TINEM Project",
    client: "PT Siemens Indonesia",
    services: ["SITAC-IMB", "Civil Supervision", "Mechanical & Electrical"],
    category: "Infrastructure",
    status: "Completed",
  },
  {
    id: 2,
    title: "IMB Project",
    client: "PT Telkomsel",
    services: ["Civil Supervision", "Mechanical & Electrical"],
    category: "Telecommunications",
    status: "Completed",
  },
  {
    id: 3,
    title: "Network Optimization",
    client: "PT Nokia Siemens Network & PT ADACellwork",
    services: ["Survey", "Drive Test", "Walk Test", "Network Optimization"],
    category: "Optimization",
    status: "Completed",
  },
  {
    id: 4,
    title: "WIFI Project",
    client: "PT Indosat Multi Media",
    services: [
      "Survey, Design and Implementation",
      "Installation, Test and Commissioning",
    ],
    category: "Wireless",
    status: "Completed",
  },
  {
    id: 5,
    title: "FTTH Project",
    client: "PT Lintas Arta co. Kopkarla & PT Telkom co. PT QDC Technologies",
    services: [
      "Survey, Design and Implementation",
      "Upgrade Networking Infrastructure",
    ],
    category: "Fiber Optics",
    status: "Completed",
  },
  {
    id: 6,
    title: "InBuilding Total Solution",
    client: "PT Nera Indonesia",
    services: [
      "InBuilding Coverage (Voice)",
      "Data communication (Internet, WIFI, CCTV)",
      "Building Management System",
    ],
    category: "Integrated Solutions",
    status: "Completed",
  },
];

const teamMembers = [
  {
    role: "Directors",
    count: "1st",
    description: "Strategic leadership and company direction",
  },
  {
    role: "Project Managers & Leaders",
    count: "2nd",
    description: "Project oversight and team coordination",
  },
  {
    role: "System Engineers & Testers",
    count: "3rd",
    description: "Technical implementation and quality assurance",
  },
  {
    role: "Service & Support",
    count: "4th",
    description: "Customer service and technical support",
  },
  {
    role: "Marketing",
    count: "5th",
    description: "Business development and client relations",
  },
];

export { companyData, projects, teamMembers };
