import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

interface UserDecoratorData {
  userId: number;
  username: string;
}

export const User = createParamDecorator(
  (
    data: keyof UserDecoratorData | undefined,
    ctx: ExecutionContext,
  ):
    | UserDecoratorData
    | UserDecoratorData[keyof UserDecoratorData]
    | undefined => {
    const request = ctx
      .switchToHttp()
      .getRequest<Request & { user?: UserDecoratorData }>();
    if (data) {
      return request.user?.[data];
    }
    return request.user;
  },
);
