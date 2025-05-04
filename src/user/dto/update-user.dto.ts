import { Role } from '@prisma/client';

export class UpdateUserDto {
  email: string;
  password: string;
  name: string;
  phone?: string;
  city?: string;
  role?: Role;
}
