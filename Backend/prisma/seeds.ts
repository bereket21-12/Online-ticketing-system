import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const subjects = [
  'User',
  'Role',
  'Permission',
  'Event',
  'Ticket',
  'TicketType',
  'Category',
  'Venue',
  'Seat',
];

const actions = ['create', 'read', 'update', 'delete', 'manage']; // 'manage' = full access

async function seedPermissions() {
  for (const subject of subjects) {
    for (const action of actions) {
      await prisma.permission.upsert({
        where: {
          action_subject: {
            action,
            subject,
          },
        },
        update: {},
        create: {
          action,
          subject,
        },
      });
    }
  }

  console.log('✅ System-wide permissions seeded successfully');
}

seedPermissions()
  .catch((e) => {
    console.error('❌ Error seeding permissions', e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
