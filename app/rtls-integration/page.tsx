import type { Metadata } from "next";
import ProjectPage from "@/components/user/ProjectPage";

export const metadata: Metadata = { title: "RTLS & Environmental Monitoring Rollout" };

export default function Page() {
  return <ProjectPage slug="rtls-integration" />;
}
