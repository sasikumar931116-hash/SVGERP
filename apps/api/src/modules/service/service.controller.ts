import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ServiceService } from './service.service';
import { InvoiceType } from '@electcare/shared-types';

@Controller('service')
export class ServiceController {
  constructor(private readonly serviceService: ServiceService) {}

  @Get('overview')
  async getOverview() {
    const data = await this.serviceService.getServiceOverview();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('tickets/:id')
  async getTicketById(@Param('id') id: string) {
    const data = await this.serviceService.getTicketById(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/request-visit')
  @HttpCode(HttpStatus.OK)
  async requestVisitAllocation(@Param('id') id: string, @Body() body: { notes?: string }) {
    const data = await this.serviceService.requestVisitAllocation(id, body?.notes);
    return {
      success: true,
      message: 'Maintenance visit allocation requested from Service Manager',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/allocate-engineer')
  @HttpCode(HttpStatus.OK)
  async allocateEngineer(
    @Param('id') id: string,
    @Body() body: { engineerId: string; engineerName: string; plannedDate: string; remarks?: string },
  ) {
    const data = await this.serviceService.allocateEngineer(id, body);
    return {
      success: true,
      message: 'Maintenance User allocated for site visit',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/log-travel')
  @HttpCode(HttpStatus.OK)
  async logSiteTravel(
    @Param('id') id: string,
    @Body() body: { startLocation?: string; startDate?: string; startTime?: string; reachedDate?: string; reachedTime?: string },
  ) {
    const data = await this.serviceService.logSiteTravel(id, body);
    return {
      success: true,
      message: 'Engineer travel updated',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/submit-report')
  @HttpCode(HttpStatus.CREATED)
  async submitServiceReport(@Param('id') id: string, @Body() body: any) {
    const data = await this.serviceService.submitServiceReport(id, body);
    return {
      success: true,
      message: 'Site Service Report submitted for Service Manager review',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('reports/:id/approve')
  @HttpCode(HttpStatus.OK)
  async approveServiceReport(@Param('id') id: string, @Body() body: { approverName: string }) {
    const data = await this.serviceService.approveServiceReport(id, body?.approverName);
    return {
      success: true,
      message: 'Site Service Report approved and signed off',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/request-tax-invoice')
  @HttpCode(HttpStatus.OK)
  async requestTaxInvoice(@Param('id') id: string, @Body() body: { notes?: string }) {
    const data = await this.serviceService.requestTaxInvoice(id, body?.notes);
    return {
      success: true,
      message: 'Tax Invoice preparation requested from Accounts User',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/request-proforma-invoice')
  @HttpCode(HttpStatus.OK)
  async requestProformaInvoice(@Param('id') id: string, @Body() body: { notes?: string }) {
    const data = await this.serviceService.requestProformaInvoice(id, body?.notes);
    return {
      success: true,
      message: 'Proforma Invoice preparation requested from Accounts User',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/create-invoice')
  @HttpCode(HttpStatus.CREATED)
  async createInvoice(
    @Param('id') id: string,
    @Body()
    body: {
      invoiceType: InvoiceType;
      items?: any[];
      buyersOrderNo?: string;
      buyersOrderDate?: string;
      modeOfPayment?: string;
      consigneeAddress?: string;
      consigneeGstin?: string;
    },
  ) {
    const data = await this.serviceService.createInvoice(id, body);
    return {
      success: true,
      message: `${body.invoiceType === InvoiceType.PROFORMA_INVOICE ? 'Proforma' : 'Tax'} Invoice issued successfully`,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('invoices/:id/record-payment')
  @HttpCode(HttpStatus.OK)
  async recordClientPayment(
    @Param('id') id: string,
    @Body()
    body: {
      amountPaid: number;
      paymentMode: string;
      transactionRef: string;
      paymentDate?: string;
    },
  ) {
    const data = await this.serviceService.recordClientPayment(id, body);
    return {
      success: true,
      message: 'Client payment successfully recorded',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/send-documents')
  @HttpCode(HttpStatus.OK)
  async sendDocumentsToClient(
    @Param('id') id: string,
    @Body() body: { clientEmail: string; message?: string },
  ) {
    const data = await this.serviceService.sendDocumentsToClient(id, body);
    return {
      success: true,
      message: 'Site Service Report & Invoice dispatched to client',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('reports/:id')
  async getReportById(@Param('id') id: string) {
    const data = await this.serviceService.getReportById(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('invoices/:id')
  async getInvoiceById(@Param('id') id: string) {
    const data = await this.serviceService.getInvoiceById(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('invoices')
  async getInvoices() {
    const data = await this.serviceService.getInvoices();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  // -------------------------------------------------------------
  // SOP ENDPOINTS: TRAVEL & ACCOMMODATION
  // -------------------------------------------------------------

  @Get('travel-requests')
  async getTravelRequests() {
    const data = await this.serviceService.getTravelBookingRequests();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('travel-requests')
  @HttpCode(HttpStatus.CREATED)
  async createTravelRequest(@Body() body: any) {
    const data = await this.serviceService.createTravelBookingRequest(body);
    return {
      success: true,
      message: 'Travel and accommodation booking request raised to HR & Admin desk',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('travel-requests/:id/status')
  @HttpCode(HttpStatus.OK)
  async updateTravelRequestStatus(
    @Param('id') id: string,
    @Body() body: { status: any; bookedBy: string; hotelDetails?: string; ticketAttachments?: string[] },
  ) {
    const data = await this.serviceService.updateTravelBookingStatus(id, body.status, body);
    return {
      success: true,
      message: 'Travel booking status updated',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  // -------------------------------------------------------------
  // SOP ENDPOINTS: SITE SAFETY CHECK & ARRIVAL PROTOCOL
  // -------------------------------------------------------------

  @Get('tickets/:id/safety-arrival')
  async getSiteSafetyAndArrival(@Param('id') id: string) {
    const data = await this.serviceService.getSiteSafetyAndArrival(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('tickets/:id/safety-arrival')
  @HttpCode(HttpStatus.OK)
  async recordSiteSafetyAndArrival(
    @Param('id') id: string,
    @Body() body: { safetyCheck: any; arrivalProtocol: any },
  ) {
    const data = await this.serviceService.recordSiteSafetyAndArrival(id, body);
    return {
      success: true,
      message: 'Site safety verification and 7-step arrival protocol recorded',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  // -------------------------------------------------------------
  // SOP ENDPOINTS: DAILY EXPENSES & DAILY ALLOWANCE (DA) CLAIMS
  // -------------------------------------------------------------

  @Get('expenses')
  async getExpenseClaims() {
    const data = await this.serviceService.getExpenseClaims();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('expenses')
  @HttpCode(HttpStatus.CREATED)
  async submitExpenseClaim(@Body() body: any) {
    const data = await this.serviceService.submitExpenseClaim(body);
    return {
      success: true,
      message: 'Daily expense & DA claim submitted for Service Coordinator review',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('expenses/:id/approve-coordinator')
  @HttpCode(HttpStatus.OK)
  async approveExpenseByCoordinator(
    @Param('id') id: string,
    @Body() body: { approvedBy: string; remarks?: string },
  ) {
    const data = await this.serviceService.approveExpenseByCoordinator(id, body.approvedBy, body.remarks);
    return {
      success: true,
      message: 'Expense claim verified and approved by Service Coordinator; forwarded to MD',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('expenses/:id/approve-md')
  @HttpCode(HttpStatus.OK)
  async approveExpenseByMd(
    @Param('id') id: string,
    @Body() body: { approvedBy: string; remarks?: string },
  ) {
    const data = await this.serviceService.approveExpenseByMd(id, body.approvedBy, body.remarks);
    return {
      success: true,
      message: 'Expense claim sanctioned by MD; forwarded to Finance for month-end release',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('expenses/:id/release-finance')
  @HttpCode(HttpStatus.OK)
  async releaseExpenseByFinance(
    @Param('id') id: string,
    @Body() body: { releasedBy: string; paymentRef: string },
  ) {
    const data = await this.serviceService.releaseExpenseByFinance(id, body.releasedBy, body.paymentRef);
    return {
      success: true,
      message: 'Expense claim funds released to engineer bank account by Finance team',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('tickets/:id/budget')
  async getBudgetLimit(@Param('id') id: string) {
    const data = await this.serviceService.getBudgetLimit(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }
}
