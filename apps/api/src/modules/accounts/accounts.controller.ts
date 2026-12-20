import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { VoucherType } from '@electcare/shared-types';

@Controller('accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get('ledgers')
  async getLedgers() {
    const data = await this.accountsService.getLedgers();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ledgers/:id')
  async getLedgerVouchers(@Param('id') id: string) {
    const data = await this.accountsService.getLedgerVouchers(id);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('vouchers')
  async getVouchers() {
    const data = await this.accountsService.getVouchers();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Post('vouchers')
  @HttpCode(HttpStatus.CREATED)
  async createVoucher(
    @Body()
    body: {
      voucherType: VoucherType;
      voucherDate?: string;
      referenceNo?: string;
      narration: string;
      lines: Array<{
        ledgerId: string;
        type: 'DR' | 'CR';
        amount: number;
        particulars?: string;
      }>;
    },
  ) {
    const data = await this.accountsService.createVoucher(body);
    return {
      success: true,
      message: 'Voucher posted successfully into general ledger',
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('day-book')
  async getDayBook(@Query('date') date?: string) {
    const data = await this.accountsService.getDayBook(date);
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('trial-balance')
  async getTrialBalance() {
    const data = await this.accountsService.getTrialBalance();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('profit-loss')
  async getProfitLossStatement() {
    const data = await this.accountsService.getProfitLossStatement();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('balance-sheet')
  async getBalanceSheet() {
    const data = await this.accountsService.getBalanceSheet();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('gst-summary')
  async getGstTaxSummary() {
    const data = await this.accountsService.getGstTaxSummary();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('outstandings')
  async getOutstandingAging() {
    const data = await this.accountsService.getOutstandingAging();
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  }
}
