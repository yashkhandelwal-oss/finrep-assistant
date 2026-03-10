export interface DocSection { id: string; label: string; content: string }
export interface CiteSource { title: string; org: string; type: string; date: string; sections: DocSection[] }

export const citeSources: Record<string, CiteSource> = {
  "MSFT 10-K '24": {
    title: "Microsoft Corporation Annual Report", org: "Microsoft Corporation", type: "Form 10-K", date: "July 30, 2024",
    sections: [
      { id: "overview",    label: "Overview",        content: "Microsoft tests goodwill for impairment annually during the fourth quarter of its fiscal year, or more frequently if indicators of potential impairment exist. The impairment test is performed at the reporting unit level by comparing a reporting unit's fair value to its carrying value, including goodwill." },
      { id: "methodology", label: "Methodology",     content: "Microsoft uses a quantitative assessment that compares the fair value of each reporting unit, determined using a combination of a discounted cash flow (DCF) and market approach, to its carrying amount including goodwill. No qualitative pre-screen (Step 0) is applied prior to the quantitative assessment." },
      { id: "fairvalue",   label: "Fair Value",      content: "Fair value of each reporting unit is determined using the income approach (DCF) and the market approach (comparable publicly-traded company multiples). Both approaches are weighted based on the availability of market data and the nature of the reporting unit." },
      { id: "assumptions", label: "Key Assumptions", content: "Key assumptions include revenue growth rates reflecting historical performance and market conditions, operating margin projections, capital expenditure requirements, and a WACC specific to each reporting unit. Microsoft does not disclose specific WACC ranges publicly." },
      { id: "results",     label: "FY2024 Results",  content: "For fiscal year 2024, the estimated fair values of all reporting units substantially exceeded their respective carrying values, and no goodwill impairment was recognized. No triggering events occurred during the year requiring an interim impairment assessment." },
    ],
  },
  "ORCL 10-K '24": {
    title: "Oracle Corporation Annual Report", org: "Oracle Corporation", type: "Form 10-K", date: "June 30, 2024",
    sections: [
      { id: "overview",     label: "Overview",                content: "Oracle reviews goodwill for impairment annually and whenever events or changes in circumstances indicate that the carrying value may not be recoverable. Oracle applies a qualitative assessment (Step 0) before determining whether a quantitative test is necessary." },
      { id: "qualitative",  label: "Qualitative Assessment", content: "In performing the qualitative assessment, Oracle evaluates factors including macroeconomic conditions, industry and market considerations, cost factors, overall financial performance, and other relevant entity-specific events. If more likely than not that fair value exceeds carrying amount, no further testing is required." },
      { id: "quantitative", label: "Quantitative Test",      content: "When the qualitative assessment indicates a quantitative test is necessary, Oracle compares each reporting unit's fair value to its carrying value. If carrying amount exceeds fair value, an impairment charge is recognized. Fair value is estimated using a combination of income and market approaches." },
      { id: "units",        label: "Reporting Units",        content: "Oracle's reporting units are determined based on the level at which discrete financial information is available and reviewed by segment management. Goodwill is assigned to reporting units at the time of acquisition based on relative fair value allocation." },
      { id: "results",      label: "FY2024 Results",         content: "Based on its qualitative assessment, Oracle concluded that it was more likely than not that the fair value of each reporting unit exceeded its carrying amount. Accordingly, no quantitative impairment test was performed and no goodwill impairment was recognized for fiscal year 2024." },
    ],
  },
  "SAP 20-F '24": {
    title: "SAP SE Annual Report", org: "SAP SE", type: "Form 20-F", date: "March 20, 2024",
    sections: [
      { id: "overview", label: "Overview",        content: "SAP tests goodwill for impairment annually at the operating segment level during the first half of the fiscal year. SAP also monitors for triggering events throughout the year that could require an interim impairment assessment under IAS 36." },
      { id: "dcf",      label: "DCF Model",       content: "The recoverable amount of each CGU is determined based on value-in-use calculations using a multi-year DCF model. The projections cover a three-year detailed planning period, after which a terminal value is calculated using a perpetuity growth model." },
      { id: "wacc",     label: "WACC Disclosure", content: "The WACC used in FY2024 was 8.4% (FY2022: 8.1%), reflecting current market assessments of the time value of money and risks specific to each segment. SAP explicitly discloses WACC ranges by segment — considered best practice under IFRS." },
      { id: "growth",   label: "Terminal Growth", content: "Terminal growth rates range from 1.5% to 3.0% depending on the maturity and geographic exposure of each CGU. These rates are consistent with long-term GDP growth forecasts for the relevant markets." },
      { id: "results",  label: "FY2024 Results",  content: "The impairment test confirmed that the recoverable amount of each CGU substantially exceeded its carrying amount. No goodwill impairment was recognized. A 1pp increase in discount rate or 10% reduction in projected cash flows would not result in any impairment." },
    ],
  },
  "GOOGL 10-K '24": {
    title: "Alphabet Inc. Annual Report", org: "Alphabet Inc.", type: "Form 10-K", date: "February 2, 2024",
    sections: [
      { id: "overview",     label: "Overview",                 content: "Alphabet evaluates goodwill for impairment annually during the fourth quarter, or more frequently when events or changes in circumstances indicate that the carrying value may not be recoverable." },
      { id: "qualitative",  label: "Qualitative Assessment",  content: "Alphabet first assesses qualitative factors to determine whether it is more likely than not that the fair value of each reporting unit is less than its carrying amount, including macroeconomic conditions, industry trends, competitive dynamics, and entity-specific performance." },
      { id: "quantitative", label: "Quantitative Application", content: "If the qualitative assessment indicates that fair value may be less than carrying amount, Alphabet performs a quantitative impairment test using an income approach based on discounted future cash flows, with a discount rate reflecting the risk profile of the specific reporting unit." },
      { id: "results",      label: "FY2024 Results",           content: "Based on its qualitative assessment for all reporting units, Alphabet determined it was more likely than not that fair value exceeds carrying amount. No quantitative goodwill impairment test was performed and no goodwill impairment was recognized." },
    ],
  },
  "ASC 350-20": {
    title: "FASB ASC 350-20: Intangibles — Goodwill", org: "Financial Accounting Standards Board", type: "Accounting Standard", date: "Current",
    sections: [
      { id: "scope",        label: "Scope",                  content: "ASC 350-20 establishes accounting and reporting standards for goodwill subsequent to a business combination. The guidance applies to all entities that have goodwill recognized in their financial statements." },
      { id: "testing",      label: "Testing Requirements",   content: "Entities shall test goodwill for impairment at least annually, at the same date each year, and more frequently if events or circumstances change. The test is performed at the reporting unit level." },
      { id: "qualitative",  label: "Qualitative Assessment", content: "An entity may elect to perform a qualitative assessment to determine whether it is more likely than not (>50%) that the fair value of a reporting unit is less than its carrying amount before applying the quantitative test." },
      { id: "quantitative", label: "Quantitative Test",      content: "The quantitative test compares the fair value of a reporting unit with its carrying amount. An entity recognizes an impairment loss for the amount by which the carrying amount exceeds fair value, not to exceed total goodwill allocated to that unit." },
      { id: "disclosure",   label: "Disclosures",            content: "Entities shall disclose changes in carrying amount of goodwill, goodwill by reportable segment, any impairment loss and circumstances, and any significant estimate or assumption changes that could affect future impairment testing results." },
    ],
  },
  "SEC EDGAR '24": {
    title: "SEC Comment Letter Analysis — Goodwill", org: "Securities and Exchange Commission", type: "Comment Letter Study", date: "FY2024",
    sections: [
      { id: "overview",     label: "Overview",             content: "The SEC Division of Corporation Finance has identified goodwill impairment disclosures as a recurring area of comment in annual and quarterly filings, particularly in technology, healthcare, and financial services." },
      { id: "assumptions",  label: "Key Assumptions",      content: "The most common comment relates to insufficient disclosure of the key assumptions underlying fair value measurements. Registrants are expected to disclose discount rates, terminal growth rates, and revenue projections used in DCF models." },
      { id: "sensitivity",  label: "Sensitivity Analysis", content: "The Division frequently requests sensitivity analysis disclosures when a registrant's reporting unit has limited headroom. Registrants should disclose how changes in key assumptions (e.g., ±1% WACC) would affect the impairment conclusion." },
      { id: "headroom",     label: "Headroom Disclosure",  content: "When a registrant discloses that fair value 'substantially exceeds' carrying value, the SEC has requested quantitative clarification of this excess. Vague language without supporting quantification has been subject to comment letters." },
      { id: "deficiencies", label: "Common Deficiencies",  content: "Recurring deficiencies: failure to update disclosures when assumptions change materially, inconsistency between MD&A and goodwill note disclosures, inadequate description of reporting units, and omission of the most recent impairment test date." },
    ],
  },
  "PwC Guide '24": {
    title: "PwC Business Combinations & Goodwill Guide", org: "PricewaterhouseCoopers", type: "Technical Guide", date: "2024 Edition",
    sections: [
      { id: "overview",    label: "Overview",             content: "PwC's 2024 guide provides practical guidance for applying ASC 350-20, including best practices observed across large accelerated filers in the technology and software sectors. Reflects post-ASU 2017-04 simplification standards." },
      { id: "wacc",        label: "WACC Disclosure",      content: "Best practice recommends disclosing specific WACC or discount rate ranges used in goodwill impairment testing. Entities that disclose WACC ranges (e.g., 8.2%–12.5%) provide investors with meaningful insight into sensitivity of fair value estimates to market conditions." },
      { id: "sensitivity", label: "Sensitivity Analysis", content: "Sensitivity analysis disclosures are considered best practice when headroom between fair value and carrying amount is less than 20%. The disclosure should indicate what change in a key assumption would eliminate remaining headroom." },
      { id: "headroom",    label: "Headroom Threshold",   content: "PwC establishes a headroom threshold: >50% excess fair value = minimal disclosure needed; 20–50% = include key assumption disclosure; <20% = full sensitivity analysis required." },
      { id: "checklist",   label: "Disclosure Checklist", content: "Recommended items: (1) annual test date and frequency, (2) reporting unit description, (3) method applied, (4) valuation methodology, (5) WACC ranges, (6) terminal growth rate, (7) sensitivity analysis results, (8) headroom magnitude for units at risk." },
    ],
  },
};
