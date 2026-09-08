import { Module } from '@nestjs/common';
import { LangchainModule } from './langchain/langchain.module.js';

@Module({
  imports: [LangchainModule],
  controllers: [],
  providers: [],
})
export class AppModule {}