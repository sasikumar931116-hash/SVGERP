import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { InventoryService } from './inventory.service';

@ApiTags('Inventory, Warehousing & Material Allocation')
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get('requirements')
  @ApiOperation({ summary: 'List incoming Material Requirements from Sales Orders & IWOs' })
  async getRequirements() {
    const data = await this.inventoryService.getMaterialRequirements();
    return { success: true, count: data.length, data };
  }

  @Post('requirements/:id/allocate')
  @ApiOperation({ summary: 'Workflow Step: Stock Available -> Allocate/Prepare Material & Update Sales Coordinator' })
  async allocateMaterial(@Param('id') id: string) {
    const data = await this.inventoryService.allocateMaterial(id);
    return {
      success: true,
      message: 'Materials allocated from stock. Sales Coordinator notified for dispatch preparation.',
      data,
    };
  }

  @Post('requirements/:id/purchase-request')
  @ApiOperation({ summary: 'Workflow Step: Stock Not Available -> Auto-Create Material Purchase Request' })
  async createPurchaseRequest(@Param('id') id: string) {
    const data = await this.inventoryService.createMaterialPurchaseRequest(id);
    return {
      success: true,
      message: 'Missing items converted into Material Purchase Request and dispatched to Purchase User.',
      data,
    };
  }

  @Get('stock')
  @ApiOperation({ summary: 'Get live warehouse stocks with Low-Stock Reorder indicators' })
  async getStockOverview() {
    const data = await this.inventoryService.getStockOverview();
    return { success: true, count: data.length, data };
  }

  @Post('grn-inward')
  @ApiOperation({ summary: 'Workflow Step: Material Inward / GRN Entry -> Update Stock & Update Sales Coordinator' })
  async recordGrnEntry(@Body() body: any) {
    const data = await this.inventoryService.recordGrnEntry(body);
    return data;
  }

  @Get('items')
  @ApiOperation({ summary: '10-Field Component Master Catalog' })
  async getItems() {
    const data = await this.inventoryService.getItems();
    return { success: true, count: data.length, data };
  }

  @Get('ledger')
  @ApiOperation({ summary: 'Double-entry Stock Movements Ledger' })
  async getStockLedger() {
    const data = await this.inventoryService.getStockLedger();
    return { success: true, count: data.length, data };
  }
}
