import * as dns from "dns";

dns.setDefaultResultOrder("ipv4first");
import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Enable DTO validation globally
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // removes extra fields not in DTO
      forbidNonWhitelisted: true, // throws error if extra fields sent
      transform: true, // auto converts params to correct types
    }),
  );

  await app.listen(3000);
}
bootstrap();