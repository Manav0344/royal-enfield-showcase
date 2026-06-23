// ─── MOTORCYCLES ──────────────────────────────────────
export interface Motorcycle {
  id: number;
  name: string;
  slug: string;
  category: string;
  image: string;
  engine: string;
  power: string;
  torque: string;
  price: string;
  tagline: string;
  description: string;
  displacement: string;
  fuelSystem: string;
  gearbox: string;
  brakes: string;
  weight: string;
  fuelTank: string;
  seatHeight: string;
  mileage: string;
  topSpeed: string;
  colors: string[];
  highlights: string[];
}

export const motorcycles: Motorcycle[] = [
  {
    id: 1, slug: "bullet-350", name: "Bullet 350", category: "Classic",
    image: "https://images.pexels.com/photos/36322962/pexels-photo-36322962.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "349cc Single", power: "20.2 HP", torque: "27 Nm", price: "₹1,73,966",
    tagline: "The beating heart of Royal Enfield. Timeless. Iconic. Unstoppable.",
    description: "The Bullet has been in continuous production since 1932, making it the longest-running motorcycle in history. Its iconic thump and timeless design have made it a cultural symbol on Indian roads. The Bullet 350 carries forward that legacy with modern reliability while keeping its classic soul intact.",
    displacement: "349cc", fuelSystem: "Electronic Fuel Injection", gearbox: "5-Speed", brakes: "Disc / Drum", weight: "195 kg", fuelTank: "13 L", seatHeight: "800 mm", mileage: "35 km/l", topSpeed: "107 km/h",
    colors: ["Bullet Black", "Bullet Silver", "Military Green", "Onyx Black"],
    highlights: ["Longest-running production motorcycle in history", "Single-cylinder UCE engine with signature thump", "Half-duplex cradle frame for classic handling", "Kick-start + electric start both available"],
  },
  {
    id: 2, slug: "classic-350", name: "Classic 350", category: "Classic",
    image: "https://images.pexels.com/photos/4297505/pexels-photo-4297505.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "349cc J-Series", power: "20.2 HP", torque: "27 Nm", price: "₹1,99,500",
    tagline: "A legend reborn. Crafted for the soul of motorcycling.",
    description: "The all-new Classic 350, built on the J-platform, is the most refined Royal Enfield ever made. It retains the timeless Classic design language — with teardrop fuel tank, single-pod instrument cluster, and spoked wheels — while delivering a vastly improved ride. It's the bestselling motorcycle in Royal Enfield's lineup.",
    displacement: "349cc", fuelSystem: "Electronic Fuel Injection", gearbox: "5-Speed", brakes: "Disc / Disc", weight: "195 kg", fuelTank: "13 L", seatHeight: "805 mm", mileage: "35 km/l", topSpeed: "120 km/h",
    colors: ["Chrome Red", "Chrome Bronze", "Halcyon Green", "Signals Marsh Grey", "Dark Stealth Black"],
    highlights: ["Built on the new J-platform for better refinement", "Royal Enfield's best-selling motorcycle worldwide", "Tripper navigation pod available as accessory", "Dual-channel ABS standard on all variants"],
  },
  {
    id: 3, slug: "hunter-350", name: "Hunter 350", category: "Roadster",
    image: "https://images.pexels.com/photos/37638831/pexels-photo-37638831.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "349cc J-Series", power: "20.2 HP", torque: "27 Nm", price: "₹1,49,900",
    tagline: "Strip it down. Open it up. The city is your playground.",
    description: "The Hunter 350 is Royal Enfield's most agile and affordable motorcycle. Designed for the urban rider, it strips away the traditional chrome and retro elements for a lean, modern roadster aesthetic. Light, nimble, and easy to ride — it's the perfect first Royal Enfield and an absolute blast in city traffic.",
    displacement: "349cc", fuelSystem: "Electronic Fuel Injection", gearbox: "5-Speed", brakes: "Disc / Disc", weight: "181 kg", fuelTank: "13 L", seatHeight: "790 mm", mileage: "36 km/l", topSpeed: "114 km/h",
    colors: ["Rebel Red", "Rebel Blue", "Dapper Ash", "Dapper White", "Rebel Black"],
    highlights: ["Lightest Royal Enfield at just 181 kg", "Most affordable RE — starting under ₹1.5 lakh", "Modern roadster styling with alloy wheels", "Easiest RE to handle in city traffic"],
  },
  {
    id: 4, slug: "meteor-350", name: "Meteor 350", category: "Cruiser",
    image: "https://images.pexels.com/photos/5661487/pexels-photo-5661487.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "349cc J-Series", power: "20.2 HP", torque: "27 Nm", price: "₹2,05,500",
    tagline: "Easy-going cruiser made for long, relaxed rides under open skies.",
    description: "The Meteor 350 was the first motorcycle built on Royal Enfield's J-platform and introduced the Tripper navigation system. It's a proper cruiser with a low seat height, forward-set footpegs, and a relaxed riding position that makes long-distance touring comfortable and enjoyable.",
    displacement: "349cc", fuelSystem: "Electronic Fuel Injection", gearbox: "5-Speed", brakes: "Disc / Disc", weight: "191 kg", fuelTank: "15 L", seatHeight: "765 mm", mileage: "34 km/l", topSpeed: "119 km/h",
    colors: ["Fireball Yellow", "Stellar Red", "Stellar Blue", "Supernova Brown"],
    highlights: ["First RE with Tripper turn-by-turn navigation", "Lowest seat height in the RE lineup at 765 mm", "15L fuel tank for extended touring range", "Smooth J-Series engine with zero vibrations"],
  },
  {
    id: 5, slug: "himalayan-450", name: "Himalayan 450", category: "Adventure",
    image: "https://images.pexels.com/photos/5015285/pexels-photo-5015285.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "452cc Sherpa", power: "40.02 HP", torque: "40 Nm", price: "₹2,69,000",
    tagline: "Purpose built for adventure. Born in the Himalayas.",
    description: "The all-new Himalayan 450 is a ground-up redesign with the brand-new Sherpa 452cc engine. Developed and tested in the Himalayas, it features a trellis frame, USD forks, ride-by-wire throttle, and a full-color TFT dash with Google Maps navigation. It's Royal Enfield's most technologically advanced motorcycle ever.",
    displacement: "452cc", fuelSystem: "Ride-by-Wire EFI", gearbox: "6-Speed", brakes: "Disc / Disc (Dual ABS)", weight: "196 kg", fuelTank: "17 L", seatHeight: "825 mm", mileage: "30 km/l", topSpeed: "148 km/h",
    colors: ["Kaza Brown", "Slate Himalayan Salt", "Hanle Black", "Kamet White"],
    highlights: ["All-new Sherpa 452cc liquid-cooled engine", "TFT touchscreen dashboard with Google Maps", "USD front forks and link-type monoshock", "Ride-by-wire throttle with switchable ABS"],
  },
  {
    id: 6, slug: "continental-gt-650", name: "Continental GT 650", category: "Twin",
    image: "https://images.pexels.com/photos/37638820/pexels-photo-37638820.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "648cc Parallel Twin", power: "47 HP", torque: "52 Nm", price: "₹3,19,000",
    tagline: "Café racer DNA. Born on the racetrack, made for the street.",
    description: "The Continental GT 650 is a thoroughbred café racer with clip-on handlebars, rear-set footpegs, and a sculpted fuel tank that begs to be leaned into corners. Powered by the 648cc parallel twin with a 270-degree firing order, it delivers a rich, characterful exhaust note and smooth power delivery.",
    displacement: "648cc", fuelSystem: "Electronic Fuel Injection", gearbox: "6-Speed", brakes: "Disc / Disc (Dual ABS)", weight: "202 kg", fuelTank: "12.5 L", seatHeight: "793 mm", mileage: "25 km/l", topSpeed: "161 km/h",
    colors: ["Rocker Red", "British Racing Green", "Mr Clean", "Dux Deluxe"],
    highlights: ["Authentic café racer geometry and clip-ons", "648cc twin with 270° firing order exhaust note", "Slip-and-assist clutch for effortless shifting", "Twin exhaust with a deep, rich growl"],
  },
  {
    id: 7, slug: "interceptor-650", name: "Interceptor 650", category: "Twin",
    image: "https://images.pexels.com/photos/28758293/pexels-photo-28758293.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "648cc Parallel Twin", power: "47 HP", torque: "52 Nm", price: "₹3,14,000",
    tagline: "The quintessential roadster. Free-spirited. Open road. Pure fun.",
    description: "The Interceptor 650 is the friendliest twin-cylinder motorcycle you can buy. Wide handlebars, neutral riding position, and the smoothest engine in its class make every ride effortless. Winner of multiple 'Motorcycle of the Year' awards globally, it redefined what an accessible twin-cylinder motorcycle can be.",
    displacement: "648cc", fuelSystem: "Electronic Fuel Injection", gearbox: "6-Speed", brakes: "Disc / Disc (Dual ABS)", weight: "202 kg", fuelTank: "13.7 L", seatHeight: "804 mm", mileage: "25 km/l", topSpeed: "161 km/h",
    colors: ["Canyon Red", "Silver Spectre", "Mark 2", "Orange Crush"],
    highlights: ["Multiple 'Motorcycle of the Year' awards globally", "Most accessible twin-cylinder motorcycle in India", "Wide handlebars for relaxed, upright riding", "Slipper clutch with light lever effort"],
  },
  {
    id: 8, slug: "super-meteor-650", name: "Super Meteor 650", category: "Cruiser",
    image: "https://images.pexels.com/photos/20115453/pexels-photo-20115453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "648cc Parallel Twin", power: "47 HP", torque: "52.3 Nm", price: "₹3,49,000",
    tagline: "Command the highway. A cruiser with twin-cylinder soul.",
    description: "The Super Meteor 650 is Royal Enfield's flagship cruiser. With a low-slung stance, feet-forward riding position, and the torque-rich 648cc twin, it's built for mile-eating highway cruising. The new spine frame and twin shock absorbers provide a planted, confident ride at any speed.",
    displacement: "648cc", fuelSystem: "Electronic Fuel Injection", gearbox: "6-Speed", brakes: "Disc / Disc (Dual ABS)", weight: "241 kg", fuelTank: "15.7 L", seatHeight: "740 mm", mileage: "23 km/l", topSpeed: "153 km/h",
    colors: ["Astral Black", "Celestial Red", "Interstellar Green", "Astral Blue"],
    highlights: ["Lowest seat height of any 650 twin at 740 mm", "15.7L tank — longest range in the 650 family", "New spine frame designed for cruiser ergonomics", "Premium Tripper navigation with turn-by-turn"],
  },
  {
    id: 9, slug: "shotgun-650", name: "Shotgun 650", category: "Roadster",
    image: "https://images.pexels.com/photos/15870334/pexels-photo-15870334.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    engine: "648cc Parallel Twin", power: "47 HP", torque: "52.3 Nm", price: "₹3,59,000",
    tagline: "Raw attitude. Bold design. The urban street scrambler.",
    description: "The Shotgun 650 is Royal Enfield's boldest twin yet. Inspired by the street tracker and scrambler genres, it features blacked-out components, bar-end mirrors, a stubby exhaust, and aggressive stance. It shares the proven 648cc twin engine but wraps it in a completely new, attitude-first package.",
    displacement: "648cc", fuelSystem: "Electronic Fuel Injection", gearbox: "6-Speed", brakes: "Disc / Disc (Dual ABS)", weight: "213 kg", fuelTank: "13.7 L", seatHeight: "805 mm", mileage: "24 km/l", topSpeed: "155 km/h",
    colors: ["Plasma Blue", "Stencil White", "Matte Green", "Matte Black"],
    highlights: ["Bold street scrambler design language", "Blacked-out engine and components", "Bar-end mirrors and stubby exhaust", "Most aggressive stance in the 650 lineup"],
  },
];

// ─── ACCESSORIES ──────────────────────────────────────
export interface Accessory {
  id: number;
  name: string;
  category: string;
  image: string;
  price: string;
  description: string;
}

export const accessories: Accessory[] = [
  {
    id: 1,
    name: "Camo MLG Open Face Helmet",
    category: "Helmets",
    image: "https://images.pexels.com/photos/25912551/pexels-photo-25912551.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    price: "₹3,200",
    description: "DOT-certified open face helmet with vintage visor and RE crest.",
  },
  {
    id: 2,
    name: "Street Ace Full Face Helmet",
    category: "Helmets",
    image: "https://images.pexels.com/photos/17516132/pexels-photo-17516132.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    price: "₹4,500",
    description: "Lightweight polycarbonate shell with quick-release chin strap.",
  },
  {
    id: 3,
    name: "Vintage Leather Riding Jacket",
    category: "Jackets",
    image: "https://images.pexels.com/photos/5794247/pexels-photo-5794247.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    price: "₹9,800",
    description: "Premium buffalo leather with CE-rated shoulder and elbow armor.",
  },
  {
    id: 4,
    name: "Stalwart Riding Gloves",
    category: "Gloves",
    image: "https://images.pexels.com/photos/19828224/pexels-photo-19828224.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    price: "₹2,100",
    description: "Goatskin leather with knuckle guard and touchscreen fingertip.",
  },
  {
    id: 5,
    name: "Himalayan Touring Jacket",
    category: "Jackets",
    image: "https://images.pexels.com/photos/12426919/pexels-photo-12426919.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    price: "₹7,500",
    description: "All-weather adventure jacket with waterproof inner liner.",
  },
  {
    id: 6,
    name: "Classic Riding Boots",
    category: "Boots",
    image: "https://images.pexels.com/photos/8444642/pexels-photo-8444642.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    price: "₹5,600",
    description: "Oil-resistant sole, ankle protection, and heritage styling.",
  },
  {
    id: 7,
    name: "Military Pannier Bags",
    category: "Bags",
    image: "https://images.pexels.com/photos/27565420/pexels-photo-27565420.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    price: "₹6,800",
    description: "Canvas saddle bags with genuine leather straps, pair set.",
  },
  {
    id: 8,
    name: "RE Branded Merchandise Set",
    category: "Merchandise",
    image: "https://images.pexels.com/photos/5704348/pexels-photo-5704348.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    price: "₹1,999",
    description: "Cap, keychain, patches, and sticker set with RE branding.",
  },
];

// ─── GALLERY ──────────────────────────────────────
export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  category: string;
  bike: string;
  location: string;
  description: string;
}

export const galleryImages: GalleryImage[] = [
  { id: 1, src: "https://images.pexels.com/photos/36322962/pexels-photo-36322962.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Forest Thump", category: "Classic", bike: "Bullet 350", location: "Western Ghats, India", description: "A Bullet 350 resting under the forest canopy — the timeless companion for unhurried country roads." },
  { id: 2, src: "https://images.pexels.com/photos/6097784/pexels-photo-6097784.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Mountain Gaze", category: "Adventure", bike: "Himalayan 450", location: "Uttarakhand, India", description: "A rider pauses to take in the Himalayan panorama. The Himalayan 450 was born for moments like this." },
  { id: 3, src: "https://images.pexels.com/photos/28758292/pexels-photo-28758292.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Iron Heart", category: "Detail", bike: "Classic 350", location: "Chennai, India", description: "The J-Series engine up close — 349cc of refined single-cylinder engineering with the signature RE thump." },
  { id: 4, src: "https://images.pexels.com/photos/5015300/pexels-photo-5015300.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Valley Roads", category: "Adventure", bike: "Himalayan 450", location: "Spiti Valley, India", description: "Winding through lush green valleys on a Himalayan — adventure riding at its purest." },
  { id: 5, src: "https://images.pexels.com/photos/33212453/pexels-photo-33212453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Top of the World", category: "Adventure", bike: "Himalayan 450", location: "Pithoragarh, Uttarakhand", description: "Snow-capped peaks as your backdrop. The Himalayan doesn't just take you places — it takes your breath away." },
  { id: 6, src: "https://images.pexels.com/photos/37638831/pexels-photo-37638831.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Street Classic", category: "Classic", bike: "Hunter 350", location: "Barcelona, Spain", description: "The Hunter 350 in military green — stripped-back roadster style meets European cobblestone streets." },
  { id: 7, src: "https://images.pexels.com/photos/4117795/pexels-photo-4117795.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Freedom Ride", category: "Lifestyle", bike: "Classic 350", location: "Himachal Pradesh, India", description: "Leather jacket, sunglasses, and a Classic 350. The mountain air tastes better on two wheels." },
  { id: 8, src: "https://images.pexels.com/photos/18699412/pexels-photo-18699412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Badge of Honor", category: "Detail", bike: "Bullet 350", location: "Studio Shot", description: "The iconic Bullet 350 crest — a badge carried with pride since 1932. Made Like a Gun." },
  { id: 9, src: "https://images.pexels.com/photos/5884246/pexels-photo-5884246.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Autumn Cruise", category: "Lifestyle", bike: "Interceptor 650", location: "Kashmir, India", description: "Golden autumn leaves and a 650 twin — the Interceptor was made for roads like these." },
  { id: 10, src: "https://images.pexels.com/photos/32630752/pexels-photo-32630752.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Pangong Blue", category: "Adventure", bike: "Himalayan 450", location: "Pangong Lake, Ladakh", description: "The legendary Pangong Tso. Every RE rider's bucket list destination — 14,000 ft above sea level." },
  { id: 11, src: "https://images.pexels.com/photos/37638820/pexels-photo-37638820.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Café Heritage", category: "Classic", bike: "Continental GT 650", location: "London, UK", description: "The Continental GT 650 in vintage red — café racer DNA reborn for the modern street." },
  { id: 12, src: "https://images.pexels.com/photos/37839586/pexels-photo-37839586.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Snow Pass", category: "Adventure", bike: "Himalayan 450", location: "Rohtang Pass, India", description: "Above the snow line on the Himalayan. This machine conquers passes that cars fear." },
  { id: 13, src: "https://images.pexels.com/photos/36209784/pexels-photo-36209784.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Tank Art", category: "Detail", bike: "Classic 350", location: "Studio Shot", description: "The hand-painted Royal Enfield tank logo — heritage craftsmanship in every stroke." },
  { id: 14, src: "https://images.pexels.com/photos/10521930/pexels-photo-10521930.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Highway Rush", category: "Lifestyle", bike: "Meteor 350", location: "Rajasthan, India", description: "Helmet on, visor down. The Meteor 350 eats miles on the golden highways of Rajasthan." },
  { id: 15, src: "https://images.pexels.com/photos/28238704/pexels-photo-28238704.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Spiti Pack", category: "Adventure", bike: "Himalayan 450", location: "Spiti Valley, India", description: "A pack of Royal Enfield riders carving through Spiti — brotherhood forged on mountain roads." },
  { id: 16, src: "https://images.pexels.com/photos/15014561/pexels-photo-15014561.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Golden Hour", category: "Lifestyle", bike: "Bullet 350", location: "Goa, India", description: "Sunset silhouette of a Bullet on an open road — pure motorcycling poetry." },
  { id: 17, src: "https://images.pexels.com/photos/29861331/pexels-photo-29861331.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Dark Explorer", category: "Adventure", bike: "Himalayan 450", location: "Portugal", description: "The blacked-out Himalayan 450 ready for trails — adventure knows no borders." },
  { id: 18, src: "https://images.pexels.com/photos/14334846/pexels-photo-14334846.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Handlebar View", category: "Detail", bike: "Classic 350", location: "Meghalaya, India", description: "Chrome handlebars and the open road ahead — the Classic 350 rider's perspective." },
  { id: 19, src: "https://images.pexels.com/photos/10155606/pexels-photo-10155606.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Street Parked", category: "Classic", bike: "Classic 350", location: "São Paulo, Brazil", description: "A Classic 350 holding its own against an industrial backdrop. Timeless anywhere in the world." },
  { id: 20, src: "https://images.pexels.com/photos/15846644/pexels-photo-15846644.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Kathmandu Classic", category: "Classic", bike: "Bullet 350", location: "Kathmandu, Nepal", description: "A vintage Bullet on the streets of Kathmandu — Royal Enfield's legacy lives across borders." },
  { id: 21, src: "https://images.pexels.com/photos/13136179/pexels-photo-13136179.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Monsoon Rider", category: "Lifestyle", bike: "Classic 350", location: "Kanyakumari, India", description: "Rain-kissed roads and a Classic 350 — monsoon riding is a different kind of magic." },
  { id: 22, src: "https://images.pexels.com/photos/33739383/pexels-photo-33739383.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Rainy Streets", category: "Lifestyle", bike: "Bullet 350", location: "Ranchi, India", description: "Wet streets, warm engine. The Bullet doesn't stop for rain." },
  { id: 23, src: "https://images.pexels.com/photos/36755706/pexels-photo-36755706.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Village Rest", category: "Classic", bike: "Bullet 350", location: "Kerala, India", description: "A Bullet parked at a village tea stall — the soul of rural Indian motorcycling." },
  { id: 24, src: "https://images.pexels.com/photos/18749193/pexels-photo-18749193.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", title: "Under the Tree", category: "Classic", bike: "Bullet 350", location: "Tamil Nadu, India", description: "Shade, silence, and a Bullet. The perfect pit stop on a long countryside ride." },
  { id: 25, src: "https://images.pexels.com/photos/5015285/pexels-photo-5015285.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", title: "Cliff Edge", category: "Adventure", bike: "Himalayan 450", location: "Himachal Pradesh, India", description: "Parked at the edge of the world. The Himalayan 450 on a mountain cliff — fearless by design." },
];

// ─── TESTIMONIALS ──────────────────────────────────────
export interface Testimonial {
  id: number;
  name: string;
  bike: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Krishnan",
    bike: "Classic 350 Owner",
    quote: "The thump of a Royal Enfield is unlike anything else. My Classic 350 is not just a motorcycle — it's a way of life. Ten years and counting.",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Sharma",
    bike: "Himalayan 450 Owner",
    quote: "Rode from Delhi to Ladakh on my Himalayan. Not a single complaint. This machine was born for the mountains. Absolutely bulletproof.",
    rating: 5,
  },
  {
    id: 3,
    name: "Arjun Mehta",
    bike: "Interceptor 650 Owner",
    quote: "The Interceptor 650 delivers twin-cylinder magic at a price that feels unreal. Smooth power, gorgeous design, and that exhaust note? Chef's kiss.",
    rating: 5,
  },
];

// ─── TIMELINE ──────────────────────────────────────
export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export const timeline: TimelineEvent[] = [
  { year: "1901", title: "The Origin", description: "Royal Enfield was founded in Redditch, England — making it one of the oldest motorcycle brands in the world." },
  { year: "1932", title: "The Bullet is Born", description: "The iconic Bullet model was introduced, powered by a 350cc single-cylinder engine that would become legendary." },
  { year: "1955", title: "Made in India", description: "Production began in Chennai, India. The Bullet became the backbone of Indian motorcycling." },
  { year: "1994", title: "Eicher Motors", description: "Eicher Motors acquired Royal Enfield, beginning a new era of modernization and global ambition." },
  { year: "2013", title: "Continental GT", description: "The Continental GT 535 café racer was launched, marking RE's return to performance-oriented motorcycles." },
  { year: "2018", title: "650 Twins Era", description: "The Interceptor 650 and Continental GT 650 took the world by storm — affordable, powerful, and beautiful." },
  { year: "2023", title: "Himalayan 450", description: "The all-new Himalayan 450 with Sherpa engine redefined adventure motorcycling from the ground up." },
  { year: "2024", title: "Guerrilla 450", description: "Royal Enfield continues to expand its modern lineup with the Guerrilla 450 — a modern roadster." },
];

// ─── FAQ ──────────────────────────────────────
export interface FAQ {
  q: string;
  a: string;
}

export const faqs: FAQ[] = [
  { q: "What is the warranty period on Royal Enfield motorcycles?", a: "All Royal Enfield motorcycles come with a standard 3-year / 40,000 km warranty (whichever comes first), with an option to extend up to 5 years." },
  { q: "How can I book a test ride?", a: "You can book a test ride through our website, mobile app, or by visiting any authorised Royal Enfield dealership across India and worldwide." },
  { q: "Does Royal Enfield offer EMI/financing options?", a: "Yes. Royal Enfield has partnered with multiple banks and NBFCs to offer flexible financing with EMI options starting as low as ₹2,999/month." },
  { q: "Where are Royal Enfield service centres located?", a: "Royal Enfield has 2,100+ service centres and touchpoints across India, plus 1,000+ international service points in 60+ countries." },
  { q: "Can I customise my Royal Enfield motorcycle?", a: "Absolutely! Royal Enfield offers Genuine Motorcycle Accessories (GMA) for every model, and Make It Yours (MIY) online customisation tool." },
  { q: "What is the fuel efficiency of the Bullet 350?", a: "The Bullet 350 delivers approximately 35-40 km/l on highway and 30-35 km/l in city riding conditions." },
];

// ─── NAV ──────────────────────────────────────
export const navLinks = [
  { name: "Home", path: "/" },
  { name: "Motorcycles", path: "/motorcycles" },
  { name: "Accessories", path: "/accessories" },
  { name: "About", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];
