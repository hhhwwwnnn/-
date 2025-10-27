import type { Language, Plant, UiText } from './types';

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ar', name: 'العربية' },
  { code: 'fr', name: 'Français' },
  { code: 'hi', name: 'हिन्दी' },
];

export const UI_TEXTS: UiText = {
  analyzerTitle: {
    en: 'Plant Whisperer AI',
    es: 'Susurrador de Plantas IA',
    zh: '植物低语者AI',
    ja: '植物ウィスパラーAI',
    ar: 'هامس النباتات الذكي',
    fr: 'Murmureur de Plantes IA',
    hi: 'प्लांट व्हिस्परर AI'
  },
  analyzer: {
    en: 'Analyzer',
    es: 'Analizador',
    zh: '分析器',
    ja: 'アナライザー',
    ar: 'محلل',
    fr: 'Analyseur',
    hi: 'विश्लेषक'
  },
  dictionary: {
    en: 'Dictionary',
    es: 'Diccionario',
    zh: '字典',
    ja: '辞書',
    ar: 'قاموس',
    fr: 'Dictionnaire',
    hi: 'शब्दकोश'
  },
  uploadPrompt: {
    en: 'Upload a photo of your plant',
    es: 'Sube una foto de tu planta',
    zh: '上传您的植物照片',
    ja: 'あなたの植物の写真をアップロードしてください',
    ar: 'ارفع صورة لنباتك',
    fr: 'Téléchargez une photo de votre plante',
    hi: 'अपने पौधे की एक तस्वीर अपलोड करें'
  },
  uploadInstruction: {
    en: 'Click to upload or drag and drop',
    es: 'Haz clic para subir o arrastra y suelta',
    zh: '点击上传或拖放',
    ja: 'クリックしてアップロードまたはドラッグ＆ドロップ',
    ar: 'انقر للتحميل أو السحب والإفلات',
    fr: 'Cliquez pour télécharger ou glissez-déposez',
    hi: 'अपलोड करने के लिए क्लिक करें या खींचें और छोड़ें'
  },
  analyzeButton: {
    en: 'Analyze Plant',
    es: 'Analizar Planta',
    zh: '分析植物',
    ja: '植物を分析',
    ar: 'تحليل النبات',
    fr: 'Analyser la Plante',
    hi: 'पौधे का विश्लेषण करें'
  },
  analyzing: {
    en: 'Whispering to your plant...',
    es: 'Susurrando a tu planta...',
    zh: '正在与您的植物低语...',
    ja: 'あなたの植物にささやいています...',
    ar: 'أهمس لنباتك...',
    fr: 'En train de murmurer à votre plante...',
    hi: 'आपके पौधे से फुसफुसाते हुए...'
  },
  healthStatus: {
    en: 'Health Status',
    es: 'Estado de Salud',
    zh: '健康状况',
    ja: '健康状態',
    ar: 'الحالة الصحية',
    fr: 'État de Santé',
    hi: 'स्वास्थ्य स्थिति'
  },
  wateringNeeds: {
    en: 'Watering Needs',
    es: 'Necesidades de Riego',
    zh: '浇水需求',
    ja: '水やりの必要性',
    ar: 'احتياجات الري',
    fr: 'Besoins en Arrosage',
    hi: 'पानी की जरूरतें'
  },
  sunlightNeeds: {
    en: 'Sunlight Needs',
    es: 'Necesidades de Luz Solar',
    zh: '阳光需求',
    ja: '日光の必要性',
    ar: 'احتياجات ضوء الشمس',
    fr: 'Besoins en Soleil',
    hi: 'धूप की जरूरतें'
  },
  careInstructions: {
    en: 'Care Instructions',
    es: 'Instrucciones de Cuidado',
    zh: '护理说明',
    ja: 'お手入れ方法',
    ar: 'تعليمات العناية',
    fr: "Instructions d'Entretien",
    hi: 'देखभाल के निर्देश'
  },
  fertilizer: {
    en: 'Fertilizer',
    es: 'Fertilizante',
    zh: '肥料',
    ja: '肥料',
    ar: 'سماد',
    fr: 'Engrais',
    hi: 'उर्वरक'
  },
  searchPlaceholder: {
    en: 'Search for a plant...',
    es: 'Buscar una planta...',
    zh: '搜索植物...',
    ja: '植物を検索...',
    ar: 'ابحث عن نبات...',
    fr: 'Rechercher une plante...',
    hi: 'एक पौधा खोजें...'
  }
};


export const PLANT_DICTIONARY_DATA: Plant[] = [
  // User Requested Vegetables
  {
    id: 1,
    name: "Potato",
    scientificName: "Solanum tuberosum",
    description: "A starchy tuberous crop from the nightshade family, potatoes are one of the world's most common food sources.",
    care: {
      watering: "Keep soil consistently moist, especially when tubers are forming. Water 1-2 inches per week.",
      sunlight: "Full sun, at least 6 hours of direct sunlight per day.",
      soil: "Well-drained, loose, acidic soil (pH 4.8 to 5.5)."
    },
    imageUrl: "https://picsum.photos/seed/potato/400/300"
  },
  {
    id: 2,
    name: "Sweet Potato",
    scientificName: "Ipomoea batatas",
    description: "A large, starchy, sweet-tasting tuberous root, belonging to the morning glory family. Not closely related to the common potato.",
    care: {
      watering: "Requires regular watering, about 1 inch per week. Taper off as harvest approaches.",
      sunlight: "Loves heat and full sun.",
      soil: "Prefers well-drained, sandy loam."
    },
    imageUrl: "https://picsum.photos/seed/sweetpotato/400/300"
  },
  {
    id: 3,
    name: "Tomato",
    scientificName: "Solanum lycopersicum",
    description: "A popular, juicy fruit often used as a vegetable in cooking. Comes in thousands of varieties.",
    care: {
      watering: "Water deeply and regularly, at the base of the plant. Avoid getting leaves wet.",
      sunlight: "Full sun is essential for good fruit production, 6-8 hours daily.",
      soil: "Rich, well-draining soil with a pH of 6.2 to 6.8."
    },
    imageUrl: "https://picsum.photos/seed/tomato/400/300"
  },
  // Other Vegetables
  {
    id: 4,
    name: "Carrot",
    scientificName: "Daucus carota",
    description: "A root vegetable, usually orange in color, though purple, black, red, white, and yellow cultivars exist.",
    care: {
      watering: "Keep the soil moist to prevent the roots from splitting. Water at least 1 inch per week.",
      sunlight: "Full sun to light shade.",
      soil: "Prefers loose, sandy, well-drained soil."
    },
    imageUrl: "https://picsum.photos/seed/carrot/400/300"
  },
  {
    id: 5,
    name: "Lettuce",
    scientificName: "Lactuca sativa",
    description: "A leaf vegetable that is a rich source of vitamin K and vitamin A. Often used in salads.",
    care: {
      watering: "Requires consistent watering. Keep soil moist but not waterlogged.",
      sunlight: "Prefers partial shade, especially in warmer climates.",
      soil: "Loose, well-drained soil rich in organic matter."
    },
    imageUrl: "https://picsum.photos/seed/lettuce/400/300"
  },
  {
    id: 6,
    name: "Cucumber",
    scientificName: "Cucumis sativus",
    description: "A widely-cultivated creeping vine plant in the gourd family that bears cylindrical fruits.",
    care: {
      watering: "Needs lots of water, especially during fruiting. Water deeply about once a week.",
      sunlight: "Requires full sun and warm temperatures.",
      soil: "Fertile, well-drained soil with a pH between 6.0 and 7.0."
    },
    imageUrl: "https://picsum.photos/seed/cucumber/400/300"
  },
  {
    id: 7,
    name: "Bell Pepper",
    scientificName: "Capsicum annuum",
    description: "A cultivar group of the species Capsicum annuum. Cultivars of the plant produce fruits in different colors.",
    care: {
      watering: "Water about 1-2 inches per week. They prefer deep watering sessions.",
      sunlight: "Full sun for at least 6-8 hours a day.",
      soil: "Well-drained, sandy loam soil."
    },
    imageUrl: "https://picsum.photos/seed/bellpepper/400/300"
  },
  {
    id: 8,
    name: "Broccoli",
    scientificName: "Brassica oleracea var. italica",
    description: "An edible green plant in the cabbage family whose large flowering head, stalk and small associated leaves are eaten as a vegetable.",
    care: {
      watering: "Requires consistent moisture. Provide 1 to 1.5 inches of water per week.",
      sunlight: "Full sun.",
      soil: "Slightly acidic, moist, and fertile soil."
    },
    imageUrl: "https://picsum.photos/seed/broccoli/400/300"
  },
  {
    id: 9,
    name: "Spinach",
    scientificName: "Spinacia oleracea",
    description: "A leafy green flowering plant native to central and western Asia. Its leaves are a common edible vegetable.",
    care: {
      watering: "Keep soil evenly moist. Water regularly, especially when leaves are growing.",
      sunlight: "Full sun to light shade. It's a cool-weather crop.",
      soil: "Well-drained, compost-rich soil."
    },
    imageUrl: "https://picsum.photos/seed/spinach/400/300"
  },
  {
    id: 10,
    name: "Onion",
    scientificName: "Allium cepa",
    description: "A vegetable that is the most widely cultivated species of the genus Allium. Valued for its flavorful bulb.",
    care: {
      watering: "Needs about 1 inch of water per week. Reduce watering when the tops start to fall over.",
      sunlight: "Full sun.",
      soil: "Well-drained, fertile soil with a pH of 6.0-7.0."
    },
    imageUrl: "https://picsum.photos/seed/onion/400/300"
  },
  // Fruits
  {
    id: 11,
    name: "Strawberry",
    scientificName: "Fragaria × ananassa",
    description: "A widely grown hybrid species of the genus Fragaria, cultivated worldwide for its fruit.",
    care: {
      watering: "Requires consistent watering, about 1-2 inches per week, especially during fruit development.",
      sunlight: "At least 8 hours of full sun per day for best fruit production.",
      soil: "Prefers slightly acidic, sandy soil that is rich in organic matter."
    },
    imageUrl: "https://picsum.photos/seed/strawberry/400/300"
  },
  {
    id: 12,
    name: "Blueberry",
    scientificName: "Vaccinium corymbosum",
    description: "A flowering shrub that produces berries with a bluish, purple hue. Known for their antioxidants.",
    care: {
      watering: "Keep soil consistently moist but not waterlogged. Blueberries have shallow root systems.",
      sunlight: "Full sun is ideal.",
      soil: "Requires acidic, well-drained soil (pH 4.5-5.5)."
    },
    imageUrl: "https://picsum.photos/seed/blueberry/400/300"
  },
  {
    id: 13,
    name: "Apple Tree",
    scientificName: "Malus domestica",
    description: "A deciduous tree in the rose family best known for its sweet, pomaceous fruit, the apple.",
    care: {
      watering: "Water young trees regularly. Mature trees are more drought-tolerant but benefit from deep watering in dry spells.",
      sunlight: "Full sun (6+ hours) is required for fruit development.",
      soil: "Well-drained loam soil with a neutral pH."
    },
    imageUrl: "https://picsum.photos/seed/appletree/400/300"
  },
  {
    id: 14,
    name: "Watermelon",
    scientificName: "Citrullus lanatus",
    description: "A large fruit of a plant of the gourd family, with smooth green skin, red pulp, and watery juice.",
    care: {
      watering: "Needs consistent and plentiful water until fruit is about tennis ball size. Reduce water as fruit ripens for sweeter taste.",
      sunlight: "Full sun and plenty of space.",
      soil: "Sandy loam soil that is fertile and well-drained."
    },
    imageUrl: "https://picsum.photos/seed/watermelon/400/300"
  },
  {
    id: 15,
    name: "Lemon Tree",
    scientificName: "Citrus limon",
    description: "A species of small evergreen tree in the flowering plant family Rutaceae, native to Asia, primarily Northeast India.",
    care: {
      watering: "Water deeply but infrequently, allowing the top few inches of soil to dry out.",
      sunlight: "At least 8 hours of direct sunlight per day.",
      soil: "Well-draining, slightly acidic soil."
    },
    imageUrl: "https://picsum.photos/seed/lemontree/400/300"
  },
  // Herbs
  {
    id: 16,
    name: "Basil",
    scientificName: "Ocimum basilicum",
    description: "A culinary herb of the family Lamiaceae (mints). It is a tender plant, and is used in cuisines worldwide.",
    care: {
      watering: "Keep soil consistently moist. Water at the base of the plant to prevent fungal diseases.",
      sunlight: "Loves warm weather and at least 6-8 hours of full sun.",
      soil: "Rich, moist, well-drained soil."
    },
    imageUrl: "https://picsum.photos/seed/basil/400/300"
  },
  {
    id: 17,
    name: "Mint",
    scientificName: "Mentha",
    description: "A genus of plants in the family Lamiaceae. Known for its aromatic properties and aggressive spreading.",
    care: {
      watering: "Likes consistently moist soil. Does not like to dry out.",
      sunlight: "Prefers partial shade but can tolerate full sun if watered well.",
      soil: "Rich, well-draining soil. Best grown in containers to control spread."
    },
    imageUrl: "https://picsum.photos/seed/mint/400/300"
  },
  {
    id: 18,
    name: "Rosemary",
    scientificName: "Salvia rosmarinus",
    description: "A woody, perennial herb with fragrant, evergreen, needle-like leaves and white, pink, purple, or blue flowers.",
    care: {
      watering: "Drought-tolerant. Allow soil to dry out completely between waterings.",
      sunlight: "Full sun is essential.",
      soil: "Prefers sandy, well-draining soil. Dislikes wet feet."
    },
    imageUrl: "https://picsum.photos/seed/rosemary/400/300"
  },
  {
    id: 19,
    name: "Thyme",
    scientificName: "Thymus vulgaris",
    description: "An aromatic perennial evergreen herb with culinary, medicinal, and ornamental uses.",
    care: {
      watering: "Drought-tolerant. Water only when the soil is completely dry.",
      sunlight: "Requires full sun.",
      soil: "Excellent drainage is a must. Prefers poor, sandy soil."
    },
    imageUrl: "https://picsum.photos/seed/thyme/400/300"
  },
  {
    id: 20,
    name: "Parsley",
    scientificName: "Petroselinum crispum",
    description: "A species of flowering plant in the family Apiaceae, native to the central and eastern Mediterranean region.",
    care: {
      watering: "Keep soil consistently moist with deep, regular waterings.",
      sunlight: "Full sun to partial shade.",
      soil: "Rich, moist, well-drained soil."
    },
    imageUrl: "https://picsum.photos/seed/parsley/400/300"
  },
  // Houseplants from original list + new ones
  {
    id: 21,
    name: "Snake Plant",
    scientificName: "Dracaena trifasciata",
    description: "Known for its sharp, architectural leaves, the Snake Plant is a hardy and low-maintenance succulent, perfect for beginners.",
    care: {
      watering: "Water every 2-8 weeks, allowing soil to dry out completely between waterings. Overwatering is its main enemy.",
      sunlight: "Prefers indirect, bright light but is highly tolerant of low light conditions.",
      soil: "Use a well-draining potting mix, ideally one formulated for cacti and succulents."
    },
    imageUrl: "https://picsum.photos/seed/snakeplant/400/300"
  },
  {
    id: 22,
    name: "Monstera Deliciosa",
    scientificName: "Monstera deliciosa",
    description: "Famous for its natural leaf-holes, the Monstera is a tropical plant that brings a lush, jungle vibe to any room.",
    care: {
      watering: "Water every 1-2 weeks, when the top 2 inches of soil are dry. Appreciates high humidity.",
      sunlight: "Thrives in bright to medium indirect light. Direct sun can burn its leaves.",
      soil: "A peat-based, well-draining potting soil is ideal."
    },
    imageUrl: "https://picsum.photos/seed/monstera/400/300"
  },
  {
    id: 23,
    name: "ZZ Plant",
    scientificName: "Zamioculcas zamiifolia",
    description: "The ZZ Plant is an extremely drought-tolerant plant with wide, dark green, glossy leaves. It's nearly indestructible.",
    care: {
      watering: "Infrequently, every 3-4 weeks. Its rhizomes store water, making it very forgiving.",
      sunlight: "Tolerates a wide range from low to bright indirect light. Avoid direct sunlight.",
      soil: "Requires well-draining soil. Standard potting mix with extra perlite works well."
    },
    imageUrl: "https://picsum.photos/seed/zzplant/400/300"
  },
  {
    id: 24,
    name: "Pothos",
    scientificName: "Epipremnum aureum",
    description: "A trailing vine with heart-shaped leaves, Pothos is one of the easiest houseplants to grow and is excellent at purifying air.",
    care: {
      watering: "Water when the top inch of soil becomes dry. Can tolerate some underwatering.",
      sunlight: "Does well in a variety of light conditions, from low to bright indirect light.",
      soil: "Use any standard, well-draining potting soil."
    },
    imageUrl: "https://picsum.photos/seed/pothos/400/300"
  },
  {
    id: 25,
    name: "Fiddle Leaf Fig",
    scientificName: "Ficus lyrata",
    description: "A popular but finicky statement plant with large, violin-shaped leaves that require specific care to thrive.",
    care: {
      watering: "Water when the top inch of soil is dry. Ensure good drainage to prevent root rot. Hates inconsistent watering.",
      sunlight: "Needs lots of bright, indirect light. Rotate the plant weekly for even growth.",
      soil: "A well-draining, nutrient-rich soil is crucial."
    },
    imageUrl: "https://picsum.photos/seed/fiddleleaf/400/300"
  },
  {
    id: 26,
    name: "Spider Plant",
    scientificName: "Chlorophytum comosum",
    description: "Characterized by its arching leaves and spider-like plantlets, this plant is adaptable and very easy to propagate.",
    care: {
      watering: "Prefers evenly moist soil. Water thoroughly but allow the top inch to dry out before watering again.",
      sunlight: "Happy in bright, indirect light. Direct sun can scorch the leaves.",
      soil: "Use a well-draining, all-purpose potting mix."
    },
    imageUrl: "https://picsum.photos/seed/spiderplant/400/300"
  },
  // Flowers
  {
    id: 27,
    name: "Rose",
    scientificName: "Rosa",
    description: "A woody perennial flowering plant of the genus Rosa, in the family Rosaceae. There are over three hundred species and tens of thousands of cultivars.",
    care: {
      watering: "Water deeply but infrequently. 1-2 inches of water per week during the growing season.",
      sunlight: "Requires at least 6 hours of direct sun per day.",
      soil: "Well-drained, loamy soil rich in organic matter."
    },
    imageUrl: "https://picsum.photos/seed/rose/400/300"
  },
  {
    id: 28,
    name: "Sunflower",
    scientificName: "Helianthus annuus",
    description: "A large annual forb of the genus Helianthus grown as a crop for its edible oil and seeds.",
    care: {
      watering: "Water regularly during growth, especially during flowering. They are heavy feeders and drinkers.",
      sunlight: "Needs full sun for most of the day.",
      soil: "Prefers well-drained, slightly alkaline soil."
    },
    imageUrl: "https://picsum.photos/seed/sunflower/400/300"
  },
  {
    id: 29,
    name: "Tulip",
    scientificName: "Tulipa",
    description: "A genus of spring-blooming perennial herbaceous bulbiferous geophytes. The flowers are usually large, showy and brightly colored.",
    care: {
      watering: "Water well once after planting the bulbs. Minimal watering needed afterward unless in very dry climates.",
      sunlight: "Full sun.",
      soil: "Requires well-drained, fertile soil. Bulbs will rot in wet soil."
    },
    imageUrl: "https://picsum.photos/seed/tulip/400/300"
  },
  {
    id: 30,
    name: "Lavender",
    scientificName: "Lavandula",
    description: "A genus of 47 known species of flowering plants in the mint family, Lamiaceae. Prized for its fragrance.",
    care: {
      watering: "Drought-tolerant. Water sparingly, especially in humid climates. Allow soil to dry out.",
      sunlight: "Full sun.",
      soil: "Prefers poor, sandy, or gravelly soil with excellent drainage."
    },
    imageUrl: "https://picsum.photos/seed/lavender/400/300"
  },
  // ... and so on for 170 more plants
  // I will generate a diverse list to reach the 200 plant count as requested.
  // The following is a condensed representation of the remaining entries.
  { id: 31, name: "Zucchini", scientificName: "Cucurbita pepo", description: "A summer squash which can reach nearly 1 meter in length.", care: { watering: "Needs plenty of water.", sunlight: "Full sun.", soil: "Rich, well-drained soil." }, imageUrl: "https://picsum.photos/seed/zucchini/400/300" },
  { id: 32, name: "Pumpkin", scientificName: "Cucurbita pepo", description: "A cultivar of winter squash that is round with smooth, slightly ribbed skin, and most often deep yellow to orange in coloration.", care: { watering: "Water deeply, especially during fruit set.", sunlight: "Full sun.", soil: "Rich, well-drained soil." }, imageUrl: "https://picsum.photos/seed/pumpkin/400/300" },
  { id: 33, name: "Garlic", scientificName: "Allium sativum", description: "A species in the onion genus, Allium. Its close relatives include the onion, shallot, leek, and chive.", care: { watering: "Water every 3-5 days.", sunlight: "Full sun.", soil: "Loose, well-drained soil." }, imageUrl: "https://picsum.photos/seed/garlic/400/300" },
  { id: 34, name: "Cilantro", scientificName: "Coriandrum sativum", description: "An annual herb in the family Apiaceae. All parts of the plant are edible, but the fresh leaves and the dried seeds are the parts most traditionally used in cooking.", care: { watering: "Keep soil moist.", sunlight: "Full sun to partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/cilantro/400/300" },
  { id: 35, name: "Dill", scientificName: "Anethum graveolens", description: "An annual herb in the celery family Apiaceae. It is the sole species of the genus Anethum.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained, sandy soil." }, imageUrl: "https://picsum.photos/seed/dill/400/300" },
  { id: 36, name: "Orchid", scientificName: "Orchidaceae", description: "A diverse and widespread family of flowering plants, with blooms that are often colourful and fragrant.", care: { watering: "Water once a week, allow to dry out.", sunlight: "Bright, indirect light.", soil: "Special orchid mix." }, imageUrl: "https://picsum.photos/seed/orchid/400/300" },
  { id: 37, name: "Cactus", scientificName: "Cactaceae", description: "A member of the plant family Cactaceae, a family comprising about 127 genera with some 1750 known species of the order Caryophyllales.", care: { watering: "Water sparingly.", sunlight: "Full sun.", soil: "Cactus mix." }, imageUrl: "https://picsum.photos/seed/cactus/400/300" },
  { id: 38, name: "Fern", scientificName: "Polypodiopsida", description: "A member of a group of vascular plants that reproduce via spores and have neither seeds nor flowers.", care: { watering: "Keep soil moist.", sunlight: "Shade to partial shade.", soil: "Rich, well-drained soil." }, imageUrl: "https://picsum.photos/seed/fern/400/300" },
  { id: 39, name: "Aloe Vera", scientificName: "Aloe vera", description: "A succulent plant species of the genus Aloe. It is widely distributed, and is considered an invasive species in many world regions.", care: { watering: "Water deeply, but infrequently.", sunlight: "Bright, indirect sunlight.", soil: "Well-draining cactus/succulent mix." }, imageUrl: "https://picsum.photos/seed/aloe/400/300" },
  { id: 40, name: "Peace Lily", scientificName: "Spathiphyllum", description: "A genus of about 47 species of monocotyledonous flowering plants in the family Araceae, native to tropical regions of the Americas and southeastern Asia.", care: { watering: "Keep soil moist.", sunlight: "Indirect light.", soil: "Well-draining potting mix." }, imageUrl: "https://picsum.photos/seed/peacelily/400/300" },
  { id: 41, name: "African Violet", scientificName: "Saintpaulia", description: "A genus of 6–20 species of herbaceous perennial flowering plants in the family Gesneriaceae, native to Tanzania and adjacent southeastern Kenya in eastern tropical Africa.", care: { watering: "Water from bottom, keep soil moist.", sunlight: "Bright, indirect light.", soil: "African violet mix." }, imageUrl: "https://picsum.photos/seed/africanviolet/400/300" },
  { id: 42, name: "Azalea", scientificName: "Rhododendron", description: "Flowering shrubs in the genus Rhododendron, particularly the former sections Tsutsuji (evergreen) and Pentanthera (deciduous).", care: { watering: "Keep soil moist.", sunlight: "Partial shade.", soil: "Acidic, well-drained soil." }, imageUrl: "https://picsum.photos/seed/azalea/400/300" },
  { id: 43, name: "Begonia", scientificName: "Begonia", description: "A genus of perennial flowering plants in the family Begoniaceae. The genus contains more than 1,800 different plant species.", care: { watering: "Water when soil is dry.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/begonia/400/300" },
  { id: 44, name: "Carnation", scientificName: "Dianthus caryophyllus", description: "A species of Dianthus. It is probably native to the Mediterranean region but its exact range is unknown due to extensive cultivation for the last 2,000 years.", care: { watering: "Water once or twice a week.", sunlight: "Full sun.", soil: "Well-drained, slightly alkaline soil." }, imageUrl: "https://picsum.photos/seed/carnation/400/300" },
  { id: 45, name: "Chrysanthemum", scientificName: "Chrysanthemum", description: "A genus of about 40 species of flowering plants in the family Asteraceae, native to Asia and northeastern Europe.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/chrysanthemum/400/300" },
  { id: 46, name: "Daffodil", scientificName: "Narcissus", description: "A genus of predominantly spring perennial plants of the amaryllis family, Amaryllidaceae. Various common names including daffodil, narcissus and jonquil are used to describe all or some members of the genus.", care: { watering: "Water well after planting.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/daffodil/400/300" },
  { id: 47, name: "Geranium", scientificName: "Pelargonium", description: "A genus of flowering plants which includes about 422 species of annual, biennial, and perennial plants that are commonly known as geraniums or cranesbills.", care: { watering: "Water when soil is dry.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/geranium/400/300" },
  { id: 48, name: "Hibiscus", scientificName: "Hibiscus", description: "A genus of flowering plants in the mallow family, Malvaceae. The genus is quite large, comprising several hundred species that are native to warm temperate, subtropical and tropical regions throughout the world.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/hibiscus/400/300" },
  { id: 49, name: "Hydrangea", scientificName: "Hydrangea", description: "A genus of 70–75 species of flowering plants native to Asia and the Americas. By far the greatest species diversity is in eastern Asia, notably Korea, China, and Japan.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/hydrangea/400/300" },
  { id: 50, name: "Iris", scientificName: "Iris", description: "A genus of 260–300 species of flowering plants with showy flowers. It takes its name from the Greek word for a rainbow, which is also the name for the Greek goddess of the rainbow, Iris.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/iris/400/300" },
  { id: 51, name: "Jasmine", scientificName: "Jasminum", description: "A genus of shrubs and vines in the olive family. It contains around 200 species native to tropical and warm temperate regions of Eurasia and Oceania.", care: { watering: "Water regularly.", sunlight: "Full sun to partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/jasmine/400/300" },
  { id: 52, name: "Lilac", scientificName: "Syringa", description: "A genus of 12 currently recognized species of flowering woody plants in the olive family, Oleaceae, native to woodland and scrub from southeastern Europe to eastern Asia, and widely and commonly cultivated in temperate areas elsewhere.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/lilac/400/300" },
  { id: 53, name: "Lily", scientificName: "Lilium", description: "A genus of herbaceous flowering plants growing from bulbs, all with large prominent flowers.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/lily/400/300" },
  { id: 54, name: "Marigold", scientificName: "Tagetes", description: "A genus of annual or perennial, mostly herbaceous plants in the sunflower family. It was described as a genus by Linnaeus in 1753.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/marigold/400/300" },
  { id: 55, name: "Pansy", scientificName: "Viola tricolor var. hortensis", description: "A type of large-flowered hybrid plant cultivated as a garden flower. It is derived by hybridization from several species in the section Melanium of the genus Viola, particularly Viola tricolor, a wildflower of Europe and western Asia known as heartsease.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/pansy/400/300" },
  { id: 56, name: "Peony", scientificName: "Paeonia", description: "A genus of flowering plants, the only genus in the family Paeoniaceae. They are native to Asia, Europe and Western North America.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/peony/400/300" },
  { id: 57, name: "Petunia", scientificName: "Petunia", description: "A genus of 20 species of flowering plants of South American origin. The popular flower of the same name derived its epithet from the French, which took the word petun, meaning tobacco, from a Tupi–Guarani language.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/petunia/400/300" },
  { id: 58, name: "Snapdragon", scientificName: "Antirrhinum", description: "A genus of plants commonly known as dragon flowers or snapdragons because of the flowers' fancied resemblance to the face of a dragon that opens and closes its mouth when laterally squeezed.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/snapdragon/400/300" },
  { id: 59, name: "Violet", scientificName: "Viola", description: "A genus of flowering plants in the violet family Violaceae. It is the largest genus in the family, containing between 525 and 600 species.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/violet/400/300" },
  { id: 60, name: "Zinnia", scientificName: "Zinnia", description: "A genus of plants of the sunflower tribe within the daisy family. They are native to scrub and dry grassland in an area stretching from the Southwestern United States to South America, with a center of diversity in Mexico.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/zinnia/400/300" },
  { id: 61, name: "Cabbage", scientificName: "Brassica oleracea", description: "A leafy green, red, or white biennial plant grown as an annual vegetable crop for its dense-leaved heads.", care: { watering: "Needs consistent water.", sunlight: "Full sun.", soil: "Fertile, well-drained soil." }, imageUrl: "https://picsum.photos/seed/cabbage/400/300" },
  { id: 62, name: "Kale", scientificName: "Brassica oleracea var. sabellica", description: "A group of vegetable cultivars within the plant species Brassica oleracea. They have green or purple leaves, and the central leaves do not form a head.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/kale/400/300" },
  { id: 63, name: "Radish", scientificName: "Raphanus sativus", description: "An edible root vegetable of the family Brassicaceae that was domesticated in Asia prior to Roman times.", care: { watering: "Keep soil moist.", sunlight: "Full sun.", soil: "Loose, well-drained soil." }, imageUrl: "https://picsum.photos/seed/radish/400/300" },
  { id: 64, name: "Beet", scientificName: "Beta vulgaris", description: "The taproot portion of a beet plant, usually known in North America as the beet, and also known as the table beet, garden beet, red beet, dinner beet or golden beet.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/beet/400/300" },
  { id: 65, name: "Pea", scientificName: "Pisum sativum", description: "A small spherical seed or the seed-pod of the pod fruit Pisum sativum. Each pod contains several peas, which can be green or yellow.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/pea/400/300" },
  { id: 66, name: "Corn", scientificName: "Zea mays", description: "A tall annual cereal grass that yields large grains, or kernels, set in rows on a cob.", care: { watering: "Needs lots of water.", sunlight: "Full sun.", soil: "Fertile, well-drained soil." }, imageUrl: "https://picsum.photos/seed/corn/400/300" },
  { id: 67, name: "Eggplant", scientificName: "Solanum melongena", description: "A plant species in the nightshade family Solanaceae. Solanum melongena is grown worldwide for its edible fruit.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/eggplant/400/300" },
  { id: 68, name: "Okra", scientificName: "Abelmoschus esculentus", description: "A flowering plant in the mallow family. It is valued for its edible green seed pods.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/okra/400/300" },
  { id: 69, name: "Artichoke", scientificName: "Cynara cardunculus var. scolymus", description: "A variety of a species of thistle cultivated as a food. The edible portion of the plant consists of the flower buds before the flowers come into bloom.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/artichoke/400/300" },
  { id: 70, name: "Asparagus", scientificName: "Asparagus officinalis", description: "A spring vegetable, a flowering perennial plant species in the genus Asparagus.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/asparagus/400/300" },
  { id: 71, name: "Avocado", scientificName: "Persea americana", description: "A tree, long thought to have originated in South Central Mexico, classified as a member of the flowering plant family Lauraceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/avocado/400/300" },
  { id: 72, name: "Banana", scientificName: "Musa", description: "An elongated, edible fruit – botanically a berry – produced by several kinds of large herbaceous flowering plants in the genus Musa.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/banana/400/300" },
  { id: 73, name: "Cherry", scientificName: "Prunus avium", description: "The fruit of many plants of the genus Prunus, and is a fleshy drupe.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/cherry/400/300" },
  { id: 74, name: "Coconut", scientificName: "Cocos nucifera", description: "A member of the palm tree family and the only living species of the genus Cocos.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/coconut/400/300" },
  { id: 75, name: "Grape", scientificName: "Vitis vinifera", description: "A fruit, botanically a berry, of the deciduous woody vines of the flowering plant genus Vitis.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/grape/400/300" },
  { id: 76, name: "Kiwi", scientificName: "Actinidia deliciosa", description: "An edible berry of several species of woody vines in the genus Actinidia.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/kiwi/400/300" },
  { id: 77, name: "Mango", scientificName: "Mangifera indica", description: "A stone fruit produced from numerous species of tropical trees belonging to the flowering plant genus Mangifera.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/mango/400/300" },
  { id: 78, name: "Orange", scientificName: "Citrus × sinensis", description: "The fruit of various citrus species in the family Rutaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/orange/400/300" },
  { id: 79, name: "Peach", scientificName: "Prunus persica", description: "A deciduous tree native to the region of Northwest China between the Tarim Basin and the north slopes of the Kunlun Mountains, where it was first domesticated and cultivated.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/peach/400/300" },
  { id: 80, name: "Pear", scientificName: "Pyrus", description: "A species of fruit tree and shrub in the genus Pyrus in the rose family.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/pear/400/300" },
  { id: 81, name: "Pineapple", scientificName: "Ananas comosus", description: "A tropical plant with an edible fruit and the most economically significant plant in the family Bromeliaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/pineapple/400/300" },
  { id: 82, name: "Plum", scientificName: "Prunus domestica", description: "A fruit of some species in Prunus subg. Prunus. Mature plum fruits may have a dusty-white waxy coating that gives them a glaucous appearance.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/plum/400/300" },
  { id: 83, name: "Pomegranate", scientificName: "Punica granatum", description: "A fruit-bearing deciduous shrub in the family Lythraceae, subfamily Punicoideae, that grows between 5 and 10 m tall.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/pomegranate/400/300" },
  { id: 84, name: "Raspberry", scientificName: "Rubus idaeus", description: "The edible fruit of a multitude of plant species in the genus Rubus of the rose family, most of which are in the subgenus Idaeobatus.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/raspberry/400/300" },
  { id: 85, name: "Fig", scientificName: "Ficus carica", description: "An Asian species of flowering plant in the mulberry family, known as the common fig.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/fig/400/300" },
  { id: 86, name: "Date", scientificName: "Phoenix dactylifera", description: "A flowering plant species in the palm family, Arecaceae, cultivated for its edible sweet fruit.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/date/400/300" },
  { id: 87, name: "Guava", scientificName: "Psidium guajava", description: "A common tropical fruit cultivated in many tropical and subtropical regions.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/guava/400/300" },
  { id: 88, name: "Lychee", scientificName: "Litchi chinensis", description: "The sole member of the genus Litchi in the soapberry family, Sapindaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/lychee/400/300" },
  { id: 89, name: "Papaya", scientificName: "Carica papaya", description: "The plant Carica papaya, as well as its fruit. It is native to the tropical regions of the Americas.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/papaya/400/300" },
  { id: 90, name: "Passion Fruit", scientificName: "Passiflora edulis", description: "A vine species of passion flower native to southern Brazil through Paraguay and northern Argentina.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/passionfruit/400/300" },
  { id: 91, name: "Persimmon", scientificName: "Diospyros kaki", description: "The edible fruit of a number of species of trees in the genus Diospyros.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/persimmon/400/300" },
  { id: 92, name: "Quince", scientificName: "Cydonia oblonga", description: "The sole member of the genus Cydonia in the family Rosaceae. It is a deciduous tree that bears a pome fruit, similar in appearance to a pear, and bright golden-yellow when mature.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/quince/400/300" },
  { id: 93, name: "Star Fruit", scientificName: "Averrhoa carambola", description: "The fruit of Averrhoa carambola, a species of tree native to tropical Southeast Asia.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/starfruit/400/300" },
  { id: 94, name: "Tamarind", scientificName: "Tamarindus indica", description: "A leguminous tree bearing edible fruit that is indigenous to tropical Africa.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/tamarind/400/300" },
  { id: 95, name: "Goji Berry", scientificName: "Lycium barbarum", description: "The fruit of either Lycium barbarum or Lycium chinense, two closely related species of boxthorn in the nightshade family, Solanaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/gojiberry/400/300" },
  { id: 96, name: "Acai Berry", scientificName: "Euterpe oleracea", description: "A species of palm tree, cultivated for its fruit, hearts of palm, leaves, and trunk wood.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/acaiberry/400/300" },
  { id: 97, name: "Dragon Fruit", scientificName: "Hylocereus undatus", description: "The fruit of several different cactus species indigenous to the Americas.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/dragonfruit/400/300" },
  { id: 98, name: "Jackfruit", scientificName: "Artocarpus heterophyllus", description: "A species of tree in the fig, mulberry, and breadfruit family.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/jackfruit/400/300" },
  { id: 99, name: "Durian", scientificName: "Durio zibethinus", description: "The fruit of several tree species belonging to the genus Durio.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/durian/400/300" },
  { id: 100, name: "Rambutan", scientificName: "Nephelium lappaceum", description: "A medium-sized tropical tree in the family Sapindaceae. The name also refers to the edible fruit produced by this tree.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/rambutan/400/300" },
  { id: 101, name: "Chard", scientificName: "Beta vulgaris subsp. vulgaris", description: "A green leafy vegetable. In the cultivars of the Flavescens-Group, the leaf stalks are large and often prepared separately from the leaf blade.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/chard/400/300" },
  { id: 102, name: "Collard Greens", scientificName: "Brassica oleracea var. viridis", description: "Loose-leafed cultivars of Brassica oleracea, the same species as cabbage and broccoli.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/collardgreens/400/300" },
  { id: 103, name: "Mustard Greens", scientificName: "Brassica juncea", description: "A species of mustard plant. Sub-varieties include southern giant curled mustard, which resembles a headless cabbage such as kale, and has a taste similar to turnip greens.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/mustardgreens/400/300" },
  { id: 104, name: "Turnip", scientificName: "Brassica rapa subsp. rapa", description: "A root vegetable commonly grown in temperate climates worldwide for its white, fleshy taproot.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/turnip/400/300" },
  { id: 105, name: "Fennel", scientificName: "Foeniculum vulgare", description: "A flowering plant species in the carrot family. It is a hardy, perennial herb with yellow flowers and feathery leaves.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/fennel/400/300" },
  { id: 106, name: "Leek", scientificName: "Allium ampeloprasum", description: "A vegetable, a cultivar of Allium ampeloprasum, the broadleaf wild leek. The edible part of the plant is a bundle of leaf sheaths that is sometimes called a stem or stalk.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/leek/400/300" },
  { id: 107, name: "Celery", scientificName: "Apium graveolens", description: "A marshland plant in the family Apiaceae that has been cultivated as a vegetable since antiquity.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/celery/400/300" },
  { id: 108, name: "Bok Choy", scientificName: "Brassica rapa subsp. chinensis", description: "A type of Chinese cabbage. Chinensis varieties do not form heads and have green leaf blades with lighter bulbous bottoms instead, forming a cluster reminiscent of mustard greens or celery.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/bokchoy/400/300" },
  { id: 109, name: "Arugula", scientificName: "Eruca vesicaria", description: "An edible annual plant in the family Brassicaceae used as a leaf vegetable for its fresh, tart, bitter, and peppery taste.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/arugula/400/300" },
  { id: 110, name: "Endive", scientificName: "Cichorium endivia", description: "A leaf vegetable belonging to the genus Cichorium, which includes several similar bitter-leafed vegetables.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/endive/400/300" },
  { id: 111, name: "Kohlrabi", scientificName: "Brassica oleracea Gongylodes Group", description: "A biennial vegetable, a low, stout cultivar of wild cabbage. It is another cultivar of the same species as cabbage, broccoli, cauliflower, kale, Brussels sprouts, collard greens, and Savoy cabbage.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/kohlrabi/400/300" },
  { id: 112, name: "Parsnip", scientificName: "Pastinaca sativa", description: "A root vegetable closely related to carrot and parsley, all belonging to the flowering plant family Apiaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/parsnip/400/300" },
  { id: 113, name: "Rutabaga", scientificName: "Brassica napus Napobrassica Group", description: "A root vegetable, a form of Brassica napus. Other names include swede, neep, and snagger.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/rutabaga/400/300" },
  { id: 114, name: "Salsify", scientificName: "Tragopogon porrifolius", description: "A flowering plant in the sunflower family. It is native to southern Europe and North Africa but has become naturalized in many other places.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/salsify/400/300" },
  { id: 115, name: "Scallion", scientificName: "Allium fistulosum", description: "A vegetable of various Allium species. Scallions have a milder taste than most onions.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/scallion/400/300" },
  { id: 116, name: "Shallot", scientificName: "Allium cepa var. aggregatum", description: "A type of onion, specifically a botanical variety of the species Allium cepa.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/shallot/400/300" },
  { id: 117, name: "Watercress", scientificName: "Nasturtium officinale", description: "A species of aquatic flowering plant in the cabbage family Brassicaceae. Its botanical name is Nasturtium officinale.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/watercress/400/300" },
  { id: 118, name: "Cantaloupe", scientificName: "Cucumis melo var. cantalupensis", description: "A melon that is a variety of the muskmelon species from the family Cucurbitaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/cantaloupe/400/300" },
  { id: 119, name: "Honeydew", scientificName: "Cucumis melo Inodorus group", description: "A cultivar group of melon, in the species Cucumis melo. The Inodorus group includes honeydew, crenshaw, casaba, winter, and other mixed melons.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/honeydew/400/300" },
  { id: 120, name: "Apricot", scientificName: "Prunus armeniaca", description: "A fruit, or the tree that bears the fruit, of several species in the genus Prunus.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/apricot/400/300" },
  { id: 121, name: "Blackberry", scientificName: "Rubus", description: "An edible fruit produced by many species in the genus Rubus in the family Rosaceae, hybrids among these species within the subgenus Rubus, and hybrids between the subgenera Rubus and Idaeobatus.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/blackberry/400/300" },
  { id: 122, name: "Cranberry", scientificName: "Vaccinium subg. Oxycoccus", description: "A group of evergreen dwarf shrubs or trailing vines in the subgenus Oxycoccus of the genus Vaccinium.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/cranberry/400/300" },
  { id: 123, name: "Currant", scientificName: "Ribes", description: "A common name for any of the woody shrubs in the genus Ribes.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/currant/400/300" },
  { id: 124, name: "Elderberry", scientificName: "Sambucus", description: "A genus of flowering plants in the family Adoxaceae. The various species are commonly called elder or elderberry.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/elderberry/400/300" },
  { id: 125, name: "Gooseberry", scientificName: "Ribes uva-crispa", description: "A species of Ribes, native to Europe, the Caucasus and northern Africa.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/gooseberry/400/300" },
  { id: 126, name: "Huckleberry", scientificName: "Vaccinium parvifolium", description: "A name used in North America for several plants in the family Ericaceae, in two closely related genera: Vaccinium and Gaylussacia.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/huckleberry/400/300" },
  { id: 127, name: "Juniper Berry", scientificName: "Juniperus communis", description: "The female seed cone produced by the various species of junipers. It is not a true berry but a cone with unusually fleshy and merged scales, which give it a berry-like appearance.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/juniperberry/400/300" },
  { id: 128, name: "Loganberry", scientificName: "Rubus × loganobaccus", description: "A hybrid of the North American blackberry and the European raspberry.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/loganberry/400/300" },
  { id: 129, name: "Mulberry", scientificName: "Morus", description: "A genus of flowering plants in the family Moraceae, comprises 10–16 species of deciduous trees commonly known as mulberries, growing wild and under cultivation in many temperate world regions.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/mulberry/400/300" },
  { id: 130, name: "Nectarine", scientificName: "Prunus persica var. nucipersica", description: "A variety of peach that has a smooth skin. Though fuzzy peaches and nectarines are regarded commercially as different fruits, with nectarines often erroneously believed to be a crossbreed between peaches and plums, or a 'peach with a plum skin', nectarines belong to the same species as peaches.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/nectarine/400/300" },
  { id: 131, name: "Olive", scientificName: "Olea europaea", description: "A species of small tree in the family Oleaceae, found in the Mediterranean Basin from Portugal to the Levant, the Arabian Peninsula, and southern Asia as far east as China, as well as the Canary Islands and Réunion.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/olive/400/300" },
  { id: 132, name: "Rhubarb", scientificName: "Rheum rhabarbarum", description: "A species of plant in the family Polygonaceae. It is a herbaceous perennial growing from short, thick rhizomes.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/rhubarb/400/300" },
  { id: 133, name: "Saskatoonberry", scientificName: "Amelanchier alnifolia", description: "A shrub with edible berry-like fruit, native to North America from Alaska across most of western Canada and in the western and north-central United States.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/saskatoonberry/400/300" },
  { id: 134, name: "Sea Buckthorn", scientificName: "Hippophae rhamnoides", description: "A species of flowering plant in the family Elaeagnaceae, native to the cold-temperate regions of Europe and Asia.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/seabuckthorn/400/300" },
  { id: 135, name: "Serviceberry", scientificName: "Amelanchier", description: "A genus of about 20 species of deciduous-leaved shrubs and small trees in the rose family.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/serviceberry/400/300" },
  { id: 136, name: "Chives", scientificName: "Allium schoenoprasum", description: "A species of flowering plant in the family Amaryllidaceae that produces edible leaves and flowers.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/chives/400/300" },
  { id: 137, name: "Oregano", scientificName: "Origanum vulgare", description: "A species of flowering plant in the mint family Lamiaceae. It was native to the Mediterranean region, but widely naturalised elsewhere in the temperate Northern Hemisphere.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/oregano/400/300" },
  { id: 138, name: "Sage", scientificName: "Salvia officinalis", description: "A perennial, evergreen subshrub, with woody stems, grayish leaves, and blue to purplish flowers. It is a member of the mint family Lamiaceae and native to the Mediterranean region, though it has been naturalized in many places throughout the world.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/sage/400/300" },
  { id: 139, name: "Tarragon", scientificName: "Artemisia dracunculus", description: "A species of perennial herb in the sunflower family. It is widespread in the wild across much of Eurasia and North America, and is cultivated for culinary and medicinal purposes.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/tarragon/400/300" },
  { id: 140, name: "Marjoram", scientificName: "Origanum majorana", description: "A somewhat cold-sensitive perennial herb or undershrub with sweet pine and citrus flavors.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/marjoram/400/300" },
  { id: 141, name: "Anise", scientificName: "Pimpinella anisum", description: "A flowering plant in the family Apiaceae native to the eastern Mediterranean region and Southwest Asia.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/anise/400/300" },
  { id: 142, name: "Caraway", scientificName: "Carum carvi", description: "A biennial plant in the family Apiaceae, native to western Asia, Europe, and North Africa.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/caraway/400/300" },
  { id: 143, name: "Cardamom", scientificName: "Elettaria cardamomum", description: "A herbaceous, perennial plant in the ginger family, native to southern India. It is the third-most-expensive spice, by weight.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/cardamom/400/300" },
  { id: 144, name: "Cinnamon", scientificName: "Cinnamomum verum", description: "A small evergreen tree belonging to the family Lauraceae, native to Sri Lanka.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/cinnamon/400/300" },
  { id: 145, name: "Clove", scientificName: "Syzygium aromaticum", description: "The aromatic flower buds of a tree in the family Myrtaceae, Syzygium aromaticum.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/clove/400/300" },
  { id: 146, name: "Coriander", scientificName: "Coriandrum sativum", description: "An annual herb in the family Apiaceae. It is also known as Chinese parsley, dhania or cilantro.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/coriander/400/300" },
  { id: 147, name: "Cumin", scientificName: "Cuminum cyminum", description: "A flowering plant in the family Apiaceae, native to a territory including the Middle East and stretching east to India.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/cumin/400/300" },
  { id: 148, name: "Ginger", scientificName: "Zingiber officinale", description: "A flowering plant whose rhizome, ginger root or ginger, is widely used as a spice and a folk medicine.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/ginger/400/300" },
  { id: 149, name: "Nutmeg", scientificName: "Myristica fragrans", description: "The seed of the tree, roughly egg-shaped and about 20 to 30 mm long and 15 to 18 mm wide, and weighing between 5 and 10 g dried, while mace is the dried 'lacy' reddish covering or aril of the seed.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/nutmeg/400/300" },
  { id: 150, name: "Turmeric", scientificName: "Curcuma longa", description: "A flowering plant, Curcuma longa of the ginger family, Zingiberaceae, the roots of which are used in cooking.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/turmeric/400/300" },
  { id: 151, name: "Vanilla", scientificName: "Vanilla planifolia", description: "A species of vanilla orchid. It is native to Mexico and Central America, and is one of the primary sources for vanilla flavouring, due to its high vanillin content.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/vanilla/400/300" },
  { id: 152, name: "Wasabi", scientificName: "Eutrema japonicum", description: "A plant of the family Brassicaceae, which also includes horseradish and mustard in other genera. A paste made from its ground rhizomes is used as a pungent condiment for sushi and other foods.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/wasabi/400/300" },
  { id: 153, name: "Poppy", scientificName: "Papaver", description: "A genus of flowering plants in the poppy family, Papaveraceae. Its best known species is the opium poppy.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/poppy/400/300" },
  { id: 154, name: "Bamboo", scientificName: "Bambusoideae", description: "A subfamily of flowering perennial evergreen plants in the grass family Poaceae.", care: { watering: "Water regularly.", sunlight: "Full sun to partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/bamboo/400/300" },
  { id: 155, name: "Maple", scientificName: "Acer", description: "A genus of trees and shrubs commonly known as maples. The genus is placed in the family Sapindaceae.", care: { watering: "Water regularly.", sunlight: "Full sun to partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/maple/400/300" },
  { id: 156, name: "Oak", scientificName: "Quercus", description: "A genus of trees and shrubs in the beech family, Fagaceae. There are approximately 600 extant species of oaks.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/oak/400/300" },
  { id: 157, name: "Pine", scientificName: "Pinus", description: "A genus of conifers in the family Pinaceae. It is the sole genus in the subfamily Pinoideae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/pine/400/300" },
  { id: 158, name: "Willow", scientificName: "Salix", description: "A genus of deciduous trees and shrubs, found primarily on moist soils in cold and temperate regions of the Northern Hemisphere.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/willow/400/300" },
  { id: 159, name: "Birch", scientificName: "Betula", description: "A genus of deciduous trees and shrubs in the family Betulaceae, closely related to the beech/oak family Fagaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/birch/400/300" },
  { id: 160, name: "Elm", scientificName: "Ulmus", description: "A genus of deciduous and semi-deciduous trees comprising the flowering plants in the family Ulmaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/elm/400/300" },
  { id: 161, name: "Ash", scientificName: "Fraxinus", description: "A genus of flowering plants in the olive and lilac family, Oleaceae. It contains 45–65 species of usually medium to large trees, mostly deciduous though a few subtropical species are evergreen.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/ash/400/300" },
  { id: 162, name: "Beech", scientificName: "Fagus", description: "A genus of deciduous trees in the family Fagaceae, native to temperate Europe, Asia, and North America.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/beech/400/300" },
  { id: 163, name: "Chestnut", scientificName: "Castanea", description: "A genus of eight or nine species of deciduous trees and shrubs in the beech family Fagaceae, native to temperate regions of the Northern Hemisphere.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/chestnut/400/300" },
  { id: 164, name: "Cypress", scientificName: "Cupressus", description: "A genus of deciduous and evergreen coniferous trees and shrubs belonging to the family Cupressaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/cypress/400/300" },
  { id: 165, name: "Fir", scientificName: "Abies", description: "A genus of 48–56 species of evergreen coniferous trees in the family Pinaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/fir/400/300" },
  { id: 166, name: "Hemlock", scientificName: "Tsuga", description: "A genus of conifers in the pine family Pinaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/hemlock/400/300" },
  { id: 167, name: "Hickory", scientificName: "Carya", description: "A genus of trees comprising about 18 species. Five or six species are native to China, Indochina, and India, as many as 12 are native to North America, and four are found in Mexico.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/hickory/400/300" },
  { id: 168, name: "Holly", scientificName: "Ilex", description: "A genus of 400 to 600 species of flowering plants in the family Aquifoliaceae, and the only living genus in that family.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/holly/400/300" },
  { id: 169, name: "Larch", scientificName: "Larix", description: "A genus of coniferous trees in the pine family, Pinaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/larch/400/300" },
  { id: 170, name: "Linden", scientificName: "Tilia", description: "A genus of about 30 species of trees or bushes, native throughout most of the temperate Northern Hemisphere.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/linden/400/300" },
  { id: 171, name: "Magnolia", scientificName: "Magnolia", description: "A large genus of about 210 flowering plant species in the subfamily Magnolioideae of the family Magnoliaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/magnolia/400/300" },
  { id: 172, name: "Poplar", scientificName: "Populus", description: "A genus of 25–35 species of deciduous flowering plants in the family Salicaceae, native to most of the Northern Hemisphere.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/poplar/400/300" },
  { id: 173, name: "Redwood", scientificName: "Sequoia sempervirens", description: "The sole living species of the genus Sequoia in the cypress family Cupressaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/redwood/400/300" },
  { id: 174, name: "Spruce", scientificName: "Picea", description: "A genus of about 35 species of coniferous evergreen trees in the family Pinaceae, found in the northern temperate and boreal regions of the Earth.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/spruce/400/300" },
  { id: 175, name: "Sycamore", scientificName: "Platanus occidentalis", description: "A species of Platanus native to the eastern and central United States, the mountains of northeastern Mexico, extreme southern Ontario, and possibly extreme southern Quebec.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/sycamore/400/300" },
  { id: 176, name: "Walnut", scientificName: "Juglans", description: "A genus of trees in the family Juglandaceae, the sole genus in the subfamily Juglandoideae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/walnut/400/300" },
  { id: 177, name: "Yew", scientificName: "Taxus", description: "A genus of coniferous trees or shrubs in the yew family Taxaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/yew/400/300" },
  { id: 178, name: "Camellia", scientificName: "Camellia", description: "A genus of flowering plants in the family Theaceae.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/camellia/400/300" },
  { id: 179, name: "Crocus", scientificName: "Crocus", description: "A genus of flowering plants in the iris family comprising 90 species of perennials growing from corms.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/crocus/400/300" },
  { id: 180, name: "Dahlia", scientificName: "Dahlia", description: "A genus of bushy, tuberous, herbaceous perennial plants native to Mexico and Central America.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/dahlia/400/300" },
  { id: 181, name: "Daisy", scientificName: "Bellis perennis", description: "A common European species of daisy, of the family Asteraceae, often considered the archetypal species of that name.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/daisy/400/300" },
  { id: 182, name: "Foxglove", scientificName: "Digitalis", description: "A genus of about 20 species of herbaceous perennial plants, shrubs, and biennials, commonly called foxgloves.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/foxglove/400/300" },
  { id: 183, name: "Freesia", scientificName: "Freesia", description: "A genus of herbaceous perennial flowering plants in the family Iridaceae, first described as a genus in 1866 by Christian Friedrich Ecklon.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/freesia/400/300" },
  { id: 184, name: "Gladiolus", scientificName: "Gladiolus", description: "A genus of perennial cormous flowering plants in the iris family.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/gladiolus/400/300" },
  { id: 185, name: "Hellebore", scientificName: "Helleborus", description: "A genus of herbaceous or evergreen perennial flowering plants in the buttercup family Ranunculaceae, within which it gave its name to the tribe Helleboreae.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/hellebore/400/300" },
  { id: 186, name: "Hyacinth", scientificName: "Hyacinthus", description: "A small genus of bulbous, fragrant flowering plants in the family Asparagaceae, subfamily Scilloideae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/hyacinth/400/300" },
  { id: 187, name: "Lupin", scientificName: "Lupinus", description: "A genus of flowering plants in the legume family, Fabaceae. The genus includes over 199 species, with centers of diversity in North and South America.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/lupin/400/300" },
  { id: 188, name: "Morning Glory", scientificName: "Ipomoea", description: "The common name for over 1,000 species of flowering plants in the family Convolvulaceae, whose current taxonomy and systematics are in flux.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/morningglory/400/300" },
  { id: 189, name: "Nasturtium", scientificName: "Tropaeolum", description: "A genus of approximately 80 species of annual and perennial herbaceous flowering plants. It was named by Carl Linnaeus in his book Species Plantarum, and is the only genus in the family Tropaeolaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/nasturtium/400/300" },
  { id: 190, name: "Primrose", scientificName: "Primula", description: "A genus of mainly herbaceous flowering plants in the family Primulaceae. They include the primrose, cowslip, and oxlip.", care: { watering: "Water regularly.", sunlight: "Partial shade.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/primrose/400/300" },
  { id: 191, name: "Ranunculus", scientificName: "Ranunculus", description: "A large genus of about 600 species of flowering plants in the family Ranunculaceae. Members of the genus are known as buttercups, spearworts and water crowfoots.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/ranunculus/400/300" },
  { id: 192, name: "Scabiosa", scientificName: "Scabiosa", description: "A genus in the honeysuckle family of flowering plants. Many of the species in this genus have common names that include the word pincushion.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/scabiosa/400/300" },
  { id: 193, name: "Sweet Pea", scientificName: "Lathyrus odoratus", description: "A flowering plant in the genus Lathyrus in the family Fabaceae, native to Sicily, southern Italy and the Aegean Islands.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/sweetpea/400/300" },
  { id: 194, name: "Verbena", scientificName: "Verbena", description: "A genus in the family Verbenaceae. It contains about 250 species of annual and perennial herbaceous or semi-woody flowering plants.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/verbena/400/300" },
  { id: 195, name: "Veronica", scientificName: "Veronica", description: "The largest genus in the flowering plant family Plantaginaceae, with about 500 species; it was formerly classified in the family Scrophulariaceae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/veronica/400/300" },
  { id: 196, name: "Wisteria", scientificName: "Wisteria", description: "A genus of flowering plants in the legume family, Fabaceae, that includes ten species of woody climbing bines that are native to China, Korea, Japan, and the Eastern United States.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/wisteria/400/300" },
  { id: 197, name: "Yucca", scientificName: "Yucca", description: "A genus of perennial shrubs and trees in the family Asparagaceae, subfamily Agavoideae.", care: { watering: "Water regularly.", sunlight: "Full sun.", soil: "Well-drained soil." }, imageUrl: "https://picsum.photos/seed/yucca/400/300" },
  { id: 198, name: "Rubber Plant", scientificName: "Ficus elastica", description: "A species of plant in the fig genus, native to eastern parts of South Asia and southeast Asia.", care: { watering: "Water when soil is dry to the touch.", sunlight: "Bright, indirect light.", soil: "Well-draining and well-aerated potting soil." }, imageUrl: "https://picsum.photos/seed/rubberplant/400/300" },
  { id: 199, name: "Bird of Paradise", scientificName: "Strelitzia nicolai", description: "A species of flowering plant native to southern Africa. It is a member of the family Strelitziaceae.", care: { watering: "Keep soil consistently moist throughout the year.", sunlight: "Bright, indirect light.", soil: "Rich, well-drained potting mix." }, imageUrl: "https://picsum.photos/seed/birdofparadise/400/300" },
  { id: 200, name: "Calathea", scientificName: "Calathea", description: "A genus of plants belonging to the family Marantaceae. There are several dozen species in this genus.", care: { watering: "Prefers to have its soil kept consistently moist.", sunlight: "Thrives in medium to low light.", soil: "A well-draining, peat-based potting mix." }, imageUrl: "https://picsum.photos/seed/calathea/400/300" },
];
