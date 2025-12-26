import { Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import express from 'express';
import { AuthGuard } from '../auth/auth.guard';
import { UserId } from '../auth/user-id.decorator';
import { NotionService } from './notion.service';

@Controller('notion')
export class NotionController {
  constructor(private readonly notion: NotionService) {}

  @UseGuards(AuthGuard)
  @Get('connect')
  connect(@UserId() userId: string, @Res() res: express.Response) {
    return res.redirect(this.notion.getAuthorizeUrl(userId));
  }

  @Get('callback')
  async callback(
    @Query('code') code: string,
    @Query('state') state: string,
    @Res() res: express.Response,
  ) {
    await this.notion.handleCallback(code, state);
    return res.send('Notion connected. You can close this tab.');
  }

  @UseGuards(AuthGuard)
  @Get('status')
  status(@UserId() userId: string) {
    return this.notion.status(userId);
  }
}
