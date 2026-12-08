import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';
import { setupApp } from './app.setup';
import { PORT } from './config/config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  setupApp(app);
  app.useStaticAssets(join(process.cwd(), 'public/'), { prefix: '/' });
  await app.listen(PORT);
}
bootstrap();
