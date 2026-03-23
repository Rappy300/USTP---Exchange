export const categories = [
  { id: "drawing-tools", name: "Drawing Tools", icon: "✏️" },
  { id: "templates", name: "Templates", icon: "📐" },
  { id: "models", name: "3D Models", icon: "🏛️" },
  { id: "books", name: "Books", icon: "📚" },
  { id: "materials", name: "Materials", icon: "🎨" },
  { id: "software", name: "Software", icon: "💻" },
];

export const products = [
  {
    id: "1",
    name: "Professional Drafting Set",
    category: "drawing-tools",
    price: 1200,
    seller: "Juan Dela Cruz",
    image: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=400",
    description: "Complete set of professional drafting tools including compasses, rulers, and pencils.",
    condition: "Like New",
    rating: 4.5,
    reviews: 12,
  },
  {
    id: "2",
    name: "AutoCAD 2024 Tutorial Book",
    category: "books",
    price: 500,
    seller: "Maria Santos",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
    description: "Comprehensive guide to AutoCAD 2024 with practical exercises.",
    condition: "Good",
    rating: 4.8,
    reviews: 24,
  },
  {
    id: "3",
    name: "Architectural Scale Ruler",
    category: "drawing-tools",
    price: 350,
    seller: "Pedro Reyes",
    image: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=400",
    description: "Triangular architectural scale ruler with multiple scales.",
    condition: "Brand New",
    rating: 5.0,
    reviews: 8,
  },
  {
    id: "4",
    name: "Modern House 3D Model",
    category: "models",
    price: 800,
    seller: "Ana Garcia",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
    description: "Detailed 3D model of a modern residential house. Compatible with SketchUp and Revit.",
    condition: "Digital",
    rating: 4.7,
    reviews: 15,
  },
  {
    id: "5",
    name: "Watercolor Set for Renderings",
    category: "materials",
    price: 650,
    seller: "Carlos Lopez",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400",
    description: "Professional watercolor set perfect for architectural renderings.",
    condition: "Like New",
    rating: 4.6,
    reviews: 10,
  },
  {
    id: "6",
    name: "Architectural Templates Bundle",
    category: "templates",
    price: 400,
    seller: "Lisa Tan",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400",
    description: "Set of plastic architectural templates for quick drawing.",
    condition: "Good",
    rating: 4.3,
    reviews: 6,
  },
];

export const orders = [
  {
    id: "ORD-001",
    date: "2026-03-01",
    items: [
      { name: "Professional Drafting Set", quantity: 1, price: 1200 }
    ],
    total: 1200,
    status: "Delivered",
  },
  {
    id: "ORD-002",
    date: "2026-02-28",
    items: [
      { name: "AutoCAD 2024 Tutorial Book", quantity: 1, price: 500 },
      { name: "Architectural Scale Ruler", quantity: 2, price: 350 }
    ],
    total: 1200,
    status: "Delivered",
  },
  {
    id: "ORD-003",
    date: "2026-02-25",
    items: [
      { name: "Modern House 3D Model", quantity: 1, price: 800 }
    ],
    total: 800,
    status: "In Transit",
  },
];

export const users = [
  { id: "1", name: "Juan Dela Cruz", email: "juan@ustp.edu.ph", role: "Seller", status: "Active", joined: "2025-01-15" },
  { id: "2", name: "Maria Santos", email: "maria@ustp.edu.ph", role: "Buyer", status: "Active", joined: "2025-02-20" },
  { id: "3", name: "Pedro Reyes", email: "pedro@ustp.edu.ph", role: "Seller", status: "Active", joined: "2025-03-01" },
  { id: "4", name: "Ana Garcia", email: "ana@ustp.edu.ph", role: "Seller", status: "Suspended", joined: "2024-12-10" },
  { id: "5", name: "Carlos Lopez", email: "carlos@ustp.edu.ph", role: "Buyer", status: "Active", joined: "2026-01-05" },
];

export const transactions = [
  { id: "TXN-001", buyer: "Maria Santos", seller: "Juan Dela Cruz", amount: 1200, commission: 120, date: "2026-03-01", status: "Completed" },
  { id: "TXN-002", buyer: "Carlos Lopez", seller: "Pedro Reyes", amount: 700, commission: 70, date: "2026-02-28", status: "Completed" },
  { id: "TXN-003", buyer: "Lisa Tan", seller: "Ana Garcia", amount: 800, commission: 80, date: "2026-02-25", status: "Pending" },
  { id: "TXN-004", buyer: "Juan Dela Cruz", seller: "Maria Santos", amount: 500, commission: 50, date: "2026-02-20", status: "Completed" },
];
