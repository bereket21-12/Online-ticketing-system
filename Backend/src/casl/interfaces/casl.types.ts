import { hkt, PureAbility } from '@casl/ability';
import { Model } from '@casl/prisma';
import { ExtractModelName } from '@casl/prisma/runtime';
import { Prisma, PrismaClient } from '@prisma/client';

export type Actions = 'create' | 'read' | 'update' | 'delete' | 'manage';
export type Subjects =
  | 'User'
  | 'Event'
  | 'TicketType'
  | 'Ticket'
  | 'Category'
  | 'Venue'
  | 'Seat'
  | 'Role'
  | 'Permission'
  | 'UserRole'
  | 'RolePermission'
  | 'all';

export type AppAbility = PureAbility<[Actions, Subjects]>;

export type ModelName = Prisma.ModelName;
type ModelWhereInput = {
  [K in Prisma.ModelName]: Uncapitalize<K> extends keyof PrismaClient
    ? Extract<
        Parameters<PrismaClient[Uncapitalize<K>]['findFirst']>[0],
        { where?: Record<string, unknown> }
      >['where']
    : never;
};

export type WhereInput<TModelName extends Prisma.ModelName> = Extract<
  ModelWhereInput[TModelName],
  Record<string, unknown>
>;

export interface PrismaQueryTypeFactory extends hkt.GenericFactory {
  produce: WhereInput<ExtractModelName<this[0], ModelName>>;
}

export type PrismaModel = Model<Record<string, unknown>, string>;
// Higher Order type that allows to infer passed in Prisma Model name
export type PrismaQuery<T extends PrismaModel = PrismaModel> = WhereInput<
  ExtractModelName<T, ModelName>
> &
  hkt.Container<PrismaQueryTypeFactory>;

export type WhereInputPerModel = {
  [K in ModelName]: WhereInput<K>;
};

export type PrismaSubjectMap = {
  User: Prisma.UserWhereInput;
  Event: Prisma.EventWhereInput;
  TicketType: Prisma.TicketTypeWhereInput;
  Ticket: Prisma.TicketWhereInput;
  Category: Prisma.CategoryWhereInput;
  Venue: Prisma.VenueWhereInput;
  Seat: Prisma.SeatWhereInput;
  Role: Prisma.RoleWhereInput;
  Permission: Prisma.PermissionWhereInput;
  UserRole: Prisma.UserRoleWhereInput;
  RolePermission: Prisma.RolePermissionWhereInput;
  // Add other models as needed
};
