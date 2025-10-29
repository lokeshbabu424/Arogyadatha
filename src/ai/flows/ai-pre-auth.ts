
'use server';

/**
 * @fileOverview An AI flow to pre-authorize surgeries based on patient history.
 *
 * - preAuth - A function that analyzes if a proposed surgery is justified.
 * - PreAuthInput - The input type for the preAuth function.
 * - PreAuthOutput - The return type for the preAuth function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { previousAppointments } from '@/lib/appointments-data';

const PreAuthInputSchema = z.object({
  healthProblem: z.string().describe("The patient's primary health problem from their history."),
  proposedSurgery: z.string().describe("The surgery or procedure being proposed by the hospital."),
});
export type PreAuthInput = z.infer<typeof PreAuthInputSchema>;

const PreAuthOutputSchema = z.object({
  decision: z.enum(['APPROVED', 'FLAGGED FOR REVIEW']).describe("The AI's decision on whether the surgery is justified."),
  reasoning: z.string().describe("A clear, step-by-step explanation for the decision, referencing specific data points from the patient's history."),
});
export type PreAuthOutput = z.infer<typeof PreAuthOutputSchema>;

export async function preAuth(input: PreAuthInput): Promise<PreAuthOutput> {
  return preAuthFlow(input);
}

// Find the specific appointment history for the selected problem
const relevantAppointment = previousAppointments.find(appt => appt.problem === "Liver Cirrhosis");

const prompt = ai.definePrompt({
  name: 'preAuthPrompt',
  input: { schema: PreAuthInputSchema },
  output: { schema: PreAuthOutputSchema },
  prompt: `You are an expert AI medical auditor for the Aarogyasri Health Insurance scheme. Your task is to detect potential fraud by determining if a proposed surgery is medically necessary based on the patient's available medical history.

  **Patient's Health Problem:** {{healthProblem}}
  **Hospital's Proposed Surgery:** {{proposedSurgery}}

  **Patient's Detailed Medical History for this problem:**
  {{{json relevantAppointment}}}

  **Your Task:**
  1.  **Analyze the History:** Carefully review the entire medical history provided. Pay attention to diagnoses, doctor's summaries, test results (especially 'Abnormal' ones), and the timeline of events.
  2.  **Check for Justification:** Determine if the "Proposed Surgery" is a logical and necessary next step based on the provided history.
      *   For example, if the history shows a long-standing, severe condition like 'Liver Cirrhosis' with multiple 'Abnormal' reports and doctor's notes recommending a transplant, then a 'Liver Transplant' surgery is likely justified.
      *   Conversely, if the history shows a minor issue like 'Knee Pain' with 'Normal' X-rays, and the proposed surgery is a 'Total Knee Replacement', this is a major red flag and should be flagged.
  3.  **Make a Decision:**
      *   If the surgery is clearly justified by the data, set the 'decision' to 'APPROVED'.
      *   If the surgery seems excessive, unnecessary, or not supported by the documented evidence, set the 'decision' to 'FLAGGED FOR REVIEW'.
  4.  **Provide Clear Reasoning:** In the 'reasoning' field, explain your decision in simple terms.
      *   If APPROVED, state which specific reports or doctor's notes justify the procedure (e.g., "Approved because patient has a confirmed diagnosis of Liver Cirrhosis, multiple abnormal LFTs, and recent doctor's notes explicitly state a transplant is the necessary next step.").
      *   If FLAGGED, state exactly why it is suspicious (e.g., "Flagged because the proposed knee replacement is for a case with only minor pain and a 'Normal' X-ray result. The patient's history does not contain sufficient evidence to justify such a major surgery at this time.").

  You must be strict and base your decision *only* on the data provided. Your goal is to prevent unnecessary procedures while allowing legitimate ones.
  `,
});

const preAuthFlow = ai.defineFlow(
  {
    name: 'preAuthFlow',
    inputSchema: PreAuthInputSchema,
    outputSchema: PreAuthOutputSchema,
  },
  async (input) => {
    // In a real app, you'd fetch this from a database based on input.healthProblem
    const relevantAppointment = previousAppointments.find(appt => appt.problem === input.healthProblem);
    
    if (!relevantAppointment) {
        return {
            decision: "FLAGGED FOR REVIEW",
            reasoning: `Could not find any medical history for the problem: "${input.healthProblem}". Cannot verify the necessity of the proposed surgery.`,
        };
    }

    const { output } = await prompt({
      ...input,
      // @ts-ignore
      relevantAppointment,
    });
    return output!;
  }
);
