import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  console.log("=> Data requested from page: " + searchParams.get("page"));

  await new Promise((resolve) => setTimeout(resolve, Math.random() * 1000));

  return Response.json({
    message: "A success response.",
  });
}
