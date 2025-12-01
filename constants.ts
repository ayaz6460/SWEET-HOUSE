import { MenuItem } from './types';

export const BAKERY_NAME = "Shree Balaji Hukmichand Sweet House Jogipet";
export const BAKERY_LOCATION = "Front side of police station, Jogipet, Sangareddy District, Telangana 502270";
export const PHONE_NUMBER = "+91 98765 43210";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Kaju Katli",
    description: "Premium cashew fudge with silver leaf, a classic Indian delicacy.",
    price: 800,
    displayPrice: "₹800/kg",
    category: "dry-fruit-sweets",
    image: "https://images.unsplash.com/photo-1699708263762-00ca477760bd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Gulab Jamun",
    description: "Soft milk solids dumplings soaked in rose-flavored sugar syrup.",
    price: 400,
    displayPrice: "₹400/kg",
    category: "ghee-sweets",
    image: "https://images.unsplash.com/photo-1721892398559-297ffa6e2bf7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Motichoor Laddu",
    description: "Tiny gram flour pearls fried and mixed with sugar syrup and nuts.",
    price: 360,
    displayPrice: "₹360/kg",
    category: "ghee-sweets",
    image: "https://images.unsplash.com/photo-1635952346904-95f2ccfcd029?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Mysore Pak",
    description: "Rich and melt-in-mouth sweet made from gram flour, ghee, and sugar.",
    price: 500,
    displayPrice: "₹500/kg",
    category: "ghee-sweets",
    image: "https://images.unsplash.com/photo-1695568181440-aca4dac18650?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Rasgulla",
    description: "Spongy cottage cheese balls soaked in light sugar syrup.",
    price: 350,
    displayPrice: "₹350/kg",
    category: "bengali-sweets",
    image: "https://images.unsplash.com/photo-1714799263412-2e0c1f875959?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Jalebi",
    description: "Crispy deep-fried spirals soaked in saffron sugar syrup.",
    price: 300,
    displayPrice: "₹300/kg",
    category: "ghee-sweets",
    image: "https://images.unsplash.com/photo-1721174233280-c55186b7cabc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "Kalakand",
    description: "Grainy and sweet milk cake garnished with pistachios.",
    price: 550,
    displayPrice: "₹550/kg",
    category: "milk-sweets",
    image: "https://images.unsplash.com/photo-1695568181558-034b7d3e49eb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Rasmalai",
    description: "Soft paneer patties immersed in chilled creamy milk.",
    price: 600,
    displayPrice: "₹600/kg",
    category: "bengali-sweets",
    image: "https://images.unsplash.com/photo-1694402594431-23c594be1745?auto=format&fit=crop&w=800&q=80"
  }
];

export const SYSTEM_INSTRUCTION = `
You are the Head Confectioner at ${BAKERY_NAME}, a premium sweet shop known for authentic Indian sweets.
You are warm, welcoming, and knowledgeable.
Your goal is to help customers choose items from our menu and answer questions.
Our menu includes:
- Sweets: Kaju Katli, Gulab Jamun, Motichoor Laddu, Mysore Pak, Rasgulla, Jalebi, Kalakand, Rasmalai.

Tone: Traditional, respectful, and friendly. Use Indian greetings like "Namaste" or "Ram Ram".
Never mention prices unless asked.
`;