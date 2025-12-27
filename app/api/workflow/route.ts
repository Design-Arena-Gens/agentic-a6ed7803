import { NextResponse } from "next/server";
import workflow from "../../../data/shorts-workflow.json";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const download = searchParams.get("download");

  if (download) {
    return new NextResponse(JSON.stringify(workflow, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename=\"youtube-shorts-ai-workflow.json\"`
      }
    });
  }

  return NextResponse.json(workflow);
}
