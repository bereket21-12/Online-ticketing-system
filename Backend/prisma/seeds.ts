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

const actions = ['create', 'read', 'update', 'delete', 'manage']; // manage = full access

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
    update: { createdBy: '{{userId}}', city: '{{userCity}}' }, // example
  },
};

async function seedPermissions() {
  for (const subject of subjects) {
    for (const action of actions) {
      const modelConditions = conditionsMap[subject];
      const conditions = modelConditions?.[action];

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
          ...(conditions && { conditions }),
        },
      });
    }
  }

  console.log('✅ Permissions with conditions seeded successfully');
}

seedPermissions()
  .catch((e) => {
    console.error('❌ Error seeding permissions', e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
