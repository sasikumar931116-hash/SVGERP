'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  CheckSquare,
  ShieldCheck,
  Wrench,
  FileSpreadsheet,
  Building,
  UserCheck,
} from 'lucide-react';
import { TaskPriority, TaskStatus, TaskSourceType, Role } from '@electcare/shared-types';
import { useAuth } from '@/context/auth-context';

interface TaskItem {
  id: string;
  taskNumber: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  sourceType: TaskSourceType;
  sourceId: string;
  actionUrl: string;
  dueDate: string;
  assignedRole: Role;
  assignedToName: string;
}

const workflowTasks: TaskItem[] = [
  {
    id: 'tsk-001',
    taskNumber: 'TSK-2026-0001',
    title: 'Qualify Lead & Convert to Opportunity: Apex Steels (#ELC-LD-2026-0002)',
    description: 'PCC 1600A inquiry received. Convert to Opportunity and select Enquiry Type (New Panel Manufacturing).',
    priority: TaskPriority.HIGH,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.OPPORTUNITY_CONVERSION,
    sourceId: 'ELC-LD-2026-0002',
    actionUrl: '/crm',
    dueDate: 'Today, 4:00 PM',
    assignedRole: Role.SALES_USER,
    assignedToName: 'Suresh Kumar (Sales User)',
  },
  {
    id: 'tsk-002',
    taskNumber: 'TSK-2026-0002',
    title: 'Draft Quotation for Opportunity #ELC-OPP-2026-0001 (Davangere Sugar Mill)',
    description: 'Enquiry Type: Maintenance & Service. Prepare service quotation and submit for Service Manager approval.',
    priority: TaskPriority.HIGH,
    status: TaskStatus.IN_PROGRESS,
    sourceType: TaskSourceType.CLIENT_QUOTATION_FOLLOWUP,
    sourceId: 'ELC-OPP-2026-0001',
    actionUrl: '/sales',
    dueDate: 'Tomorrow, 11:30 AM',
    assignedRole: Role.SALES_USER,
    assignedToName: 'Suresh Kumar (Sales User)',
  },
  {
    id: 'tsk-003',
    taskNumber: 'TSK-2026-0003',
    title: 'Review & Approve Service Quotation #ELC-QT-0089',
    description: 'Quotation for Davangere Sugar Mill (₹85,000) awaits Service Manager technical vetting before client dispatch.',
    priority: TaskPriority.CRITICAL,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.QUOTATION_SERVICE_APPROVAL,
    sourceId: 'ELC-QT-2026-0089',
    actionUrl: '/sales',
    dueDate: 'Urgent (Within 4h)',
    assignedRole: Role.SERVICE_MANAGER,
    assignedToName: 'Karthikeyan M (Service Manager)',
  },
  {
    id: 'tsk-004',
    taskNumber: 'TSK-2026-0004',
    title: 'Verify Customer Bank & GST Details: Shri Ram Mills & Spinning Ltd',
    description: 'Sales User requested verification of GSTIN 33AAECS5544K1Z1 and bank details before Internal Work Order.',
    priority: TaskPriority.HIGH,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.FINANCE_CUSTOMER_VERIFICATION,
    sourceId: 'CUST-0002',
    actionUrl: '/crm',
    dueDate: 'Today, 6:00 PM',
    assignedRole: Role.FINANCE_USER,
    assignedToName: 'Srinivasan R (Finance User)',
  },
  {
    id: 'tsk-005',
    taskNumber: 'TSK-2026-0005',
    title: 'Approve L1 Vendor Quotation Analysis for PR #ELC-PR-2026-0001',
    description: 'Quotation analysis: Schneider Electric (L1: ₹4,98,000) vs Siemens vs L&T. MD approval required before PO issuance.',
    priority: TaskPriority.URGENT,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.QUOTATION_ANALYSIS_APPROVAL,
    sourceId: 'ELC-QA-2026-0001',
    actionUrl: '/purchase',
    dueDate: 'Today, 5:30 PM',
    assignedRole: Role.MD,
    assignedToName: 'Venugopal S (Managing Director)',
  },
  {
    id: 'tsk-006',
    taskNumber: 'TSK-2026-0006',
    title: 'Check Stock & Prepare Materials for Sales Order #ELC-SO-2026-0001',
    description: 'Inventory User to verify raw material stock. If in stock: allocate; if out of stock: auto-create Material Purchase Request.',
    priority: TaskPriority.HIGH,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.MATERIAL_PURCHASE_REQUEST,
    sourceId: 'ELC-MREQ-2026-0001',
    actionUrl: '/inventory',
    dueDate: 'Today, 3:00 PM',
    assignedRole: Role.INVENTORY_USER,
    assignedToName: 'Store In-charge (Inventory User)',
  },
  {
    id: 'tsk-007',
    taskNumber: 'TSK-2026-0007',
    title: 'Allocate Maintenance User for Site Visit (Internal Work Order #IWO-0012)',
    description: 'Service Coordinator requested site engineer allocation for 90kW VFD drive parameter tuning at Davangere.',
    priority: TaskPriority.HIGH,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.MAINTENANCE_VISIT_ALLOCATION,
    sourceId: 'IWO-2026-0012',
    actionUrl: '/service',
    dueDate: 'Tomorrow, 10:00 AM',
    assignedRole: Role.SERVICE_MANAGER,
    assignedToName: 'Karthikeyan M (Service Manager)',
  },
  {
    id: 'tsk-008',
    taskNumber: 'TSK-2026-0008',
    title: 'Complete Site Visit & Submit Site Service Report / MOM',
    description: 'Execute site inspection at Davangere Sugar Company. Fill voltage/current log and obtain client signature.',
    priority: TaskPriority.URGENT,
    status: TaskStatus.IN_PROGRESS,
    sourceType: TaskSourceType.MAINTENANCE_VISIT_EXECUTION,
    sourceId: 'ELC-SVR-2026-0001',
    actionUrl: '/service',
    dueDate: 'Site Visit Date: Today',
    assignedRole: Role.MAINTENANCE_USER,
    assignedToName: 'Manojkumar V (Maintenance User)',
  },
  {
    id: 'tsk-009',
    taskNumber: 'TSK-2026-0009',
    title: 'Prepare Proforma Invoice for Flow 3 Advance Service (Ishaa Solutions)',
    description: 'Service Coordinator requested Proforma Invoice with 18% GST breakdown for advance client remittance before visit.',
    priority: TaskPriority.MEDIUM,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.PROFORMA_INVOICE_PREPARATION,
    sourceId: 'SVG-SRV-2026-0002',
    actionUrl: '/service',
    dueDate: 'Tomorrow, 2:00 PM',
    assignedRole: Role.ACCOUNTS_USER,
    assignedToName: 'Deepa Sundaram (Accounts User)',
  },
  {
    id: 'tsk-010',
    taskNumber: 'TSK-2026-0010',
    title: 'Review & Approve Engineering Quotation #ELC/QTN/2026-27/0048 (Salem Steel)',
    description: '400kVAR APFC Panel with 12-Stage Microprocessor Controller (₹3,36,300). Sales Manager / MD approval required before dispatching to client.',
    priority: TaskPriority.CRITICAL,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.QUOTATION_SERVICE_APPROVAL,
    sourceId: 'ELC/QTN/2026-27/0048',
    actionUrl: '/sales',
    dueDate: 'Urgent (Within 2h)',
    assignedRole: Role.SALES_MANAGER,
    assignedToName: 'Anandhan P (Sales Manager)',
  },
  {
    id: 'tsk-011',
    taskNumber: 'TSK-2026-0011',
    title: 'SOP Travel Sanction: Saudi Arabia Riyadh Trip (#ELC-TRV-2026-0015)',
    description: 'Top Priority International flight & visa booking for Sr. Engineer T. Shanmugam to Al-Marai Dairy & Beverages Co.',
    priority: TaskPriority.CRITICAL,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.MAINTENANCE_VISIT_ALLOCATION,
    sourceId: 'ELC-TRV-2026-0015',
    actionUrl: '/service',
    dueDate: 'Urgent (MD Approval)',
    assignedRole: Role.MD,
    assignedToName: 'Venugopal S (Managing Director)',
  },
  {
    id: 'tsk-012',
    taskNumber: 'TSK-2026-0012',
    title: 'Tier-2 Review: Engineer Daily Expenses & DA (#ELC-EXP-2026-0042)',
    description: 'Verify 3 days site DA (@ ₹600/day = ₹1,800) + travel & toll bills (₹4,850) for Eng. T. Shanmugam at Davangere Sugar.',
    priority: TaskPriority.HIGH,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.MAINTENANCE_VISIT_EXECUTION,
    sourceId: 'ELC-EXP-2026-0042',
    actionUrl: '/service',
    dueDate: 'Today, 5:00 PM',
    assignedRole: Role.SERVICE_COORDINATOR,
    assignedToName: 'Karthikeyan M (Service Coordinator)',
  },
  {
    id: 'tsk-013',
    taskNumber: 'TSK-2026-0013',
    title: 'Site Arrival Protocol: Verify GPS Geo-stamp & 6-Item PPE Photo Check',
    description: 'Mandatory 7-Step Site Arrival Protocol compliance verification at Davangere Substation for Ticket #SVG-SRV-2026-0001.',
    priority: TaskPriority.HIGH,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.MAINTENANCE_VISIT_EXECUTION,
    sourceId: 'SVG-SRV-2026-0001',
    actionUrl: '/service',
    dueDate: 'On Arrival',
    assignedRole: Role.MAINTENANCE_USER,
    assignedToName: 'T. Shanmugam (Maintenance Engineer)',
  },
  {
    id: 'tsk-014',
    taskNumber: 'TSK-2026-0014',
    title: 'Low Stock Alert: SIMATIC HMI KP700 Comfort at Reorder Level (2 Nos)',
    description: 'Stock at reorder minimum. Create Material Purchase Requisition (PR) to avoid project panel fabrication delay.',
    priority: TaskPriority.HIGH,
    status: TaskStatus.PENDING,
    sourceType: TaskSourceType.MATERIAL_PURCHASE_REQUEST,
    sourceId: 'ELC-HMI-SIE-KP700',
    actionUrl: '/inventory',
    dueDate: 'Today, 6:00 PM',
    assignedRole: Role.PURCHASE_USER,
    assignedToName: 'Prakash S (Purchase Executive)',
  },
];

export function DashboardTodoList() {
  const { activeUser } = useAuth();
  const [tasks, setTasks] = useState<TaskItem[]>(workflowTasks);
  const [selectedRole, setSelectedRole] = useState<string>(activeUser?.role || 'ALL');

  // Sync with active login persona
  React.useEffect(() => {
    if (activeUser?.role) {
      if (activeUser.role === Role.MD) {
        setSelectedRole('ALL');
      } else {
        setSelectedRole(activeUser.role);
      }
    }
  }, [activeUser?.role]);

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextStatus =
            t.status === TaskStatus.COMPLETED ? TaskStatus.PENDING : TaskStatus.COMPLETED;
          return { ...t, status: nextStatus };
        }
        return t;
      }),
    );
  };

  const filteredTasks = tasks.filter((t) => {
    if (selectedRole === 'ALL') return true;
    return t.assignedRole === selectedRole;
  });

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case TaskPriority.CRITICAL:
        return 'bg-rose-100 text-rose-700 border-rose-200';
      case TaskPriority.URGENT:
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case TaskPriority.HIGH:
        return 'bg-sky-100 text-sky-800 border-sky-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const pendingCount = filteredTasks.filter((t) => t.status !== TaskStatus.COMPLETED).length;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-slate-50/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-sky-600/10 text-sky-700 flex items-center justify-center font-bold">
            <CheckSquare className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-sm text-slate-800 tracking-tight">
                Universal Workflow Action Center & To-Do List
              </h2>
              <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {pendingCount} Pending Action{pendingCount !== 1 ? 's' : ''}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Live role-based task queues auto-generated from Electcare Sales, Maintenance & Purchase workflows.
            </p>
          </div>
        </div>

        {/* Role Filter Dropdown */}
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-slate-500 font-semibold text-[11px]">Filter by User Role:</span>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          >
            <option value="ALL">All Roles (Overview)</option>
            <option value={Role.SALES_USER}>Sales User</option>
            <option value={Role.FINANCE_USER}>Finance User</option>
            <option value={Role.SERVICE_MANAGER}>Service Manager</option>
            <option value={Role.MAINTENANCE_USER}>Maintenance User</option>
            <option value={Role.ACCOUNTS_USER}>Accounts User</option>
          </select>
        </div>
      </div>

      {/* Task List Items */}
      <div className="divide-y divide-slate-100">
        {filteredTasks.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs">
            No pending tasks found for this role filter.
          </div>
        ) : (
          filteredTasks.map((task) => {
            const isDone = task.status === TaskStatus.COMPLETED;
            return (
              <div
                key={task.id}
                className={`p-4 transition-colors flex items-start justify-between gap-4 ${
                  isDone ? 'bg-slate-50/50 opacity-60' : 'hover:bg-sky-50/30'
                }`}
              >
                {/* Left Section */}
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                  <button
                    onClick={() => toggleTaskStatus(task.id)}
                    className="mt-0.5 flex-shrink-0 text-slate-300 hover:text-sky-600 transition-colors"
                  >
                    <CheckCircle2
                      className={`w-5 h-5 ${
                        isDone ? 'text-emerald-500 fill-emerald-100' : 'text-slate-300'
                      }`}
                    />
                  </button>

                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {task.taskNumber}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        Role: {task.assignedRole}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getPriorityBadge(
                          task.priority,
                        )}`}
                      >
                        {task.priority}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        Ref: {task.sourceId}
                      </span>
                    </div>

                    <h3
                      className={`text-xs font-bold ${
                        isDone ? 'line-through text-slate-400' : 'text-slate-900'
                      }`}
                    >
                      {task.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 line-clamp-2">
                      {task.description}
                    </p>

                    <div className="flex items-center space-x-4 text-[10px] text-slate-400 pt-1">
                      <div className="flex items-center space-x-1 text-slate-500">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>Deadline: <strong className="text-slate-700">{task.dueDate}</strong></span>
                      </div>
                      <div className="text-slate-500">
                        Assigned To: <span className="font-semibold text-slate-700">{task.assignedToName}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Action Button */}
                <div className="flex flex-col items-end justify-between self-stretch flex-shrink-0">
                  <a
                    href={task.actionUrl}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 hover:bg-sky-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-all"
                  >
                    <span>Execute Workflow Action</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[10px] text-slate-400 mt-2">
                    Status: <strong className="uppercase">{task.status}</strong>
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
