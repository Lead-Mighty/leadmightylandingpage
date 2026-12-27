// The invented people of the captures: the same names, for the same seed
// accounts, as the English captures (scripts/capture-function-stories.mjs in
// the HRMS repo), so Serena Wong is one person on both sites. Imported staff
// have real-looking names and are always renamed.

export const SEED = [
  [/brianyuk@gmail\.com/gi, "dave.ong@leadmighty.com"],
  [/\bbrian Yuk\b/gi, "Dave Ong"],
  [/\bstaff 1\b/g, "Wei Lin Tan"],
  [/\bstaff 2\b/g, "Marcus Lim"],
  [/\bstaff 3\b/g, "Priya Nair"],
  [/\bstaff 4\b/g, "Jonathan Goh"],
  [/\bstaff 5\b/g, "Aisyah Rahman"],
  [/\bhod 1\b/g, "Rachel Chua"],
  [/\bhod 2\b/g, "Adrian Koh"],
  [/\bmanager 1\b/g, "Nurul Huda"],
  [/\bmanager 2\b/g, "Kevin Teo"],
  [/\bfinance 1\b/g, "Serena Wong"],
  [/\bhr 1\b/g, "Farah Osman"],
  [/\bceo 1\b/g, "David Lee"],
  // A test account with a real-looking name.
  [/\bKa Chyun(?: Lee)?\b/g, "Hui Min Lee"],
  [/\bLead Mighty\b(?! ?HR| Pte)/g, "Mei Ling Ong"],
  [/\bEMPLOYEE A\b/g, "Jia Hui Tan"],
  [/\bEMPLOYEE B\b/g, "Kai Xiang Lim"],
  // A bullet saved twice-encoded in the local data.
  [/\s*Ã\S*\s*/g, " · "],
];

// Imported staff, as the app prints them ("First Last").
const IMPORTED = [
  "Krista Orcutt", "Cora Soto", "James Millen", "Tara Applewhite", "Devin Lear", "Lucile Sexton",
  "Jarrod Faith", "Terry Gross", "Jim Martin", "Kathy Weatherby", "Nancy Garcia", "Joel Thomas",
  "Alan Ruley", "Jose D. Skaggs", "Richard L. Anderson", "Eddie Mangual", "Kimberly Vos",
  "Eric V. White", "Beverly Escobar", "Richard Guard", "Michael Atwood", "Otis Ballenger",
  "Reina Shuffler", "Raymond Kruger", "Amos Bowes", "Donald Jackson", "Sylvia Saenz", "Sherrie Landry",
  "Idham Ugo Hawari", "Gigih Wahyu Wibowo", "Pandu Lanang Turonggo Jati", "Fajar Rizky Kurniawan",
  "Atika Indra Pratiwi", "Andrea Noviana", "Anisah Faradila", "Ha Manh Dong", "Ho Chau Nhat",
  "Krytal Tran Dang Bao Tran", "Risa Pham Thi Hong Nhung", "Pham Nguyen To Uyen", "Nguyen Huu Tri",
  "Renny Nguyen Thi Thanh Ngan", "Kayla Nguyen Thi Kim Huong", "Nguyen Anh Kiet", "Nguen Ngoc Quan",
  "Vo Minh Quan", "Prapunt Harnchai", "Thet Zaw Aung", "Chalermvirut Saksriwattanar",
  "Chawanwit Khantawat", "Decharkom Pordee", "Nawfan Wangbenmad", "Amonrat Thongchomphu",
  "kamolchut Hattakitjumroen", "Montree Amatasuwan", "Chanatip Chueamvarasart", "Thean Ngampromsup",
  "Jr. Jaime Malto", "Fernando Navarro", "Loise Leanne Gentiloso Pangilinan", "Lou Jhea Catiil",
  "Mark Felix Alido", "Christine Libertino Rivera", "Lhorenz Ghene Quintana", "Jayson Kith Rapada",
  "Marlon Ramirez", "Franshelyn Nichole Perez", "Joshua Geridig", "Achillea Avian Manalang Nicolas",
  "Ian Felix M. Del Rosario", "Muhamad Amir Aqmal", "Muhammad Amireusoffe",
  "Nur Afifa Nuha Binti Mohd Nazri", "Chan Sothereak", "Kry Vireak", "Teb Botumpanha", "Samnang Youn",
];
const FIRSTS = [
  "Jia Hui", "Wei Jie", "Hui Min", "Kai Xiang", "Shu Ting", "Zhi Hao", "Li Ying", "Jun Jie", "Xin Yi",
  "Ming Hao", "Pei Shan", "Yong Sheng", "Siew Ling", "Boon Kiat", "Mei Xuan", "Hafiz", "Nur Izzah",
  "Farid", "Syafiqah", "Irfan", "Kavya", "Arjun", "Divya", "Ravi", "Meera", "Ethan", "Natalie", "Ryan",
  "Sarah", "Daniel", "Joanne", "Bryan", "Clarissa", "Gabriel", "Hannah", "Isaac", "Jasmine", "Kenneth",
  "Lydia", "Shawn",
];
const LASTS = [
  "Tan", "Lim", "Ng", "Wong", "Goh", "Chua", "Chan", "Koh", "Teo", "Ang", "Yeo", "Tay", "Ho", "Low", "Sim",
  "Chong", "Quek", "Foo", "Seah", "Toh", "Rahman", "Hassan", "Aziz", "Kumar", "Pillai", "Menon", "Raj",
  "Das", "Fernandez", "Loh",
];
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const NAME_MAP = [
  ...SEED.map(([re, to]) => [re.source, re.flags, to]),
  ...IMPORTED.map((name, i) => [`\\b${escape(name)}\\b`, "g", `${FIRSTS[i % FIRSTS.length]} ${LASTS[(i * 7) % LASTS.length]}`]),
];
export const INITIALS = { S1: "WT", S2: "ML", S3: "PN", S4: "JG", S5: "AR", H1: "RC", H2: "AK", M1: "NH", M2: "KT", F1: "SW", C1: "DL", H: "F" };
// Boards that print first names only ("hod", "staff") get one per seat, in
// the order they appear.
export const FIRST_ONLY = {
  ceo: ["David"],
  finance: ["Serena"],
  hr: ["Farah"],
  hod: ["Rachel", "Adrian"],
  manager: ["Nurul", "Kevin"],
  staff: ["Marcus", "Priya", "Jonathan", "Aisyah"],
};
