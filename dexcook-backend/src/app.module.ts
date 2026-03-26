import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InventoryModule } from './inventory/inventory.module';
import { CrmModule } from './crm/crm.module';
import { SalesModule } from './sales/sales.module';
import { PurchasingModule } from './purchasing/purchasing.module';
import { UyumsoftModule } from './uyumsoft/uyumsoft.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT, 10) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_DATABASE || 'dexcook',
      autoLoadEntities: true,
      synchronize: process.env.NODE_ENV !== 'production', // Use migrations in production!
    }),
    InventoryModule,
    CrmModule,
    SalesModule,
    PurchasingModule,
    UyumsoftModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
