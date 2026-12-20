'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Role, AppModuleId, ROLE_PERMISSIONS, isModuleAllowed } from '@electcare/shared-types';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  designation: string;
  avatarLetter: string;
}

export const ELECTCARE_USERS: Record<Role, UserProfile> = {
  [Role.MD]: {
    id: 'usr-md-01',
    name: 'Venugopal S',
    email: 'venugopal@svgelectric.com',
    role: Role.MD,
    designation: 'Managing Director & CEO',
    avatarLetter: 'V',
  },
  [Role.SALES_USER]: {
    id: 'usr-sales-01',
    name: 'Suresh Kumar',
    email: 'suresh@svgelectric.com',
    role: Role.SALES_USER,
    designation: 'Senior Sales Engineer',
    avatarLetter: 'S',
  },
  [Role.SALES_MANAGER]: {
    id: 'usr-sales-mgr-01',
    name: 'Anandhan P',
    email: 'anandhan@svgelectric.com',
    role: Role.SALES_MANAGER,
    designation: 'Sales Manager',
    avatarLetter: 'A',
  },
  [Role.SALES_COORDINATOR]: {
    id: 'usr-sales-coord-01',
    name: 'Priya R',
    email: 'priya@svgelectric.com',
    role: Role.SALES_COORDINATOR,
    designation: 'Sales Coordinator',
    avatarLetter: 'P',
  },
  [Role.SERVICE_COORDINATOR]: {
    id: 'usr-srv-coord-01',
    name: 'Sangeetha M',
    email: 'sangeetha@svgelectric.com',
    role: Role.SERVICE_COORDINATOR,
    designation: 'Service Coordinator',
    avatarLetter: 'S',
  },
  [Role.SERVICE_MANAGER]: {
    id: 'usr-srv-mgr-01',
    name: 'Karthikeyan M',
    email: 'karthikeyan@svgelectric.com',
    role: Role.SERVICE_MANAGER,
    designation: 'Field Service Manager',
    avatarLetter: 'K',
  },
  [Role.MAINTENANCE_USER]: {
    id: 'usr-maint-01',
    name: 'Mr. T. Shanmugam',
    email: 'shanmugam@svgelectric.com',
    role: Role.MAINTENANCE_USER,
    designation: 'Sr. Field Service Engineer (SVG-0001)',
    avatarLetter: 'T',
  },
  [Role.SERVICE_CENTER_USER]: {
    id: 'usr-srv-center-01',
    name: 'Saravanan K',
    email: 'saravanan@svgelectric.com',
    role: Role.SERVICE_CENTER_USER,
    designation: 'Repair & Service Center Specialist',
    avatarLetter: 'S',
  },
  [Role.PURCHASE_USER]: {
    id: 'usr-purch-01',
    name: 'Prakash S',
    email: 'prakash@svgelectric.com',
    role: Role.PURCHASE_USER,
    designation: 'Procurement Engineer',
    avatarLetter: 'P',
  },
  [Role.PURCHASE_MANAGER]: {
    id: 'usr-purch-mgr-01',
    name: 'Venkatesh R',
    email: 'venkatesh@svgelectric.com',
    role: Role.PURCHASE_MANAGER,
    designation: 'Purchase & Supply Chain Manager',
    avatarLetter: 'V',
  },
  [Role.INVENTORY_USER]: {
    id: 'usr-inv-01',
    name: 'M. Chinnathambi',
    email: 'stores@svgelectric.com',
    role: Role.INVENTORY_USER,
    designation: 'Stores In-charge & Warehouse Manager',
    avatarLetter: 'M',
  },
  [Role.ACCOUNTS_USER]: {
    id: 'usr-acc-01',
    name: 'Deepa Sundaram',
    email: 'accounts@svgelectric.com',
    role: Role.ACCOUNTS_USER,
    designation: 'Accounts Executive',
    avatarLetter: 'D',
  },
  [Role.FINANCE_USER]: {
    id: 'usr-fin-01',
    name: 'Srinivasan R',
    email: 'finance@svgelectric.com',
    role: Role.FINANCE_USER,
    designation: 'Finance Controller & Compliance Head',
    avatarLetter: 'S',
  },
  [Role.LOGISTICS_USER]: {
    id: 'usr-log-01',
    name: 'Murugan T',
    email: 'logistics@svgelectric.com',
    role: Role.LOGISTICS_USER,
    designation: 'Dispatch & Logistics Officer',
    avatarLetter: 'M',
  },
  [Role.CLIENT]: {
    id: 'usr-client-01',
    name: 'Client Representative',
    email: 'client@client.com',
    role: Role.CLIENT,
    designation: 'Customer Portal Contact',
    avatarLetter: 'C',
  },
};

interface AuthContextType {
  activeUser: UserProfile;
  switchUser: (role: Role) => void;
  canAccess: (moduleId: AppModuleId) => boolean;
  allowedModules: AppModuleId[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [activeRole, setActiveRole] = useState<Role>(Role.MD);

  // Load from localStorage if present
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('electcare_active_role');
      if (saved && Object.values(Role).includes(saved as Role)) {
        setActiveRole(saved as Role);
      }
    }
  }, []);

  const switchUser = (role: Role) => {
    setActiveRole(role);
    if (typeof window !== 'undefined') {
      localStorage.setItem('electcare_active_role', role);
    }
  };

  const activeUser = ELECTCARE_USERS[activeRole] || ELECTCARE_USERS[Role.MD];
  const allowedModules = ROLE_PERMISSIONS[activeRole] || [];

  const canAccess = (moduleId: AppModuleId): boolean => {
    return isModuleAllowed(activeRole, moduleId);
  };

  return (
    <AuthContext.Provider value={{ activeUser, switchUser, canAccess, allowedModules }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
