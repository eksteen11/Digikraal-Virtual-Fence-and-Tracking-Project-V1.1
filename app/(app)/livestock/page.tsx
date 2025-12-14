import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function LivestockPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Livestock</h1>
        <p className="text-muted-foreground">
          Manage and monitor your livestock
        </p>
      </div>
      <div className="text-center py-12 text-muted-foreground">
        <p>Livestock management features will be implemented by Agent 5.</p>
      </div>
    </div>
  );
}


