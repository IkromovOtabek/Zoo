import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  public getDetail(detail: string): string {
    return `Detail: ${detail}`;
  }
}
