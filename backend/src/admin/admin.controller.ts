import { Controller, Get } from '@nestjs/common';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  getDashboard() {
    return this.adminService.getDashboard();
  }

  @Get('users')
  getUsers() {
    return this.adminService.getUsers();
  }

  @Get('transactions')
  getTransactions() {
    return this.adminService.getTransactions();
  }

  @Get('settings/chatbot')
  getChatbotSettings() {
    return this.adminService.getChatbotSettings();
  }

  @Get('settings/notifications')
  getNotificationSettings() {
    return this.adminService.getNotificationSettings();
  }
}
