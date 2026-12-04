import { auth } from "@clerk/nextjs/server";
import { AgentDashboard } from "./agent-dashboard";

export default async function DashboardPage() {
  const { isAuthenticated, redirectToSignIn } = await auth();
  if (!isAuthenticated) return redirectToSignIn();

  return <AgentDashboard />;
}
