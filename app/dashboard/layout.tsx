"use client";

import { ReactNode } from "react";
import DashboardLayout from "./_components/DashboardLayout";

export default function Layout({ children }: { children: ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}