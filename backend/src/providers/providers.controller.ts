import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ProvidersService, CreateUseCaseDto, UpdateUseCaseDto } from './providers.service';
import { LeadStatus } from '../entities/lead.entity';

@Controller('providers')
export class ProvidersController {
  constructor(private readonly providersService: ProvidersService) {}

  @Get('dashboard')
  getDashboard(@Query('providerId') providerId: string) {
    return this.providersService.getDashboardSummary(providerId);
  }

  @Get('profile')
  getProfile(@Query('providerId') providerId: string) {
    return this.providersService.getProfile(providerId);
  }

  @Patch('profile')
  updateProfile(
    @Query('providerId') providerId: string,
    @Body() updateData: Partial<any>,
  ) {
    return this.providersService.updateProfile(providerId, updateData);
  }

  @Get('use-cases')
  listUseCases(@Query('providerId') providerId: string) {
    return this.providersService.getUseCases(providerId);
  }

  @Post('use-cases')
  createUseCase(
    @Query('providerId') providerId: string,
    @Body() payload: CreateUseCaseDto,
  ) {
    return this.providersService.createUseCase(providerId, payload);
  }

  @Patch('use-cases/:id')
  updateUseCase(
    @Query('providerId') providerId: string,
    @Param('id') id: string,
    @Body() payload: UpdateUseCaseDto,
  ) {
    return this.providersService.updateUseCase(providerId, id, payload);
  }

  @Get('leads')
  getLeads(@Query('providerId') providerId: string) {
    return this.providersService.getLeads(providerId);
  }

  @Patch('leads/:id/status')
  updateLeadStatus(
    @Query('providerId') providerId: string,
    @Param('id') leadId: string,
    @Body('status') status: LeadStatus,
  ) {
    return this.providersService.updateLeadStatus(providerId, leadId, status);
  }

  @Get('subscription')
  getSubscription(@Query('providerId') providerId: string) {
    return this.providersService.getSubscription(providerId);
  }
}
