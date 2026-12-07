import { PrismaClient, TicketTypeEnum } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Ethiopian seed data...');

  await seedRoles();
  await seedPermissions();
  await seedRolePermissions();
  await seedCategories();
  await seedVenues();
  await seedUsers();
  await seedEvents();
  await seedSeats();

  console.log('✅ All Ethiopian seed data completed!');
}

async function seedRoles() {
  const roles = [
    { name: 'SUPER_ADMIN', active: true },
    { name: 'ADMIN', active: true },
    { name: 'ORGANIZER', active: true },
    { name: 'USER', active: true },
  ];

  for (const role of roles) {
    const existing = await prisma.role.findFirst({ where: { name: role.name } });
    if (!existing) {
      await prisma.role.create({ data: role });
    }
  }
  console.log('✅ Roles seeded');
}

async function seedPermissions() {
  const subjects = ['User', 'Role', 'Permission', 'Event', 'Ticket', 'TicketType', 'Category', 'Venue', 'Seat'];
  const actions = ['create', 'read', 'update', 'delete', 'manage'];

  const conditionsMap: Record<string, Record<string, object>> = {
    Event: {
      update: { createdBy: '{{userId}}' },
      delete: { createdBy: '{{userId}}' },
    },
    Ticket: {
      read: { userId: '{{userId}}' },
      update: { userId: '{{userId}}' },
      delete: { userId: '{{userId}}' },
    },
    Venue: {
      update: { createdBy: '{{userId}}', city: '{{userCity}}' },
    },
  };

  for (const subject of subjects) {
    for (const action of actions) {
      const modelConditions = conditionsMap[subject];
      const conditions = modelConditions?.[action];

      await prisma.permission.upsert({
        where: {
          action_subject: { action, subject },
        },
        update: {},
        create: { action, subject, ...(conditions && { conditions }) },
      });
    }
  }
  console.log('✅ Permissions seeded');
}

async function seedRolePermissions() {
  const superAdminRole = await prisma.role.findFirst({ where: { name: 'SUPER_ADMIN' } });
  const adminRole = await prisma.role.findFirst({ where: { name: 'ADMIN' } });
  const organizerRole = await prisma.role.findFirst({ where: { name: 'ORGANIZER' } });
  const userRole = await prisma.role.findFirst({ where: { name: 'USER' } });

  const allPermissions = await prisma.permission.findMany();

  if (superAdminRole) {
    for (const perm of allPermissions) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: superAdminRole.id, permissionId: perm.id } },
        update: {},
        create: { roleId: superAdminRole.id, permissionId: perm.id },
      });
    }
  }

  const adminPerms = allPermissions.filter(p => !['manage', 'delete'].some(a => p.action === a && p.subject === 'Role'));
  if (adminRole) {
    for (const perm of adminPerms) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: adminRole.id, permissionId: perm.id } },
        update: {},
        create: { roleId: adminRole.id, permissionId: perm.id },
      });
    }
  }

  const organizerPerms = allPermissions.filter(p => {
    if (p.subject === 'User' && ['create', 'delete', 'manage'].includes(p.action)) return false;
    if (p.subject === 'Role') return false;
    if (p.subject === 'Permission') return false;
    if (p.subject === 'Venue' && p.action === 'manage') return false;
    return true;
  });
  if (organizerRole) {
    for (const perm of organizerPerms) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: organizerRole.id, permissionId: perm.id } },
        update: {},
        create: { roleId: organizerRole.id, permissionId: perm.id },
      });
    }
  }

  const userPerms = allPermissions.filter(p => {
    if (p.subject === 'Event' && ['create', 'update', 'delete', 'manage'].includes(p.action)) return false;
    if (p.subject === 'Venue') return false;
    if (p.subject === 'Category' && ['create', 'update', 'delete', 'manage'].includes(p.action)) return false;
    if (p.subject === 'TicketType' && ['create', 'update', 'delete', 'manage'].includes(p.action)) return false;
    if (p.subject === 'Ticket' && ['create', 'manage'].includes(p.action)) return false;
    return true;
  });
  if (userRole) {
    for (const perm of userPerms) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: userRole.id, permissionId: perm.id } },
        update: {},
        create: { roleId: userRole.id, permissionId: perm.id },
      });
    }
  }

  console.log('✅ Role permissions seeded');
}

async function seedCategories() {
  const categories = [
    { name: 'Music Concert' },
    { name: 'Traditional & Cultural' },
    { name: 'Comedy Show' },
    { name: 'Theater & Drama' },
    { name: 'Sports & Fitness' },
    { name: 'Tech & Innovation' },
    { name: 'Business & Networking' },
    { name: 'Food & Drink Festival' },
    { name: 'Art & Exhibition' },
    { name: 'Religious & Spiritual' },
    { name: 'Education & Workshop' },
    { name: 'Family & Kids' },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    });
  }
  console.log('✅ Categories seeded');
}

async function seedVenues() {
  const venues = [
    {
      name: 'Millennium Hall',
      address: 'Bole Medhanealem, Addis Ababa',
      capacity: 10000,
    },
    {
      name: 'Addis Ababa Stadium',
      address: 'Kirkos, Addis Ababa',
      capacity: 35000,
    },
    {
      name: 'Hilton Addis Ababa - Grand Ballroom',
      address: 'Menelik II Ave, Addis Ababa',
      capacity: 2000,
    },
    {
      name: 'Sheraton Addis - Grand Ballroom',
      address: 'Taitu St, Addis Ababa',
      capacity: 1500,
    },
    {
      name: 'National Theatre',
      address: 'Arat Kilo, Addis Ababa',
      capacity: 1200,
    },
    {
      name: 'Alliance Ethio-Française',
      address: 'Bole, Addis Ababa',
      capacity: 500,
    },
    {
      name: 'Meskel Square',
      address: 'Meskel Square, Addis Ababa',
      capacity: 50000,
    },
    {
      name: 'Entoto Park Amphitheater',
      address: 'Entoto, Addis Ababa',
      capacity: 5000,
    },
    {
      name: 'Ghion Hotel - Conference Hall',
      address: 'Churchill Ave, Addis Ababa',
      capacity: 800,
    },
    {
      name: 'Capital Hotel - Ballroom',
      address: 'Bole Rd, Addis Ababa',
      capacity: 600,
    },
    {
      name: 'Jupiter International Hotel - Hall',
      address: 'Bole, Addis Ababa',
      capacity: 400,
    },
    {
      name: 'Dreamliner Hotel - Conference Center',
      address: 'Bole, Addis Ababa',
      capacity: 1000,
    },
    {
      name: 'Hawassa University Main Hall',
      address: 'Hawassa, SNNPR',
      capacity: 3000,
    },
    {
      name: 'Bahir Dar Stadium',
      address: 'Bahir Dar, Amhara',
      capacity: 25000,
    },
    {
      name: 'Dire Dawa Stadium',
      address: 'Dire Dawa',
      capacity: 18000,
    },
    {
      name: 'Mekelle Stadium',
      address: 'Mekelle, Tigray',
      capacity: 20000,
    },
    {
      name: 'Adama Science & Technology University Auditorium',
      address: 'Adama, Oromia',
      capacity: 2000,
    },
    {
      name: 'Jimma University Main Hall',
      address: 'Jimma, Oromia',
      capacity: 2500,
    },
  ];

  for (const venue of venues) {
    await prisma.venue.upsert({
      where: { name: venue.name },
      update: {},
      create: venue,
    });
  }
  console.log('✅ Venues seeded');
}

async function seedUsers() {
  const organizerRole = await prisma.role.findFirst({ where: { name: 'ORGANIZER' } });
  const userRole = await prisma.role.findFirst({ where: { name: 'USER' } });
  const adminRole = await prisma.role.findFirst({ where: { name: 'ADMIN' } });

  const passwordHash = '$2b$10$hash';

  const users = [
    {
      email: 'admin@ethiotickets.et',
      name: 'System Admin',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      phone: '+251911223344',
      city: 'Addis Ababa',
      roleId: adminRole?.id,
    },
    {
      email: 'organizer1@ethiotickets.et',
      name: 'Abebe Kebede',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=abebe',
      phone: '+251912345678',
      city: 'Addis Ababa',
      roleId: organizerRole?.id,
    },
    {
      email: 'organizer2@ethiotickets.et',
      name: 'Mariam Worku',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mariam',
      phone: '+251923456789',
      city: 'Addis Ababa',
      roleId: organizerRole?.id,
    },
    {
      email: 'organizer3@ethiotickets.et',
      name: 'Tadesse Alemu',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tadesse',
      phone: '+251934567890',
      city: 'Hawassa',
      roleId: organizerRole?.id,
    },
    {
      email: 'organizer4@ethiotickets.et',
      name: 'Hanna Bekele',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hanna',
      phone: '+251945678901',
      city: 'Bahir Dar',
      roleId: organizerRole?.id,
    },
    {
      email: 'user1@ethiotickets.et',
      name: 'Yonas Getachew',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yonas',
      phone: '+251956789012',
      city: 'Addis Ababa',
      roleId: userRole?.id,
    },
    {
      email: 'user2@ethiotickets.et',
      name: 'Selam Tadesse',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=selam',
      phone: '+251967890123',
      city: 'Addis Ababa',
      roleId: userRole?.id,
    },
    {
      email: 'user3@ethiotickets.et',
      name: 'Dawit Mulugeta',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dawit',
      phone: '+251978901234',
      city: 'Dire Dawa',
      roleId: userRole?.id,
    },
    {
      email: 'user4@ethiotickets.et',
      name: 'Rahel Assefa',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rahel',
      phone: '+251989012345',
      city: 'Mekelle',
      roleId: userRole?.id,
    },
    {
      email: 'user5@ethiotickets.et',
      name: 'Samuel Zeleke',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=samuel',
      phone: '+251990123456',
      city: 'Adama',
      roleId: userRole?.id,
    },
    {
      email: 'user6@ethiotickets.et',
      name: 'Tigist Haile',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tigist',
      phone: '+251901234567',
      city: 'Jimma',
      roleId: userRole?.id,
    },
    {
      email: 'user7@ethiotickets.et',
      name: 'Kalkidan Mengistu',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kalkidan',
      phone: '+251912345670',
      city: 'Addis Ababa',
      roleId: userRole?.id,
    },
    {
      email: 'user8@ethiotickets.et',
      name: 'Henok Gebremichael',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=henok',
      phone: '+251923456781',
      city: 'Addis Ababa',
      roleId: userRole?.id,
    },
    {
      email: 'user9@ethiotickets.et',
      name: 'Fikirte Lemma',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fikirte',
      phone: '+251934567892',
      city: 'Addis Ababa',
      roleId: userRole?.id,
    },
    {
      email: 'user10@ethiotickets.et',
      name: 'Bereket Solomon',
      password: passwordHash,
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bereket',
      phone: '+251945678903',
      city: 'Addis Ababa',
      roleId: userRole?.id,
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user,
    });
  }
  console.log('✅ Users seeded');
}

async function seedEvents() {
  const organizerRole = await prisma.role.findFirst({ where: { name: 'ORGANIZER' } });
  const users = await prisma.user.findMany({ where: { roleId: organizerRole?.id } });
  const categories = await prisma.category.findMany();
  const venues = await prisma.venue.findMany();

  const getCategoryId = (name: string) => categories.find(c => c.name === name)?.id;
  const getVenueId = (name: string) => venues.find(v => v.name === name)?.id;
  const getOrganizerId = (index: number) => users[index % users.length].id;

  const events = [
    {
      title: 'Ethio Jazz Festival 2025',
      description: 'Annual celebration of Ethiopian jazz featuring legendary artists like Mulatu Astatke, Getatchew Mekurya tribute, and emerging jazz talents. Experience the unique Ethio-jazz sound that blends traditional pentatonic scales with modern jazz improvisation.',
      createdBy: getOrganizerId(0),
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800',
      eventDate: new Date('2025-03-15T19:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Music Concert')!,
      venueId: getVenueId('Millennium Hall'),
    },
    {
      title: 'Timket Festival Celebration',
      description: 'Traditional Ethiopian Orthodox celebration of Epiphany with colorful processions, traditional music, and cultural performances. Join thousands in this UNESCO intangible cultural heritage celebration.',
      createdBy: getOrganizerId(1),
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
      eventDate: new Date('2025-01-19T06:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Religious & Spiritual')!,
      venueId: getVenueId('Meskel Square'),
    },
    {
      title: 'Addis Comedy Night - Special Edition',
      description: 'Ethiopia\'s top comedians including Tesfaye Gebre, Abenezer Ayana, and new talents bring you a night of laughter in Amharic and English. Food and drinks available.',
      createdBy: getOrganizerId(2),
      image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800',
      eventDate: new Date('2025-02-28T20:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Comedy Show')!,
      venueId: getVenueId('National Theatre'),
    },
    {
      title: 'Hawassa Cultural Festival',
      description: 'Celebrating the diverse cultures of SNNPR with traditional dances, music, fashion shows, and local cuisine from Sidama, Wolayta, Gamo, and other ethnic groups.',
      createdBy: getOrganizerId(3),
      image: 'https://images.unsplash.com/photo-1507838153414-b4b713384ebf?w=800',
      eventDate: new Date('2025-04-10T14:00:00+03:00'),
      location: 'Hawassa',
      categoryId: getCategoryId('Traditional & Cultural')!,
      venueId: getVenueId('Hawassa University Main Hall'),
    },
    {
      title: 'Bahir Dar Music & Arts Festival',
      description: 'Three-day festival featuring Ethiopian pop, traditional, and contemporary artists. Includes art exhibitions, workshops, and Lake Tana boat tours.',
      createdBy: getOrganizerId(4),
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800',
      eventDate: new Date('2025-05-20T16:00:00+03:00'),
      location: 'Bahir Dar',
      categoryId: getCategoryId('Music Concert')!,
      venueId: getVenueId('Bahir Dar Stadium'),
    },
    {
      title: 'Ethiopia Tech Summit 2025',
      description: 'Largest technology conference in East Africa. Keynotes from African tech leaders, startup pitch competitions, workshops on AI, blockchain, fintech, and networking opportunities.',
      createdBy: getOrganizerId(0),
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      eventDate: new Date('2025-06-15T09:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Tech & Innovation')!,
      venueId: getVenueId('Hilton Addis Ababa - Grand Ballroom'),
    },
    {
      title: 'Addis Food Festival - Taste of Ethiopia',
      description: 'Culinary journey through Ethiopia\'s diverse regional cuisines. Cooking demos by celebrity chefs, food tastings, cooking competitions, and marketplace with local products.',
      createdBy: getOrganizerId(1),
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
      eventDate: new Date('2025-07-05T11:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Food & Drink Festival')!,
      venueId: getVenueId('Meskel Square'),
    },
    {
      title: 'Dire Dawa International Trade Fair',
      description: 'Annual trade exhibition showcasing products from Ethiopia and international partners. Business matchmaking, investment forums, and cultural evenings.',
      createdBy: getOrganizerId(2),
      image: 'https://images.unsplash.com/photo-1529677054899-9d18d8f1b4fe?w=800',
      eventDate: new Date('2025-08-12T10:00:00+03:00'),
      location: 'Dire Dawa',
      categoryId: getCategoryId('Business & Networking')!,
      venueId: getVenueId('Dire Dawa Stadium'),
    },
    {
      title: 'Meskel Festival at Meskel Square',
      description: 'Grand celebration of the Finding of the True Cross with massive bonfire (Demera), choir performances, and thousands of participants in traditional white clothing.',
      createdBy: getOrganizerId(3),
      image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800',
      eventDate: new Date('2025-09-27T17:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Religious & Spiritual')!,
      venueId: getVenueId('Meskel Square'),
    },
    {
      title: 'Ethiopian Contemporary Art Exhibition',
      description: 'Showcasing works from Ethiopia\'s leading contemporary artists including Elias Sime, Tadesse Mesfin, and emerging talents. Curated tours and artist talks included.',
      createdBy: getOrganizerId(4),
      image: 'https://images.unsplash.com/photo-1578301978684-7b5e0e9b8a2f?w=800',
      eventDate: new Date('2025-10-15T10:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Art & Exhibition')!,
      venueId: getVenueId('Alliance Ethio-Française'),
    },
    {
      title: 'Great Ethiopian Run 2025',
      description: 'Africa\'s largest 10km road race. Join 45,000+ runners through the streets of Addis Ababa. Family fun run, elite race, and post-race concert included.',
      createdBy: getOrganizerId(0),
      image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800',
      eventDate: new Date('2025-11-23T07:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Sports & Fitness')!,
      venueId: getVenueId('Meskel Square'),
    },
    {
      title: 'Adama University Career Fair',
      description: 'Connecting students with top Ethiopian and international employers. Workshops on CV writing, interviews, entrepreneurship. Free entry for students.',
      createdBy: getOrganizerId(1),
      image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
      eventDate: new Date('2025-03-01T09:00:00+03:00'),
      location: 'Adama',
      categoryId: getCategoryId('Education & Workshop')!,
      venueId: getVenueId('Adama Science & Technology University Auditorium'),
    },
    {
      title: 'Jimma Coffee Festival',
      description: 'Celebrating the birthplace of coffee. Coffee ceremonies, cupping sessions, farm tours, barista competitions, and cultural performances from the Oromo and Kaffa traditions.',
      createdBy: getOrganizerId(2),
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
      eventDate: new Date('2025-02-15T09:00:00+03:00'),
      location: 'Jimma',
      categoryId: getCategoryId('Food & Drink Festival')!,
      venueId: getVenueId('Jimma University Main Hall'),
    },
    {
      title: 'Mekelle Cultural Heritage Week',
      description: 'Week-long celebration of Tigrayan culture with traditional music, dance, poetry, handicraft exhibitions, and historical site tours.',
      createdBy: getOrganizerId(3),
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
      eventDate: new Date('2025-09-01T10:00:00+03:00'),
      location: 'Mekelle',
      categoryId: getCategoryId('Traditional & Cultural')!,
      venueId: getVenueId('Mekelle Stadium'),
    },
    {
      title: 'New Year\'s Eve Gala at Sheraton',
      description: 'Luxury New Year celebration with live band, DJ, gourmet dinner, midnight fireworks, and premium open bar. Dress code: Black Tie / Traditional Formal.',
      createdBy: getOrganizerId(4),
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
      eventDate: new Date('2025-12-31T20:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Music Concert')!,
      venueId: getVenueId('Sheraton Addis - Grand Ballroom'),
    },
    {
      title: 'Enkutatash (Ethiopian New Year) Family Festival',
      description: 'Family-friendly celebration with children\'s activities, traditional games, face painting, puppet shows, and special Enkutatash meals. Free entry for kids under 12.',
      createdBy: getOrganizerId(0),
      image: 'https://images.unsplash.com/photo-1519152305300-8a64d1c70b87?w=800',
      eventDate: new Date('2025-09-11T10:00:00+03:00'),
      location: 'Addis Ababa',
      categoryId: getCategoryId('Family & Kids')!,
      venueId: getVenueId('Entoto Park Amphitheater'),
    },
  ];

  for (const event of events) {
    const existingEvent = await prisma.event.findFirst({ where: { title: event.title } });
    const createdEvent = existingEvent || await prisma.event.create({ data: event });

    // Add ticket types for each event
    await seedTicketTypes(createdEvent.id);
  }
  console.log('✅ Events and ticket types seeded');
}

async function seedTicketTypes(eventId: number) {
  const ticketTypes = [
    {
      eventId,
      type: TicketTypeEnum.VIP,
      name: 'VIP',
      description: 'Premium seating, welcome drink, meet & greet access, exclusive merchandise',
      price: 2500.00,
      quantity: 100,
    },
    {
      eventId,
      type: TicketTypeEnum.GENERAL_ADMISSION,
      name: 'Early Bird',
      description: 'Standard admission with early bird discount',
      price: 500.00,
      quantity: 500,
    },
    {
      eventId,
      type: TicketTypeEnum.GENERAL_ADMISSION,
      name: 'Regular',
      description: 'Standard admission',
      price: 800.00,
      quantity: 1000,
    },
    {
      eventId,
      type: TicketTypeEnum.OTHER,
      name: 'Student',
      description: 'Discounted ticket for students with valid ID',
      price: 400.00,
      quantity: 200,
    },
    {
      eventId,
      type: TicketTypeEnum.OTHER,
      name: 'Group (5+)',
      description: 'Group discount for 5 or more tickets',
      price: 3500.00,
      quantity: 50,
    },
  ];

  for (const tt of ticketTypes) {
    await prisma.ticketType.create({
      data: tt,
    });
  }
}

async function seedSeats() {
  const venues = await prisma.venue.findMany();

  for (const venue of venues) {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P'];
    const seatsPerRow = Math.min(50, Math.floor(venue.capacity / (rows.length * 2)));

    for (const row of rows) {
      for (let num = 1; num <= seatsPerRow; num++) {
        const existing = await prisma.seat.findFirst({
          where: { venueId: venue.id, row, number: num },
        });
        if (!existing) {
          await prisma.seat.create({
            data: {
              venueId: venue.id,
              row,
              number: num,
            },
          });
        }
      }
    }
  }
  console.log('✅ Seats seeded');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding data:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });