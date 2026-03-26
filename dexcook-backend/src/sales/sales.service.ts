import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SalesOrder } from './entities/sales-order.entity';

@Injectable()
export class SalesService {
  constructor(
    @InjectRepository(SalesOrder)
    private readonly salesOrderRepository: Repository<SalesOrder>,
  ) {}

  async findAll(): Promise<SalesOrder[]> {
    return this.salesOrderRepository.find();
  }

  async findOne(id: string): Promise<SalesOrder> {
    const order = await this.salesOrderRepository.findOneBy({ id });
    if (!order) throw new NotFoundException(`Sales Order #${id} not found`);
    return order;
  }

  async create(orderData: Partial<SalesOrder>): Promise<SalesOrder> {
    const order = this.salesOrderRepository.create(orderData);
    return this.salesOrderRepository.save(order);
  }

  async update(id: string, orderData: Partial<SalesOrder>): Promise<SalesOrder> {
    const order = await this.findOne(id);
    Object.assign(order, orderData);
    return this.salesOrderRepository.save(order);
  }

  async remove(id: string): Promise<void> {
    const order = await this.findOne(id);
    await this.salesOrderRepository.remove(order);
  }
}
