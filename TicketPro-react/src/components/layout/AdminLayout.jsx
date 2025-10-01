// 

import { Outlet } from 'react-router-dom';
import Siderbar from '@/components/layout/Siderbar';

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      <Siderbar />
      <main className="flex-1 overflow-y-auto p-6 ml-64">
        <Outlet />
      </main>
    </div>
  );
}
