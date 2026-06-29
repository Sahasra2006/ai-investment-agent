export interface FinancialData {
    companyName?: string;
    sector?: string;
    industry?: string;
    marketCap?: number;
    currentPrice?: number;
    peRatio?: number;
    revenue?: number;
    profitMargin?: number;
    debtToEquity?: number;
    recommendation?: string;
}

export interface GraphState {
    company: string;
    ticker?: string;
    financialData?: FinancialData;
    strengths?: string[];
    risks?: string[];
    decision?: "INVEST" | "PASS";
    confidence?: number;
    reasoning?: string;
    response?: string;
}