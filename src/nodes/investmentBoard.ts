import { z } from "zod";
import { model } from "@/lib/gemini";
import { GraphState } from "@/types/state";

const InvestmentSchema = z.object({
    ticker: z.string(),
    decision: z.enum(["INVEST", "PASS"]),
    confidence: z.number(),
    strengths: z.array(z.string()),
    risks: z.array(z.string()),
    reasoning: z.string(),
});

export async function investmentBoard(
    state: GraphState
): Promise<GraphState> {

    const structuredModel = model.withStructuredOutput(InvestmentSchema);

    const result = await structuredModel.invoke(`
You are Warren Buffett's Chief Investment Officer.

Based on the following company research:

${state.response}

Make an investment recommendation.

Decision rules:
- INVEST only if fundamentals are strong.
- PASS if risks outweigh strengths.

Return:

- ticker
- decision
- confidence (0-100)
- strengths (3)
- risks (3)
- reasoning
`);

    return {
        ...state,
        ticker: result.ticker,
        decision: result.decision,
        confidence: result.confidence,
        strengths: result.strengths,
        risks: result.risks,
        reasoning: result.reasoning,
    };
}