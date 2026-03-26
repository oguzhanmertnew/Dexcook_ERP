import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PurchaseOrder } from './entities/purchase-order.entity';

@Injectable()
export class PurchasingService {
  constructor(
    @InjectRepository(PurchaseOrder)
    private readonly purchaseOrderRepository: Repository<PurchaseOrder>,
  ) {}

  async findAll(): Promise<PurchaseOrder[]> {
    return this.purchaseOrderRepository.find();
  }

  async findOne(id: string): Promise<PurchaseOrder> {
    const order = await this.purchaseOrderRepository.findOneBy({ id });
    if (!order) throw new NotFoundException(`Purchase Order #${id} not found`);
    return order;
  }

  async create(orderData: Partial<PurchaseOrder>): Promise<PurchaseOrder> {
    const order = this.purchaseOrderRepository.create(orderData);
    return this.purchaseOrderRepository.save(order);
  }

  async update(id: string, orderData: Partial<PurchaseOrder>): Promise<PurchaseOrder> {
    const order = await this.findOne(id);
    Object.assign(order, orderData);
    return this.purchaseOrderRepository.save(order);
  }

  async remove(id: string): Promise<void> {
    const order = await this.findOne(id);
    await this.purchaseOrderRepository.remove(order);
  }
}
