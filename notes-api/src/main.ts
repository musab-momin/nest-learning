import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConfigService } from '@nestjs/config';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useSecurityHeaders();
  app.enableShutdownHooks();

  const config = app.get(ConfigService);
  app.enableCors({ origin: config.get('CORS_ORIGINS', { infer: true }) });

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
