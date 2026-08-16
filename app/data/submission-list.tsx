import { env } from "cloudflare:workers";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Submission = {
  id: number;
  name: string;
  phone: string;
  message: string;
  created_at: string;
};

export async function SubmissionList() {
  const { results } = await env.kush_db
    .prepare("SELECT id, name, phone, message, created_at FROM submissions ORDER BY id DESC")
    .all<Submission>();

  return (
    <>
      <p className="mt-2 text-sm text-muted-foreground">
        {results.length} row{results.length === 1 ? "" : "s"} from D1.
      </p>

      <div className="mt-8 flex flex-col gap-4">
        {results.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-sm text-muted-foreground">
              No submissions yet.
            </CardContent>
          </Card>
        ) : (
          results.map((row) => (
            <Card key={row.id}>
              <CardHeader className="flex-row items-baseline justify-between gap-4">
                <CardTitle>{row.name}</CardTitle>
                <span className="text-xs text-muted-foreground">{row.created_at}</span>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p className="text-sm text-muted-foreground">{row.phone}</p>
                <p className="text-sm">{row.message}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </>
  );
}