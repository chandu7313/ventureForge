"use client";

import React, { useState } from "react";
import { ReportView, type TabId } from "@/components/report/ReportView";

export function PublicReport({ report }: { report: any }) {
  const [tab, setTab] = useState<TabId>("summary");
  return <ReportView report={report} mode="public" tab={tab} onTab={(t) => { setTab(t); window.scrollTo({ top: 0, behavior: "smooth" }); }} />;
}
