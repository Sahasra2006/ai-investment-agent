# AI Investment Research Agent

🌐 **Live Demo:** https://ai-investment-agent-delta.vercel.app/  
📂 **GitHub Repository:** https://github.com/Sahasra2006/ai-investment-agent

## Overview
AI Investment Research Agent is an AI-powered web application that analyzes companies and generates investment recommendations using Google Gemini 2.5 Flash and LangGraph.js. Users simply enter a company name, and the application returns a detailed AI-generated investment report containing the stock ticker, recommendation, confidence score, strengths, risks, and investment summary.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- LangGraph.js
- LangChain.js
- Google Gemini 2.5 Flash
- Zod
- dotenv

## Features
- AI-powered company research
- LangGraph workflow orchestration
- Investment recommendation
- AI-generated confidence score
- Company strengths and risks analysis
- Responsive UI
- Next.js API Routes

## How to Run

### Clone the repository

```bash
git clone https://github.com/Sahasra2006/ai-investment-agent.git
cd ai-investment-agent
```

### Install dependencies

```bash
npm install
```

### Create `.env.local`

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

### Start the application

```bash
npm run dev
```
Open **http://localhost:3000**

## How It Works
1. User enters a company name.
2. Frontend sends a request to `/api/research`.
3. LangGraph executes the workflow.
4. Research Node gathers company information using Google Gemini.
5. Investment Board Node evaluates the research.
6. The application returns:
   - Company Name
   - Stock Ticker
   - Recommendation
   - Confidence Score
   - Strengths
   - Risks
   - Investment Summary
7. Results are displayed on the dashboard.

## Project Architecture

```
User
   │
   ▼
Next.js Frontend
   │
   ▼
API Route
   │
   ▼
LangGraph
   │
   ├── Research Node
   └── Investment Board Node
   │
   ▼
Google Gemini 2.5 Flash
   │
   ▼
Investment Report
```

## Key Decisions & Trade-offs

### Decisions
- Used LangGraph.js to create a modular AI workflow.
- Used Google Gemini 2.5 Flash for fast AI inference.
- Built the frontend with Next.js App Router.
- Used Tailwind CSS for a clean responsive interface.
- Used TypeScript for better maintainability.

### Trade-offs
- Analysis is generated using an LLM rather than live financial APIs.
- Confidence scores are AI-generated estimates.
- Free-tier Gemini API has request limits.

## Example Runs

### Apple

**Recommendation:** INVEST

**Confidence:** 95%

**Strengths**
- Strong ecosystem
- Excellent financial performance
- High customer loyalty

**Risks**
- Regulatory pressure
- Premium pricing
- Dependence on iPhone revenue

### Microsoft

**Recommendation:** INVEST

**Confidence:** 94%

**Strengths**
- Cloud leadership
- Strong AI investments
- Diversified business

**Risks**
- Regulatory challenges
- Cloud competition
- Infrastructure costs

### Intel

**Recommendation:** PASS

**Confidence:** 80%

**Strengths**
- Semiconductor expertise
- Manufacturing expansion
- Enterprise partnerships

**Risks**
- Strong competition
- Declining market share
- Execution risks

## Future Improvements

- Integrate live financial market APIs (e.g., Yahoo Finance or Alpha Vantage) for real-time financial data.
- Include financial ratios such as P/E, EPS, revenue growth, and debt-to-equity in the analysis.
- Add historical stock price charts and trend visualizations.
- Export investment reports as PDF files.
- Cache previous analyses to reduce API calls and improve response time.
- Improve confidence score calculation using quantitative financial metrics instead of relying solely on LLM output.
- Add user authentication and report history.

## LLM Used

**Provider:** Google Gemini
**Model:** Gemini 2.5 Flash
Google Gemini is integrated through LangChain.js and LangGraph.js to perform company research and generate investment recommendations.

## Author
**Sahasra Pottabathina**
