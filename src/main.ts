import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Ativa validação dos DTOs
  app.useGlobalPipes(new ValidationPipe());

  // Configura o Swagger
  const config = new DocumentBuilder()
    .setTitle('User CRUD API')
    .setDescription('API de usuários com NestJS e Prisma')
    .setVersion('1.0')
    .addTag('users')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Rodando em: http://localhost:3000/api');
}
bootstrap();