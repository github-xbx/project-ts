import { Controller, Get } from '@nestjs/common';
import { LangchainService } from '../service/langchain.service.js';

@Controller('langchain')
export class LangchainController {

    constructor(private langchainService: LangchainService) {}

    @Get("/hello")
    hello(): string {
        return "Hello, Langchain!";
    }

}
