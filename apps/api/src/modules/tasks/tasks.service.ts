import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { TasksGateway } from './tasks.gateway';
import {
  TaskDto,
  CreateTaskDto,
  TaskPriority,
  TaskStatus,
  TaskSourceType,
} from '@electcare/shared-types';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  // In-memory / Prisma state for tasks
  private tasks: Map<string, TaskDto> = new Map();

  constructor(private readonly tasksGateway: TasksGateway) {
    this.seedInitialTasks();
  }

  private seedInitialTasks() {
    const sampleTasks: TaskDto[] = [
      {
        id: 'tsk-001',
        taskNumber: 'TSK-2026-0001',
        title: 'Review Technical RFQ for PCC 1600A Panel',
        description: 'Customer Lakshmi Mills requested busbar copper sizing and Schneider switchgear option.',
        priority: TaskPriority.HIGH,
        status: TaskStatus.PENDING,
        sourceType: TaskSourceType.ENQUIRY_RFQ,
        sourceId: 'ELC-RFQ-2026-0012',
        actionUrl: '/crm/enquiries/ELC-RFQ-2026-0012',
        assignedToId: 'usr-sales-01',
        assignedToName: 'Suresh Kumar (Sales Engg)',
        dueDate: new Date(Date.now() + 86400000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'tsk-002',
        taskNumber: 'TSK-2026-0002',
        title: 'Approve High-Value Discount (>15%) on Quote ELC-QT-0042',
        description: 'APFC 300 kVAR Panel quote requires MD discount approval for 18% special pricing.',
        priority: TaskPriority.CRITICAL,
        status: TaskStatus.PENDING,
        sourceType: TaskSourceType.QUOTATION_DISCOUNT_APPROVAL,
        sourceId: 'ELC-QT-2026-0042',
        actionUrl: '/sales/quotations/ELC-QT-2026-0042',
        assignedToId: 'usr-admin-01',
        assignedToName: 'Managing Director / Admin',
        dueDate: new Date(Date.now() + 43200000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'tsk-003',
        taskNumber: 'TSK-2026-0003',
        title: 'Inward Quality Check for 1600A ACB Delivery',
        description: 'Schneider EasyPact MVS ACB shipment arrived against PO-2026-0089. Perform GRN physical verification.',
        priority: TaskPriority.HIGH,
        status: TaskStatus.PENDING,
        sourceType: TaskSourceType.GRN_INSPECTION,
        sourceId: 'ELC-GRN-2026-0034',
        actionUrl: '/purchase/grn/ELC-GRN-2026-0034',
        assignedToId: 'usr-store-01',
        assignedToName: 'Ramesh Storekeeper',
        dueDate: new Date(Date.now() + 172800000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'tsk-004',
        taskNumber: 'TSK-2026-0004',
        title: 'Conduct Routine Megger & HV Dielectric Test (Job Card #JC-0112)',
        description: 'MCC 400A panel wiring completed. Execute Routine Test Certificate as per IS 8623 / IEC 61439.',
        priority: TaskPriority.URGENT,
        status: TaskStatus.PENDING,
        sourceType: TaskSourceType.QC_ROUTINE_TESTING,
        sourceId: 'ELC-JC-2026-0112',
        actionUrl: '/manufacturing/qc/ELC-JC-2026-0112',
        assignedToId: 'usr-qc-01',
        assignedToName: 'Karthik QC Inspector',
        dueDate: new Date(Date.now() + 28800000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'tsk-005',
        taskNumber: 'TSK-2026-0005',
        title: 'Urgent Breakdown Call: VFD Tripping at Textool Plant',
        description: 'Customer reports Overvoltage (OV) fault on 75kW VFD panel. Dispatch service engineer with spares.',
        priority: TaskPriority.CRITICAL,
        status: TaskStatus.IN_PROGRESS,
        sourceType: TaskSourceType.SERVICE_TICKET,
        sourceId: 'ELC-SRV-2026-0021',
        actionUrl: '/service/tickets/ELC-SRV-2026-0021',
        assignedToId: 'usr-service-01',
        assignedToName: 'Manojkumar (Field Service)',
        dueDate: new Date(Date.now() + 14400000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    sampleTasks.forEach((t) => this.tasks.set(t.id, t));
  }

  async getTasksForUser(userId?: string): Promise<TaskDto[]> {
    const all = Array.from(this.tasks.values());
    if (!userId || userId === 'all' || userId === 'usr-admin-01') {
      return all.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return all
      .filter((t) => t.assignedToId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createTask(dto: CreateTaskDto): Promise<TaskDto> {
    const id = `tsk-${Date.now().toString().slice(-4)}`;
    const taskNumber = `TSK-2026-${String(this.tasks.size + 1).padStart(4, '0')}`;
    const newTask: TaskDto = {
      id,
      taskNumber,
      title: dto.title,
      description: dto.description || '',
      priority: dto.priority || TaskPriority.MEDIUM,
      status: TaskStatus.PENDING,
      sourceType: dto.sourceType || TaskSourceType.MANUAL_TODO,
      sourceId: dto.sourceId || null,
      actionUrl: dto.actionUrl || null,
      dueDate: dto.dueDate || null,
      assignedToId: dto.assignedToId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.tasks.set(id, newTask);
    this.tasksGateway.notifyTaskAssigned(dto.assignedToId, newTask);
    return newTask;
  }

  async updateTaskStatus(id: string, status: TaskStatus): Promise<TaskDto> {
    const task = this.tasks.get(id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    task.status = status;
    task.updatedAt = new Date().toISOString();
    if (status === TaskStatus.COMPLETED) {
      task.completedAt = new Date().toISOString();
      this.tasksGateway.notifyTaskCompleted(task.assignedToId, task.id);
    } else {
      this.tasksGateway.notifyTaskUpdated(task.assignedToId, task);
    }

    this.tasks.set(id, task);
    return task;
  }
}
