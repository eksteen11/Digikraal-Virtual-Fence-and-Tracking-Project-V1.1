import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function AnalyticsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          View farm analytics and reports
        </p>
      </div>
      <div className="text-center py-12 text-muted-foreground">
        <p>Analytics features will be implemented by Agent 5.</p>
      </div>
    </div>
  );
}


