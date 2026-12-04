export type StandardId = "iso9001" | "iso27001" | "iso42001";
export type PersonaId = "lead" | "internal" | "advisor";
export type Severity = "Major" | "Minor" | "Observation" | "Opportunity";

export interface Standard {
  id: StandardId;
  code: string;
  name: string;
  focus: string;
  clauses: string;
}

export interface Persona {
  id: PersonaId;
  name: string;
  stance: string;
  question: string;
  output: string;
}

export interface Finding {
  ref: string;
  clause: string;
  title: string;
  severity: Severity;
  note: string;
  evidence: string[];
}

export const STANDARDS: Standard[] = [
  { id: "iso9001", code: "ISO 9001", name: "Quality management", focus: "Process control, customer focus, continual improvement", clauses: "Clauses 4–10" },
  { id: "iso27001", code: "ISO/IEC 27001", name: "Information security", focus: "Risk treatment, Annex A controls, Statement of Applicability", clauses: "Clauses 4–10 · Annex A" },
  { id: "iso42001", code: "ISO/IEC 42001", name: "AI management", focus: "AI impact assessment, lifecycle controls, responsible use", clauses: "Clauses 4–10 · Annex A" },
];

export const PERSONAS: Persona[] = [
  { id: "lead", name: "Lead auditor", stance: "Independent, evidence-first", question: "Does the sampled client evidence support a finding against the audit criteria?", output: "Draft findings for verification" },
  { id: "internal", name: "Evidence reviewer", stance: "Traceable, cross-checked", question: "Do the auditee's records support its documented processes?", output: "Evidence gaps and discrepancies" },
  { id: "advisor", name: "Audit reporting", stance: "Structured, clause-linked", question: "Can each draft report statement be traced to a clause and source evidence?", output: "Draft audit report observations" },
];

export const STAGES = [
  { label: "Loading sample document set", detail: "6 illustrative files · no uploads" },
  { label: "Mapping to clause structure", detail: "Matching sections to requirements" },
  { label: "Sampling evidence references", detail: "Cross-checking records and dates" },
  { label: "Applying reviewer persona", detail: "Review focus changes; criteria stay fixed" },
  { label: "Drafting findings for human sign-off", detail: "Queued for a qualified reviewer" },
];

export const SAMPLE_DOCS: Record<StandardId, string[]> = {
  iso9001: ["QM-01 Quality Manual v3.2", "PR-07 Supplier Evaluation", "REC-114 Internal Audit 2024", "MR-03 Management Review Minutes", "PR-12 Nonconformity & CAPA", "KPI-02 Process Dashboard"],
  iso27001: ["ISMS-01 Scope & Context", "SOA-02 Statement of Applicability", "RA-05 Risk Register", "POL-11 Access Control Policy", "LOG-31 Access Review Q3", "BCP-04 Continuity Plan"],
  iso42001: ["AIMS-01 AI Policy", "AIA-03 Impact Assessment: Triage Model", "INV-02 AI System Inventory", "DATA-06 Training Data Provenance", "MON-09 Model Monitoring Log", "SUP-04 Third-party Model Register"],
};

const M: Record<StandardId, Record<PersonaId, Finding[]>> = {
  iso9001: {
    lead: [
      { ref: "F-01", clause: "9.2.2", title: "Internal audit programme does not cover all processes in scope", severity: "Major", note: "Two of nine scoped processes have no audit record in the last cycle.", evidence: ["REC-114 p.3, schedule table", "QM-01 §4.3 process map"] },
      { ref: "F-02", clause: "10.2.1", title: "Corrective actions closed without effectiveness check", severity: "Minor", note: "4 of 11 sampled CAPAs lack a verification date or owner.", evidence: ["PR-12 log rows 18–29"] },
      { ref: "F-03", clause: "9.3.2", title: "Management review inputs incomplete", severity: "Minor", note: "Supplier performance not presented as a required input.", evidence: ["MR-03 agenda, items 1–7"] },
    ],
    internal: [
      { ref: "F-01", clause: "8.4.1", title: "Supplier re-evaluation happens informally by email", severity: "Observation", note: "Procedure says annual scoring; practice is ad-hoc purchasing judgement.", evidence: ["PR-07 §5.2", "Purchasing inbox sample (described)"] },
      { ref: "F-02", clause: "7.5.3", title: "Two versions of the Quality Manual in circulation", severity: "Minor", note: "v3.1 still referenced in onboarding pack.", evidence: ["QM-01 revision table", "KPI-02 footer link"] },
      { ref: "F-03", clause: "9.1.1", title: "KPI owners differ from process owners listed", severity: "Observation", note: "Accountability is unclear when targets are missed.", evidence: ["KPI-02 owner column", "QM-01 Appendix B"] },
    ],
    advisor: [
      { ref: "S-01", clause: "9.2", title: "Audit programme coverage not evidenced", severity: "Observation", note: "Draft report records two processes without audit entries; auditor verification required.", evidence: ["REC-114 schedule"] },
      { ref: "S-02", clause: "10.2", title: "CAPA effectiveness verification not recorded", severity: "Observation", note: "Report draft links missing verification records to the sampled corrective actions.", evidence: ["PR-12 template"] },
      { ref: "S-03", clause: "6.2", title: "Quality objectives lack recorded measures", severity: "Observation", note: "Draft report cites objectives without a measurable target or evaluation record.", evidence: ["QM-01 §6.2"] },
    ],
  },
  iso27001: {
    lead: [
      { ref: "F-01", clause: "6.1.3 d", title: "Statement of Applicability omits justification for exclusions", severity: "Major", note: "Three Annex A controls excluded without rationale.", evidence: ["SOA-02 rows A.5.23, A.7.4, A.8.28"] },
      { ref: "F-02", clause: "A.5.18", title: "Access reviews not performed at defined frequency", severity: "Minor", note: "Policy states quarterly; last evidenced review is 7 months old.", evidence: ["POL-11 §4.2", "LOG-31 header date"] },
      { ref: "F-03", clause: "6.1.2", title: "Risk owners not assigned for 6 register entries", severity: "Minor", note: "Risk acceptance cannot be evidenced without an owner.", evidence: ["RA-05 rows 12–17"] },
    ],
    internal: [
      { ref: "F-01", clause: "A.5.30", title: "Continuity plan untested since office move", severity: "Observation", note: "Contact tree and recovery site reference the previous premises.", evidence: ["BCP-04 §3", "ISMS-01 site list"] },
      { ref: "F-02", clause: "A.8.2", title: "Privileged accounts managed outside the documented process", severity: "Minor", note: "Admin rights granted via ticket comments, not the access request form.", evidence: ["LOG-31 sample entries 4, 9"] },
      { ref: "F-03", clause: "4.3", title: "Scope statement excludes a system now in daily use", severity: "Observation", note: "New CRM processes customer data but is not mentioned.", evidence: ["ISMS-01 §2", "RA-05 asset column"] },
    ],
    advisor: [
      { ref: "S-01", clause: "6.1.3", title: "Control exclusion rationale absent from sampled SoA", severity: "Observation", note: "Draft report identifies the missing rationale for the auditor to verify.", evidence: ["SOA-02"] },
      { ref: "S-02", clause: "A.5.18", title: "Access review frequency not supported by records", severity: "Observation", note: "Report draft records the difference between the policy interval and dated evidence.", evidence: ["POL-11 §4.2", "LOG-31 header date"] },
      { ref: "S-03", clause: "A.5.30", title: "Continuity exercise evidence unavailable in sample", severity: "Observation", note: "Draft observation records the evidence limitation without prescribing a solution to the auditee.", evidence: ["BCP-04"] },
    ],
  },
  iso42001: {
    lead: [
      { ref: "F-01", clause: "6.1.4", title: "AI impact assessment missing for one inventoried system", severity: "Major", note: "Customer-facing summariser listed in inventory with no assessment.", evidence: ["INV-02 row 5", "AIA-03 index"] },
      { ref: "F-02", clause: "A.7.5", title: "Training data provenance not recorded for fine-tuning set", severity: "Minor", note: "Source and licence fields blank for 2 of 4 datasets.", evidence: ["DATA-06 table 2"] },
      { ref: "F-03", clause: "A.10.3", title: "Third-party model supplier obligations undefined", severity: "Minor", note: "No documented responsibilities for model updates or incidents.", evidence: ["SUP-04 rows 1–3"] },
    ],
    internal: [
      { ref: "F-01", clause: "A.6.2.6", title: "Monitoring thresholds set but not acted on", severity: "Observation", note: "Drift alerts logged for 3 weeks without a recorded response.", evidence: ["MON-09 entries 41–58"] },
      { ref: "F-02", clause: "5.2", title: "AI policy not communicated to product teams", severity: "Minor", note: "Policy approved, but no awareness record outside leadership.", evidence: ["AIMS-01 approval page"] },
      { ref: "F-03", clause: "A.9.3", title: "Human oversight step bypassed for low-value cases", severity: "Observation", note: "Practice differs from the documented triage workflow.", evidence: ["AIA-03 §4.1", "MON-09 sample"] },
    ],
    advisor: [
      { ref: "S-01", clause: "6.1.4", title: "Impact assessment coverage incomplete in sample", severity: "Observation", note: "Draft report cross-references the inventory and assessment index for auditor verification.", evidence: ["INV-02", "AIA-03 index"] },
      { ref: "S-02", clause: "A.7", title: "Dataset provenance fields incomplete", severity: "Observation", note: "Report draft identifies blank source and licence fields in the sampled records.", evidence: ["DATA-06"] },
      { ref: "S-03", clause: "A.6.2.6", title: "Response to monitoring alerts not evidenced", severity: "Observation", note: "Draft report links alert entries to the absence of a recorded response.", evidence: ["MON-09"] },
    ],
  },
};

export function getFindings(s: StandardId, p: PersonaId): Finding[] {
  return M[s][p];
}

export const SUMMARY: Record<PersonaId, string> = {
  lead: "Three illustrative draft findings are ready for Lead Auditor verification. Classifications are provisional; no audit conclusion or certification decision has been made.",
  internal: "Three sample evidence discrepancies have been cross-referenced for your audit team. Your auditors determine whether the evidence supports a finding.",
  advisor: "Three clause-linked report observations have been drafted from the sample evidence. Your Lead Auditor verifies the record and signs off the audit conclusion.",
};
