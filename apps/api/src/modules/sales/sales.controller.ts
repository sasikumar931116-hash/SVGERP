import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SalesService } from './sales.service';

@ApiTags('Sales & Quotations')
@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Get('quotations')
  @ApiOperation({ summary: 'List all quotations' })
  async getQuotations() {
    const data = await this.salesService.getQuotations();
    return { success: true, count: data.length, data };
  }

  @Get('quotations/:id')
  @ApiOperation({ summary: 'Get quotation details by ID' })
  async getQuotation(@Param('id') id: string) {
    const data = await this.salesService.getQuotationById(id);
    return { success: true, data };
  }

  @Post('quotations')
  @ApiOperation({ summary: 'Create new quotation matching Electcare standard layout' })
  async createQuotation(@Body() body: any) {
    const data = await this.salesService.createQuotation(body);
    return {
      success: true,
      message: 'Quotation created successfully in DRAFT mode',
      data,
    };
  }

  @Post('quotations/:id/submit')
  @ApiOperation({
    summary: 'Submit quotation for Manager Review & Approval (Service Mgr or Sales Mgr)',
  })
  async submitForApproval(@Param('id') id: string) {
    const data = await this.salesService.submitForApproval(id);
    return {
      success: true,
      message: 'Quotation submitted for Manager review. Task dispatched to Manager dashboard.',
      data,
    };
  }

  @Post('quotations/:id/approve')
  @ApiOperation({ summary: 'Manager: Review & Approve Quotation' })
  async approveQuotation(
    @Param('id') id: string,
    @Body('approverName') approverName: string,
  ) {
    const data = await this.salesService.approveQuotation(id, approverName || 'Karthikeyan M (Service Manager)');
    return {
      success: true,
      message: 'Quotation approved. Task pushed to Sales User to dispatch to client.',
      data,
    };
  }

  @Post('quotations/:id/client-approve')
  @ApiOperation({ summary: 'Client approves quotation (triggers Finance Verification check)' })
  async markClientApproved(@Param('id') id: string) {
    const data = await this.salesService.markClientApproved(id);
    return {
      success: true,
      message: 'Client approval recorded. Finance user notified for company details verification.',
      data,
    };
  }

  @Post('quotations/:id/internal-work-order')
  @ApiOperation({
    summary: 'Create Internal Work Order (Select Tax Invoice or Proforma Invoice Path)',
  })
  async createInternalWorkOrder(
    @Param('id') quotationId: string,
    @Body()
    body: {
      invoiceFlow: 'TAX_INVOICE' | 'PROFORMA_INVOICE';
      notes?: string;
      expectedDate?: string;
    },
  ) {
    const data = await this.salesService.createInternalWorkOrder(quotationId, body);
    return {
      success: true,
      message: `Internal Work Order created with ${body.invoiceFlow} flow and routed to Service Coordinator.`,
      data,
    };
  }
}
