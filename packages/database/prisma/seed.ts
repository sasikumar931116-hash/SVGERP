import { PrismaClient, Role, LeadStage, EnquiryType, OpportunityStage, FinanceVerificationStatus, TaskPriority, TaskStatus, TaskSourceType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Electcare Solutions Enterprise ERP Users & Workflow Masters...');

  // 1. Create All 14 Roles + MD
  const usersToCreate = [
    {
      email: 'md@svgelectric.com',
      fullName: 'Venugopal S',
      role: Role.MD,
      employeeCode: 'ELC-MD-001',
      department: 'Executive Leadership',
      phoneNumber: '+91 88707 19804',
    },
    {
      email: 'sales@svgelectric.com',
      fullName: 'Suresh Kumar',
      role: Role.SALES_USER,
      employeeCode: 'ELC-SAL-002',
      department: 'Sales & Tendering',
      phoneNumber: '+91 94421 11001',
    },
    {
      email: 'sales.manager@svgelectric.com',
      fullName: 'Rajesh Nathan',
      role: Role.SALES_MANAGER,
      employeeCode: 'ELC-SM-003',
      department: 'Sales & Tendering',
      phoneNumber: '+91 94421 11002',
    },
    {
      email: 'sales.coordinator@svgelectric.com',
      fullName: 'Priya Raman',
      role: Role.SALES_COORDINATOR,
      employeeCode: 'ELC-SC-004',
      department: 'Sales Operations',
      phoneNumber: '+91 94421 11003',
    },
    {
      email: 'service.coordinator@svgelectric.com',
      fullName: 'Anitha Sekar',
      role: Role.SERVICE_COORDINATOR,
      employeeCode: 'ELC-SVC-005',
      department: 'Field Service Operations',
      phoneNumber: '+91 94421 11004',
    },
    {
      email: 'service.manager@svgelectric.com',
      fullName: 'Karthikeyan M',
      role: Role.SERVICE_MANAGER,
      employeeCode: 'ELC-SVM-006',
      department: 'Field Service Operations',
      phoneNumber: '+91 94421 11005',
    },
    {
      email: 'maintenance@svgelectric.com',
      fullName: 'Manojkumar V',
      role: Role.MAINTENANCE_USER,
      employeeCode: 'ELC-MNT-007',
      department: 'Site Engineering',
      phoneNumber: '+91 94421 11006',
    },
    {
      email: 'service.center@svgelectric.com',
      fullName: 'Vignesh R',
      role: Role.SERVICE_CENTER_USER,
      employeeCode: 'ELC-CTR-008',
      department: 'In-House Service Center',
      phoneNumber: '+91 94421 11007',
    },
    {
      email: 'purchase@svgelectric.com',
      fullName: 'Selvam K',
      role: Role.PURCHASE_USER,
      employeeCode: 'ELC-PUR-009',
      department: 'Procurement',
      phoneNumber: '+91 94421 11008',
    },
    {
      email: 'purchase.manager@svgelectric.com',
      fullName: 'Muthusamy P',
      role: Role.PURCHASE_MANAGER,
      employeeCode: 'ELC-PM-010',
      department: 'Procurement',
      phoneNumber: '+91 94421 11009',
    },
    {
      email: 'inventory@svgelectric.com',
      fullName: 'Ramesh Chandran',
      role: Role.INVENTORY_USER,
      employeeCode: 'ELC-INV-011',
      department: 'Stores & Warehousing',
      phoneNumber: '+91 94421 11010',
    },
    {
      email: 'accounts@svgelectric.com',
      fullName: 'Deepa Sundaram',
      role: Role.ACCOUNTS_USER,
      employeeCode: 'ELC-ACC-012',
      department: 'Finance & Billing',
      phoneNumber: '+91 94421 11011',
    },
    {
      email: 'finance@svgelectric.com',
      fullName: 'Srinivasan R',
      role: Role.FINANCE_USER,
      employeeCode: 'ELC-FIN-013',
      department: 'Finance & Compliance',
      phoneNumber: '+91 94421 11012',
    },
    {
      email: 'logistics@svgelectric.com',
      fullName: 'Balaji S',
      role: Role.LOGISTICS_USER,
      employeeCode: 'ELC-LOG-014',
      department: 'Dispatch & Logistics',
      phoneNumber: '+91 94421 11013',
    },
  ];

  const userMap = new Map();
  for (const u of usersToCreate) {
    const created = await prisma.user.upsert({
      where: { email: u.email },
      update: { role: u.role, fullName: u.fullName, department: u.department },
      create: {
        email: u.email,
        passwordHash: '$2b$10$epGk0F.N5G5jO1sX8Pj8O.n/h/h0k/6Qj1q8/u4K0s4f1K1q8/u4K', // demo password: "password123"
        fullName: u.fullName,
        role: u.role,
        employeeCode: u.employeeCode,
        department: u.department,
        phoneNumber: u.phoneNumber,
        isActive: true,
      },
    });
    userMap.set(u.role, created);
    console.log(`✓ Seeded User [${u.role}]: ${u.fullName} (${u.email})`);
  }

  // 2. Seed Customer (Reference from actual Service Report: Davangere Sugar Company Ltd)
  const customer = await prisma.customer.upsert({
    where: { customerCode: 'CUST-0001' },
    update: {},
    create: {
      customerCode: 'CUST-0001',
      companyName: 'Davangere Sugar Company Limited',
      contactPerson: 'Mr. Srinivassolapuri [DGM] / Mr. S.B. Dhananjaya',
      email: 'elect@davangeresugar.com',
      phone: '+91 98450 12345',
      gstin: '29AAACD1234F1Z9',
      pan: 'AAACD1234F',
      billingAddress: 'Kukkuwada - 577525, Davangere Taluk & District, Karnataka',
      shippingAddress: 'Plant No. 2, Kukkuwada - 577525, Davangere, Karnataka',
      bankName: 'State Bank of India',
      bankAccountNo: '30998877665',
      bankIfsc: 'SBIN0004123',
      bankBranch: 'Davangere Main',
      financeVerificationStatus: FinanceVerificationStatus.VERIFIED,
      financeVerifiedBy: userMap.get(Role.FINANCE_USER)?.fullName,
      financeVerifiedAt: new Date(),
      financeRemarks: 'Verified against GST portal & canceled cheque copy.',
    },
  });
  console.log(`✓ Seeded Verified Customer: ${customer.companyName}`);

  // 3. Seed Sample Leads
  const salesUser = userMap.get(Role.SALES_USER);
  const lead1 = await prisma.lead.upsert({
    where: { leadNumber: 'ELC-LD-2026-0001' },
    update: {},
    create: {
      leadNumber: 'ELC-LD-2026-0001',
      clientName: 'K. Rajendran (Plant Head)',
      companyName: 'Shri Ram Mills & Spinning Ltd',
      email: 'plant@shriramtextiles.com',
      phone: '+91 98765 11223',
      locationCity: 'Coimbatore',
      source: 'Direct Phone Enquiry',
      stage: LeadStage.CONTACTED,
      estimatedValue: 145000,
      notes: 'Customer urgently needs 75kW VFD annual maintenance service and breakdown inspection.',
      assignedToId: salesUser.id,
    },
  });

  const lead2 = await prisma.lead.upsert({
    where: { leadNumber: 'ELC-LD-2026-0002' },
    update: {},
    create: {
      leadNumber: 'ELC-LD-2026-0002',
      clientName: 'N. Mohan (Chief Engineer)',
      companyName: 'Apex Steels & Forgings',
      email: 'mohan@apexsteels.in',
      phone: '+91 98440 99881',
      locationCity: 'Salem',
      source: 'Website Form',
      stage: LeadStage.NEW_LEAD,
      estimatedValue: 450000,
      notes: 'Requested enquiry for PCC 1600A Panel with Schneider ACB incomer.',
      assignedToId: salesUser.id,
    },
  });
  console.log(`✓ Seeded Leads: ${lead1.leadNumber}, ${lead2.leadNumber}`);

  // 4. Seed Converted Opportunity with Enquiry Type: Maintenance & Service (Workflow Step 1)
  const opp1 = await prisma.opportunity.upsert({
    where: { opportunityNumber: 'ELC-OPP-2026-0001' },
    update: {},
    create: {
      opportunityNumber: 'ELC-OPP-2026-0001',
      title: 'Annual Service & VFD Drive Tuning for Davangere Sugar Mill',
      enquiryType: EnquiryType.MAINTENANCE_AND_SERVICE,
      stage: OpportunityStage.ENQUIRY_SPEC_CAPTURED,
      estimatedValue: 85000,
      customerId: customer.id,
      assignedToId: salesUser.id,
      serviceDetailsJson: {
        natureOfWork: 'Service & Maintenance',
        controlSystemType: 'Centrifugal Cane Carrier VFD Drive',
        vfdModel: 'Schneider ATV630 90kW / ABB ACS880',
        plcModel: 'Siemens S7-1200 / HMI KTP700',
        serialNo: 'DRV-2024-8841',
        siteLocation: 'Davangere Plant Site',
        chargeableType: 'Chargeable',
        natureOfCall: 'Preventive Maintenance & Parameter Backup',
      },
      notes: 'Converted from initial inquiry. Moving to Quotation drafting.',
    },
  });
  console.log(`✓ Seeded Opportunity [Maintenance & Service]: ${opp1.opportunityNumber}`);

  // 5. Seed Real-time Workflow To-Do Tasks for Assigned Users
  const serviceMgr = userMap.get(Role.SERVICE_MANAGER);
  const financeUser = userMap.get(Role.FINANCE_USER);

  await prisma.task.upsert({
    where: { taskNumber: 'TSK-2026-0001' },
    update: {},
    create: {
      taskNumber: 'TSK-2026-0001',
      title: 'Convert Lead to Opportunity & Select Enquiry Type (Lead #ELC-LD-2026-0002)',
      description: 'Apex Steels submitted inquiry for PCC 1600A panel. Review and advance to Opportunity.',
      priority: TaskPriority.HIGH,
      status: TaskStatus.PENDING,
      sourceType: TaskSourceType.OPPORTUNITY_CONVERSION,
      sourceId: lead2.id,
      actionUrl: `/crm/leads/${lead2.id}`,
      dueDate: new Date(Date.now() + 86400000),
      assignedToId: salesUser.id,
    },
  });

  await prisma.task.upsert({
    where: { taskNumber: 'TSK-2026-0002' },
    update: {},
    create: {
      taskNumber: 'TSK-2026-0002',
      title: 'Draft Service Quotation for Opportunity #ELC-OPP-2026-0001',
      description: 'Davangere Sugar Mill VFD servicing. Prepare quotation matching official Quotation Format.',
      priority: TaskPriority.HIGH,
      status: TaskStatus.IN_PROGRESS,
      sourceType: TaskSourceType.CLIENT_QUOTATION_FOLLOWUP,
      sourceId: opp1.id,
      actionUrl: `/crm/opportunities/${opp1.id}`,
      dueDate: new Date(Date.now() + 43200000),
      assignedToId: salesUser.id,
    },
  });

  await prisma.task.upsert({
    where: { taskNumber: 'TSK-2026-0003' },
    update: {},
    create: {
      taskNumber: 'TSK-2026-0003',
      title: 'Verify Customer Bank & GST Details for Shri Ram Mills',
      description: 'New customer onboarding: Verify GSTIN 33AAECS5544K1Z1 and bank account details before Sales Order.',
      priority: TaskPriority.MEDIUM,
      status: TaskStatus.PENDING,
      sourceType: TaskSourceType.FINANCE_CUSTOMER_VERIFICATION,
      sourceId: customer.id,
      actionUrl: `/crm/customers/${customer.id}/verify`,
      dueDate: new Date(Date.now() + 172800000),
      assignedToId: financeUser.id,
    },
  });

  console.log('✓ Seeded Workflow To-Do Tasks across Sales, Service Manager, and Finance User.');
  console.log('🎉 Seeding successfully completed!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
