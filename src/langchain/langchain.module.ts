import { Module } from '@nestjs/common';
import { LangchainController } from './controller/langchain.controller.js';
import { LangchainService } from './service/langchain.service.js';

@Module({
  controllers: [LangchainController],
  providers: [LangchainService]
})
export class LangchainModule {}
