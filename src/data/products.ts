// بيانات متجر دار — مولّدة من data.js الأصلي (112 منتج، 6 أقسام)
export type CategoryId = "salon" | "sofra" | "bed" | "office" | "decor" | "light";
export interface Category { id: CategoryId; name: string; folder: string; count: number; note: string; }
export interface Product { id: string; name: string; cat: CategoryId; price: number; old: number; img: string; rating: number; reviews: number; tag: string; colors: string[]; material: string; }

export const categories: Category[] = [
  {
    "id": "salon",
    "name": "صالون",
    "folder": "sofa_living_room",
    "count": 24,
    "note": "كنبات وركنات وفوتيهات"
  },
  {
    "id": "sofra",
    "name": "سفرة",
    "folder": "dining_table_set_wooden",
    "count": 18,
    "note": "طاولات وكراسي وبوفيهات"
  },
  {
    "id": "bed",
    "name": "غرف نوم",
    "folder": "bedroom_bed_furniture",
    "count": 22,
    "note": "سراير ودواليب وتسريحات"
  },
  {
    "id": "office",
    "name": "مكتبات",
    "folder": "bookshelf_library_wooden",
    "count": 20,
    "note": "مكتبات ومكاتب وكراسي"
  },
  {
    "id": "decor",
    "name": "ديكور",
    "folder": "wall_mirror_decor",
    "count": 16,
    "note": "مرايا وسجاد وستائر"
  },
  {
    "id": "light",
    "name": "إضاءة",
    "folder": "floor_lamp_lighting",
    "count": 12,
    "note": "نجف وأباجورات وإضاءة معلقة"
  }
];

const RAW_PRODUCTS: Product[] = [
  {
    "id": "p1",
    "name": "كنبة صالون 3 مقاعد قماش كتان",
    "cat": "salon",
    "price": 8450,
    "old": 11200,
    "img": "pexels_photo_sofa_living_room/30399220.jpg",
    "rating": 4.6,
    "reviews": 12,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p2",
    "name": "كنبة ركنة L مخمل رمادي",
    "cat": "salon",
    "price": 14900,
    "old": 0,
    "img": "pexels_photo_sofa_living_room/5002323.jpg",
    "rating": 4.7,
    "reviews": 49,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p3",
    "name": "فوتيه قماش بذراعين خشب زان",
    "cat": "salon",
    "price": 3200,
    "old": 3900,
    "img": "pexels_photo_armchair_modern/35203822.jpg",
    "rating": 4.8,
    "reviews": 86,
    "tag": "خصم",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p4",
    "name": "كنبة سرير 3 مقاعد بمخزن",
    "cat": "salon",
    "price": 11500,
    "old": 0,
    "img": "pexels_photo_sofa_living_room/30399220.jpg",
    "rating": 4.5,
    "reviews": 123,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p5",
    "name": "طقم صالون 7 مقاعد كلاسيك",
    "cat": "salon",
    "price": 21900,
    "old": 25400,
    "img": "pexels_photo_sofa_living_room/6835091.jpg",
    "rating": 4.9,
    "reviews": 160,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p6",
    "name": "كنبة مقعدين كتان بيج",
    "cat": "salon",
    "price": 5750,
    "old": 0,
    "img": "pexels_photo_armchair_modern/35203822.jpg",
    "rating": 4.4,
    "reviews": 17,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p7",
    "name": "فوتيه دوار جلد صناعي",
    "cat": "salon",
    "price": 4100,
    "old": 0,
    "img": "pexels_photo_sofa_living_room/5178033.jpg",
    "rating": 4.6,
    "reviews": 54,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p8",
    "name": "كنبة ركنة مودولار 6 مقاعد",
    "cat": "salon",
    "price": 26500,
    "old": 29800,
    "img": "pexels_photo_armchair_modern/8389905.jpg",
    "rating": 4.7,
    "reviews": 91,
    "tag": "خصم",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p9",
    "name": "كنبة شيزلونج خشب زان",
    "cat": "salon",
    "price": 7300,
    "old": 0,
    "img": "pexels_photo_sofa_living_room/5002323.jpg",
    "rating": 4.8,
    "reviews": 128,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p10",
    "name": "كرسي بذراعين قماش توييد",
    "cat": "salon",
    "price": 2950,
    "old": 0,
    "img": "pexels_photo_armchair_modern/35033907.jpg",
    "rating": 4.5,
    "reviews": 165,
    "tag": "جديد",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p11",
    "name": "كنبة 3 مقاعد جلد طبيعي",
    "cat": "salon",
    "price": 18700,
    "old": 21500,
    "img": "pexels_photo_sofa_living_room/36363112.jpg",
    "rating": 4.9,
    "reviews": 22,
    "tag": "خصم",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p12",
    "name": "طقم صالون 9 مقاعد مشغول",
    "cat": "salon",
    "price": 32400,
    "old": 0,
    "img": "pexels_photo_armchair_modern/36478107.jpg",
    "rating": 4.4,
    "reviews": 59,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p13",
    "name": "كنبة سرير بمخزن قماش مقاوم",
    "cat": "salon",
    "price": 13250,
    "old": 14900,
    "img": "pexels_photo_sofa_living_room/30399220.jpg",
    "rating": 4.6,
    "reviews": 96,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p14",
    "name": "فوتيه كابيتونيه مبطّن",
    "cat": "salon",
    "price": 2480,
    "old": 0,
    "img": "pexels_photo_armchair_modern/29508373.jpg",
    "rating": 4.7,
    "reviews": 133,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p15",
    "name": "كنبة زاوية يمين 5 مقاعد",
    "cat": "salon",
    "price": 12100,
    "old": 0,
    "img": "pexels_photo_sofa_living_room/19866404.jpg",
    "rating": 4.8,
    "reviews": 170,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p16",
    "name": "كرسي هزاز قماش كتان",
    "cat": "salon",
    "price": 2150,
    "old": 2600,
    "img": "pexels_photo_armchair_modern/35203822.jpg",
    "rating": 4.5,
    "reviews": 27,
    "tag": "خصم",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p17",
    "name": "كنبة 3 مقاعد بظهر عالي",
    "cat": "salon",
    "price": 9800,
    "old": 0,
    "img": "pexels_photo_sofa_living_room/18470973.jpg",
    "rating": 4.9,
    "reviews": 64,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p18",
    "name": "طقم فوتيهين وترابيزة وسط",
    "cat": "salon",
    "price": 6400,
    "old": 0,
    "img": "pexels_photo_armchair_modern/8389905.jpg",
    "rating": 4.4,
    "reviews": 101,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p19",
    "name": "كنبة مقعد واحد بوف",
    "cat": "salon",
    "price": 3850,
    "old": 4300,
    "img": "pexels_photo_sofa_living_room/6835141.jpg",
    "rating": 4.6,
    "reviews": 138,
    "tag": "خصم",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p20",
    "name": "ركنة صالون بمخدات إضافية",
    "cat": "salon",
    "price": 16900,
    "old": 0,
    "img": "pexels_photo_armchair_modern/35033907.jpg",
    "rating": 4.7,
    "reviews": 175,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p21",
    "name": "كنبة قابلة للفك والتركيب",
    "cat": "salon",
    "price": 10300,
    "old": 0,
    "img": "pexels_photo_sofa_living_room/6835091.jpg",
    "rating": 4.8,
    "reviews": 32,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p22",
    "name": "فوتيه جلد بني كلاسيك",
    "cat": "salon",
    "price": 5600,
    "old": 0,
    "img": "pexels_photo_armchair_modern/36478107.jpg",
    "rating": 4.5,
    "reviews": 69,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p23",
    "name": "كنبة 3 مقاعد قماش ضد الماء",
    "cat": "salon",
    "price": 12750,
    "old": 14500,
    "img": "pexels_photo_sofa_living_room/5178033.jpg",
    "rating": 4.9,
    "reviews": 106,
    "tag": "خصم",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p24",
    "name": "كرسي استرخاء هزاز",
    "cat": "salon",
    "price": 6950,
    "old": 0,
    "img": "pexels_photo_armchair_modern/29508373.jpg",
    "rating": 4.4,
    "reviews": 143,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p25",
    "name": "طاولة سفرة خشب زان 6 كراسي",
    "cat": "sofra",
    "price": 12400,
    "old": 14900,
    "img": "pexels_photo_dining_table_set_wooden/10099280.jpg",
    "rating": 4.6,
    "reviews": 180,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p26",
    "name": "طاولة سفرة رخام 4 كراسي",
    "cat": "sofra",
    "price": 9850,
    "old": 0,
    "img": "pexels_photo_dining_table_set_wooden/10486201.jpg",
    "rating": 4.7,
    "reviews": 37,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p27",
    "name": "طاولة سفرة قابلة للتمديد 8 كراسي",
    "cat": "sofra",
    "price": 17300,
    "old": 0,
    "img": "pexels_photo_dining_table_set_wooden/8583931.jpg",
    "rating": 4.8,
    "reviews": 74,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p28",
    "name": "كرسي سفرة قماش مخمل (قطعة)",
    "cat": "sofra",
    "price": 850,
    "old": 0,
    "img": "pexels_photo_coffee_table_living_room/15602699.jpg",
    "rating": 4.5,
    "reviews": 111,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p29",
    "name": "بوفيه سفرة خشب موسكي",
    "cat": "sofra",
    "price": 11900,
    "old": 13400,
    "img": "pexels_photo_dining_table_set_wooden/8583665.jpg",
    "rating": 4.9,
    "reviews": 148,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p30",
    "name": "طاولة سفرة بيضاوي 6 كراسي",
    "cat": "sofra",
    "price": 10600,
    "old": 0,
    "img": "pexels_photo_coffee_table_living_room/15253318.jpg",
    "rating": 4.4,
    "reviews": 185,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p31",
    "name": "طقم كراسي سفرة جلد (6 قطع)",
    "cat": "sofra",
    "price": 5400,
    "old": 0,
    "img": "pexels_photo_dining_table_set_wooden/6934268.jpg",
    "rating": 4.6,
    "reviews": 42,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p32",
    "name": "طاولة سفرة زجاج 4 كراسي",
    "cat": "sofra",
    "price": 7950,
    "old": 0,
    "img": "pexels_photo_coffee_table_living_room/14495885.jpg",
    "rating": 4.7,
    "reviews": 79,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p33",
    "name": "طاولة بار خشب 3 كراسي",
    "cat": "sofra",
    "price": 6200,
    "old": 7100,
    "img": "pexels_photo_dining_table_set_wooden/4769472.jpg",
    "rating": 4.8,
    "reviews": 116,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p34",
    "name": "طاولة سفرة كلاسيك مشغولة",
    "cat": "sofra",
    "price": 19800,
    "old": 0,
    "img": "pexels_photo_coffee_table_living_room/7607454.jpg",
    "rating": 4.5,
    "reviews": 153,
    "tag": "جديد",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p35",
    "name": "دولاب سفرة تقديم",
    "cat": "sofra",
    "price": 8700,
    "old": 0,
    "img": "pexels_photo_dining_table_set_wooden/1571463.jpg",
    "rating": 4.9,
    "reviews": 190,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p36",
    "name": "طاولة سفرة مودرن 8 كراسي",
    "cat": "sofra",
    "price": 21500,
    "old": 23900,
    "img": "pexels_photo_coffee_table_living_room/6580416.jpg",
    "rating": 4.4,
    "reviews": 47,
    "tag": "خصم",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p37",
    "name": "كرسي سفرة خشب زان (قطعة)",
    "cat": "sofra",
    "price": 1150,
    "old": 0,
    "img": "pexels_photo_dining_table_set_wooden/11414433.jpg",
    "rating": 4.6,
    "reviews": 84,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p38",
    "name": "طاولة سفرة 4 كراسي مينيمال",
    "cat": "sofra",
    "price": 8100,
    "old": 0,
    "img": "pexels_photo_coffee_table_living_room/20130611.jpg",
    "rating": 4.7,
    "reviews": 121,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p39",
    "name": "طاولة سفرة قابلة للتمديد 6 كراسي",
    "cat": "sofra",
    "price": 13600,
    "old": 0,
    "img": "pexels_photo_dining_table_set_wooden/10486201.jpg",
    "rating": 4.8,
    "reviews": 158,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p40",
    "name": "سرفيس تقديم رخام",
    "cat": "sofra",
    "price": 4900,
    "old": 0,
    "img": "pexels_photo_coffee_table_living_room/20035998.jpg",
    "rating": 4.5,
    "reviews": 15,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p41",
    "name": "طاولة سفرة مستديرة 4 كراسي",
    "cat": "sofra",
    "price": 7400,
    "old": 0,
    "img": "pexels_photo_dining_table_set_wooden/10099280.jpg",
    "rating": 4.9,
    "reviews": 52,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p42",
    "name": "كراسي سفرة قابلة للتنجيد (6)",
    "cat": "sofra",
    "price": 6950,
    "old": 0,
    "img": "pexels_photo_coffee_table_living_room/19784334.jpg",
    "rating": 4.4,
    "reviews": 89,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p43",
    "name": "سرير كينج خشب زان",
    "cat": "bed",
    "price": 18900,
    "old": 21500,
    "img": "pexels_photo_bedroom_bed_furniture/15824947.jpg",
    "rating": 4.6,
    "reviews": 126,
    "tag": "خصم",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p44",
    "name": "دولاب 6 ضلفة بمرايا",
    "cat": "bed",
    "price": 15400,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.7,
    "reviews": 163,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p45",
    "name": "غرفة نوم كاملة 7 قطع",
    "cat": "bed",
    "price": 42500,
    "old": 48000,
    "img": "pexels_photo_bedroom_bed_furniture/90319.jpg",
    "rating": 4.8,
    "reviews": 20,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p46",
    "name": "تسريحة مرايا بإضاءة ليد",
    "cat": "bed",
    "price": 6800,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.5,
    "reviews": 57,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p47",
    "name": "كومودينو 3 درج",
    "cat": "bed",
    "price": 3250,
    "old": 0,
    "img": "pexels_photo_bedroom_bed_furniture/7166560.jpg",
    "rating": 4.9,
    "reviews": 94,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p48",
    "name": "سرير أطفال 120 سم",
    "cat": "bed",
    "price": 7600,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.4,
    "reviews": 131,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p49",
    "name": "دولاب 4 ضلفة",
    "cat": "bed",
    "price": 9950,
    "old": 11200,
    "img": "pexels_photo_bedroom_bed_furniture/7027770.jpg",
    "rating": 4.6,
    "reviews": 168,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p50",
    "name": "سرير كينج بمخزن أسفل",
    "cat": "bed",
    "price": 22300,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.7,
    "reviews": 25,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p51",
    "name": "غرفة نوم مودرن 5 قطع",
    "cat": "bed",
    "price": 31700,
    "old": 0,
    "img": "pexels_photo_bedroom_bed_furniture/6585612.jpg",
    "rating": 4.8,
    "reviews": 62,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p52",
    "name": "سرير 160 سم قماش مبطّن",
    "cat": "bed",
    "price": 14200,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.5,
    "reviews": 99,
    "tag": "جديد",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p53",
    "name": "تسريحة خشب موسكي",
    "cat": "bed",
    "price": 5450,
    "old": 0,
    "img": "pexels_photo_bedroom_bed_furniture/3555619.jpg",
    "rating": 4.9,
    "reviews": 136,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p54",
    "name": "كومودينو مودرن 2 درج",
    "cat": "bed",
    "price": 2700,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.4,
    "reviews": 173,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p55",
    "name": "سرير بطابقين خشب",
    "cat": "bed",
    "price": 9800,
    "old": 0,
    "img": "pexels_photo_bedroom_bed_furniture/27683998.jpg",
    "rating": 4.6,
    "reviews": 30,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p56",
    "name": "دولاب زاوية 5 ضلفة",
    "cat": "bed",
    "price": 12600,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.7,
    "reviews": 67,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p57",
    "name": "غرفة نوم أطفال 4 قطع",
    "cat": "bed",
    "price": 19400,
    "old": 21900,
    "img": "pexels_photo_bedroom_bed_furniture/19751426.jpg",
    "rating": 4.8,
    "reviews": 104,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p58",
    "name": "سرير فردي 100 سم",
    "cat": "bed",
    "price": 5300,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.5,
    "reviews": 141,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p59",
    "name": "قاعدة سرير 180 سم",
    "cat": "bed",
    "price": 6150,
    "old": 0,
    "img": "pexels_photo_bedroom_bed_furniture/15824947.jpg",
    "rating": 4.9,
    "reviews": 178,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p60",
    "name": "دولاب أطفال ملون",
    "cat": "bed",
    "price": 7200,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.4,
    "reviews": 35,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p61",
    "name": "تسريحة بمرآة كبيرة",
    "cat": "bed",
    "price": 8900,
    "old": 0,
    "img": "pexels_photo_bedroom_bed_furniture/90319.jpg",
    "rating": 4.6,
    "reviews": 72,
    "tag": "جديد",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p62",
    "name": "غرفة نوم كلاسيك 6 قطع",
    "cat": "bed",
    "price": 38600,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.7,
    "reviews": 109,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p63",
    "name": "سرير كينج منجد بالكامل",
    "cat": "bed",
    "price": 20400,
    "old": 0,
    "img": "pexels_photo_bedroom_bed_furniture/7166560.jpg",
    "rating": 4.8,
    "reviews": 146,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p64",
    "name": "كومودينو جانبي بمرايا",
    "cat": "bed",
    "price": 3900,
    "old": 0,
    "img": "pexels_photo_wardrobe_closet_bedroom/6933761.jpg",
    "rating": 4.5,
    "reviews": 183,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p65",
    "name": "مكتبة جدارية 5 رفوف",
    "cat": "office",
    "price": 6400,
    "old": 7200,
    "img": "pexels_photo_bookshelf_library_wooden/13095904.jpg",
    "rating": 4.9,
    "reviews": 40,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p66",
    "name": "مكتبة زاوية 4 رفوف",
    "cat": "office",
    "price": 4850,
    "old": 0,
    "img": "pexels_photo_study_desk_home_office/14242377.jpg",
    "rating": 4.4,
    "reviews": 77,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p67",
    "name": "مكتب دراسة 120 سم",
    "cat": "office",
    "price": 5900,
    "old": 0,
    "img": "pexels_photo_office_desk_chair/31726673.jpg",
    "rating": 4.6,
    "reviews": 114,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p68",
    "name": "كرسي مكتب شبك دوار",
    "cat": "office",
    "price": 3450,
    "old": 0,
    "img": "pexels_photo_bookshelf_library_wooden/19723290.jpg",
    "rating": 4.7,
    "reviews": 151,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p69",
    "name": "مكتبة أرضية 6 رفوف",
    "cat": "office",
    "price": 8200,
    "old": 0,
    "img": "pexels_photo_study_desk_home_office/30047570.jpg",
    "rating": 4.8,
    "reviews": 188,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p70",
    "name": "مكتب كمبيوتر بدرج جانبي",
    "cat": "office",
    "price": 7300,
    "old": 0,
    "img": "pexels_photo_office_desk_chair/1957477.jpg",
    "rating": 4.5,
    "reviews": 45,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p71",
    "name": "كرسي مكتب جلد تنفيذي",
    "cat": "office",
    "price": 6700,
    "old": 7900,
    "img": "pexels_photo_bookshelf_library_wooden/30175120.jpg",
    "rating": 4.9,
    "reviews": 82,
    "tag": "خصم",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p72",
    "name": "مكتبة مودرن بوحدات مفتوحة",
    "cat": "office",
    "price": 11500,
    "old": 0,
    "img": "pexels_photo_study_desk_home_office/4769492.jpg",
    "rating": 4.4,
    "reviews": 119,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p73",
    "name": "طقم رفوف حائط عائمة (3)",
    "cat": "office",
    "price": 1950,
    "old": 0,
    "img": "pexels_photo_office_desk_chair/28228011.jpg",
    "rating": 4.6,
    "reviews": 156,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p74",
    "name": "مكتب طالب مع رفوف علوية",
    "cat": "office",
    "price": 3800,
    "old": 0,
    "img": "pexels_photo_bookshelf_library_wooden/9418435.jpg",
    "rating": 4.7,
    "reviews": 13,
    "tag": "جديد",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p75",
    "name": "مكتبة خشب زان كلاسيك",
    "cat": "office",
    "price": 13900,
    "old": 0,
    "img": "pexels_photo_study_desk_home_office/12792218.jpg",
    "rating": 4.8,
    "reviews": 50,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p76",
    "name": "كرسي مكتب قابل للتعديل",
    "cat": "office",
    "price": 4200,
    "old": 0,
    "img": "pexels_photo_office_desk_chair/29245962.jpg",
    "rating": 4.5,
    "reviews": 87,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p77",
    "name": "مكتب رئيسي 160 سم",
    "cat": "office",
    "price": 12800,
    "old": 14500,
    "img": "pexels_photo_bookshelf_library_wooden/13095904.jpg",
    "rating": 4.9,
    "reviews": 124,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p78",
    "name": "مكتبة مفتوحة 4 وحدات",
    "cat": "office",
    "price": 9600,
    "old": 0,
    "img": "pexels_photo_study_desk_home_office/14242377.jpg",
    "rating": 4.4,
    "reviews": 161,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p79",
    "name": "وحدات رفوف تحت السلم",
    "cat": "office",
    "price": 5100,
    "old": 0,
    "img": "pexels_photo_office_desk_chair/31726673.jpg",
    "rating": 4.6,
    "reviews": 18,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p80",
    "name": "مكتب ركنة 140 سم",
    "cat": "office",
    "price": 8750,
    "old": 0,
    "img": "pexels_photo_bookshelf_library_wooden/19723290.jpg",
    "rating": 4.7,
    "reviews": 55,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p81",
    "name": "كرسي مكتب أطفال",
    "cat": "office",
    "price": 2300,
    "old": 0,
    "img": "pexels_photo_study_desk_home_office/30047570.jpg",
    "rating": 4.8,
    "reviews": 92,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p82",
    "name": "مكتبة زجاج وحديد",
    "cat": "office",
    "price": 7950,
    "old": 0,
    "img": "pexels_photo_office_desk_chair/1957477.jpg",
    "rating": 4.5,
    "reviews": 129,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p83",
    "name": "مكتب بأدراج جانبية",
    "cat": "office",
    "price": 9400,
    "old": 0,
    "img": "pexels_photo_bookshelf_library_wooden/30175120.jpg",
    "rating": 4.9,
    "reviews": 166,
    "tag": "جديد",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p84",
    "name": "مكتبة أطفال ملونة",
    "cat": "office",
    "price": 3600,
    "old": 0,
    "img": "pexels_photo_study_desk_home_office/4769492.jpg",
    "rating": 4.4,
    "reviews": 23,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p85",
    "name": "مرآة حائط دائرية 90 سم",
    "cat": "decor",
    "price": 2950,
    "old": 0,
    "img": "pexels_photo_wall_mirror_decor/14870469.jpg",
    "rating": 4.6,
    "reviews": 60,
    "tag": "جديد",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p86",
    "name": "سجادة صوف 200×300",
    "cat": "decor",
    "price": 7800,
    "old": 8900,
    "img": "pexels_photo_home_decor_shelf_vase/32856216.jpg",
    "rating": 4.7,
    "reviews": 97,
    "tag": "خصم",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p87",
    "name": "ستائر بلاك أوت لغرفة",
    "cat": "decor",
    "price": 4600,
    "old": 0,
    "img": "pexels_photo_rug_carpet_living_room/7880316.jpg",
    "rating": 4.8,
    "reviews": 134,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p88",
    "name": "مرآة أرضية بإطار ذهبي",
    "cat": "decor",
    "price": 5200,
    "old": 0,
    "img": "pexels_photo_curtains_interior/17460307.jpg",
    "rating": 4.5,
    "reviews": 171,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p89",
    "name": "فازة سيراميك كبيرة",
    "cat": "decor",
    "price": 1450,
    "old": 0,
    "img": "pexels_photo_wall_mirror_decor/37148743.jpg",
    "rating": 4.9,
    "reviews": 28,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p90",
    "name": "سجادة مودرن 160×230",
    "cat": "decor",
    "price": 4300,
    "old": 0,
    "img": "pexels_photo_home_decor_shelf_vase/14784254.jpg",
    "rating": 4.4,
    "reviews": 65,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p91",
    "name": "طقم ستائر شيفون",
    "cat": "decor",
    "price": 3900,
    "old": 4500,
    "img": "pexels_photo_rug_carpet_living_room/19724754.jpg",
    "rating": 4.6,
    "reviews": 102,
    "tag": "خصم",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p92",
    "name": "لوحة جدارية مجردة",
    "cat": "decor",
    "price": 1800,
    "old": 0,
    "img": "pexels_photo_curtains_interior/4946930.jpg",
    "rating": 4.7,
    "reviews": 139,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p93",
    "name": "مرآة مدخل مع أرفف",
    "cat": "decor",
    "price": 6750,
    "old": 0,
    "img": "pexels_photo_wall_mirror_decor/22028871.jpg",
    "rating": 4.8,
    "reviews": 176,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p94",
    "name": "سجادة مستديرة 150 سم",
    "cat": "decor",
    "price": 3250,
    "old": 0,
    "img": "pexels_photo_home_decor_shelf_vase/36312202.jpg",
    "rating": 4.5,
    "reviews": 33,
    "tag": "جديد",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p95",
    "name": "طقم فازات زجاج (3 قطع)",
    "cat": "decor",
    "price": 980,
    "old": 0,
    "img": "pexels_photo_rug_carpet_living_room/15221741.jpg",
    "rating": 4.9,
    "reviews": 70,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p96",
    "name": "شمعدان خشب مزخرف",
    "cat": "decor",
    "price": 1250,
    "old": 0,
    "img": "pexels_photo_curtains_interior/29623050.jpg",
    "rating": 4.4,
    "reviews": 107,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p97",
    "name": "ستائر مطبخ قصيرة",
    "cat": "decor",
    "price": 1650,
    "old": 0,
    "img": "pexels_photo_wall_mirror_decor/5644282.jpg",
    "rating": 4.6,
    "reviews": 144,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p98",
    "name": "طقم أرفف ديكور حائط",
    "cat": "decor",
    "price": 2400,
    "old": 0,
    "img": "pexels_photo_home_decor_shelf_vase/20718123.jpg",
    "rating": 4.7,
    "reviews": 181,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p99",
    "name": "ساعة حائط خشب طبيعي",
    "cat": "decor",
    "price": 1750,
    "old": 0,
    "img": "pexels_photo_rug_carpet_living_room/7168071.jpg",
    "rating": 4.8,
    "reviews": 38,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p100",
    "name": "مرآة حمام بإطار خشب",
    "cat": "decor",
    "price": 2100,
    "old": 0,
    "img": "pexels_photo_curtains_interior/12040654.jpg",
    "rating": 4.5,
    "reviews": 75,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p101",
    "name": "نجفة كريستال 8 أنوار",
    "cat": "light",
    "price": 9400,
    "old": 10900,
    "img": "pexels_photo_floor_lamp_lighting/12155601.jpg",
    "rating": 4.9,
    "reviews": 112,
    "tag": "خصم",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p102",
    "name": "أباجورة أرضية قماش",
    "cat": "light",
    "price": 3600,
    "old": 0,
    "img": "pexels_photo_floor_lamp_lighting/26346242.jpg",
    "rating": 4.4,
    "reviews": 149,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p103",
    "name": "إضاءة معلقة 3 نجوم",
    "cat": "light",
    "price": 2850,
    "old": 0,
    "img": "pexels_photo_floor_lamp_lighting/896407.jpg",
    "rating": 4.6,
    "reviews": 186,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p104",
    "name": "أباجورة مكتب ليد",
    "cat": "light",
    "price": 1350,
    "old": 0,
    "img": "pexels_photo_pendant_light_kitchen/36777546.jpg",
    "rating": 4.7,
    "reviews": 43,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p105",
    "name": "نجفة مودرن دائرية",
    "cat": "light",
    "price": 6700,
    "old": 0,
    "img": "pexels_photo_floor_lamp_lighting/34937977.jpg",
    "rating": 4.8,
    "reviews": 80,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p106",
    "name": "سبوت لايت ليد (12 قطعة)",
    "cat": "light",
    "price": 2200,
    "old": 0,
    "img": "pexels_photo_pendant_light_kitchen/18859021.jpg",
    "rating": 4.5,
    "reviews": 117,
    "tag": "",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p107",
    "name": "إضاءة حائط (2 قطعة)",
    "cat": "light",
    "price": 1900,
    "old": 0,
    "img": "pexels_photo_floor_lamp_lighting/32684360.jpg",
    "rating": 4.9,
    "reviews": 154,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p108",
    "name": "نجفة خشب طبيعي",
    "cat": "light",
    "price": 5300,
    "old": 5900,
    "img": "pexels_photo_pendant_light_kitchen/11208970.jpg",
    "rating": 4.4,
    "reviews": 191,
    "tag": "خصم",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  },
  {
    "id": "p109",
    "name": "أباجورة سرير (2 قطعة)",
    "cat": "light",
    "price": 2650,
    "old": 0,
    "img": "pexels_photo_floor_lamp_lighting/30315596.jpg",
    "rating": 4.6,
    "reviews": 48,
    "tag": "",
    "colors": [
      "#B9A48B"
    ],
    "material": "كتان طبيعي"
  },
  {
    "id": "p110",
    "name": "شريط ليد 5 متر",
    "cat": "light",
    "price": 780,
    "old": 0,
    "img": "pexels_photo_pendant_light_kitchen/8143712.jpg",
    "rating": 4.7,
    "reviews": 85,
    "tag": "جديد",
    "colors": [
      "#5C6157"
    ],
    "material": "مخمل"
  },
  {
    "id": "p111",
    "name": "إضاءة معلقة نحاس",
    "cat": "light",
    "price": 4150,
    "old": 0,
    "img": "pexels_photo_floor_lamp_lighting/26546549.jpg",
    "rating": 4.8,
    "reviews": 122,
    "tag": "",
    "colors": [
      "#2E3A44"
    ],
    "material": "خشب زان"
  },
  {
    "id": "p112",
    "name": "نجفة كلاسيك 12 نور",
    "cat": "light",
    "price": 12900,
    "old": 0,
    "img": "pexels_photo_pendant_light_kitchen/6508354.jpg",
    "rating": 4.5,
    "reviews": 159,
    "tag": "",
    "colors": [
      "#C08A4E"
    ],
    "material": "جلد صناعي"
  }
];

const AR_D = '٠١٢٣٤٥٦٧٨٩';
const arText = (s: string) => s.replace(/[0-9]/g, (d) => AR_D[Number(d)]);

/** الأسماء والمواد بتنعرض بأرقام عربي-هندي — الأسعار والـids بتفضل زي ما هي */
export const products: Product[] = RAW_PRODUCTS.map((p) => ({
  ...p,
  name: arText(p.name),
  material: arText(p.material),
}));

export const byCat = (id: CategoryId) => products.filter((p) => p.cat === id);
export const getProduct = (id: string) => products.find((p) => p.id === id);
export const countByCat = (id: CategoryId) => products.filter((p) => p.cat === id).length;
