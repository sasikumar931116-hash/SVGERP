import { Controller, Get, Post, Patch, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CrmService } from './crm.service';
import { LeadStage, EnquiryType, FinanceVerificationStatus } from '@electcare/shared-types';

@ApiTags('CRM & Technical Enquiries')
@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('leads')
  @ApiOperation({ summary: 'List all leads (filterable by stage)' })
  async getLeads(@Query('stage') stage?: LeadStage) {
    const data = await this.crmService.getLeads(stage);
    return { success: true, count: data.length, data };
  }

  @Post('leads')
  @ApiOperation({ summary: 'Create new lead by Sales User (triggers Sales User To-Do)' })
  async createLead(@Body() body: any) {
    const data = await this.crmService.createLead(body);
    return {
      success: true,
      message: 'Lead created successfully and follow-up assigned to Sales User',
      data,
    };
  }

  @Post('leads/:id/convert')
  @ApiOperation({
    summary: 'Convert Lead to Opportunity with Enquiry Type selection (Workflow Step 2 & 3)',
  })
  async convertLead(
    @Param('id') leadId: string,
    @Body()
    body: {
      title: string;
      enquiryType: EnquiryType;
      customerId?: string;
      customerData?: any;
      serviceDetails?: any;
      panelSpecs?: any;
      estimatedValue?: number;
    },
  ) {
    const data = await this.crmService.convertLeadToOpportunity(leadId, body);
    return {
      success: true,
      message:
        'Lead converted to Opportunity. Enquiry type selected and Quotation task dispatched.',
      data,
    };
  }

  @Get('opportunities')
  @ApiOperation({ summary: 'List opportunities (filterable by enquiryType)' })
  async getOpportunities(@Query('enquiryType') enquiryType?: EnquiryType) {
    const data = await this.crmService.getOpportunities(enquiryType);
    return { success: true, count: data.length, data };
  }

  @Get('opportunities/:id')
  @ApiOperation({ summary: 'Get Opportunity detail by ID' })
  async getOpportunity(@Param('id') id: string) {
    const data = await this.crmService.getOpportunityById(id);
    return { success: true, data };
  }

  @Get('customers')
  @ApiOperation({ summary: 'List all Customers with Bank & GST finance verification status' })
  async getCustomers() {
    const data = await this.crmService.getCustomers();
    return { success: true, count: data.length, data };
  }

  @Patch('customers/:id/verify-finance')
  @ApiOperation({
    summary: 'Finance User: Verify Bank Details + GST Details (Workflow Requirement)',
  })
  async verifyCustomer(
    @Param('id') customerId: string,
    @Body()
    body: {
      status: FinanceVerificationStatus;
      remarks: string;
      verifiedBy: string;
    },
  ) {
    const data = await this.crmService.verifyCustomerDetails(customerId, body);
    return {
      success: true,
      message: `Customer finance details successfully updated to ${body.status}`,
      data,
    };
  }
}
