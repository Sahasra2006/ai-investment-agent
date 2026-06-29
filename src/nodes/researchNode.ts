import { model } from "@/lib/gemini";
import { GraphState } from "@/types/state";

export async function researchNode(
    state: GraphState
): Promise<GraphState> {

    const response = await model.invoke(`
You are a senior financial analyst.

Research the company "${state.company}" and provide:

- Official stock ticker
- Company overview
- Main products/services
- Top 3 business strengths
- Top 3 business risks
- Current market position
- Overall financial health (Excellent, Good, Average, Poor)

Keep the report concise and professional.
`);

    return {
        ...state,
        response: String(response.content),
    };
}