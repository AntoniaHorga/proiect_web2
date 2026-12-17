import { checkDatabase } from "@/server/db/health";

// Public route (D-015): it returns only the status of the app and of the database.
export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  if (await checkDatabase()) {
    return Response.json({ status: "ok", database: "ok" });
  }
  return Response.json(
    { status: "error", database: "unreachable" },
    { status: 503 },
  );
}
