'use client';

import React from 'react';
import {
  Users,
  FileSpreadsheet,
  Boxes,
  Hammer,
  Wrench,
  TrendingUp,
  AlertCircle,
  FileText,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { DashboardTodoList } from '@/components/dashboard/todo-list';
import { useAuth } from '@/context/auth-context';
import { AppModuleId } from '@electcare/shared-types';

export default function DashboardPage() {
  const { activeUser, canAccess } = useAuth();
  const kpis = [
    {
      title: 'Active RFQs & Leads',
      value: '24',
      sub: '₹1.84 Cr Pipeline',
      icon: Users,
      trend: '+12% this month',
      color: 'text-sky-600',
      bg: 'bg-sky-50',
    },
    {
      title: 'Pending Quotations',
      value: '14',
      sub: '4 awaiting MD discount',
      icon: FileSpreadsheet,
      trend: 'Avg Rev: 1.2',
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
    },
    {
      title: 'Shop-Floor Job Cards',
      value: '18',
      sub: '6 in Routine QC Testing',
      icon: Hammer,
      trend: 'IS 8623 Type-Tested',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      title: 'Open Service Tickets',
      value: '5',
      sub: '1 Emergency Breakdown',
      icon: Wrench,
      trend: 'SLA: 94.2%',
      color: 'text-rose-600',
      bg: 'bg-rose-50',
    },
  ];

  const allCards: Array<{
    id: AppModuleId;
    title: string;
    href: string;
    desc: string;
    icon: any;
    color: string;
    bg: string;
  }> = [
    { id: 'crm', title: '1. CRM & Leads', href: '/crm', desc: 'Leads, opportunities, customer finance KYC', icon: Users, color: 'text-sky-600', bg: 'bg-sky-50' },
    { id: 'sales', title: '2. Sales & Quotes', href: '/sales', desc: 'Quotation format & Internal Work Orders', icon: FileSpreadsheet, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { id: 'purchase', title: '3. Purchase (14-Stage)', href: '/purchase', desc: 'L1/L2/L3 ranking, MD approval & PO format', icon: Boxes, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'inventory', title: '4. Inventory & Stores', href: '/inventory', desc: 'Stock allocation, GRN QC & Stock Ledgers', icon: Hammer, color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 'service', title: '5. Field Service & MOM', href: '/service', desc: 'Visit allocation, SSR MOM, GPS & Photos', icon: Wrench, color: 'text-rose-600', bg: 'bg-rose-50' },
    { id: 'accounts', title: '6. Accounts (Tally)', href: '/accounts', desc: 'Vouchers F4-F9, P&L, Balance Sheet, GST', icon: FileText, color: 'text-emerald-700', bg: 'bg-emerald-50' },
    { id: 'print-formats', title: '7. Print Gallery', href: '/print-formats', desc: '5 Official Drive documents with 1-click print', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner / Corporate Greeting */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 p-6 rounded-2xl text-white shadow-md">
        <div>
          <div className="flex items-center space-x-2 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <span>ElectCare Solutions</span>
            <span>•</span>
            <span>Command Center</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            Industrial Control Panel ERP Cockpit
          </h1>
          <p className="text-slate-300 text-xs mt-1 max-w-2xl">
            Integrated engineering, supply chain, and service telemetry for PCC, MCC, APFC, and VFD/PLC Automation switchboards.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href="/sales"
            className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-sm transition-all flex items-center space-x-1.5"
          >
            <span>+ New Estimation</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.title}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">{kpi.title}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</h3>
                <p className="text-[11px] text-slate-600 font-medium mt-0.5">{kpi.sub}</p>
                <span className="inline-block mt-2 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {kpi.trend}
                </span>
              </div>
              <div className={`p-3 rounded-xl ${kpi.bg} ${kpi.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Primary Section: All Users Dashboard To-Do List */}
      <div>
        <DashboardTodoList />
      </div>

      {/* Quick Navigation to Authorized Modules (Strict Role-Based Access) */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Authorized Workspaces for {activeUser.role} ({activeUser.name})
          </h3>
          <span className="text-[11px] font-mono text-slate-400">
            {allCards.filter(c => canAccess(c.id)).length} Modules Visible
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {allCards
            .filter(c => canAccess(c.id))
            .map(c => {
              const Icon = c.icon;
              return (
                <a
                  key={c.id}
                  href={c.href}
                  className="p-4 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 transition-all text-left group shadow-sm hover:border-sky-300"
                >
                  <div className={`w-8 h-8 rounded-lg ${c.bg} ${c.color} flex items-center justify-center font-bold mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-xs text-slate-900">{c.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-1">{c.desc}</p>
                </a>
              );
            })}
        </div>
      </div>
    </div>
  );
}
