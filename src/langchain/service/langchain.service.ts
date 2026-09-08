import { Injectable } from '@nestjs/common';

@Injectable()
export class LangchainService {


    public chat(message: string): string {

        return `You said: ${message}`;
    }


    public chatStream(message: string): any {

    }

}
