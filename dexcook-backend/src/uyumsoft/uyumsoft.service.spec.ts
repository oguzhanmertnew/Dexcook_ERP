import { Test, TestingModule } from '@nestjs/testing';
import { UyumsoftService } from './uyumsoft.service';

describe('UyumsoftService', () => {
  let service: UyumsoftService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UyumsoftService],
    }).compile();

    service = module.get<UyumsoftService>(UyumsoftService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
