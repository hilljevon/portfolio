import type { Metadata } from "next";
import ProjectPage from "@/components/user/ProjectPage";

export const metadata: Metadata = { title: "KeyClass: Weakly Supervised Clinical NLP" };

export default function Page() {
  return <ProjectPage slug="keyclass" />;
}
