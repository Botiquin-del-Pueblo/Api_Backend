import { Module } from '@nestjs/common';
import { BotiquinController } from './controllers/botiquin.controller';

@Module({
  controllers: [BotiquinController],
})
export class BotiquinModule {}
