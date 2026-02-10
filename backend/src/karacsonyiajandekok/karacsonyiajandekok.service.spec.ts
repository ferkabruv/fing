import { Test, TestingModule } from '@nestjs/testing';
import { KaracsonyiajandekokService } from './karacsonyiajandekok.service';

describe('KaracsonyiajandekokService', () => {
  let service: KaracsonyiajandekokService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [KaracsonyiajandekokService],
    }).compile();

    service = module.get<KaracsonyiajandekokService>(KaracsonyiajandekokService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
