import { Module } from '@nestjs/common';
import { UyumsoftService } from './uyumsoft.service';

@Module({
  providers: [UyumsoftService]
})
export class UyumsoftModule {}
