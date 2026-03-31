import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { FirebaseService } from './firebase/firebase.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: 'http://localhost:5173' });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.setGlobalPrefix("api");

  await app.listen(process.env.PORT ?? 3000);
  console.log('backend running on http://localhost:3000');
  // TODO: to be removed
  // test firebaseService -> should add new document in the brands collection 
  // hotrealod will add new document on each run 
  const firebase = app.get(FirebaseService);
  const ref = await firebase.brands().add({
    name: 'Test Brand',
    createdAt: firebase.now(),
  });
  console.log('Firestore write succeeded, doc id:', ref.id);
}
bootstrap();
