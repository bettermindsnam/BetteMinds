"use client";

import AdminPortal from "@/components/betterminds/admin-portal";
import { ErrorBoundary } from "@/components/betterminds/error-boundary";

export default function AdminPage() {
  return (
    <ErrorBoundary>
      <div data-theme="superadmin">
        <AdminPortal />
      </div>
    </ErrorBoundary>
  );
}
