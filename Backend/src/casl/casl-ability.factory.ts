import { Injectable } from '@nestjs/common';
import { AppAbility, Actions } from './interfaces/casl.types';
import { createPrismaAbility } from './utils/casl-prisma';
import { PrismaService } from 'prisma/prisma.service';
import { interpolate } from './utils/interpolate';
import { PrismaQuery } from '@casl/prisma';
import { PrismaSubjectMap } from './interfaces';
import { JsonValue } from 'type-fest';

@Injectable()
export class CaslAbilityFactory {
  constructor(private readonly prisma: PrismaService) {}

  async buildAbility(user: {
    userId: number;
    email: string;
  }): Promise<AppAbility> {
    if (!user.userId) {
      throw new Error('User ID is required');
    }

    // Fetch the user with their Role and permissions
    const userWithRole = await this.prisma.user.findUnique({
      where: { id: user.userId },
      include: {
        Role: {
          include: {
            permissions: {
              include: {
                permission: true,
              },
            },
          },
        },
      },
    });

    if (
      !userWithRole?.Role ||
      !userWithRole.Role.permissions ||
      userWithRole.Role.permissions.length === 0
    ) {
      throw new Error('User role or permissions not found');
    }

    // Interpolate permission JSON with user context (e.g., replacing placeholders)
    const interpolated = interpolate(
      JSON.stringify(userWithRole.Role.permissions.map((rp) => rp.permission)),
      userWithRole,
    );

    const rawPermissions = JSON.parse(interpolated as string) as Array<{
      action: Actions;
      subject: keyof PrismaSubjectMap;
      conditions?: JsonValue;
      fields?: string[];
      inverted?: boolean;
      reason?: string;
    }>;

    const permissions = rawPermissions.map((perm) => {
      const isObjectCondition =
        perm.conditions &&
        typeof perm.conditions === 'object' &&
        !Array.isArray(perm.conditions);

      return {
        action: perm.action,
        subject: perm.subject,
        conditions: isObjectCondition
          ? (perm.conditions as PrismaQuery<
              PrismaSubjectMap[Extract<
                typeof perm.subject,
                keyof PrismaSubjectMap
              >]
            >)
          : undefined,
        fields: perm.fields,
        inverted: perm.inverted,
        reason: perm.reason,
      };
    });

    return createPrismaAbility(permissions);
  }
}
