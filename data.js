const products = [
  {
    title: "Dell 14 Plus-2-in-1-Laptop",
    model: "DB04250",
    rating: "4.5 (227)",
    price: "$789.99",
    features: [
      "Copilot+ PC",
      "Impressive 16:10 FHD+ touch panel with Dolby Atmos",
      "Versatile portable & powerful PC with integrated AI"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 9 288V",
      os: "Windows 11 Home or Windows 11 Pro",
      graphics: "Intel® Arc™",
      ram: "64 GB",
      storage: "1 TB",
      display: '35.6 cm (14.0")'
    },
    colors: ["silver"],
    images: ["./img/1_1.avif", "./img/1_2.avif", "./img/1_3.avif", "./img/1_4.avif"]
  },
  {
    title: "Dell 16 Plus Laptop",
    model: "DB16250",
    rating: "4.6 (819)",
    price: "$749.99",
    features: [
      "Copilot+ PC",
      "Impressively large screen with up to QHD+ mini-LED displays",
      "Powerful PC with integrated AI"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 9 288V",
      os: "Windows 11 Home or Windows 11 Pro",
      graphics: "Intel® Arc™",
      ram: "32 GB",
      storage: "2 TB",
      display: '40.6 cm (16.0")'
    },
    colors: ["silver"],
    images: ["./img/2_1.avif", "./img/2_2.avif", "./img/2_3.avif", "./img/2_4.avif"]
  },
  {
    title: "Alienware 18 Area-51 Gaming Laptop",
    model: "AA18250",
    rating: "4.5 (379)",
    price: "$2,229.99",
    features: [
      'The most powerful Alienware 18" laptop',
      "The new thermal technology solution increases airflow with reduced acoustics",
      "The premium design includes Aurora-inspired lighting and an anodized aluminum casing."
    ],
    specs: {
      processor: "Intel® Core™ Ultra 9 275HX",
      os: "Windows 11 Home or Windows 11 Pro",
      graphics: "NVIDIA® GeForce RTX™ 5090",
      ram: "64 GB",
      storage: "12 TB",
      display: '45.7 cm (18.0")'
    },
    colors: ["gray"],
    images: ["./img/3_1.avif", "./img/3_2.avif", "./img/3_3.avif", "./img/3_4.avif"]
  },
   {
    title: "Alienware 16X Aurora Gaming Laptop",
    model: "AC16251",
    rating: "4.5 (172)",
    price: "$1,449.99",
    features: [
      "Optimized performance for gaming and more",
      "Intentional design and efficient airflow",
      "Bright, vibrant WQXGA display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 9 275HX",
      os: "Windows 11 Home or Windows 11 Pro",
      graphics: "NVIDIA® GeForce RTX™ 5070",
      ram: "64 GB",
      storage: "4 TB",
      display: '40.6 cm (16.0")'
    },
    colors: ["black"],
    images: ["./img/10_1.avif", "./img/10_2.avif", "./img/10_3.avif", "./img/10_4.avif"]
  },
  {
    title: "Dell 16 Premium Laptop",
    model: "DA16250",
    rating: "4.5 (38)",
    price: "$1,799.99",
    features: [
      "Up to 2.36 times more AI throughput",
      "Up to 4K OLED display",
      "Up to 18% better graphics performance"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 9 285H",
      os: "Windows 11 Home or Windows 11 Pro",
      graphics: "NVIDIA® GeForce RTX™ 5070 or Intel® Arc™",
      ram: "64 GB",
      storage: "4 TB",
      display: '41.4 cm (16.3")'
    },
    colors: ["silver", "gray"],
    images: ["./img/4_1.avif", "./img/4_2.avif", "./img/4_3.avif", "./img/error4.jpg", "./img/error4-1.jpg"]
  },
  {
    title: "Dell 14 Premium Laptop",
    model: "DA14250",
    rating: "4.0 (32)",
    price: "$1,549.99",
    features: [
      "Portable and powerful with integrated AI or up to 2.43x increase in AI throughput",
      "Up to 3.2K OLED display",
      "Up to 20 hours of battery life with 2K "
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7 265H",
      os: "Windows 11 Home or Windows 11 Pro",
      graphics: "NVIDIA® GeForce RTX™ 4050 or Intel® Arc™",
      ram: "64 GB",
      storage: "4 TB",
      display: '36.8 cm (14.5")'
    },
    colors: ["silver", "gray"],
    images: ["./img/5_1.avif", "./img/5_2.avif", "./img/5_3.avif", "./img/error5.jpg", "./img/error5-1.jpg"]
  },
  {
    title: "Dell Pro 14 Premium Laptop",
    model: "PA14250",
    rating: "4.4 (120)",
    price: "$1,569.00",
    features: [
      "Copilot+ PC with built-in AI and innovative user experiences",
      "Up to 21.2 hours of battery life for anywhere work",
      "Lightest 14-inch in the Dell Pro portfolio starting at 2.52 lbs."
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7 268V",
      os: "Windows 11 Pro",
      graphics: "Intel® Arc™",
      ram: "32 GB",
      storage: "1 TB",
      display: '35.5 cm (14")'
    },
    colors: ["gray"],
    images: ["./img/12_1.avif", "./img/12_2.avif", "./img/12_3.avif", "./img/12_4.avif", "./img/12_5.avif"]
  },
  {
    title: "Dell Pro 16 Laptop",
    model: "PC16250",
    rating: "4.5 (231)",
    price: "$789.00",
    features: [
      "AI PC options with Windows Copilot",
      "Expansive 16:10 FHD+ display",
      "Upgraded, durable design with two chassis options"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7 265U",
      os: "Windows 11 Pro",
      graphics: "Intel®",
      ram: "64 GB",
      storage: "1 TB",
      display: '40.6 cm (16.0")'
    },
    colors: ["black", "silver"],
    images: ["./img/6_1.avif", "./img/6_2.avif", "./img/6_3.avif", "./img/error6.jpg", "./img/error6-1.jpg"]
  },
  {
    title: "Dell Pro 16 Plus Laptop",
    model: "PB16250",
    rating: "4.4 (248)",
    price: "$1,249.00",
    features: [
      "Copilot+ PC with built-in AI",
      "Our most scalable mainstream business laptops with up to 12.6 hours of battery life",
      "Durable design with 50% recycled aluminum"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7 268V",
      os: "Windows 11 Pro",
      graphics: "Intel® Arc™",
      ram: "32 GB",
      storage: "1 TB",
      display: '40.6 cm (16.0")'
    },
    colors: ["silver"],
    images: ["./img/7_1.avif", "./img/7_2.avif", "./img/7_3.avif", "./img/7_4.avif"]
  },
  {
    title: "Precision 5690 Workstation",
    model: "5690",
    rating: "4.3 (248)",
    price: "$2,556.44",
    features: [
      "Light, powerful 16” workstation",
      "Premium audio and visuals",
      "New AI-based capabilities"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 9 185H",
      os: "Windows 11 Pro or Ubuntu® Linux®",
      graphics: "Up to NVIDIA® RTX™ 2000 Ada Generation",
      ram: "64 GB",
      storage: "4 TB",
      display: '40.6 cm (16.0")'
    },
    colors: ["gray"],
    images: ["./img/8_1.avif", "./img/8_2.avif", "./img/8_3.avif", "./img/8_4.avif"]
  },
    {
    title: "Dell 15 Laptop",
    model: "DC15250",
    rating: "4.6 (706)",
    price: "$329.99",
    features: [
      "Built for everyday computing with Intel® processors",
      "Enhanced usability for home learning",
      "Essential productivity features"
    ],
    specs: {
      processor: "Intel® Core™ i7-1355U",
      os: "Windows 11 Home or Windows 11 Pro",
      graphics: "Intel® UHD",
      ram: "16 GB",
      storage: "1 TB",
      display: '39.6 cm (15.6")'
    },
    colors: ["black", "silver"],
    images: ["./img/9_1.avif", "./img/9_2.avif", "./img/9_3.avif", "./img/error9.jpg", "./img/error9-1.jpg"]
  },
  {
    title: "Dell 16 Laptop",
    model: "DC16250",
    rating: "4.6 (200)",
    price: "$699.99",
    features: [
      "Sustainably designed with post consumer recycled plastics",
      "Immersive 16:10 screen with FHD+",
      "Designed for productivity with built-in security"
    ],
    specs: {
      processor: "Intel® Core™ 7-150U",
      os: "Windows 11 Home or Windows 11 Pro",
      graphics: "Intel®",
      ram: "16 GB",
      storage: "1 TB",
      display: '40.6 cm (16")'
    },
    colors: ["silver"],
    images: ["./img/11_1.avif", "./img/11_2.avif", "./img/11_3.avif", "./img/11_4.png", "./img/11_5.avif"]
  },
  {
    title: "HP OmniBook 5",
    model: "B44PQAV_1",
    rating: "4.1 (42)",
    price: "$419.99",
    features: [
      "The ultimate upgrade from HP Pavilion",
      "Perfect for entertainment, studies, and family life"
    ],
    specs: {
      processor: "Intel® Core™ i5-1334U (up to 4.6 GHz, 12 MB L3 cache, 10 cores, 12 threads)",
      os: "Windows 11 Home",
      graphics: "Intel® Iris® Xe",
      ram: "8 GB",
      storage: "512 GB PCIe® NVMe™ M.2 SSD",
      display: '40.6 cm (16")'
    },
    colors: ["glacier-silver","sky-blue"],
    images: ["./img/13_1.avif", "./img/13_2.avif", "./img/13_3.avif", "./img/13_4.avif"]
  },
  {
    title: "HP OmniBook 5",
    model: "B09N1AV_1",
    rating: "4.5 (14)",
    price: "$1,199.99",
    features: [
      "The ultimate upgrade from HP Pavilion",
      "Perfect for entertainment, studies, and family life"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7 255U (up to 5.2 GHz, 12 MB L3 cache, 12 cores, 14 threads)",
      os: "Windows 11 Home",
      graphics: "Intel® Iris® Xe",
      ram: "16 GB",
      storage: "512 GB PCIe® NVMe™ M.2 SSD",
      display: '40.6 cm (16")'
    },
    colors: ["glacier-silver","sky-blue"],
    images: ["./img/14_1.avif", "./img/14_2.avif", "./img/14_3.avif", "./img/14_4.avif"]
  },
  {
    title: "HP OmniBook 5",
    model: "B7ND0UA#ABA",
    rating: "3.8 (4)",
    price: "$679.99",
    features: [
      "The ultimate upgrade from HP Pavilion",
      "Perfect for entertainment, studies, and family life",
      "Next Gen AI 16-af1037nr Touch screen, diagonal 2K display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7",
      os: "Windows 11 Home",
      graphics: "Intel®",
      ram: "16 GB",
      storage: "512 GB SSD",
      display: '40.6 cm (16")'
    },
    colors: ["glacier-silver","sky-blue"],
    images: ["./img/15_1.webp", "./img/15_2.webp", "./img/15_3.webp", "./img/15_4.webp", "./img/15_5.webp"]
  },
  {
    title: "HP OmniBook 7",
    model: "AL2B7AV_1",
    rating: "4.3 (27)",
    price: "$649.99",
    features: [
      "Capilot+PC",
      "Engineered for durability with AI-enhanced performance for power users and students",
      "Next Gen AI PC"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 5 226V (up to 4.5 GHz, 8 MB L3 cache, 8 cores, 8 threads)",
      os: "Windows 11 Home",
      graphics: "Intel® Arc™ 130V GPU (8GB) ",
      ram: "16 GB",
      storage: "512 GB PCIe® NVMe™ M.2 SSD",
      display: '43.9 cm (17.3")'
    },
    colors: ["silver"],
    images: ["./img/16_1.webp", "./img/16_2.webp", "./img/16_3.webp", "./img/16_4.webp", "./img/16_5.webp"]
  },
  {
    title: "HP OmniBook 7 Aero",
    model: "BT3F0UA#ABA",
    rating: "3 (3)",
    price: "$849.99",
    features: [
      "Next Gen AI 13-bg1077nr",
      "Engineered for durability with AI-enhanced performance for power users and students",
      "diagonal WQXGA display"
    ],
    specs: {
      processor: "AMD Ryzen™ AI 7",
      os: "Windows 11 Home",
      graphics: "AMD Radeon™ 860M",
      ram: "32 GB",
      storage: "1 TB SSD",
      display: '33.75 cm (13.3")'
    },
    colors: ["ceramic-white"],
    images: ["./img/17_1.webp", "./img/17_2.webp", "./img/17_3.webp", "./img/17_4.webp", "./img/17_5.webp"]
  },  
  {
    title: "HP OmniBook 7 Flip 2-in-1 Laptop",
    model: "AK4J7AV_1",
    rating: "4.1 (20)",
    price: "$1,099.99",
    features: [
      "Next Gen AI PC",
      "Engineered for durability with AI-enhanced performance for power users and students"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 5 226V (up to 4.5 GHz, 8 MB L3 cache, 8 cores, 8 threads)",
      os: "Windows 11 Home",
      graphics: "Intel® Arc™ 130V GPU (8GB) ",
      ram: "16 GB",
      storage: "512 GB PCIe® NVMe™ M.2 SSD",
      display: '40.6 cm (16")'
    },
    colors: ["silver"],
    images: ["./img/18_1.avif", "./img/18_2.webp", "./img/18_3.webp", "./img/18_4.webp"]
  },
  {
    title: "HP OmniBook 7 Flip 2-in-1 Laptop",
    model: "BT5B5UA#ABA",
    rating: "3 (1)",
    price: "$649.99",
    features: [
      "Next Gen AI PC",
      "Engineered for durability with AI-enhanced performance for power users and students",
      "diagonal 2K touch display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 5 processor",
      os: "Windows 11 Home",
      graphics: "Intel® Arc™ 130V GPU (8GB) ",
      ram: "16 GB",
      storage: "512 GB SSD",
      display: '40.6 cm (16")'
    },
    colors: ["glacier-silver"],
    images: ["./img/19_1.webp", "./img/19_2.webp", "./img/19_3.webp", "./img/19_4.webp", "./img/19_5.webp"]
  },
  {
    title: "HP OmniBook 7 Laptop 16-az0097nr",
    model: "B88YTUA#ABA",
    rating: "4.7 (3)",
    price: "$1,699.99",
    features: [
      "Next Gen AI PC",
      "Engineered for durability with AI-enhanced performance for power users and students",
      "diagonal WQXGA display"
    ],
    specs: {
      processor: "Intel® Core™ 9 processor",
      os: "Windows 11 Home",
      graphics: "Intel®",
      ram: "32 GB",
      storage: "2 TB SSD",
      display: '40.6 cm (16")'
    },
    colors: ["glacier-silver"],
    images: ["./img/20_1.webp", "./img/20_2.webp", "./img/20_4.webp", "./img/20_3.webp"]
  },
   {
    title: "HP OmniBook 7 Flip 2-in-1 Laptop 16-au0047nr",
    model: "BT5B6UA#ABA",
    rating: "4.3 (3)",
    price: "$1,399.99",
    features: [
      "Next Gen AI",
      "Engineered for durability with AI-enhanced performance for power users and students",
      "diagonal 3K OLED touch display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7 processor",
      os: "Windows 11 Home",
      graphics: "Intel® Arc™ 140V GPU (8GB)",
      ram: "16 GB",
      storage: "1 TB SSD",
      display: '40.6 cm (16")'
    },
    colors: ["glacier-silver"],
    images: ["./img/21_1.webp", "./img/21_2.webp", "./img/21_3.webp", "./img/21_4.webp"]
  },
  {
    title: "HP OmniBook 7 Laptop 14-fr0017nr",
    model: "C08DPUA#ABA",
    rating: "0 ",
    price: "$649.99",
    features: [      
      "Engineered for durability with AI-enhanced performance for power users and students",
      "diagonal 2K display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 5 processor",
      os: "Windows 11 Home",
      graphics: "Intel®",
      ram: "16 GB",
      storage: "512 GB SSD",
      display: '35.5 cm (14")'
    },
    colors: ["meteor-silver"],
    images: ["./img/22_1.webp", "./img/22_2.webp", "./img/22_3.webp", "./img/22_4.webp"]
  },
  {
    title: "HP OmniBook 7 Aero Laptop 13-bg1057nr",
    model: "BT2Z0UA#ABA",
    rating: "0 ",
    price: "$1,249.99",
    features: [
      "Next Gen AI",      
      "Engineered for durability with AI-enhanced performance for power users and students",
      "diagonal 2K display"
    ],
    specs: {
      processor: "AMD Ryzen™ AI 7 processor",
      os: "Windows 11 Home",
      graphics: "AMD Radeon™ 860M",
      ram: "16 GB",
      storage: "1 TB SSD",
      display: '33.7 cm (13.3")'
    },
    colors: ["glacier-silver"],
    images: ["./img/23_1.webp", "./img/23_2.webp", "./img/23_3.webp", "./img/23_4.webp"]
  },
   {
    title: "HP Envy x360 2-in-1 Laptop 16-ac0097nr",
    model: "9U9V3UA#ABA",
    rating: "4.4 (307)",
    price: "$979.99",
    features: [      
      "diagonal 2K touch display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7",
      os: "Windows 11 Home",
      graphics: "Intel®",
      ram: "16 GB",
      storage: "1 TB SSD",
      display: '40.6 cm (16")'
    },
    colors: ["glacier-silver"],
    images: ["./img/24_1.webp", "./img/24_2.webp", "./img/24_3.webp", "./img/24_4.webp", "./img/24_5.webp"]
  },
    {
    title: "HP Envy x360 2-in-1 Laptop 15-fe1097nr",
    model: "9U6Z8UA#ABA",
    rating: "4.3 (621)",
    price: "$1,249.99",
    features: [      
      "diagonal FHD touch display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7",
      os: "Windows 11 Home",
      graphics: "Intel®",
      ram: "16 GB",
      storage: "1 TB SSD",
      display: '39.6 cm (15.6")'
    },
    colors: ["mineral-silver"],
    images: ["./img/25_1.webp", "./img/25_3.webp", "./img/25_4.webp", "./img/25_5.webp", "./img/25_6.webp"]
  },
 {
    title: "HP Pavilion Plus Laptop 16-ab0010nr",
    model: "8B898UA#ABA",
    rating: "4.2 (135) ",
    price: "$1,099.99",
    features: [
      "diagonal WQXGA display"
    ],
    specs: {
      processor: "13th Generation Intel® Core™ i7",
      os: "Windows 11 Home",
      graphics: "Intel® Iris® Xᵉ",
      ram: "16 GB",
      storage: "512 GB SSD",
      display: '40.6 cm (16")'
    },
    colors: ["natural-silver"],
    images: ["./img/26_1.webp", "./img/26_2.webp", "./img/26_3.webp", "./img/26_4.webp", "./img/26_5.webp"]
  },
   {
    title: "HP Envy Laptop 17-cw1087nr",
    model: "9U7B8UA#ABA",
    rating: "4.4 (859) ",
    price: "$2,299.99",
    features: [
      "diagonal 4K UHD display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7",
      os: "Windows 11 Home",
      graphics: "NVIDIA® GeForce RTX™ 3050 Laptop GPU (4 GB GDDR6 dedicated)",
      ram: "16 GB",
      storage: "1 TB SSD",
      display: '43.9 cm (17.3")'
    },
    colors: ["mineral-silver"],
    images: ["./img/27_1.webp", "./img/27_2.webp", "./img/27_3.webp", "./img/27_4.webp"]
  }, 
   {
    title: "HP OmniBook Laptop 17-dd0057nr",
    model: "B88A3UA#ABA",
    rating: "4.1 (15) ",
    price: "$1,599.99",
    features: [
      "Next Gen AI",
      "Unleash your creativity with supercharged performance wrapped in a thin and light design",
      "Meet OmniBook X, the AI-enhanced evolution of HP Envy",
      "diagonal FHD touch display"
    ],
    specs: {
      processor: "Intel® Core™ Ultra 7",
      os: "Windows 11 Home",
      graphics: "NVIDIA® GeForce RTX™ 4050 Laptop GPU (6 GB GDDR6 dedicated)",
      ram: "16 GB",
      storage: "1 TB SSD",
      display: '43.9 cm (17.3")'
    },
    colors: ["glacier-silver"],
    images: ["./img/28_1.webp", "./img/28_2.webp", "./img/28_3.webp", "./img/28_4.webp"]
  }, 
  
];
