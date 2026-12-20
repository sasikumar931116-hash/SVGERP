'use client';

import React from 'react';
import { Bell, Search, UserCircle } from 'lucide-react';
import { useAuth, ELECTCARE_USERS } from '../../context/auth-context';
import { Role } from '@electcare/shared-types';

export function Header() {
  const { activeUser, switchUser } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Search Input */}
      <div className="relative w-80">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search RFQs, Quotes (ELC-QT-...), POs, Vouchers..."
          className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-slate-800 placeholder:text-slate-400"
        />
      </div>

      {/* Right User Bar & Live Persona Switcher */}
      <div className="flex items-center space-x-4">
        {/* Live Persona Switcher Dropdown */}
        <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Login As:
          </span>
          <select
            value={activeUser.role}
            onChange={(e) => switchUser(e.target.value as Role)}
            className="text-xs font-semibold bg-white border border-slate-300 rounded px-2 py-1 text-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
          >
            <option value={Role.MD}>Venugopal S (MD / Full Access)</option>
            <option value={Role.SALES_USER}>Suresh Kumar (Sales User)</option>
            <option value={Role.SALES_MANAGER}>Anandhan P (Sales Manager)</option>
            <option value={Role.SALES_COORDINATOR}>Priya R (Sales Coordinator)</option>
            <option value={Role.SERVICE_COORDINATOR}>Sangeetha M (Service Coordinator)</option>
            <option value={Role.SERVICE_MANAGER}>Karthikeyan M (Service Manager)</option>
            <option value={Role.MAINTENANCE_USER}>T. Shanmugam (Maintenance User / Field Engg)</option>
            <option value={Role.SERVICE_CENTER_USER}>Saravanan K (Service Center User)</option>
            <option value={Role.PURCHASE_USER}>Prakash S (Purchase User)</option>
            <option value={Role.PURCHASE_MANAGER}>Venkatesh R (Purchase Manager)</option>
            <option value={Role.INVENTORY_USER}>Store In-charge (Inventory User)</option>
            <option value={Role.ACCOUNTS_USER}>Deepa Sundaram (Accounts User / Tally)</option>
            <option value={Role.FINANCE_USER}>Srinivasan R (Finance User / KYC)</option>
            <option value={Role.LOGISTICS_USER}>Murugan T (Logistics User)</option>
          </select>
        </div>

        {/* Live WebSocket Status */}
        <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Online</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
        </button>

        {/* User Profile Badge */}
        <div className="flex items-center space-x-2.5 pl-3 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-xs shadow-sm">
            {activeUser.avatarLetter}
          </div>
          <div className="text-left text-xs hidden md:block">
            <div className="font-bold text-slate-800 leading-tight">{activeUser.name}</div>
            <div className="text-[10px] text-slate-500 leading-tight font-medium">{activeUser.designation}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
