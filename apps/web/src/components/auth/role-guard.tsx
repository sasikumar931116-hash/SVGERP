'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/auth-context';
import { AppModuleId } from '@electcare/shared-types';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

interface RoleGuardProps {
  moduleId: AppModuleId;
  children: React.ReactNode;
}

export function RoleGuard({ moduleId, children }: RoleGuardProps) {
  const { activeUser, canAccess } = useAuth();

  if (!canAccess(moduleId)) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-lg w-full p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Module Access Restricted
          </h2>

          <p className="text-xs text-slate-600 leading-relaxed">
            Your active login persona <span className="font-bold text-slate-900 font-mono">[{activeUser.role}]</span> ({activeUser.name}) does not have permission to access the <span className="font-bold text-slate-900 uppercase">[{moduleId}]</span> module under ElectCare Enterprise RBAC governance.
          </p>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-left text-[11px] text-slate-700 space-y-1">
            <p className="font-bold uppercase text-[10px] text-slate-500">How to proceed:</p>
            <p>1. Switch your active role using the <strong>Login As</strong> selector in the top right header (e.g. to MD or Accounts User).</p>
            <p>2. Or return to your authorized workspace below.</p>
          </div>

          <div className="pt-2 flex justify-center space-x-3">
            <Link
              href="/"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold shadow flex items-center space-x-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
