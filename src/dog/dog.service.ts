import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    getHello(): string {
        return 'WOOF!';
    }

    public introduce(): string {
        return 'I am a BULLDOG';
    }

    public modifyDetail(): string {
        return 'Successfully modified';
    }
}
