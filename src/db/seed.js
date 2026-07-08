import bcrypt from 'bcryptjs';
import db from './index.js';

const rooms = [
  {
    slug: 'bogaz-suit',
    names: {
      tr: 'Boğaz Süit',
      en: 'Bosphorus Suite',
      ru: 'Люкс с видом на Босфор',
      ar: 'جناح البوسفور',
    },
    descriptions: {
      tr: 'Rumeli kıyısından Boğaz manzarası, cumbalı pencere ve taş duvarlar. Sabah feribot sesiyle uyanın.',
      en: 'Bosphorus views from the Rumeli shore, bay windows and stone walls. Wake to the ferry at a murmur.',
      ru: 'Вид на Босфор с берега Румели, эрker и каменные стены. Просыпайтесь под шум парома.',
      ar: 'إطلالة على البوسفور من شاطئ رومeli، نوافذ مُقوسة وجدران حجرية.',
    },
    amenities: {
      tr: ['Boğaz manzarası', 'King yatak', 'Keten nevresim', 'Duş'],
      en: ['Bosphorus view', 'King bed', 'Linen bedding', 'Rain shower'],
      ru: ['Вид на Босфор', 'King-size', 'Льняное бельё', 'Душ'],
      ar: ['إطلالة بوسفور', 'سرير king', 'كتان', 'دش'],
    },
    price_per_night: 5200,
    images: [
      'https://images.unsplash.com/photo-1710315131618-04d50581c1e2?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    ],
    max_guests: 2,
    sort_order: 1,
  },
  {
    slug: 'cumbali-oda',
    names: {
      tr: 'Cumbalı Oda',
      en: 'Bay Window Room',
      ru: 'Комната с эрkerом',
      ar: 'غرفة النافذة المقوسة',
    },
    descriptions: {
      tr: 'Öğleden sonra ışığı cumbadan süzülür. Keten, taş, sessizlik — şehrin kalbinde sakin bir köşe.',
      en: 'Afternoon light through the bay window. Linen, stone, silence — a calm corner in the city.',
      ru: 'Дневной свет через эрker. Лён, камень, тишина — спокойный уголок в городе.',
      ar: 'ضوء بعد الظهر من النافذة المقوسة. كتان، حجر، هدوء.',
    },
    amenities: {
      tr: ['Cumbalı pencere', 'Çift kişilik yatak', 'Klima', 'Minibar'],
      en: ['Bay window', 'Double bed', 'AC', 'Minibar'],
      ru: ['Эрker', 'Двуспальная кровать', 'Кондиционер', 'Мини-бар'],
      ar: ['نافذة مقوسة', 'سرير مزدوج', 'تكييف', 'ميني بار'],
    },
    price_per_night: 3800,
    images: [
      'https://images.unsplash.com/photo-1767263363233-2438eca7b3ae?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1598928506311-c55ded86a962?w=800&q=80',
    ],
    max_guests: 2,
    sort_order: 2,
  },
  {
    slug: 'teras-konak',
    names: {
      tr: 'Teras Konak',
      en: 'Terrace Konak',
      ru: 'Терраса Konak',
      ar: 'تراس konak',
    },
    descriptions: {
      tr: 'Geniş teras, açık hava kahvaltısı ve Boğaz\'a kısmi manzara. Çiftler için ideal.',
      en: 'Spacious terrace, open-air breakfast and partial Bosphorus views. Ideal for couples.',
      ru: 'Просторная терраса, завтрак на свежем воздухе и частичный вид на Босфор.',
      ar: 'تراس واسع، فطور في الهواء الطلق وإطلالة جزئية على البوسفور.',
    },
    amenities: {
      tr: ['Teras', 'Kahvaltı alanı', 'King yatak', 'Boğaz manzarası'],
      en: ['Terrace', 'Breakfast area', 'King bed', 'Partial strait view'],
      ru: ['Терраса', 'Зона завтрака', 'King-size', 'Частичный вид'],
      ar: ['تراس', 'منطقة إفطار', 'سرير king', 'إطلالة جزئية'],
    },
    price_per_night: 4500,
    images: [
      'https://images.unsplash.com/photo-1558553866-6dbcb1d9233b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
    ],
    max_guests: 2,
    sort_order: 3,
  },
];

const insertRoom = db.prepare(`
  INSERT INTO rooms (slug, names_json, descriptions_json, amenities_json, price_per_night, images_json, max_guests, sort_order)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

export function seed() {
  const count = db.prepare('SELECT COUNT(*) as c FROM rooms').get().c;
  if (count === 0) {
    for (const room of rooms) {
      insertRoom.run(
        room.slug,
        JSON.stringify(room.names),
        JSON.stringify(room.descriptions),
        JSON.stringify(room.amenities),
        room.price_per_night,
        JSON.stringify(room.images),
        room.max_guests,
        room.sort_order
      );
    }
    console.log(`Seeded ${rooms.length} rooms`);
  }

  const adminCount = db.prepare('SELECT COUNT(*) as c FROM admin_users').get().c;
  if (adminCount === 0) {
    const username = process.env.ADMIN_USERNAME || 'admin';
    const password = process.env.ADMIN_PASSWORD || 'deniz2026!';
    const hash = bcrypt.hashSync(password, 10);
    db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run(username, hash);
    console.log(`Seeded admin user: ${username}`);
  }
}

seed();
