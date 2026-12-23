/* data.js: packages, instructors, vehicles and the weekly slot grid. "image" is a Pexels photo number (see CREDITS.md). */
'use strict';
const PACKAGES = [
  { id: "beginner-auto", name: "Beginner, automatic", lessons: 12, minutesPerLesson: 60, vehicle: "Sedan", transmission: "Automatic", price: 11500, level: "First time driver", image: "11160619", popular: true,
    summary: "The shortest way to confident city driving. No clutch to manage, so you spend the time on traffic and judgement.",
    includes: ["12 one-to-one road lessons", "2 theory classes", "Fuel and training car", "One mock test"], excludes: ["Licence and BRTA fees", "Medical certificate", "Extra lessons"] },
  { id: "beginner-manual", name: "Beginner, manual", lessons: 16, minutesPerLesson: 60, vehicle: "Hatchback", transmission: "Manual", price: 12500, level: "First time driver", image: "14724241",
    summary: "Clutch control first, traffic second. Learn manual and you can drive almost any car on the road.",
    includes: ["16 one-to-one road lessons", "2 theory classes", "Slope and clutch practice", "Fuel and training car", "One mock test"], excludes: ["Licence and BRTA fees", "Medical certificate", "Extra lessons"] },
  { id: "refresher", name: "Refresher", lessons: 6, minutesPerLesson: 60, vehicle: "Hatchback or sedan", transmission: "Your choice", price: 5500, level: "Holds a licence", image: "20328878",
    summary: "You have a licence but not the confidence. Six lessons on parking, lane discipline and busy junctions.",
    includes: ["6 one-to-one road lessons", "Parking session", "Fuel and training car"], excludes: ["Theory classes", "Mock test"] },
  { id: "women-only", name: "Women-only batch", lessons: 14, minutesPerLesson: 60, vehicle: "Sedan", transmission: "Automatic or manual", price: 13500, level: "First time driver", image: "6817008",
    summary: "Women instructors, a women-only theory class and pickup from your gate.",
    includes: ["14 one-to-one road lessons", "2 women-only theory classes", "Pickup inside our service areas", "Fuel and training car", "One mock test"], excludes: ["Licence and BRTA fees", "Medical certificate"] },
  { id: "motorcycle", name: "Motorcycle", lessons: 8, minutesPerLesson: 60, vehicle: "125 cc motorcycle", transmission: "Manual", price: 6000, level: "First time rider", image: "9607264",
    summary: "Balance, braking and road position on a closed ground before you meet traffic.",
    includes: ["8 riding lessons", "1 theory class", "Helmet, gloves and knee guards", "Fuel and training bike"], excludes: ["Licence and BRTA fees", "Personal riding gear"] },
  { id: "light-professional", name: "Light vehicle, professional prep", lessons: 20, minutesPerLesson: 60, vehicle: "Sedan and microbus", transmission: "Manual", price: 18500, level: "Planning to drive for work", image: "11493468",
    summary: "For people who plan to drive for a living. Longer routes, night driving, vehicle checks and passenger care.",
    includes: ["20 one-to-one road lessons", "4 theory classes", "Night driving session", "Daily vehicle check training", "Two mock tests"], excludes: ["Licence and BRTA fees", "Medical certificate", "Job placement"] }
];
/* Order of topics. Each package spreads its lessons over the topics that fit it. */
const TOPICS = [
  ["Cockpit drill, seat, mirrors and seatbelt", "all"], ["Moving off and stopping smoothly", "all"], ["Clutch bite and gear changes", "manual"], ["Steering, turns and road position", "all"],
  ["Slope start and low-speed control", "manual"], ["Junctions, signals and right of way", "all"], ["Lane discipline and overtaking", "all"], ["Reverse, parallel and bay parking", "car"],
  ["Night driving and lights", "all"], ["Highway awareness and safe distance", "all"], ["Mock test with written feedback", "all"]
];
const INSTRUCTORS = [
  { id: "rafiq", name: "Rafiqul Hasan", years: 14, languages: ["Bangla", "English"], specialty: "Manual and slope control", photo: "https://i.pravatar.cc/480?img=53", hint: "Mostly mornings" },
  { id: "nusrat", name: "Nusrat Jahan", years: 8, languages: ["Bangla", "English"], specialty: "Women-only batch, nervous beginners", photo: "https://i.pravatar.cc/480?img=47", hint: "Mornings and weekends" },
  { id: "tanvir", name: "Tanvir Ahmed", years: 10, languages: ["Bangla", "Hindi"], specialty: "Professional prep, night driving", photo: "https://i.pravatar.cc/480?img=12", hint: "Afternoons and evenings" },
  { id: "shila", name: "Shila Akter", years: 6, languages: ["Bangla"], specialty: "Automatic and parking", photo: "https://i.pravatar.cc/480?img=45", hint: "Afternoons" }
];
const WINDOWS = [
  { id: "morning", label: "Morning", time: "07:00–10:00" }, { id: "afternoon", label: "Afternoon", time: "14:00–17:00" }, { id: "evening", label: "Evening", time: "18:00–20:00" }
];
/* Weekly capacity by weekday (0 = Sunday). Update "booked" by hand as you confirm students on WhatsApp. */
const SLOTS = [
  { day: 0, window: "morning", capacity: 3, booked: 1 }, { day: 0, window: "afternoon", capacity: 3, booked: 3 }, { day: 0, window: "evening", capacity: 2, booked: 0 },
  { day: 1, window: "morning", capacity: 3, booked: 2 }, { day: 1, window: "afternoon", capacity: 3, booked: 0 }, { day: 1, window: "evening", capacity: 2, booked: 2 },
  { day: 2, window: "morning", capacity: 3, booked: 3 }, { day: 2, window: "afternoon", capacity: 3, booked: 1 }, { day: 2, window: "evening", capacity: 2, booked: 1 },
  { day: 3, window: "morning", capacity: 3, booked: 0 }, { day: 3, window: "afternoon", capacity: 3, booked: 2 }, { day: 3, window: "evening", capacity: 2, booked: 0 },
  { day: 4, window: "morning", capacity: 3, booked: 1 }, { day: 4, window: "afternoon", capacity: 3, booked: 1 }, { day: 4, window: "evening", capacity: 2, booked: 2 },
  { day: 5, window: "morning", capacity: 3, booked: 2 }, { day: 5, window: "afternoon", capacity: 3, booked: 3 }, { day: 5, window: "evening", capacity: 2, booked: 1 },
  { day: 6, window: "morning", capacity: 3, booked: 3 }, { day: 6, window: "afternoon", capacity: 3, booked: 1 }, { day: 6, window: "evening", capacity: 2, booked: 0 }
];
const PICKUPS = ["Dhanmondi", "Mohammadpur", "Mirpur", "Uttara", "Banani", "Gulshan", "Bashundhara", "Badda", "Khilgaon", "Wari"];
