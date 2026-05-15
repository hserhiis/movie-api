import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {ValidationPipe} from "@nestjs/common";
import {logger} from "./common/middlewares/logger.middleware";
import {ResponseInterceptor} from "./common/interceptors/response.interceptor";
import {AllExceptionsFilter} from "./common/filters/all-exceptions.filter";
import {DocumentBuilder, SwaggerModule} from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe(
      {
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
          enableImplicitConversion: true
        }
      }
  ));

  app.useGlobalInterceptors(new ResponseInterceptor());

  app.useGlobalFilters(new AllExceptionsFilter())

    const config = new DocumentBuilder()
        .setTitle('Nest course API')
        .setDescription('The api for next js course')
        .setVersion('1.0.0')
        .setContact("Serhii's team", "https://sincify.com", "admin.sincify.com")
        .build();
    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('/api', app, documentFactory, {
        jsonDocumentUrl: '/swagger.json',
        customSiteTitle: 'Nest course API',
    });

  app.use(logger)

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
