import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import {
  Role,
  TaskPriority,
  TaskSourceType,
} from '@electcare/shared-types';
import { TasksService } from '../tasks/tasks.service';

@Injectable()
export class InventoryService {
  private readonly logger = new Logger(InventoryService.name);

  // In-memory data structures
  private warehouses: Map<string, any> = new Map();
  private items: Map<string, any> = new Map();
  private warehouseStocks: Map<string, any> = new Map();
  private stockLedgers: any[] = [];
  private materialRequirements: Map<string, any> = new Map();

  constructor(private readonly tasksService: TasksService) {
    this.seedInitialInventoryData();
  }

  private seedInitialInventoryData() {
    // 1. Warehouses
    const wh1 = { id: 'wh-rm', code: 'WH-RM', name: 'Raw Material Store (Barur Works)', location: 'Main Plant, Bay 1' };
    const wh2 = { id: 'wh-wip', code: 'WH-WIP', name: 'Assembly & Wiring Floor', location: 'Assembly Hall, Bay 2' };
    const wh3 = { id: 'wh-fg', code: 'WH-FG', name: 'Finished Goods Yard', location: 'Dispatch Yard, Bay 3' };

    this.warehouses.set(wh1.id, wh1);
    this.warehouses.set(wh2.id, wh2);
    this.warehouses.set(wh3.id, wh3);

    // 2. 10-Field Component Master Items
    const itemsList = [
      {
        id: 'itm-001',
        itemCode: 'ELC-ACB-1600',
        categoryGroup: 'SWITCHGEAR',
        materialType: 'Air Circuit Breaker (ACB) 4P Drawout',
        make: 'Schneider Electric',
        modelCode: 'EasyPact MVS',
        ratingSpec: '1600A 50kA MicroLogic 2.0',
        uom: 'Nos',
        hsnCode: '85372000',
        listPrice: 195000.00,
        stdDiscountPct: 15.00,
        finalPrice: 165750.00,
        stockQty: 2,
        reorderLevel: 1,
      },
      {
        id: 'itm-002',
        itemCode: 'ELC-MCCB-400',
        categoryGroup: 'SWITCHGEAR',
        materialType: 'MCCB 4P 50kA Microprocessor Trip',
        make: 'L&T Switchgear',
        modelCode: 'D-Sine DN3',
        ratingSpec: '400A 50kA ETU Release',
        uom: 'Nos',
        hsnCode: '85372000',
        listPrice: 42000.00,
        stdDiscountPct: 20.00,
        finalPrice: 33600.00,
        stockQty: 1, // Low stock!
        reorderLevel: 3,
      },
      {
        id: 'itm-003',
        itemCode: 'ELC-BUS-CU50',
        categoryGroup: 'BUSBAR_METALLURGY',
        materialType: 'EC Grade Electrolytic Copper Flat',
        make: 'Hindalco / Sterlite',
        modelCode: 'Cu-EC-99.99%',
        ratingSpec: '50mm x 10mm Rounded Edge',
        uom: 'Kg',
        hsnCode: '74071010',
        listPrice: 980.00,
        stdDiscountPct: 5.00,
        finalPrice: 931.00,
        stockQty: 240,
        reorderLevel: 100,
      },
      {
        id: 'itm-004',
        itemCode: 'ELC-CRCA-2MM',
        categoryGroup: 'ENCLOSURE_METALLURGY',
        materialType: 'CRCA Cold Rolled Steel Sheet',
        make: 'Tata Steel / JSW',
        modelCode: 'CRCA-IS513',
        ratingSpec: '2.0mm Thickness (8ft x 4ft)',
        uom: 'Sheets',
        hsnCode: '72091890',
        listPrice: 4200.00,
        stdDiscountPct: 8.00,
        finalPrice: 3864.00,
        stockQty: 45,
        reorderLevel: 20,
      },
      {
        id: 'itm-005',
        itemCode: 'ELC-VFD-CARD-09',
        categoryGroup: 'RELAYS_AND_METERS',
        materialType: 'VFD Control Motherboard Card',
        make: 'Schneider Electric',
        modelCode: 'ATV630 Spares',
        ratingSpec: '90kW Control Processing Unit',
        uom: 'Nos',
        hsnCode: '85049090',
        listPrice: 38000.00,
        stdDiscountPct: 10.00,
        finalPrice: 34200.00,
        stockQty: 0, // OUT OF STOCK! Triggers Material Purchase Request
        reorderLevel: 1,
      },
      {
        id: 'itm-006',
        itemCode: 'ELC-FAN-415',
        categoryGroup: 'HARDWARE_AND_CONSUMABLES',
        materialType: 'Cooling Fan Assembly 230V AC',
        make: 'Ebm-Papst',
        modelCode: '4650N Frame 4',
        ratingSpec: '230V AC 50Hz 19W',
        uom: 'Nos',
        hsnCode: '84145930',
        listPrice: 7500.00,
        stdDiscountPct: 10.00,
        finalPrice: 6750.00,
        stockQty: 4,
        reorderLevel: 2,
      },
      // 16 Real Industry Sample Items (Automation, Drives, PLCs, Cards)
      {
        id: 'itm-hmi-01',
        itemCode: 'ELC-HMI-INO-10',
        categoryGroup: 'AUTOMATION_HMI',
        materialType: 'HMI 10" LED Display, 24VDC, 300mA',
        make: 'Inovance',
        modelCode: 'IT7100E-INT',
        ratingSpec: '10" Display LED Display, 24VDC, 300mA',
        uom: 'Nos',
        hsnCode: '85371090',
        listPrice: 28500.00,
        stdDiscountPct: 15.00,
        finalPrice: 24225.00,
        stockQty: 4,
        reorderLevel: 2,
      },
      {
        id: 'itm-hmi-02',
        itemCode: 'ELC-HMI-WEI-7',
        categoryGroup: 'AUTOMATION_HMI',
        materialType: 'HMI 7" Display',
        make: 'Weintek',
        modelCode: 'MT2078X',
        ratingSpec: '7" Display',
        uom: 'Nos',
        hsnCode: '85371090',
        listPrice: 19500.00,
        stdDiscountPct: 12.00,
        finalPrice: 17160.00,
        stockQty: 3,
        reorderLevel: 1,
      },
      {
        id: 'itm-hmi-03',
        itemCode: 'ELC-HMI-DEL-7',
        categoryGroup: 'AUTOMATION_HMI',
        materialType: 'HMI 7" Display',
        make: 'Delta',
        modelCode: 'DOP-107WV',
        ratingSpec: '7" Display',
        uom: 'Nos',
        hsnCode: '85371090',
        listPrice: 18200.00,
        stdDiscountPct: 15.00,
        finalPrice: 15470.00,
        stockQty: 5,
        reorderLevel: 2,
      },
      {
        id: 'itm-hmi-04',
        itemCode: 'ELC-HMI-SIE-KP700',
        categoryGroup: 'AUTOMATION_HMI',
        materialType: 'SIMATIC HMI KP700',
        make: 'Siemens',
        modelCode: '6AV2124-1GC01-0AX0',
        ratingSpec: 'SIMATIC HMI KP700 Comfort',
        uom: 'Nos',
        hsnCode: '85371090',
        listPrice: 85000.00,
        stdDiscountPct: 10.00,
        finalPrice: 76500.00,
        stockQty: 2,
        reorderLevel: 1,
      },
      {
        id: 'itm-plc-05',
        itemCode: 'ELC-PLC-MIT-64MR',
        categoryGroup: 'AUTOMATION_PLC',
        materialType: 'PLC 32-Input & 32-Output, 3xAnalog, Eth, RS-485',
        make: 'Mitsubishi',
        modelCode: 'FX5U-64MR/ES',
        ratingSpec: '32-Input & 32-Output, 3xAnalog, Eth, RS-485',
        uom: 'Nos',
        hsnCode: '85371090',
        listPrice: 42000.00,
        stdDiscountPct: 18.00,
        finalPrice: 34440.00,
        stockQty: 3,
        reorderLevel: 2,
      },
      {
        id: 'itm-plc-06',
        itemCode: 'ELC-PLC-MIT-64MT',
        categoryGroup: 'AUTOMATION_PLC',
        materialType: 'PLC 32-Input & 32-Output, 3xAnalog, Eth, RS-485',
        make: 'Mitsubishi',
        modelCode: 'FX5U-64MT/ES',
        ratingSpec: '32-Input & 32-Output, 3xAnalog, Eth, RS-485',
        uom: 'Nos',
        hsnCode: '85371090',
        listPrice: 44500.00,
        stdDiscountPct: 18.00,
        finalPrice: 36490.00,
        stockQty: 2,
        reorderLevel: 1,
      },
      {
        id: 'itm-plc-07',
        itemCode: 'ELC-PLC-ABB-1SAP',
        categoryGroup: 'AUTOMATION_PLC',
        materialType: 'PLC 6DI/6DO, 24VDC, Ethernet, RS485',
        make: 'ABB',
        modelCode: '1SAP120900R0071',
        ratingSpec: '6DI/6DO, 24VDC, Ethernet, RS485',
        uom: 'Nos',
        hsnCode: '85371090',
        listPrice: 22000.00,
        stdDiscountPct: 15.00,
        finalPrice: 18700.00,
        stockQty: 4,
        reorderLevel: 2,
      },
      {
        id: 'itm-plc-08',
        itemCode: 'ELC-PLC-SIE-LOGO',
        categoryGroup: 'AUTOMATION_PLC',
        materialType: 'LOGO PLC',
        make: 'Siemens',
        modelCode: '6ED105211MD080BA2',
        ratingSpec: 'LOGO PLC 12/24V',
        uom: 'Nos',
        hsnCode: '85371090',
        listPrice: 14500.00,
        stdDiscountPct: 12.00,
        finalPrice: 12760.00,
        stockQty: 6,
        reorderLevel: 3,
      },
      {
        id: 'itm-dcd-09',
        itemCode: 'ELC-DCD-ABB-520A',
        categoryGroup: 'DC_DRIVES',
        materialType: 'DC Drive 520A',
        make: 'ABB',
        modelCode: 'DCS 880-S02-0520-05',
        ratingSpec: '520A Armature Current, 500V AC',
        uom: 'Nos',
        hsnCode: '85044029',
        listPrice: 385000.00,
        stdDiscountPct: 20.00,
        finalPrice: 308000.00,
        stockQty: 1,
        reorderLevel: 1,
      },
      {
        id: 'itm-dcd-10',
        itemCode: 'ELC-DCD-ABB-680A',
        categoryGroup: 'DC_DRIVES',
        materialType: 'DC Drive 680A',
        make: 'ABB',
        modelCode: 'DCS 880-S02-0680-05',
        ratingSpec: '680A Armature Current, 500V AC',
        uom: 'Nos',
        hsnCode: '85044029',
        listPrice: 475000.00,
        stdDiscountPct: 20.00,
        finalPrice: 380000.00,
        stockQty: 1,
        reorderLevel: 1,
      },
      {
        id: 'itm-dcd-11',
        itemCode: 'ELC-DCD-ABB-075A',
        categoryGroup: 'DC_DRIVES',
        materialType: 'DC Drive 75A',
        make: 'ABB',
        modelCode: 'DCS800-S02-0075-05',
        ratingSpec: '75A Armature Current, 500V AC',
        uom: 'Nos',
        hsnCode: '85044029',
        listPrice: 145000.00,
        stdDiscountPct: 18.00,
        finalPrice: 118900.00,
        stockQty: 2,
        reorderLevel: 1,
      },
      {
        id: 'itm-vfd-12',
        itemCode: 'ELC-VFD-ABB-088A',
        categoryGroup: 'AC_DRIVES_VFD',
        materialType: 'VFD Drive 88A',
        make: 'ABB',
        modelCode: 'ACS560-01-088A-4',
        ratingSpec: '88A 45kW Heavy Duty, 380-480V',
        uom: 'Nos',
        hsnCode: '85044029',
        listPrice: 185000.00,
        stdDiscountPct: 22.00,
        finalPrice: 144300.00,
        stockQty: 2,
        reorderLevel: 1,
      },
      {
        id: 'itm-vfd-13',
        itemCode: 'ELC-VFD-ABB-106A',
        categoryGroup: 'AC_DRIVES_VFD',
        materialType: 'VFD Drive 106A',
        make: 'ABB',
        modelCode: 'ACS560-01-106A-4',
        ratingSpec: '106A 55kW Heavy Duty, 380-480V',
        uom: 'Nos',
        hsnCode: '85044029',
        listPrice: 220000.00,
        stdDiscountPct: 22.00,
        finalPrice: 171600.00,
        stockQty: 2,
        reorderLevel: 1,
      },
      {
        id: 'itm-vfd-14',
        itemCode: 'ELC-VFD-ABB-145A',
        categoryGroup: 'AC_DRIVES_VFD',
        materialType: 'VFD Drive 145A',
        make: 'ABB',
        modelCode: 'ACS580-01-145A-4',
        ratingSpec: '145A 75kW Heavy Duty, 380-480V',
        uom: 'Nos',
        hsnCode: '85044029',
        listPrice: 295000.00,
        stdDiscountPct: 20.00,
        finalPrice: 236000.00,
        stockQty: 1,
        reorderLevel: 1,
      },
      {
        id: 'itm-crd-15',
        itemCode: 'ELC-CRD-ABB-PIN-H01',
        categoryGroup: 'SPARE_CARDS',
        materialType: 'Power Card For DCS880 Power Card',
        make: 'ABB',
        modelCode: 'SDCS-PIN-H01',
        ratingSpec: 'For DCS880 Power Card',
        uom: 'Nos',
        hsnCode: '85049090',
        listPrice: 62000.00,
        stdDiscountPct: 15.00,
        finalPrice: 52700.00,
        stockQty: 3,
        reorderLevel: 1,
      },
      {
        id: 'itm-crd-16',
        itemCode: 'ELC-CRD-ABB-CON-H01',
        categoryGroup: 'SPARE_CARDS',
        materialType: 'Control Card For DCS880 Control Card',
        make: 'ABB',
        modelCode: 'SDCS-CON-H01',
        ratingSpec: 'For DCS880 Control Card',
        uom: 'Nos',
        hsnCode: '85049090',
        listPrice: 78000.00,
        stdDiscountPct: 15.00,
        finalPrice: 66300.00,
        stockQty: 2,
        reorderLevel: 1,
      },
    ];

    itemsList.forEach((it) => {
      this.items.set(it.id, it);
      this.warehouseStocks.set(`wh-rm_${it.id}`, {
        warehouseId: 'wh-rm',
        itemId: it.id,
        itemCode: it.itemCode,
        quantity: it.stockQty,
        reorderLevel: it.reorderLevel,
      });

      // Initial Inward Ledger Entry
      this.stockLedgers.push({
        id: `led-${Date.now().toString().slice(-4)}-${it.itemCode}`,
        warehouseCode: 'WH-RM',
        itemCode: it.itemCode,
        materialType: it.materialType,
        transactionType: 'INWARD_GRN',
        referenceNo: 'OPENING-STOCK-2026',
        qtyChange: it.stockQty,
        balanceQtyAfter: it.stockQty,
        unitRate: it.finalPrice,
        timestamp: new Date().toISOString(),
      });
    });

    // 3. Seed Material Requirement (Workflow Step: Receive Material Requirement)
    const req1 = {
      id: 'mreq-001',
      reqNumber: 'ELC-MREQ-2026-0001',
      sourceReference: 'Sales Order ELC-SO-0042 / IWO-0012',
      customerName: 'Davangere Sugar Company Limited',
      status: 'STOCK_CHECKED',
      items: [
        {
          itemId: 'itm-005',
          itemCode: 'ELC-VFD-CARD-09',
          description: 'VFD Control Motherboard Card 90kW',
          requiredQty: 1,
          availableStock: 0,
          allocatedQty: 0,
          missingQty: 1, // Requires purchase!
        },
        {
          itemId: 'itm-006',
          itemCode: 'ELC-FAN-415',
          description: 'Cooling Fan Assembly 230V AC',
          requiredQty: 2,
          availableStock: 4,
          allocatedQty: 2,
          missingQty: 0, // Available in stock!
        },
      ],
      isStockAvailable: false,
      createdAt: new Date().toISOString(),
    };
    this.materialRequirements.set(req1.id, req1);
  }

  // -------------------------------------------------------------
  // 1. INVENTORY USER WORKFLOW: MATERIAL REQUIREMENTS & STOCK CHECK
  // -------------------------------------------------------------

  async getMaterialRequirements() {
    return Array.from(this.materialRequirements.values());
  }

  // Workflow Step: "STOCK AVAILABLE -> Allocate / Prepare Material"
  async allocateMaterial(reqId: string) {
    const req = this.materialRequirements.get(reqId);
    if (!req) throw new NotFoundException(`Material Requirement ${reqId} not found`);

    req.status = 'ALLOCATED_AND_PREPARED';
    req.allocatedAt = new Date().toISOString();

    // Deduct allocated stock from warehouse
    req.items.forEach((it: any) => {
      if (it.allocatedQty > 0) {
        const stockKey = `wh-rm_${it.itemId}`;
        const stock = this.warehouseStocks.get(stockKey);
        if (stock) {
          stock.quantity -= it.allocatedQty;
          this.warehouseStocks.set(stockKey, stock);

          // Log in Stock Ledger
          this.stockLedgers.unshift({
            id: `led-${Date.now().toString().slice(-4)}`,
            warehouseCode: 'WH-RM',
            itemCode: it.itemCode,
            materialType: it.description,
            transactionType: 'OUTWARD_JOB_ALLOCATION',
            referenceNo: req.reqNumber,
            qtyChange: -it.allocatedQty,
            balanceQtyAfter: stock.quantity,
            timestamp: new Date().toISOString(),
          });
        }
      }
    });

    this.materialRequirements.set(reqId, req);

    // Workflow Rule: "Update Sales Coordinator – Material Availability"
    await this.tasksService.createTask({
      title: `Materials Allocated & Prepared for ${req.customerName} (${req.reqNumber})`,
      description: `Inventory User completed stock allocation. Ready to support dispatch preparation for ${req.sourceReference}.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.DISPATCH_REQUEST_EXECUTION,
      sourceId: req.id,
      actionUrl: `/sales?req=${req.id}`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-sales-coord-01', // Sales Coordinator
    });

    return req;
  }

  // Workflow Step: "STOCK NOT AVAILABLE -> Create Material Purchase Request"
  async createMaterialPurchaseRequest(reqId: string) {
    const req = this.materialRequirements.get(reqId);
    if (!req) throw new NotFoundException(`Material Requirement ${reqId} not found`);

    const missingItems = req.items.filter((it: any) => it.missingQty > 0);
    if (missingItems.length === 0) {
      throw new BadRequestException('All items are in stock. No missing items to purchase.');
    }

    req.status = 'PURCHASE_REQUEST_SENT';
    this.materialRequirements.set(reqId, req);

    // Auto-trigger Task for Purchase User (BRIDGES INVENTORY -> PURCHASE MODULE!)
    await this.tasksService.createTask({
      title: `Procure Missing Stock for ${req.customerName} (${req.reqNumber})`,
      description: `Inventory stock check showed ${missingItems.map((m: any) => `${m.description} (${m.missingQty} Nos)`).join(', ')} out of stock. Issue RFQs and prepare Quotation Analysis.`,
      priority: TaskPriority.CRITICAL,
      sourceType: TaskSourceType.MATERIAL_PURCHASE_REQUEST,
      sourceId: req.id,
      actionUrl: `/purchase?tab=requests&id=${req.id}`,
      dueDate: new Date(Date.now() + 28800000).toISOString(),
      assignedToId: 'usr-purchase-01', // Purchase User
    });

    return {
      success: true,
      message: 'Material Purchase Request created and dispatched to Purchase User!',
      missingItems,
    };
  }

  // -------------------------------------------------------------
  // 2. INVENTORY USER WORKFLOW: MATERIAL INWARD / GRN ENTRY
  // (Workflow Step: Receive Material -> GRN Entry -> Update Stock -> Update Sales Coord)
  // -------------------------------------------------------------

  async recordGrnEntry(dto: {
    grnNumber: string;
    itemCode: string;
    receivedQty: number;
    warehouseCode: string;
    vendorChallanNo: string;
    qcPass: boolean;
    remarks?: string;
    relatedReqNumber?: string;
  }) {
    // Find item
    const item = Array.from(this.items.values()).find((it) => it.itemCode === dto.itemCode);
    if (!item) throw new NotFoundException(`Item with code ${dto.itemCode} not found`);

    const whId = dto.warehouseCode === 'WH-WIP' ? 'wh-wip' : 'wh-rm';
    const stockKey = `${whId}_${item.id}`;
    const stock = this.warehouseStocks.get(stockKey) || {
      warehouseId: whId,
      itemId: item.id,
      itemCode: item.itemCode,
      quantity: 0,
      reorderLevel: item.reorderLevel,
    };

    stock.quantity += Number(dto.receivedQty);
    this.warehouseStocks.set(stockKey, stock);

    // Update item stock
    item.stockQty += Number(dto.receivedQty);
    this.items.set(item.id, item);

    // Double-entry Stock Ledger Entry
    const ledgerEntry = {
      id: `led-${Date.now().toString().slice(-4)}`,
      warehouseCode: dto.warehouseCode,
      itemCode: item.itemCode,
      materialType: item.materialType,
      transactionType: 'INWARD_GRN',
      referenceNo: dto.grnNumber,
      qtyChange: Number(dto.receivedQty),
      balanceQtyAfter: stock.quantity,
      unitRate: item.finalPrice,
      remarks: `Vendor Challan: ${dto.vendorChallanNo}. QC Status: ${dto.qcPass ? 'PASSED' : 'REJECTED'}. ${dto.remarks || ''}`,
      timestamp: new Date().toISOString(),
    };
    this.stockLedgers.unshift(ledgerEntry);

    // Workflow Rule: "Update Sales Coordinator – Material Availability"
    await this.tasksService.createTask({
      title: `Stock Updated: ${item.itemCode} Inwarded via ${dto.grnNumber}`,
      description: `Inventory User completed GRN Inward for ${dto.receivedQty} ${item.uom} of ${item.materialType}. Materials available for dispatch/assembly.`,
      priority: TaskPriority.HIGH,
      sourceType: TaskSourceType.DISPATCH_REQUEST_EXECUTION,
      sourceId: dto.grnNumber,
      actionUrl: `/inventory?tab=stock`,
      dueDate: new Date(Date.now() + 43200000).toISOString(),
      assignedToId: 'usr-sales-coord-01', // Sales Coordinator
    });

    return {
      success: true,
      message: `Stock updated for ${item.itemCode}. Balance: ${stock.quantity} ${item.uom}.`,
      stock,
      ledgerEntry,
    };
  }

  // -------------------------------------------------------------
  // 3. STOCK CATALOG & LEDGER AUDIT
  // -------------------------------------------------------------

  async getItems() {
    return Array.from(this.items.values());
  }

  async getWarehouses() {
    return Array.from(this.warehouses.values());
  }

  async getStockOverview() {
    const list = Array.from(this.warehouseStocks.values()).map((ws) => {
      const item = this.items.get(ws.itemId);
      const wh = this.warehouses.get(ws.warehouseId);
      return {
        ...ws,
        itemName: item ? item.materialType : 'Unknown',
        make: item ? item.make : '',
        uom: item ? item.uom : 'Nos',
        finalPrice: item ? item.finalPrice : 0,
        warehouseName: wh ? wh.name : ws.warehouseId,
        isLowStock: ws.quantity <= ws.reorderLevel,
      };
    });
    return list;
  }

  async getStockLedger() {
    return this.stockLedgers;
  }
}
