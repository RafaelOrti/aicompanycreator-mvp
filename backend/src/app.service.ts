import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      name: 'AI Company Creator API',
      version: '0.1.0',
      endpoints: [
        '/auth/login',
        '/auth/register',
        '/providers/dashboard',
        '/clients/dashboard',
        '/admin/dashboard'
      ]
    };
  }
}
