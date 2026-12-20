import { Module } from '@nestjs/common';
import { TasksModule } from './modules/tasks/tasks.module';
import { AuthModule } from './modules/auth/auth.module';
import { CrmModule } from './modules/crm/crm.module';
import { SalesModule } from './modules/sales/sales.module';
import { PurchaseModule } from './modules/purchase/purchase.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { ManufacturingModule } from './modules/manufacturing/manufacturing.module';
import { ServiceModule } from './modules/service/service.module';
import { AccountsModule } from './modules/accounts/accounts.module';
import { PrintEngineModule } from './modules/print-engine/print-engine.module';

@Module({
  imports: [
    AuthModule,
    TasksModule, // Universal Dashboard To-Do List Engine
    CrmModule,   // Leads & Technical RFQs
    SalesModule, // 8-Stage Estimation & Quotations
    PurchaseModule, // PR, PO, GRN
    InventoryModule, // 10-Field Item Master, Warehouses & Stock Ledgers
    ManufacturingModule, // Work Orders, Job Cards & Routine Test Certs
    ServiceModule, // Field Service Tickets, Reports & AMC
    AccountsModule, // Tally-style Accounting, Vouchers, P&L, Balance Sheet & GST
    PrintEngineModule, // Pixel-perfect PDF generation
  ],
})
export class AppModule {}
