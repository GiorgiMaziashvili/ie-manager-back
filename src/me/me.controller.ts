import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { UserId } from '../auth/user-id.decorator';

@Controller('me')
export class MeController {
    @UseGuards(AuthGuard)
    @Get()
    me(@UserId() userId: string) {
        return { userId };
    }
}
