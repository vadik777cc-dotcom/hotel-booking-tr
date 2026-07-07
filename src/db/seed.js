import bcrypt from 'bcryptjs';
import db from './index.js';

const rooms = [
  {
    slug: 'deniz-suit',
    names: {
      tr: 'Deniz Süit',
      en: 'Sea Suite',
      ru: 'Морской люкс',
      ar: 'جناح البحر',
    },
    descriptions: {
      tr: 'Panoramik Ege manzarası, özel teras ve el yapımı seramik detaylar. Gün batımını denizden izleyin.',
      en: 'Panoramic Aegean views, private terrace and handcrafted ceramic details. Watch the sunset from the sea.',
      ru: 'Панорамный вид на Эгейское море, частная терраса и керамика ручной работы.',
      ar: 'إطلالة بانورامية على بحر إيجه، تراس خاص وتفاصيل سيرamic يدوية.',
    },
    amenities: {
      tr: ['Deniz manzarası', 'Özel teras', 'King yatak', 'Duş'],
      en: ['Sea view', 'Private terrace', 'King bed', 'Rain shower'],
      ru: ['Вид на море', 'Терраса', 'King-size', 'Душ'],
      ar: ['إطلالة بحر', 'تراس خاص', 'سرير king', 'دش'],
    },
    price_per_night: 4200,
    images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80'],
    max_guests: 2,
    sort_order: 1,
  },
  {
    slug: 'bahce-oda',
    names: {
      tr: 'Bahçe Odası',
      en: 'Garden Room',
      ru: 'Садовый номер',
      ar: 'غرفة الحديقة',
    },
    descriptions: {
      tr: 'Zeytin ağaçları arasında sakin bir köşe. Taş duvarlar, doğal keten ve sabah kuş sesleri.',
      en: 'A quiet corner among olive trees. Stone walls, natural linen and morning birdsong.',
      ru: 'Тихий уголок среди оливковых деревьев. Каменные стены и натуральный лён.',
      ar: 'ركن هادئ بين أشجار الزيتون. جدران حجرية وكتان طبيعي.',
    },
    amenities: {
      tr: ['Bahçe manzarası', 'Çift kişilik yatak', 'Klima', 'Minibar'],
      en: ['Garden view', 'Double bed', 'AC', 'Minibar'],
      ru: ['Вид на сад', 'Двуспальная кровать', 'Кондиционер', 'Мини-бар'],
      ar: ['إطلالة حديقة', 'سرير مزدوج', 'تكييف', 'ميني بار'],
    },
    price_per_night: 2800,
    images: ['https://images.unsplash.com/photo-1598928506311-c55ded86a962?w=800&q=80'],
    max_guests: 2,
    sort_order: 2,
  },
  {
    slug: 'teras-deluxe',
    names: {
      tr: 'Teras Deluxe',
      en: 'Terrace Deluxe',
      ru: 'Терраса Делюкс',
      ar: 'تراس ديلوكس',
    },
    descriptions: {
      tr: 'Geniş teras, açık hava kahvaltısı ve gün ışığıyla dolu ferah bir oda. Çiftler için ideal.',
      en: 'Spacious terrace, al fresco breakfast and a bright room filled with daylight. Ideal for couples.',
      ru: 'Просторная терраса, завтрак на свежем воздухе и светлая комната. Идеально для пар.',
      ar: 'تراس واسع، فطور في الهواء الطلق وغرفة مشرقة. مثالية للأزواج.',
    },
    amenities: {
      tr: ['Geniş teras', 'Kahvaltı alanı', 'King yatak', 'Deniz manzarası'],
      en: ['Large terrace', 'Breakfast area', 'King bed', 'Partial sea view'],
      ru: ['Большая терраса', 'Зона завтрака', 'King-size', 'Частичный вид на море'],
      ar: ['تراس كبير', 'منطقة إفطار', 'سرير king', 'إطلالة جزئية على البحر'],
    },
    price_per_night: 3500,
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'],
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
