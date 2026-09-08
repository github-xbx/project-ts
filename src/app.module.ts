import { Module } from '@nestjs/common';
import { LangchainModule } from './langchain/langchain.module.js';
import { Config } from './config.js';

@Module({
  imports: [LangchainModule, Config],
  controllers: [],
  providers: [],
})
export class AppModule {}