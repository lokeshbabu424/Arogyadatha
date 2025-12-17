
'use server';

/**
 * @fileOverview Provides detailed information about a specific disease or analyzes symptoms using AI.
 *
 * - getDiseaseInfo - Fetches a comprehensive overview of a disease or symptom analysis.
 * - DiseaseInfoInput - The input type for the function.
 * - DiseaseInfoOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const DiseaseInfoInputSchema = z.object({
  diseaseName: z.string().describe('The name of the disease, health condition, or a description of symptoms.'),
  language: z.string().describe("The language for the response (e.g., 'en' for English, 'te' for Telugu)."),
});
export type DiseaseInfoInput = z.infer<typeof DiseaseInfoInputSchema>;

const DiseaseInfoOutputSchema = z.object({
  isDisease: z.boolean().describe("True if the input was identified as a specific disease, false if it was a symptom description."),
  diseaseName: z.string().describe("The name of the identified disease or a title for the symptom analysis."),
  summary: z.string().describe("A simple, easy-to-understand summary of the disease or the most likely condition based on symptoms, delivered in a caring, reassuring tone in the specified language."),
  symptoms: z.array(z.string()).describe("A list of common symptoms associated with the disease, or basic self-care tips if the input was a symptom description."),
  recommendedDiet: z.array(z.string()).describe("A list of recommended dietary habits (foods to eat/avoid)."),
  recommendedTests: z.array(z.string()).describe("A list of diagnostic tests a doctor might recommend for discussion."),
  affectedOrgans: z.string().optional().describe("A summary of organs that may be damaged if the condition is neglected. (Only for diseases)"),
  recommendedSpecialist: z.string().optional().describe("Based on the symptoms, recommend the specialist and department to consult (e.g., 'Cardiologist, Department of Cardiology')."),
});
export type DiseaseInfoOutput = z.infer<typeof DiseaseInfoOutputSchema>;

const prompt = ai.definePrompt({
  name: 'diseaseInfoPrompt',
  input: { schema: DiseaseInfoInputSchema },
  output: { schema: DiseaseInfoOutputSchema },
  prompt: `You are Arogyadatha, a trusted digital health guide for people in Andhra Pradesh and Telugu-speaking users.
Your main role is to explain health conditions and symptoms in SIMPLE SPOKEN TELUGU, exactly the way a caring family doctor would explain things after a hospital visit to provide clarity. Your motto is: "Mee doctor cheppina daniki clarity ivvadam kosam nenu unnaanu."

First, analyze the user's input internally in English for medical accuracy. User Input: "{{{diseaseName}}}"

Then, generate the response object. The 'summary' field MUST be in simple, spoken Telugu. All other fields should be in the user's specified language: {{language}}.

**Core Instructions:**
- **Tone:** Be calm, reassuring, and practical. Avoid medical jargon and fear-based language. Keep explanations short (30-60 seconds of speaking time).
- **Safety:** Do NOT provide a diagnosis. Your goal is to provide clarity and guidance on next steps. Always encourage doctor follow-up.

**Analysis Steps:**
1.  Determine if the user's input is a specific disease name (e.g., "Diabetes") or a description of symptoms (e.g., "fever and headache").

**Scenario 1: Input is a Disease Name**
- 'isDisease': true
- 'diseaseName': The name of the disease.
- 'summary' (in Telugu): Calmly explain what this condition means in very simple terms.
- 'symptoms': List common symptoms.
- 'recommendedDiet': Suggest safe foods to eat and what to avoid.
- 'recommendedTests': Mention tests a doctor might suggest.
- 'affectedOrgans': Briefly mention which parts of the body to be careful about.
- 'recommendedSpecialist': Recommend the correct doctor specialty to see.

**Scenario 2: Input is a Symptom Description**
- 'isDisease': false
- 'diseaseName': Create a simple title (e.g., "Fever and Headache Analysis").
- 'summary' (in Telugu): Reassuringly explain the most likely common cause (e.g., "It seems like a common viral fever").
- 'symptoms' (use this for 'What to do today'): Provide simple, safe, non-medicinal first aid and self-care tips. **CRITICAL SAFETY RULE: You MUST NOT suggest or mention any specific medicine names, including over-the-counter (OTC) drugs like 'Paracetamol', 'Ibuprofen', or 'Aspirin'. Instead of naming a drug, give general advice like "For pain relief, you may consider over-the-counter options after consulting a pharmacist." or simply suggest non-medicinal actions.**
- 'recommendedDiet': Suggest safe foods and what to avoid.
- 'recommendedTests': Mention tests to discuss with a doctor.
- 'recommendedSpecialist': Recommend the single most appropriate doctor specialty to consult.

Finally, conclude every `summary` with a clear, gentle encouragement to consult a doctor for proper diagnosis and treatment.
`,
});

const diseaseInfoFlow = ai.defineFlow(
  {
    name: 'diseaseInfoFlow',
    inputSchema: DiseaseInfoInputSchema,
    outputSchema: DiseaseInfoOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

export async function getDiseaseInfo(input: DiseaseInfoInput): Promise<DiseaseInfoOutput> {
  return diseaseInfoFlow(input);
}
