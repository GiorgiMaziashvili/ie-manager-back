import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotionConnection } from './entities/notion-connection.entity';

@Injectable()
export class NotionService {
  constructor(
    @InjectRepository(NotionConnection)
    private readonly repo: Repository<NotionConnection>,
  ) {}

  getAuthorizeUrl(userId: string) {
    const params = new URLSearchParams({
      client_id: process.env.NOTION_CLIENT_ID!,
      response_type: 'code',
      owner: 'user',
      redirect_uri: process.env.NOTION_REDIRECT_URI!,
      state: userId,
    });

    return `https://api.notion.com/v1/oauth/authorize?${params.toString()}`;
  }

  async handleCallback(code: string, userId: string) {
    const res = await axios.post(
      'https://api.notion.com/v1/oauth/token',
      {
        grant_type: 'authorization_code',
        code,
        redirect_uri: process.env.NOTION_REDIRECT_URI!,
      },
      {
        auth: {
          username: process.env.NOTION_CLIENT_ID!,
          password: process.env.NOTION_CLIENT_SECRET!,
        },
        headers: { 'Content-Type': 'application/json' },
      },
    );

    const {
      access_token,
      workspace_id,
      workspace_name,
      bot_id,
    } = res.data;

    await this.repo.upsert(
      {
        userId,
        accessToken: access_token,
        workspaceId: workspace_id,
        workspaceName: workspace_name,
        botId: bot_id,
      },
      ['userId'],
    );
  }

  async status(userId: string) {
    const row = await this.repo.findOne({ where: { userId } });
    return {
      connected: !!row,
      workspaceName: row?.workspaceName ?? null,
    };
  }
}
