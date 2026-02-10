import { Test, TestingModule } from '@nestjs/testing';
import { KaracsonyiajandekokController } from './karacsonyiajandekok.controller';
import { KaracsonyiajandekokService } from './karacsonyiajandekok.service';

describe('KaracsonyiajandekokController', () => {
  let controller: KaracsonyiajandekokController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KaracsonyiajandekokController],
      providers: [KaracsonyiajandekokService],
    }).compile();

    controller = module.get<KaracsonyiajandekokController>(KaracsonyiajandekokController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
