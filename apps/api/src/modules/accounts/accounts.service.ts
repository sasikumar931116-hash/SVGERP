import { Injectable, BadRequestException, NotFoundException, Logger } from '@nestjs/common';
import {
  VoucherType,
  AccountGroup,
  LedgerAccountDto,
  VoucherDto,
  TrialBalanceItemDto,
  ProfitLossStatementDto,
  BalanceSheetDto,
  GstTaxSummaryDto,
  Role,
  TaskPriority,
  TaskSourceType,
} from '@electcare/shared-types';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class AccountsService {
  private readonly logger = new Logger(AccountsService.name);

  // In-memory data structures
  private ledgers: Map<string, LedgerAccountDto> = new Map();
  private vouchers: Map<string, VoucherDto> = new Map();

  constructor(private readonly tasksService: TasksService) {
    this.seedTallyLedgersAndVouchers();
  }

  private seedTallyLedgersAndVouchers() {
    // 1. Chart of Accounts (Tally Standard Groups)
    const initialLedgers: LedgerAccountDto[] = [
      // Bank & Cash
      {
        id: 'led-bank-01',
        code: '1010',
        name: 'Indian Bank (A/C: 6662833298)',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Bank Accounts',
        openingBalance: 450000.0,
        currentBalance: 785602.0,
        balanceType: 'DR',
      },
      {
        id: 'led-cash-01',
        code: '1020',
        name: 'Petty Cash A/c (Barur Works)',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Cash-in-hand',
        openingBalance: 35000.0,
        currentBalance: 28400.0,
        balanceType: 'DR',
      },

      // Sundry Debtors (Receivables)
      {
        id: 'led-deb-01',
        code: '1030',
        name: 'Davangere Sugar Company Limited',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Sundry Debtors',
        openingBalance: 0.0,
        currentBalance: 85000.0,
        balanceType: 'DR',
      },
      {
        id: 'led-deb-02',
        code: '1031',
        name: 'Ishaa Solution Industries',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Sundry Debtors',
        openingBalance: 0.0,
        currentBalance: 0.0,
        balanceType: 'DR',
      },
      {
        id: 'led-deb-03',
        code: '1032',
        name: 'Apex Steels & Power Ltd',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Sundry Debtors',
        openingBalance: 120000.0,
        currentBalance: 120000.0,
        balanceType: 'DR',
      },

      // Stock & Inventory
      {
        id: 'led-stock-01',
        code: '1040',
        name: 'Stock-in-hand (Raw Materials & Switchgear)',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Inventory Stock',
        openingBalance: 980000.0,
        currentBalance: 1498500.0,
        balanceType: 'DR',
      },

      // Fixed Assets
      {
        id: 'led-fa-01',
        code: '1050',
        name: 'Plant Machinery & Sheet Metal Fabrication Tools',
        group: AccountGroup.FIXED_ASSETS,
        subGroup: 'Fixed Assets',
        openingBalance: 650000.0,
        currentBalance: 637500.0,
        balanceType: 'DR',
      },

      // Capital & Equity
      {
        id: 'led-cap-01',
        code: '2010',
        name: 'Venugopal S - Capital Account',
        group: AccountGroup.CAPITAL_ACCOUNT,
        subGroup: 'Share Capital',
        openingBalance: 1500000.0,
        currentBalance: 1500000.0,
        balanceType: 'CR',
      },
      {
        id: 'led-res-01',
        code: '2020',
        name: 'Retained Earnings & Reserves',
        group: AccountGroup.CAPITAL_ACCOUNT,
        subGroup: 'Reserves & Surplus',
        openingBalance: 320000.0,
        currentBalance: 320000.0,
        balanceType: 'CR',
      },

      // Sundry Creditors (Payables)
      {
        id: 'led-cred-01',
        code: '2030',
        name: 'Schneider Electric India Private Limited',
        group: AccountGroup.CURRENT_LIABILITIES,
        subGroup: 'Sundry Creditors',
        openingBalance: 0.0,
        currentBalance: 428281.0,
        balanceType: 'CR',
      },
      {
        id: 'led-cred-02',
        code: '2031',
        name: 'L&T Switchgear Division',
        group: AccountGroup.CURRENT_LIABILITIES,
        subGroup: 'Sundry Creditors',
        openingBalance: 95000.0,
        currentBalance: 95000.0,
        balanceType: 'CR',
      },

      // Duties & Taxes (GST Output Liabilities & Input ITC)
      {
        id: 'led-tax-cgst-out',
        code: '2040',
        name: 'Output CGST @ 9%',
        group: AccountGroup.CURRENT_LIABILITIES,
        subGroup: 'Duties & Taxes',
        openingBalance: 0.0,
        currentBalance: 6834.05,
        balanceType: 'CR',
      },
      {
        id: 'led-tax-sgst-out',
        code: '2041',
        name: 'Output SGST @ 9%',
        group: AccountGroup.CURRENT_LIABILITIES,
        subGroup: 'Duties & Taxes',
        openingBalance: 0.0,
        currentBalance: 6834.05,
        balanceType: 'CR',
      },
      {
        id: 'led-tax-igst-out',
        code: '2042',
        name: 'Output IGST @ 18%',
        group: AccountGroup.CURRENT_LIABILITIES,
        subGroup: 'Duties & Taxes',
        openingBalance: 0.0,
        currentBalance: 0.0,
        balanceType: 'CR',
      },
      {
        id: 'led-tax-cgst-in',
        code: '1060',
        name: 'Input Tax Credit (ITC) - CGST 9%',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Duties & Taxes (ITC)',
        openingBalance: 0.0,
        currentBalance: 12500.0,
        balanceType: 'DR',
      },
      {
        id: 'led-tax-sgst-in',
        code: '1061',
        name: 'Input Tax Credit (ITC) - SGST 9%',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Duties & Taxes (ITC)',
        openingBalance: 0.0,
        currentBalance: 12500.0,
        balanceType: 'DR',
      },
      {
        id: 'led-tax-igst-in',
        code: '1062',
        name: 'Input Tax Credit (ITC) - IGST 18%',
        group: AccountGroup.CURRENT_ASSETS,
        subGroup: 'Duties & Taxes (ITC)',
        openingBalance: 0.0,
        currentBalance: 93330.0,
        balanceType: 'DR',
      },

      // Direct Incomes (Sales)
      {
        id: 'led-inc-sales',
        code: '3010',
        name: 'Sales - Electrical Control Panels (PCC / MCC / VFD)',
        group: AccountGroup.DIRECT_INCOMES,
        subGroup: 'Sales Accounts',
        openingBalance: 0.0,
        currentBalance: 420000.0,
        balanceType: 'CR',
      },
      {
        id: 'led-inc-service',
        code: '3020',
        name: 'Service, Maintenance & AMC Consultation Income',
        group: AccountGroup.DIRECT_INCOMES,
        subGroup: 'Service Revenue',
        openingBalance: 0.0,
        currentBalance: 75433.9,
        balanceType: 'CR',
      },

      // Direct Expenses (Purchases & Consumables)
      {
        id: 'led-exp-pur',
        code: '4010',
        name: 'Raw Material Purchases (Switchgear, Busbar, Wire)',
        group: AccountGroup.DIRECT_EXPENSES,
        subGroup: 'Purchase Accounts',
        openingBalance: 0.0,
        currentBalance: 518500.0,
        balanceType: 'DR',
      },
      {
        id: 'led-exp-freight',
        code: '4020',
        name: 'Freight & Transportation Inward',
        group: AccountGroup.DIRECT_EXPENSES,
        subGroup: 'Direct Expenses',
        openingBalance: 0.0,
        currentBalance: 14500.0,
        balanceType: 'DR',
      },

      // Indirect Expenses (Overheads)
      {
        id: 'led-exp-rent',
        code: '5010',
        name: 'Factory & Office Rent (Barur / Hosur Works)',
        group: AccountGroup.INDIRECT_EXPENSES,
        subGroup: 'Administrative Expenses',
        openingBalance: 0.0,
        currentBalance: 60000.0,
        balanceType: 'DR',
      },
      {
        id: 'led-exp-sal',
        code: '5020',
        name: 'Engineering & Field Staff Salaries',
        group: AccountGroup.INDIRECT_EXPENSES,
        subGroup: 'Personnel Expenses',
        openingBalance: 0.0,
        currentBalance: 185000.0,
        balanceType: 'DR',
      },
      {
        id: 'led-exp-travel',
        code: '5030',
        name: 'Site Travel, Boarding & Conveyance',
        group: AccountGroup.INDIRECT_EXPENSES,
        subGroup: 'Travel Expenses',
        openingBalance: 0.0,
        currentBalance: 24500.0,
        balanceType: 'DR',
      },
    ];

    initialLedgers.forEach((l) => this.ledgers.set(l.id, l));

    // 2. Pre-seed Tally Double-Entry Vouchers (F4 - F9)
    const initialVouchers: VoucherDto[] = [
      // F8: Sales Voucher for Davangere Sugar Company Limited (Service Report Tax Invoice)
      {
        id: 'vch-001',
        voucherNumber: 'SL/26-27/0042',
        voucherType: VoucherType.SALES,
        voucherDate: '2026-05-30',
        referenceNo: 'INV: FQSL2526-01',
        narration: 'Being on-site service & parameter tuning charged to Davangere Sugar as per SSR #SSR/2026/001',
        totalAmount: 85000.0,
        lines: [
          {
            ledgerId: 'led-deb-01',
            ledgerName: 'Davangere Sugar Company Limited',
            type: 'DR',
            amount: 85000.0,
            particulars: 'Sundry Debtors',
          },
          {
            ledgerId: 'led-inc-service',
            ledgerName: 'Service, Maintenance & AMC Consultation Income',
            type: 'CR',
            amount: 72033.9,
            particulars: 'Service Revenue',
          },
          {
            ledgerId: 'led-tax-cgst-out',
            ledgerName: 'Output CGST @ 9%',
            type: 'CR',
            amount: 6483.05,
            particulars: 'CGST 9%',
          },
          {
            ledgerId: 'led-tax-sgst-out',
            ledgerName: 'Output SGST @ 9%',
            type: 'CR',
            amount: 6483.05,
            particulars: 'SGST 9%',
          },
        ],
        linkedInvoiceId: 'inv-001',
        createdAt: '2026-05-30T10:30:00.000Z',
      },

      // F8: Sales Voucher for Ishaa Solution Industries (VFD Supply)
      {
        id: 'vch-002',
        voucherNumber: 'SL/26-27/0045',
        voucherType: VoucherType.SALES,
        voucherDate: '2026-06-21',
        referenceNo: 'INV: FQSL2526-02',
        narration: 'Being ABB ACS560 VFD drive supplied to Ishaa Solution Industries against PO: IPI/25-26/019',
        totalAmount: 4602.0,
        lines: [
          {
            ledgerId: 'led-deb-02',
            ledgerName: 'Ishaa Solution Industries',
            type: 'DR',
            amount: 4602.0,
            particulars: 'Sundry Debtors',
          },
          {
            ledgerId: 'led-inc-sales',
            ledgerName: 'Sales - Electrical Control Panels (PCC / MCC / VFD)',
            type: 'CR',
            amount: 3900.0,
            particulars: 'Sales & Freight',
          },
          {
            ledgerId: 'led-tax-cgst-out',
            ledgerName: 'Output CGST @ 9%',
            type: 'CR',
            amount: 351.0,
            particulars: 'CGST 9%',
          },
          {
            ledgerId: 'led-tax-sgst-out',
            ledgerName: 'Output SGST @ 9%',
            type: 'CR',
            amount: 351.0,
            particulars: 'SGST 9%',
          },
        ],
        createdAt: '2026-06-21T11:00:00.000Z',
      },

      // F6: Receipt Voucher from Ishaa Solution (Advance cleared into Indian Bank)
      {
        id: 'vch-003',
        voucherNumber: 'RCT/26-27/0018',
        voucherType: VoucherType.RECEIPT,
        voucherDate: '2026-06-25',
        referenceNo: 'UTR: INDB2026062588921',
        narration: 'Being advance payment received in full from Ishaa Solution Industries against Proforma Invoice FQPI2526-01',
        totalAmount: 4602.0,
        lines: [
          {
            ledgerId: 'led-bank-01',
            ledgerName: 'Indian Bank (A/C: 6662833298)',
            type: 'DR',
            amount: 4602.0,
            particulars: 'Bank Remittance',
          },
          {
            ledgerId: 'led-deb-02',
            ledgerName: 'Ishaa Solution Industries',
            type: 'CR',
            amount: 4602.0,
            particulars: 'Cleared Debtor Balance',
          },
        ],
        createdAt: '2026-06-25T14:30:00.000Z',
      },

      // F9: Purchase Voucher for Schneider Electric (ACB + MCCB Order)
      {
        id: 'vch-004',
        voucherNumber: 'PUR/26-27/0014',
        voucherType: VoucherType.PURCHASE,
        voucherDate: '2026-06-02',
        referenceNo: 'BILL: SE/BL/2026/8891',
        narration: 'Being purchase of ACB 1600A and Compact NSX MCCBs against PO #ELC/PO/2026-27/0014',
        totalAmount: 611830.0,
        lines: [
          {
            ledgerId: 'led-exp-pur',
            ledgerName: 'Raw Material Purchases (Switchgear, Busbar, Wire)',
            type: 'DR',
            amount: 518500.0,
            particulars: 'Purchase Account',
          },
          {
            ledgerId: 'led-tax-igst-in',
            ledgerName: 'Input Tax Credit (ITC) - IGST 18%',
            type: 'DR',
            amount: 93330.0,
            particulars: 'IGST ITC 18%',
          },
          {
            ledgerId: 'led-cred-01',
            ledgerName: 'Schneider Electric India Private Limited',
            type: 'CR',
            amount: 611830.0,
            particulars: 'Sundry Creditor',
          },
        ],
        linkedPoId: 'po-001',
        createdAt: '2026-06-02T16:00:00.000Z',
      },

      // F5: Payment Voucher to Schneider Electric (Advance 30% Released)
      {
        id: 'vch-005',
        voucherNumber: 'PMT/26-27/0022',
        voucherType: VoucherType.PAYMENT,
        voucherDate: '2026-06-03',
        referenceNo: 'NEFT/IB/20260603/77112',
        narration: 'Being 30% advance paid to Schneider Electric India against PO #ELC/PO/2026-27/0014 via Indian Bank',
        totalAmount: 183549.0,
        lines: [
          {
            ledgerId: 'led-cred-01',
            ledgerName: 'Schneider Electric India Private Limited',
            type: 'DR',
            amount: 183549.0,
            particulars: 'Part Settlement of Creditor',
          },
          {
            ledgerId: 'led-bank-01',
            ledgerName: 'Indian Bank (A/C: 6662833298)',
            type: 'CR',
            amount: 183549.0,
            particulars: 'Bank Outflow',
          },
        ],
        createdAt: '2026-06-03T11:20:00.000Z',
      },

      // F4: Contra Voucher (Cash deposited to Indian Bank)
      {
        id: 'vch-006',
        voucherNumber: 'CNT/26-27/0004',
        voucherType: VoucherType.CONTRA,
        voucherDate: '2026-06-10',
        referenceNo: 'CHQ: 991823',
        narration: 'Being cash deposit from works petty cash box to Indian Bank current account',
        totalAmount: 25000.0,
        lines: [
          {
            ledgerId: 'led-bank-01',
            ledgerName: 'Indian Bank (A/C: 6662833298)',
            type: 'DR',
            amount: 25000.0,
            particulars: 'Deposit to Bank',
          },
          {
            ledgerId: 'led-cash-01',
            ledgerName: 'Petty Cash A/c (Barur Works)',
            type: 'CR',
            amount: 25000.0,
            particulars: 'Withdrawal from Cash',
          },
        ],
        createdAt: '2026-06-10T15:00:00.000Z',
      },
    ];

    initialVouchers.forEach((v) => this.vouchers.set(v.id, v));
  }

  // -------------------------------------------------------------
  // 1. CHART OF ACCOUNTS & LEDGERS
  // -------------------------------------------------------------

  async getLedgers() {
    return Array.from(this.ledgers.values()).sort((a, b) => a.code.localeCompare(b.code));
  }

  async getLedgerById(id: string) {
    const l = this.ledgers.get(id);
    if (!l) throw new NotFoundException(`Ledger ${id} not found`);
    return l;
  }

  // -------------------------------------------------------------
  // 2. VOUCHER CREATION & VALIDATION (TALLY ENGINE)
  // -------------------------------------------------------------

  async getVouchers() {
    return Array.from(this.vouchers.values()).sort(
      (a, b) => new Date(b.voucherDate).getTime() - new Date(a.voucherDate).getTime(),
    );
  }

  async createVoucher(dto: {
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
  }) {
    if (!dto.lines || dto.lines.length < 2) {
      throw new BadRequestException('A valid Tally voucher requires at least one Debit and one Credit entry.');
    }

    // Verify Dual-Entry Balance Rule: Total Debits must equal Total Credits
    let totalDebit = 0;
    let totalCredit = 0;

    dto.lines.forEach((line) => {
      const amt = Number(line.amount);
      if (isNaN(amt) || amt <= 0) {
        throw new BadRequestException('Line amounts must be strictly greater than 0.');
      }
      if (line.type === 'DR') totalDebit += amt;
      else if (line.type === 'CR') totalCredit += amt;
    });

    totalDebit = Number(totalDebit.toFixed(2));
    totalCredit = Number(totalCredit.toFixed(2));

    if (Math.abs(totalDebit - totalCredit) > 0.05) {
      throw new BadRequestException(
        `Accounting Error: Debit (₹${totalDebit.toFixed(2)}) does not match Credit (₹${totalCredit.toFixed(2)}). Difference: ₹${Math.abs(totalDebit - totalCredit).toFixed(2)}`,
      );
    }

    const vchId = `vch-${Date.now().toString().slice(-4)}`;
    const prefixMap: Record<VoucherType, string> = {
      [VoucherType.SALES]: 'SL',
      [VoucherType.PURCHASE]: 'PUR',
      [VoucherType.PAYMENT]: 'PMT',
      [VoucherType.RECEIPT]: 'RCT',
      [VoucherType.JOURNAL]: 'JRN',
      [VoucherType.CONTRA]: 'CNT',
    };

    const voucherNumber = `${prefixMap[dto.voucherType]}/26-27/${String(this.vouchers.size + 1).padStart(4, '0')}`;

    // Populate ledger names and update running balances
    const enrichedLines = dto.lines.map((line) => {
      const led = this.ledgers.get(line.ledgerId);
      if (!led) throw new BadRequestException(`Ledger ID ${line.ledgerId} does not exist`);

      // Update ledger balance based on normal balance nature
      if (led.balanceType === 'DR') {
        led.currentBalance = line.type === 'DR' ? led.currentBalance + line.amount : led.currentBalance - line.amount;
      } else {
        led.currentBalance = line.type === 'CR' ? led.currentBalance + line.amount : led.currentBalance - line.amount;
      }
      this.ledgers.set(led.id, led);

      return {
        ledgerId: line.ledgerId,
        ledgerName: led.name,
        type: line.type,
        amount: Number(line.amount),
        particulars: line.particulars || led.subGroup,
      };
    });

    const newVoucher: VoucherDto = {
      id: vchId,
      voucherNumber,
      voucherType: dto.voucherType,
      voucherDate: dto.voucherDate || new Date().toISOString().split('T')[0],
      referenceNo: dto.referenceNo || '',
      narration: dto.narration,
      totalAmount: totalDebit,
      lines: enrichedLines,
      createdAt: new Date().toISOString(),
    };

    this.vouchers.set(vchId, newVoucher);
    this.logger.log(`Voucher ${voucherNumber} successfully posted.`);

    return newVoucher;
  }

  // -------------------------------------------------------------
  // 3. DAY BOOK & GENERAL LEDGER
  // -------------------------------------------------------------

  async getDayBook(date?: string) {
    const list = Array.from(this.vouchers.values());
    if (date) {
      return list.filter((v) => v.voucherDate === date);
    }
    return list.sort((a, b) => new Date(b.voucherDate).getTime() - new Date(a.voucherDate).getTime());
  }

  async getLedgerVouchers(ledgerId: string) {
    const led = this.ledgers.get(ledgerId);
    if (!led) throw new NotFoundException(`Ledger ${ledgerId} not found`);

    const ledgerEntries: any[] = [];
    let runningBalance = led.openingBalance;

    const allVouchers = Array.from(this.vouchers.values()).sort(
      (a, b) => new Date(a.voucherDate).getTime() - new Date(b.voucherDate).getTime(),
    );

    allVouchers.forEach((vch) => {
      vch.lines.forEach((line) => {
        if (line.ledgerId === ledgerId) {
          if (led.balanceType === 'DR') {
            runningBalance = line.type === 'DR' ? runningBalance + line.amount : runningBalance - line.amount;
          } else {
            runningBalance = line.type === 'CR' ? runningBalance + line.amount : runningBalance - line.amount;
          }

          ledgerEntries.push({
            voucherId: vch.id,
            voucherNumber: vch.voucherNumber,
            voucherType: vch.voucherType,
            date: vch.voucherDate,
            narration: vch.narration,
            debit: line.type === 'DR' ? line.amount : 0,
            credit: line.type === 'CR' ? line.amount : 0,
            runningBalance: Number(runningBalance.toFixed(2)),
          });
        }
      });
    });

    return {
      ledger: led,
      openingBalance: led.openingBalance,
      closingBalance: Number(runningBalance.toFixed(2)),
      entries: ledgerEntries,
    };
  }

  // -------------------------------------------------------------
  // 4. FINANCIAL STATEMENTS: TRIAL BALANCE, P&L, BALANCE SHEET
  // -------------------------------------------------------------

  async getTrialBalance(): Promise<{ items: TrialBalanceItemDto[]; totalDebit: number; totalCredit: number }> {
    const items: TrialBalanceItemDto[] = [];
    let totalDebit = 0;
    let totalCredit = 0;

    Array.from(this.ledgers.values()).forEach((led) => {
      let debit = 0;
      let credit = 0;

      if (led.balanceType === 'DR') {
        if (led.currentBalance >= 0) debit = led.currentBalance;
        else credit = Math.abs(led.currentBalance);
      } else {
        if (led.currentBalance >= 0) credit = led.currentBalance;
        else debit = Math.abs(led.currentBalance);
      }

      totalDebit += debit;
      totalCredit += credit;

      items.push({
        groupName: led.subGroup,
        ledgerName: led.name,
        debit: Number(debit.toFixed(2)),
        credit: Number(credit.toFixed(2)),
      });
    });

    return {
      items,
      totalDebit: Number(totalDebit.toFixed(2)),
      totalCredit: Number(totalCredit.toFixed(2)),
    };
  }

  async getProfitLossStatement(): Promise<ProfitLossStatementDto> {
    let salesRev = 0;
    let serviceRev = 0;
    let rawMaterialPur = 0;
    let directExp = 0;
    let indirectExp = 0;

    Array.from(this.ledgers.values()).forEach((led) => {
      if (led.id === 'led-inc-sales') salesRev += led.currentBalance;
      if (led.id === 'led-inc-service') serviceRev += led.currentBalance;
      if (led.id === 'led-exp-pur') rawMaterialPur += led.currentBalance;
      if (led.group === AccountGroup.DIRECT_EXPENSES && led.id !== 'led-exp-pur') directExp += led.currentBalance;
      if (led.group === AccountGroup.INDIRECT_EXPENSES) indirectExp += led.currentBalance;
    });

    const totalRevenue = Number((salesRev + serviceRev).toFixed(2));
    const grossProfit = Number((totalRevenue - (rawMaterialPur + directExp)).toFixed(2));
    const grossProfitPct = totalRevenue > 0 ? Number(((grossProfit / totalRevenue) * 100).toFixed(1)) : 0;
    const netProfit = Number((grossProfit - indirectExp).toFixed(2));
    const netProfitPct = totalRevenue > 0 ? Number(((netProfit / totalRevenue) * 100).toFixed(1)) : 0;

    return {
      period: 'FY 2026-27 (Current Financial Year)',
      salesRevenue: salesRev,
      serviceRevenue: serviceRev,
      totalRevenue,
      costOfMaterialsConsumed: rawMaterialPur,
      directExpenses: directExp,
      grossProfit,
      grossProfitPct,
      indirectExpenses: indirectExp,
      netProfit,
      netProfitPct,
    };
  }

  async getBalanceSheet(): Promise<BalanceSheetDto> {
    const pl = await this.getProfitLossStatement();

    let capital = 1500000;
    let reserves = 320000 + pl.netProfit; // Net Profit transfers to reserves
    let creditors = 0;
    let dutiesTaxes = 0;

    let fixedAssets = 0;
    let bankCash = 0;
    let debtors = 0;
    let inventory = 0;
    let inputItc = 0;

    Array.from(this.ledgers.values()).forEach((led) => {
      if (led.subGroup === 'Sundry Creditors') creditors += led.currentBalance;
      if (led.subGroup === 'Duties & Taxes') dutiesTaxes += led.currentBalance;
      if (led.group === AccountGroup.FIXED_ASSETS) fixedAssets += led.currentBalance;
      if (led.subGroup === 'Bank Accounts' || led.subGroup === 'Cash-in-hand') bankCash += led.currentBalance;
      if (led.subGroup === 'Sundry Debtors') debtors += led.currentBalance;
      if (led.subGroup === 'Inventory Stock') inventory += led.currentBalance;
      if (led.subGroup === 'Duties & Taxes (ITC)') inputItc += led.currentBalance;
    });

    const liabilities = [
      { name: 'Venugopal S - Capital Account', amount: capital },
      { name: 'Reserves & Surplus (Including Net Profit)', amount: reserves },
      { name: 'Sundry Creditors (Suppliers)', amount: creditors },
      { name: 'Duties & Taxes (GST Output Liabilities)', amount: dutiesTaxes },
    ];

    const assets = [
      { name: 'Fixed Assets (Machinery & Tools)', amount: fixedAssets },
      { name: 'Cash & Bank Balances (Indian Bank)', amount: bankCash },
      { name: 'Sundry Debtors (Receivables)', amount: debtors },
      { name: 'Stock-in-hand (Raw Material & Panels)', amount: inventory },
      { name: 'Input Tax Credit (ITC Available)', amount: inputItc },
    ];

    const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);
    const totalAssets = assets.reduce((sum, item) => sum + item.amount, 0);

    return {
      asOnDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '.'),
      liabilities,
      totalLiabilities: Number(totalLiabilities.toFixed(2)),
      assets,
      totalAssets: Number(totalAssets.toFixed(2)),
      difference: Number(Math.abs(totalLiabilities - totalAssets).toFixed(2)),
    };
  }

  // -------------------------------------------------------------
  // 5. GST TAX LEDGER & OUTSTANDINGS
  // -------------------------------------------------------------

  async getGstTaxSummary(): Promise<GstTaxSummaryDto> {
    const cgstOut = this.ledgers.get('led-tax-cgst-out')?.currentBalance || 0;
    const sgstOut = this.ledgers.get('led-tax-sgst-out')?.currentBalance || 0;
    const igstOut = this.ledgers.get('led-tax-igst-out')?.currentBalance || 0;
    const totalOut = cgstOut + sgstOut + igstOut;

    const cgstIn = this.ledgers.get('led-tax-cgst-in')?.currentBalance || 0;
    const sgstIn = this.ledgers.get('led-tax-sgst-in')?.currentBalance || 0;
    const igstIn = this.ledgers.get('led-tax-igst-in')?.currentBalance || 0;
    const totalIn = cgstIn + sgstIn + igstIn;

    return {
      period: 'FY 2026-27 (Q1)',
      outputCgst: cgstOut,
      outputSgst: sgstOut,
      outputIgst: igstOut,
      totalOutputLiability: totalOut,
      inputCgst: cgstIn,
      inputSgst: sgstIn,
      inputIgst: igstIn,
      totalInputCredit: totalIn,
      netCgstPayable: Math.max(0, cgstOut - cgstIn),
      netSgstPayable: Math.max(0, sgstOut - sgstIn),
      netIgstPayable: Math.max(0, igstOut - igstIn),
      netTotalGstPayable: Math.max(0, totalOut - totalIn),
    };
  }

  async getOutstandingAging() {
    return {
      debtors: [
        { customerName: 'Davangere Sugar Company Limited', totalDue: 85000, days0to30: 85000, days31to60: 0, daysOver60: 0 },
        { customerName: 'Apex Steels & Power Ltd', totalDue: 120000, days0to30: 0, days31to60: 120000, daysOver60: 0 },
        { customerName: 'Ishaa Solution Industries', totalDue: 0, days0to30: 0, days31to60: 0, daysOver60: 0 },
      ],
      creditors: [
        { supplierName: 'Schneider Electric India Pvt Ltd', totalDue: 428281, days0to30: 428281, days31to60: 0, daysOver60: 0 },
        { supplierName: 'L&T Switchgear Division', totalDue: 95000, days0to30: 0, days31to60: 95000, daysOver60: 0 },
      ],
    };
  }
}
