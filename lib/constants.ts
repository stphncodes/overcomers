/* ============================================================
   Single source of truth for all church content.
   Edit here to update the whole site.
   ============================================================ */

import {
  Baby,
  Flame,
  HeartHandshake,
  Shield,
  Megaphone,
  HandHeart,
  Music,
  Sprout,
  Heart,
  BookOpen,
  Globe,
  Crown,
  Sun,
} from "lucide-react";
import type {
  NavLink,
  ServiceTime,
  SocialLink,
  Stat,
  Sermon,
  Ministry,
  ChurchEvent,
  Testimonial,
  CoreValue,
  TimelineMilestone,
  Leader,
  GivingTier,
  ChurchLocation,
} from "./types";

export const CHURCH = {
  shortName: "JCFOLOM",
  name: "Jesus Christ For Our Land Outreach Ministries",
  aka: "Overcomers Assembly",
  branch: "Streams of Life — Jalingo",
  founded: "1995",
  foundedLong: "June 1995",
  firstService: "July 9, 1995",
  foundedPlace: "Biu, Borno State",
  leader: "Bishop Jesse Dibal",
  leaderRole: "Presiding Bishop & Senior Pastor",
  mission:
    "We are more than a church; we are one big family in Christ Jesus. This is a home for all.",
  vision:
    "Reaching the lost, building authentic communities of genuine believers, and advancing God's kingdom in Northeastern Nigeria and beyond.",
  tagline: "A Home For All",
  taglineLong: "A Home For All · Advancing God's Kingdom Since 1995",
  phone: "+234 800 000 0000",
  phoneHref: "tel:+2348000000000",
  email: "hello@jcfolom.org",
  whatsapp: "2348000000000", // wa.me number (placeholder)
  address: "Streams of Life Avenue, Jalingo, Taraba State, Nigeria",
  city: "Jalingo",
  state: "Taraba State",
  country: "Nigeria",
  url: "https://jcfolom.org",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Give", href: "/give" },
  { label: "Contact", href: "/contact" },
];

export const SERVICE_TIMES: ServiceTime[] = [
  { name: "First Service", day: "Sunday", time: "8:00 AM" },
  { name: "Second Service", day: "Sunday", time: "10:00 AM" },
  { name: "Midweek Bible Study", day: "Wednesday", time: "5:00 PM" },
  { name: "Prayer Night", day: "Friday", time: "6:00 PM" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61555039127267",
    key: "facebook",
  },
  { label: "YouTube", href: "#", key: "youtube" },
  { label: "Instagram", href: "#", key: "instagram" },
  {
    label: "WhatsApp",
    href: `https://wa.me/${CHURCH.whatsapp}`,
    key: "whatsapp",
  },
];

export const FACEBOOK_LEADER = "https://www.facebook.com/JDibalwealth";

export const STATS: Stat[] = [
  { value: 30, suffix: "+", label: "Years of Ministry" },
  { value: 3, label: "States Reached" },
  { value: 1000, suffix: "s", label: "Lives Transformed" },
  { value: 1995, staticLabel: "Since", label: "Founded in Faith" },
];

export const TIMELINE: TimelineMilestone[] = [
  {
    year: "1995",
    title: "The Vision is Born",
    description:
      "Jesus Christ For Our Land Outreach Ministries is founded in June 1995 in Biu, Borno State. The very first Sunday service is held on July 9, 1995 — a small gathering with a vast vision for Northeastern Nigeria.",
  },
  {
    year: "1995–2015",
    title: "Twenty Years in Borno",
    description:
      "Two decades of faithful ministry in Borno State — evangelism, discipleship, and community transformation through seasons of both peace and great difficulty in the Northeast.",
  },
  {
    year: "2016",
    title: "Rev. Jesse Dibal Joins",
    description:
      "Rev. Jesse Dibal comes alongside the founder to co-pilot the ministry, bringing fresh fire, structure, and a renewed mandate to reach the lost and raise leaders.",
  },
  {
    year: "2019",
    title: "Streams of Life, Jalingo",
    description:
      "The Streams of Life branch is planted in Jalingo, Taraba State — expanding the family beyond Borno and opening a new home for believers across the region.",
  },
  {
    year: "Today",
    title: "One Big Family",
    description:
      "Over 30 years on, JCFOLOM — Overcomers Assembly spans multiple branches and has touched thousands of lives. The mission is unchanged: a home for all, advancing God's kingdom.",
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: "Christ at the Center",
    description:
      "Everything we are flows from Jesus Christ — His Word, His cross, and His resurrection power.",
    icon: Crown,
  },
  {
    title: "Authentic Family",
    description:
      "More than a congregation, we are one big family in Christ — a true home for all who come.",
    icon: HeartHandshake,
  },
  {
    title: "Spirit-Filled Worship",
    description:
      "We pursue the presence of God with passionate, Spirit-led worship and genuine encounter.",
    icon: Flame,
  },
  {
    title: "The Living Word",
    description:
      "We are anchored in sound, transformative teaching of the Scriptures for everyday life.",
    icon: BookOpen,
  },
  {
    title: "Reaching the Lost",
    description:
      "Evangelism and outreach are our heartbeat — advancing God's kingdom across Northeastern Nigeria.",
    icon: Globe,
  },
  {
    title: "Compassion in Action",
    description:
      "We love our neighbours practically, serving our communities with the tangible love of Christ.",
    icon: HandHeart,
  },
];

export const LEADERSHIP: Leader[] = [
  {
    name: "Bishop Jesse Dibal",
    role: "Presiding Bishop & Senior Pastor",
    bio: "A passionate shepherd and visionary leader, Bishop Jesse Dibal co-pilots JCFOLOM with a mandate to reach the lost and build authentic communities of genuine believers across the Northeast.",
    image: "/images/leaders/bishop.jpg",
  },
  {
    name: "Rev. (Mrs.) Dibal",
    role: "Mother of the House",
    bio: "Standing alongside the Bishop, she nurtures the women and families of the assembly with grace, wisdom, and a deep heart for discipleship.",
    image: "/images/leaders/mother.jpg",
  },
  {
    name: "Pastorate Team",
    role: "Associate Pastors & Elders",
    bio: "A dedicated team of pastors, elders, and ministry leaders serving the family across worship, teaching, outreach, and community welfare.",
    image: "/images/leaders/team.jpg",
  },
];

export const MINISTRIES: Ministry[] = [
  {
    id: "kingdom-kids",
    name: "Kingdom Kids",
    tagline: "Children's Ministry",
    description:
      "Raising the next generation to know and love Jesus through fun, age-appropriate Bible teaching, worship, and a safe, joyful environment.",
    icon: Baby,
    meets: "Sundays during service",
  },
  {
    id: "overcomers-youth",
    name: "Overcomers Youth",
    tagline: "Teens & Young Adults",
    description:
      "A vibrant community where young people grow in faith, discover purpose, build authentic friendships, and become bold leaders for Christ.",
    icon: Flame,
    meets: "Saturdays, 4:00 PM",
  },
  {
    id: "womens-fellowship",
    name: "Women's Fellowship",
    tagline: "Daughters of Zion",
    description:
      "Empowering women to flourish in their God-given identity through prayer, mentorship, fellowship, and the study of God's Word.",
    icon: Heart,
    meets: "2nd Saturday monthly",
  },
  {
    id: "mens-fellowship",
    name: "Men's Fellowship",
    tagline: "Men of Valour",
    description:
      "Building godly men who lead their homes, churches, and communities with integrity, strength, and unwavering faith.",
    icon: Shield,
    meets: "Last Saturday monthly",
  },
  {
    id: "evangelism",
    name: "Evangelism & Outreach",
    tagline: "Reaching the Lost",
    description:
      "Taking the good news beyond the four walls — street evangelism, crusades, and outreach across Northeastern Nigeria and beyond.",
    icon: Megaphone,
    meets: "Monthly outreaches",
  },
  {
    id: "prayer-warriors",
    name: "Prayer Warriors",
    tagline: "The Engine Room",
    description:
      "An interceding community that carries the church, the nation, and the nations before God in fervent, faith-filled prayer.",
    icon: Sun,
    meets: "Fridays, 6:00 PM",
  },
  {
    id: "worship-arts",
    name: "Worship & Arts",
    tagline: "Sound of Heaven",
    description:
      "Leading the family into the presence of God through anointed music, song, dance, and creative expression that glorifies Jesus.",
    icon: Music,
    meets: "Rehearsals Thursdays",
  },
  {
    id: "community-welfare",
    name: "Community Welfare",
    tagline: "Love in Action",
    description:
      "Serving the vulnerable with compassion — relief, support, and practical care that demonstrates the heart of Christ to our community.",
    icon: Sprout,
    meets: "Ongoing initiatives",
  },
];

export const SERMONS: Sermon[] = [
  {
    id: "more-than-conquerors",
    title: "More Than Conquerors",
    speaker: "Bishop Jesse Dibal",
    scripture: "Romans 8:31–39",
    date: "2026-06-21",
    category: "Sunday",
    durationMinutes: 52,
    description:
      "In Christ we are not merely survivors — we are overcomers. A stirring word on living from victory, not for it.",
  },
  {
    id: "a-home-for-all",
    title: "A Home For All",
    speaker: "Bishop Jesse Dibal",
    scripture: "Psalm 68:5–6",
    date: "2026-06-14",
    category: "Sunday",
    durationMinutes: 48,
    description:
      "God sets the lonely in families. Discover why the local church is meant to be a true home for every heart.",
  },
  {
    id: "fresh-fire",
    title: "Fresh Fire on the Altar",
    speaker: "Rev. Jesse Dibal",
    scripture: "Leviticus 6:13",
    date: "2026-06-07",
    category: "Sunday",
    durationMinutes: 55,
    description:
      "The fire on the altar must never go out. A call to rekindle passion, prayer, and pursuit of God's presence.",
  },
  {
    id: "foundations-of-faith",
    title: "Foundations of Faith",
    speaker: "Pastorate Team",
    scripture: "Hebrews 11:1–6",
    date: "2026-06-04",
    category: "Bible Study",
    durationMinutes: 41,
    description:
      "A midweek deep-dive into what biblical faith really is and how it grows from hearing the Word of God.",
  },
  {
    id: "kingdom-citizenship",
    title: "Kingdom Citizenship",
    speaker: "Pastorate Team",
    scripture: "Philippians 3:20",
    date: "2026-05-28",
    category: "Bible Study",
    durationMinutes: 44,
    description:
      "Understanding our identity and assignment as citizens of heaven living on assignment on earth.",
  },
  {
    id: "30-years-of-grace",
    title: "30 Years of Grace",
    speaker: "Bishop Jesse Dibal",
    scripture: "1 Samuel 7:12",
    date: "2026-05-24",
    category: "Special",
    durationMinutes: 67,
    description:
      "An anniversary thanksgiving celebrating three decades of God's faithfulness — Ebenezer, thus far the Lord has helped us.",
  },
  {
    id: "the-overcomer-within",
    title: "The Overcomer Within",
    speaker: "Bishop Jesse Dibal",
    scripture: "1 John 5:4–5",
    date: "2026-05-17",
    category: "Sunday",
    durationMinutes: 50,
    description:
      "Faith is the victory that overcomes the world. Awakening the overcoming nature God placed inside every believer.",
  },
  {
    id: "rivers-of-living-water",
    title: "Rivers of Living Water",
    speaker: "Rev. Jesse Dibal",
    scripture: "John 7:37–39",
    date: "2026-05-10",
    category: "Sunday",
    durationMinutes: 46,
    description:
      "Streams of Life — from your innermost being shall flow rivers of living water. A word on Spirit-filled overflow.",
  },
  {
    id: "advancing-the-kingdom",
    title: "Advancing the Kingdom",
    speaker: "Bishop Jesse Dibal",
    scripture: "Matthew 11:12",
    date: "2026-05-03",
    category: "Special",
    durationMinutes: 58,
    description:
      "A missions-focused charge to press forward and take new ground for the gospel across our land.",
  },
];

export const EVENTS: ChurchEvent[] = [
  {
    id: "sunday-worship",
    title: "Sunday Worship",
    date: "2026-06-28",
    time: "8:00 AM & 10:00 AM",
    location: "Streams of Life, Jalingo",
    description:
      "Two Spirit-filled worship services every Sunday. Come expectant — there is a place for you and your family.",
    recurring: true,
  },
  {
    id: "midweek-bible-study",
    title: "Midweek Bible Study",
    date: "2026-07-01",
    time: "Wednesday · 5:00 PM",
    location: "Streams of Life, Jalingo",
    description:
      "Go deeper in the Word midweek. Practical, transformative teaching for everyday Christian living.",
    recurring: true,
  },
  {
    id: "prayer-night",
    title: "Prayer Night",
    date: "2026-07-03",
    time: "Friday · 6:00 PM",
    location: "Streams of Life, Jalingo",
    description:
      "The engine room of the church. A night of fervent intercession for the family, the city, and the nations.",
    recurring: true,
  },
  {
    id: "youth-revival",
    title: "Overcomers Youth Revival",
    date: "2026-07-18",
    time: "4:00 PM",
    location: "Streams of Life, Jalingo",
    description:
      "A high-energy gathering of teens and young adults — worship, the Word, and real community.",
  },
  {
    id: "anniversary-thanksgiving",
    title: "31st Anniversary Thanksgiving",
    date: "2026-07-12",
    time: "9:00 AM",
    location: "Streams of Life, Jalingo",
    description:
      "Celebrating God's faithfulness over three decades. A special service of thanksgiving for the whole family.",
  },
  {
    id: "community-outreach",
    title: "Community Welfare Outreach",
    date: "2026-07-25",
    time: "10:00 AM",
    location: "Jalingo Metropolis",
    description:
      "Taking the love of Christ to the streets — relief, prayer, and practical care for our neighbours.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "I walked in a stranger and left part of a family. JCFOLOM truly is a home for all — my faith and my life have never been the same.",
    name: "Grace A.",
    role: "Member since 2020",
  },
  {
    id: "t2",
    quote:
      "The teaching here is rich and the presence of God is real. The Overcomers Youth gave my children purpose and godly friendships.",
    name: "Daniel M.",
    role: "Parent & Volunteer",
  },
  {
    id: "t3",
    quote:
      "Through the welfare ministry this church stood with my family in our hardest season. This is Christ's love in action.",
    name: "Esther B.",
    role: "Community Member",
  },
  {
    id: "t4",
    quote:
      "From Biu to Jalingo, the fire has never gone out. Thirty years on, God is still building one big family in Christ.",
    name: "Elder Yakubu",
    role: "Founding-era Member",
  },
];

export const GIVING_TIERS: GivingTier[] = [
  {
    id: "seed",
    amount: 5000,
    label: "Seed",
    description: "Sow into the everyday work of the ministry.",
  },
  {
    id: "partner",
    amount: 20000,
    label: "Partner",
    description: "Stand with us in outreach and discipleship.",
  },
  {
    id: "builder",
    amount: 50000,
    label: "Builder",
    description: "Help raise the house and expand the family.",
  },
  {
    id: "covenant",
    amount: 100000,
    label: "Covenant",
    description: "A covenant gift advancing the kingdom.",
  },
];

export const BUILDING_FUND = {
  raised: 27_500_000,
  goal: 50_000_000,
  currency: "₦",
  label: "Streams of Life Building Project",
} as const;

export const BANK_DETAILS = {
  bankName: "Bank Name (Placeholder)",
  accountName: "JCFOLOM — Overcomers Assembly",
  accountNumber: "0000000000",
} as const;

export const LOCATIONS: ChurchLocation[] = [
  {
    id: "jalingo",
    name: "Streams of Life",
    role: "Headquarters",
    address: "Streams of Life Avenue",
    city: "Jalingo",
    state: "Taraba State",
    mapQuery: "Jalingo, Taraba State, Nigeria",
  },
  {
    id: "biu",
    name: "JCFOLOM Biu",
    role: "Founding Location",
    address: "The place where it all began, 1995",
    city: "Biu",
    state: "Borno State",
    mapQuery: "Biu, Borno State, Nigeria",
  },
];

/** Scripture used on the Give page typewriter. */
export const GIVE_SCRIPTURE = {
  text: "Bring the whole tithe into the storehouse... Test me in this, says the LORD Almighty, and see if I will not throw open the floodgates of heaven and pour out so much blessing that there will not be room enough to store it.",
  reference: "Malachi 3:10",
} as const;

export const FEATURED_SERMON = SERMONS[0];

export const CURRENT_YEAR = 2026;
export const COPYRIGHT_YEAR = 2025;
