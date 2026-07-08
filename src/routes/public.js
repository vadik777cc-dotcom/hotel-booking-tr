import { Router } from 'express';
import { getAllRooms, getRoomBySlug } from '../services/bookings.js';
import { localizedField, ROUTE_SLUGS } from '../lib/i18n.js';

const router = Router({ mergeParams: true });

router.use((req, res, next) => {
  req.slugs = ROUTE_SLUGS[req.locale] || ROUTE_SLUGS.tr;
  const rooms = getAllRooms();
  res.locals.allRooms = rooms;
  res.locals.globalRoomName = (room) => localizedField(room, req.locale, 'names');
  next();
});

router.get('/', (req, res) => {
  const rooms = getAllRooms();
  res.render('pages/home', {
    title: req.t('meta.home'),
    rooms,
    page: 'home',
    roomName: (room) => localizedField(room, req.locale, 'names'),
    roomDesc: (room) => localizedField(room, req.locale, 'descriptions'),
  });
});

router.get(/.*/, (req, res) => {
  const subpath = req.localePath || '';
  const slugs = req.slugs;

  if (subpath === slugs.about) {
    return res.render('pages/about', { title: req.t('meta.about'), page: 'about' });
  }

  if (subpath === slugs.success) {
    return res.render('pages/success', {
      title: req.t('meta.success'),
      page: 'success',
      bookingId: req.query.id,
    });
  }

  if (subpath === slugs.rooms) {
    const rooms = getAllRooms();
    return res.render('pages/rooms', {
      title: req.t('meta.rooms'),
      page: 'rooms',
      rooms,
      roomName: (room) => localizedField(room, req.locale, 'names'),
      roomDesc: (room) => localizedField(room, req.locale, 'descriptions'),
      amenities: (room) => room.amenities[req.locale] || room.amenities.tr,
    });
  }

  if (subpath.startsWith(`${slugs.rooms}/`)) {
    const slug = subpath.slice(slugs.rooms.length + 1);
    const room = getRoomBySlug(slug);
    if (!room) return res.status(404).render('pages/404', { title: '404', page: '404' });
    return res.render('pages/room-detail', {
      title: localizedField(room, req.locale, 'names'),
      page: 'room',
      room,
      roomName: localizedField(room, req.locale, 'names'),
      roomDesc: localizedField(room, req.locale, 'descriptions'),
      amenities: room.amenities[req.locale] || room.amenities.tr,
    });
  }

  res.status(404).render('pages/404', { title: '404', page: '404' });
});

export default router;
