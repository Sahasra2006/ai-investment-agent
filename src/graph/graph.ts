import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import type { GraphState as GraphStateType } from "@/types/state";
import { researchNode } from "@/nodes/researchNode";
import { investmentBoard } from "@/nodes/investmentBoard";

const StateAnnotation = Annotation.Root({
    company: Annotation<string>(),
    ticker: Annotation<string | undefined>(),
    financialData: Annotation<GraphStateType["financialData"]>(),
    strengths: Annotation<string[] | undefined>(),
    risks: Annotation<string[] | undefined>(),
    decision: Annotation<"INVEST" | "PASS" | undefined>(),
    confidence: Annotation<number | undefined>(),
    reasoning: Annotation<string | undefined>(),
    response: Annotation<string | undefined>(),
});

export const investmentGraph = new StateGraph(StateAnnotation)
    .addNode("researchNode", researchNode)
    .addNode("investmentBoard", investmentBoard)

    .addEdge(START, "researchNode")
    .addEdge("researchNode", "investmentBoard")
    .addEdge("investmentBoard", END)

    .compile();