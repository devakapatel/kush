export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name") ?? "friend";

  return Response.json({
    message: `Hello, ${name}!`,
    timestamp: new Date().toISOString(),
    region: request.cf?.city ?? "unknown",
    colo: request.cf?.colo ?? "unknown",
  });
}
