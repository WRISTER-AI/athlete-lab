import { assets } from "./data";

// Schedules, prices, ages and booking destinations stay in data.ts.
export const programPages = [
  {
    id: "mini-soccer",
    slug: "mini-soccer",
    title: "Mini Soccer for Ages 3–5 in Pembroke, MA",
    description: "Fun Mini Soccer classes for ages 3–5 at City Arena in Pembroke, MA. Build ball skills, balance and confidence. Eight-week courses and single-class drop-ins.",
    headline: "Small feet. Big first steps.",
    intro: "A first soccer experience built around movement, play and the joy of trying something new. Your child can learn the basics, build confidence and have fun being active.",
    image: "/AthleteLab Logo Main.png",
    imageAlt: "The Athlete Lab",
    video: assets.miniSoccerVideo,
    benefits: [
      { title: "Learn through play", text: "Dribbling, stopping and ball-control activities turn soccer fundamentals into active games children can enjoy." },
      { title: "Build more than ball skills", text: "Running, balancing and changing direction help young children practice coordination and body control." },
      { title: "Grow in confidence", text: "An encouraging introduction for all skill levels, with opportunities to try, learn and celebrate progress." },
    ],
    faqs: [
      { question: "Does my child need soccer experience?", answer: "No. Mini Soccer welcomes all skill levels and introduces the basics through fun, active games." },
      { question: "Can we join after the course starts?", answer: "Yes. Text Francis with your preferred day and first class date before paying. He will confirm the remaining classes and send a prorated Wix invoice at $17.50 per remaining class. Single drop-ins are $25." },
      { question: "Do we attend both days?", answer: "The Monday and Wednesday courses are separate eight-week sessions. Choose the course that works for your family, or book an available single-class drop-in." },
    ],
  },
  {
    id: "speed-agility",
    slug: "intro-speed-agility",
    title: "Kids’ Speed & Agility Classes in Pembroke, MA",
    description: "Intro to Speed & Agility for ages 5–8 at City Arena in Pembroke, MA. Build quick feet, coordination and confidence for every sport. View times and book a class.",
    headline: "Give them a strong start. In every sport.",
    intro: "Build the movement skills that help young athletes feel more capable on the field, court or playground. Coached activities make quick feet, balance and coordination something kids can practice and enjoy.",
    image: assets.franClassSpeedDrills,
    imageAlt: "Intro to Speed & Agility at The Athlete Lab",
    video: assets.speedAgilityVideo,
    benefits: [
      { title: "Move with more control", text: "Practice footwork, balance and coordination while learning how to accelerate, slow down and change direction." },
      { title: "Build skills that travel", text: "These foundations support basketball, soccer, football, hockey, lacrosse and other sports. This is athletic development for every sport." },
      { title: "Find confidence in movement", text: "Age-appropriate challenges give children a place to practice new skills with coaching and encouragement." },
    ],
    faqs: [
      { question: "Is this a soccer class?", answer: "No. Intro to Speed & Agility develops movement skills for all sports. It is separate from our Mini Soccer program." },
      { question: "Can we try one class?", answer: "Yes. Choose a $25 drop-in, or use the $100 shared five-session package. Check the booking calendar for available spots." },
      { question: "What happens when my athlete is ready for the next age group?", answer: "Youth Sports Performance is for ages 9–18 and combines speed, agility, strength and conditioning. Talk with Francis about the right fit for your athlete." },
    ],
  },
  {
    id: "performance",
    slug: "youth-sports-performance",
    title: "Youth Strength, Speed & Agility in Pembroke, MA",
    description: "Youth Sports Performance for ages 9–18 in Pembroke, MA. Train speed, agility and strength for all sports with former college athlete Francis Mulkern.",
    headline: "Prepare for the level you want to play.",
    intro: "Speed gets you there. Strength helps you compete when you arrive. Develop both through coached training that connects quickness, control, power and conditioning to the demands of your sport.",
    image: assets.franClassStrength,
    imageAlt: "Coach Francis leading strength training at The Athlete Lab",
    benefits: [
      { title: "Speed and agility", text: "Work on acceleration, footwork and changes of direction—the qualities that help an athlete create space and react to the game." },
      { title: "Strength and power", text: "Build strength alongside movement skills through age-appropriate training and coached technique." },
      { title: "A coach who has been there", text: "Francis played college soccer at Merrimack College. He brings firsthand understanding of the preparation, discipline and sacrifice it takes to reach that level—and keep competing there." },
    ],
    faqs: [
      { question: "Is the training for my sport?", answer: "Yes. We train athletes in basketball, football, hockey, lacrosse, baseball, softball, soccer and more. Speed, strength, agility and conditioning support athletes across sports; this is not a soccer skills class." },
      { question: "Is the evening class two hours?", answer: "No. There are two separate one-hour classes: 5–6 PM and 6–7 PM. Choose one class when you book." },
      { question: "Can we try a session before buying a package?", answer: "Yes. Book a $25 drop-in. The $100 shared five-session package is also available through the booking calendar." },
    ],
  },
] as const;

export function programPath(id: string) {
  const page = programPages.find((item) => item.id === id);
  return page ? `/programs/${page.slug}` : "/#programs";
}
