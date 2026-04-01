import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { FirebaseService } from './firebase/firebase.service';
import { AIService } from './ai/ai.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: 'http://localhost:5173' });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3000);
  console.log('backend running on http://localhost:3000');
  const ai = app.get(AIService);
  const result = await ai.runScan({
    brand: 'Samsung',
    category: 'TV',
  });
  console.log(
    '\n-------- Scan Results ----------------------------------------',
  );
  for (const r of result) {
    console.log(
      `[${r.engine}] ${r.template.id}` +
        ` | mentioned: ${r.parsed.mentioned}` +
        ` | score: ${r.parsed.visibilityScore}` +
        ` | sentiment: ${r.parsed.sentiment}`,
    );
  }
  console.log(
    '------------------------------------------------------------------\n',
  );
}
bootstrap();
