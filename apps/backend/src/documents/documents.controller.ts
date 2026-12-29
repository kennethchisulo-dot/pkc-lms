import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { DocumentsService } from './documents.service';

@Controller('documents')
@UseGuards(JwtAuthGuard)
export class DocumentsController {
  constructor(private documentsService: DocumentsService) {}

  @Post(':caseId/upload')
  async uploadDocument(
    @Param('caseId') caseId: string,
    @Body() documentData: any,
    @Request() req: any,
  ) {
    const document = await this.documentsService.createDocument(
      caseId,
      documentData,
      req.user.id,
    );
    return { success: true, data: document };
  }

  @Get('case/:caseId')
  async getDocumentsByCase(@Param('caseId') caseId: string) {
    const documents = await this.documentsService.findDocumentsByCase(caseId);
    return { success: true, data: documents };
  }

  @Get(':documentId')
  async getDocument(@Param('documentId') documentId: string) {
    const document = await this.documentsService.findDocumentById(documentId);
    return { success: true, data: document };
  }

  @Get('stats/overview')
  async getStats() {
    const stats = await this.documentsService.getDocumentStats();
    return { success: true, data: stats };
  }

  @Get('search/:term')
  async searchDocuments(@Param('term') searchTerm: string) {
    const documents = await this.documentsService.searchDocuments(searchTerm);
    return { success: true, data: documents };
  }

  @Delete(':documentId')
  async deleteDocument(@Param('documentId') documentId: string) {
    await this.documentsService.deleteDocument(documentId);
    return { success: true, message: 'Document deleted successfully' };
  }
}
