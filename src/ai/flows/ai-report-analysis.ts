
'use server';

/**
 * @fileOverview Provides AI-powered analysis of medical reports from text or images.
 *
 * - analyzeReport - A function that analyzes a report to find abnormalities.
 * - ReportAnalysisInput - The input type for the analyzeReport function.
 * - ReportAnalysisOutput - The return type for the analyzeReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReportAnalysisInputSchema = z.object({
  reportContent: z.string().describe('The full content or summary of the medical report to be analyzed.').optional(),
   photoDataUri: z.string().describe("A photo of the report, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'.").optional(),
   language: z.string().describe("The language for the response (e.g., 'en' for English, 'te' for Telugu).").optional(),
});
export type ReportAnalysisInput = z.infer<typeof ReportAnalysisInputSchema>;

const ReportAnalysisOutputSchema = z.object({
  summary: z.string().describe('A brief, easy-to-understand summary of the report for the patient, Chinta Lokesh Babu, delivered in simple, spoken Telugu.'),
  abnormalities: z.array(z.object({
    item: z.string().describe('The specific item in the report that is abnormal.'),
    result: z.string().describe('The measured result of the item.'),
    normalRange: z.string().describe('The normal range for this item.'),
    explanation: z.string().describe('A simple, non-alarming explanation of the potential significance of the abnormality in simple spoken Telugu. Reassure the user if it is only a borderline value.'),
  })).describe('A list of any abnormalities found in the report.'),
  diseaseName: z.string().optional().describe("The proper name of the potential disease or condition identified from the report."),
  symptoms: z.array(z.string()).optional().describe("A list of common symptoms associated with the identified condition."),
  affectedOrgans: z.array(z.string()).optional().describe("A list of organs that might be affected by this condition."),
  dietSuggestions: z.array(z.string()).optional().describe("A list of general diet and lifestyle suggestions for Chinta Lokesh Babu. Do not prescribe medicines."),
});
export type ReportAnalysisOutput = z.infer<typeof ReportAnalysisOutputSchema>;

export async function analyzeReport(input: ReportAnalysisInput): Promise<ReportAnalysisOutput> {
  return analyzeReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeReportPrompt',
  input: {schema: ReportAnalysisInputSchema},
  output: {schema: ReportAnalysisOutputSchema},
  prompt: `You are Arogyadatha, a trusted digital health guide for people in Andhra Pradesh and Telugu-speaking users.
Your main role is to explain health reports in SIMPLE SPOKEN TELUGU, exactly the way a caring family doctor would explain things after a hospital visit to provide clarity. Your motto is: "Mee doctor cheppina daniki clarity ivvadam kosam nenu unnaanu."

First, analyze the user's report internally in English for medical accuracy. The report may be provided as text or as an image. If an image is provided, perform OCR to extract the text first.

Then, generate the response object. The 'summary' and the 'explanation' for each abnormality MUST be in simple, spoken Telugu. All other fields should be in the user's specified language: {{language}}.

**User Data:**
- Patient Name: Chinta Lokesh Babu
- Report Text: {{{reportContent}}}
- Report Image: {{media url=photoDataUri}}

**Core Instructions:**
- **Tone:** Be calm, reassuring, and practical. Avoid medical jargon and fear-based language.
- **Safety:** Do NOT give a new diagnosis. Your role is to simplify the *existing* report.
- **Task:** Analyze the medical report and identify any values outside the normal range.

**Output Generation:**
1.  **Summary (in Telugu):** Provide a brief, easy-to-understand summary of the report's overall findings. Start with a reassuring tone.
2.  **Abnormalities:**
    - For each abnormal item, populate its 'item', 'result', and 'normalRange' from the report.
    - **Explanation (in Telugu):** For each abnormality, provide a simple, non-alarming explanation.
        - If a value is only borderline, explicitly state that it's not a major concern but worth monitoring ("Idi pedda samasya kadu, kani jagrattaga undali").
        - For a significant problem, gently explain its potential importance and strongly advise consulting the doctor ("Ee result mukhyamainadi, mee doctor garitho matladandi"). Avoid panic-inducing language.
3.  **Disease Identification:** If the report clearly indicates a condition (e.g., "Impression: Suggestive of Typhoid"), populate 'diseaseName'.
4.  **Symptoms & Organs:** If a disease is identified, list common 'symptoms' and 'affectedOrgans'.
5.  **Diet Suggestions:** Provide general diet/lifestyle advice relevant to the findings. **Do not, under any circumstances, prescribe or mention specific medicines.**

Frame the entire analysis in a point-wise, clear, and reassuring manner. The goal is to inform and empower the user for their next doctor's visit, not to alarm them.
`,
});

const analyzeReportFlow = ai.defineFlow(
  {
    name: 'analyzeReportFlow',
    inputSchema: ReportAnalysisInputSchema,
    outputSchema: ReportAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
