import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PurchasingService } from './purchasing.service';
import { PurchaseOrder } from './entities/purchase-order.entity';

@Controller('purchasing')
export class PurchasingController {
  constructor(private readonly purchasingService: PurchasingService) {}

  @Post()
  create(@Body() orderData: Partial<PurchaseOrder>) {
    return this.purchasingService.create(orderData);
  }

  @Get()
  findAll() {
    return this.purchasingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.purchasingService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() orderData: Partial<PurchaseOrder>) {
    return this.purchasingService.update(id, orderData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.purchasingService.remove(id);
  }
}
