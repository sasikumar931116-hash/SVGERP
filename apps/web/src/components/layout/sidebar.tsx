'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  FileSpreadsheet,
  ShoppingCart,
  Boxes,
  Hammer,
  Wrench,
  CheckSquare,
  Printer,
  ShieldCheck,
  Settings,
  Landmark,
} from 'lucide-react';
import { useAuth } from '../../context/auth-context';
import { AppModuleId } from '@electcare/shared-types';

interface NavItem {
  id: AppModuleId;
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const allNavigation: NavItem[] = [
  { id: 'dashboard', name: 'Dashboard & To-Do', href: '/', icon: LayoutDashboard },
  { id: 'tasks', name: 'My Tasks & Approvals', href: '/tasks', icon: CheckSquare, badge: '5' },
  { id: 'crm', name: 'CRM & RFQs', href: '/crm', icon: Users },
  { id: 'sales', name: 'Sales & Estimations', href: '/sales', icon: FileSpreadsheet },
  { id: 'purchase', name: 'Purchase & Orders', href: '/purchase', icon: ShoppingCart },
  { id: 'inventory', name: 'Inventory & Stores', href: '/inventory', icon: Boxes },
  { id: 'manufacturing', name: 'Manufacturing & QC', href: '/manufacturing', icon: Hammer },
  { id: 'service', name: 'Field Service & AMC', href: '/service', icon: Wrench },
  { id: 'accounts', name: 'Accounts & Tally', href: '/accounts', icon: Landmark },
  { id: 'print-formats', name: 'Print Formats', href: '/print-formats', icon: Printer },
  { id: 'settings', name: 'Settings & RBAC', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { activeUser, canAccess } = useAuth();

  // Strict Role-Based Access Control: only render modules authorized for this role!
  const visibleNavigation = allNavigation.filter((item) => canAccess(item.id));

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 min-h-screen flex flex-col border-r border-slate-800 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-sky-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-sky-600/30">
          E
        </div>
        <div>
          <div className="font-bold text-sm text-white tracking-wide">ELECTCARE</div>
          <div className="text-[11px] text-sky-400 font-medium">Enterprise ERP v1.0</div>
        </div>
      </div>

      {/* Logged In Role Indicator */}
      <div className="px-4 py-2.5 bg-slate-950/70 border-b border-slate-800 text-xs">
        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span className="uppercase font-semibold tracking-wider">Active Login</span>
          <span className="px-1.5 py-0.5 rounded font-mono font-bold bg-sky-950 text-sky-300 border border-sky-800">
            {activeUser.role}
          </span>
        </div>
        <p className="font-bold text-slate-100 mt-0.5 truncate">{activeUser.name}</p>
        <p className="text-[10px] text-slate-400 truncate">{activeUser.designation}</p>
      </div>

      {/* Navigation (Filtered by RBAC) */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 flex justify-between items-center">
          <span>Authorized Modules</span>
          <span className="font-mono text-slate-500">({visibleNavigation.length})</span>
        </div>
        {visibleNavigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="bg-rose-500/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Quality Standard Footer Badge */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>IS 8623 / IEC 61439</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">
          Type-Tested Industrial Switchgear & Control Panels
        </p>
      </div>
    </aside>
  );
}
