import {
  createAbilityFactory,
  createAccessibleByFactory,
} from '@casl/prisma/runtime';
import { ModelName, PrismaQuery, WhereInputPerModel } from '../interfaces';

const createPrismaAbility = createAbilityFactory<ModelName, PrismaQuery>();
const accessibleBy = createAccessibleByFactory<
  WhereInputPerModel,
  PrismaQuery
>();

export { createPrismaAbility, accessibleBy };
