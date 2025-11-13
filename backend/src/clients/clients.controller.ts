import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { ChatbotQueryRequest } from '../embeddings/embeddings.service';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get('dashboard')
  getDashboard() {
    return this.clientsService.getDashboard();
  }

  @Post('chatbot')
  processChatbot(@Body() request: ChatbotQueryRequest) {
    return this.clientsService.processChatbotQuery(request);
  }

  @Get('search')
  searchUseCases(
    @Query('query') query?: string,
    @Query('industry') industry?: string,
    @Query('technologies') technologies?: string,
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ) {
    return this.clientsService.searchUseCases({
      query,
      industry,
      technologies: technologies ? technologies.split(',') : undefined,
      limit,
      offset,
    });
  }

  @Get('use-cases/:id')
  getUseCaseDetail(@Param('id') id: string) {
    return this.clientsService.getUseCaseDetail(id);
  }

  @Get('projects')
  getProjects(@Query('clientId') clientId: string) {
    return this.clientsService.getClientProjects(clientId);
  }

  @Post('leads')
  createLead(
    @Query('clientId') clientId: string,
    @Body() data: {
      providerId: string;
      useCaseId?: string;
      message?: string;
      clientNeeds?: string;
      matchScore?: number;
    },
  ) {
    return this.clientsService.createLead(clientId, data);
  }
}
