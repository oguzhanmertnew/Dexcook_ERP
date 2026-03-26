import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InventoryModule } from './inventory/inventory.module';
import { CrmModule } from './crm/crm.module';
import { SalesModule } from './sales/sales.module';
import { PurchasingModule } from './purchasing/purchasing.module';
import { UyumsoftModule } from './uyumsoft/uyumsoft.module';

@Module({
  imports: [InventoryModule, CrmModule, SalesModule, PurchasingModule, UyumsoftModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
