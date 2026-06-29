import { NextRequest, NextResponse } from "next/server";
import { investmentGraph } from "@/graph/graph";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const company = body.company;

        if (!company) {
            return NextResponse.json(
                { error: "Company name is required" },
                { status: 400 }
            );
        }

        const result = await investmentGraph.invoke({
            company,
        });

        console.log("GRAPH RESULT:");
        console.dir(result, { depth: null });

        return NextResponse.json(result);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                error: "Internal Server Error",
            },
            {
                status: 500,
            }
        );
    }
}