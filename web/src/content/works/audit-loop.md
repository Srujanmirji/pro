---
title: AuditLoop (MineArena) — SEC 10-K Auditor Agent
year: 2026
role: Agentic AI & Evaluation Architecture
tags: [Python, Agentic AI, SEC XBRL, Pytest, Human-in-the-Loop]
repo: https://github.com/Srujanmirji/MINEARENA
---

AuditLoop is a human-in-the-loop financial filing auditor agent for **SEC 10-K** statements that extracts 13 core financial metrics, cross-checks accounting identities, and verifies values against SEC XBRL ground truth.

## Verification & Calibration Results

| Company | Accuracy | Reviewer Insight |
| --- | --- | --- |
| Apple (`AAPL`) | **100%** | Clean filing; 5 geographic segments sum to revenue |
| Microsoft (`MSFT`) | **100%** | Clean filing; derived values routed to human review |
| Walmart (`WMT`) | **100%** | Missing total-liabilities line derived; `A = L + E` variance escalated |
| Nvidia (`NVDA`) | **91.7%** | Genuine YoY anomalies (+65% revenue, +98% equity) flagged |
| Tesla (`TSLA`) | **91.7%** | Noncontrolling interest variance paused for live reviewer check |

## Product & Engineering Highlights

- **Zero Wrong Auto-Approvals:** Achieved **96.6% accuracy** across benchmark filings with **0 wrong auto-approvals** (36 auto-approved, 29 escalated, and all 53 values scored above `0.85` verified correct).
- **Dual-Extractor Scoring:** Independently compares a rule-based parser against an LLM quoting exact table rows (`0.45 × extractor agreement + 0.30 × label match + 0.25 × period/unit`).
- **Checkpoint & Auditability:** Pauses cleanly for reviewer approval/correction, resumes from saved checkpoints without double-processing, and records every human or automated decision in an append-only, hash-chained audit log (**24/24 E2E tests passing**).
- **Generalization:** Evaluated at **98/102** correct across 9 unseen companies (JPM, PFE, COST, HD, AMZN, GOOGL, PG, KO, COCO) with 0 wrong auto-approvals.
