import { Module } from '@nestjs/common';
import { BotiquinModule } from './modules/botiquin/botiquin.module';

@Module({
  imports: [BotiquinModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
