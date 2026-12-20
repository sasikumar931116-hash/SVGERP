import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PurchaseService } from './purchase.service';

@ApiTags('Purchase & Supply Chain Process')
@Controller('purchase')
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  @Get('material-requests')
  @ApiOperation({ summary: 'List all Material Requests (MR)' })
  async getMaterialRequests() {
    const data = await this.purchaseService.getMaterialRequests();
    return { success: true, count: data.length, data };
  }

  @Post('material-requests')
  @ApiOperation({ summary: 'Step 1: Raise Material Request (Store, Sales Coord, Service Coord, Service Center)' })
  async createMaterialRequest(@Body() body: any) {
    const data = await this.purchaseService.createMaterialRequest(body);
    return {
      success: true,
      message: 'Material Request raised. Notification task pushed to Purchase User.',
      data,
    };
  }

  @Get('suppliers')
  @ApiOperation({ summary: 'List all Registered Suppliers / Vendors' })
  async getSuppliers() {
    const data = await this.purchaseService.getSuppliers();
    return { success: true, count: data.length, data };
  }

  @Post('suppliers')
  @ApiOperation({ summary: 'Step 4: New Supplier Registration (enforces phone, GSTIN & IFSC rules)' })
  async registerSupplier(@Body() body: any) {
    const data = await this.purchaseService.registerSupplier(body);
    return {
      success: true,
      message: `New Supplier registered with unique code ${data.vendorCode}`,
      data,
    };
  }

  @Get('quotation-analyses')
  @ApiOperation({ summary: 'List all Quotation Analyses' })
  async getQuotationAnalyses() {
    const data = await this.purchaseService.getQuotationAnalyses();
    return { success: true, count: data.length, data };
  }

  @Post('quotation-analyses')
  @ApiOperation({ summary: 'Step 7: Prepare Quotation Analysis Report (Auto-ranks L1, L2, L3)' })
  async createQuotationAnalysis(
    @Body('materialRequestId') materialRequestId: string,
    @Body('quotes') quotes: any[],
  ) {
    const data = await this.purchaseService.createQuotationAnalysis(materialRequestId, quotes);
    return {
      success: true,
      message: 'Quotation Analysis prepared with L1/L2/L3 ranking and submitted to MD for approval.',
      data,
    };
  }

  @Post('quotation-analyses/:id/md-approve')
  @ApiOperation({ summary: 'Step 8 & 9: MD Approval of Quotation Analysis' })
  async approveByMD(
    @Param('id') id: string,
    @Body('mdRemarks') mdRemarks: string,
  ) {
    const data = await this.purchaseService.approveQuotationAnalysisByMD(id, mdRemarks);
    return {
      success: true,
      message: 'Quotation Analysis approved by MD. Purchase User instructed to raise PO.',
      data,
    };
  }

  @Get('orders')
  @ApiOperation({ summary: 'List all Purchase Orders' })
  async getPurchaseOrders() {
    const data = await this.purchaseService.getPurchaseOrders();
    return { success: true, count: data.length, data };
  }

  @Post('orders')
  @ApiOperation({ summary: 'Step 10: Create and Send Purchase Order (PO)' })
  async createPurchaseOrder(@Body() body: any) {
    const data = await this.purchaseService.createPurchaseOrder(body);
    return {
      success: true,
      message: `Purchase Order ${data.poNumber} generated successfully matching official format.`,
      data,
    };
  }

  @Post('orders/:id/request-advance')
  @ApiOperation({ summary: 'Step 12: Request Advance Payment from Accounts User against Proforma Invoice' })
  async requestAdvancePayment(
    @Param('id') id: string,
    @Body('advancePercentage') advancePercentage: number,
  ) {
    const data = await this.purchaseService.requestAdvancePayment(id, advancePercentage);
    return {
      success: true,
      message: `Advance payment request of ₹${data.advanceAmount} dispatched to Accounts User.`,
      data,
    };
  }

  @Post('orders/:id/grn-inward')
  @ApiOperation({ summary: 'Step 13: Inventory User - Material Inward, QC Verification & Create GRN' })
  async recordMaterialInward(
    @Param('id') id: string,
    @Body() body: any,
  ) {
    const data = await this.purchaseService.recordMaterialInward(id, body);
    return {
      success: true,
      message: `Material inward completed with QC acceptance. GRN ${data.grnNumber} generated.`,
      data,
    };
  }
}
