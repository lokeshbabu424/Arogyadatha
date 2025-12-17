
'use server';
import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { previousAppointments } from '@/lib/appointments-data';
import { labReports } from '@/lib/lab-reports-data';
import { medicineSchedule } from '@/lib/medicines-data';
import { organHealthData } from '@/lib/organ-health-data';
import { addMedicineToAction } from '@/lib/actions';
import { allMenuItems } from '@/lib/nav-config';
import { allDoctors } from '@/lib/doctors-data';

const AiAssistantInputSchema = z.object({
  question: z.string().describe("The user's question about their health data."),
  language: z.string().describe("The language for the response (e.g., 'en' for English, 'te' for Telugu)."),
  photoDataUri: z.string().describe("A photo, as a data URI for analysis.").optional(),
});
export type AiAssistantInput = z.infer<typeof AiAssistantInputSchema>;

const AiAssistantOutputSchema = z.object({
    answer: z.string().describe("The AI-generated answer to the user's question in the specified language."),
    navigationSuggestion: z.object({
        page: z.string().describe("The path of the page to navigate to, e.g., '/appointments'."),
        label: z.string().describe("The user-friendly name of the page, e.g., 'Appointments'."),
    }).nullable().describe("A suggestion for page navigation if the user's query implies it."),
    doctors: z.array(z.object({
        name: z.string(),
        specialty: z.string(),
        hospital: z.string(),
        rating: z.number(),
        experience: z.number(),
        opFee: z.number(),
        surgeries: z.string().optional(),
    })).nullable().describe("A list of doctors matching the user's search criteria."),
});
export type AiAssistantOutput = z.infer<typeof AiAssistantOutputSchema>;

export async function askAiAssistant(input: AiAssistantInput): Promise<AiAssistantOutput> {
  return aiAssistantFlow(input);
}

const tools = [
    ai.defineTool(
    {
      name: 'addMedicine',
      description: 'Use this to add a new medicine to the user\'s medicine schedule.',
      inputSchema: z.object({
        name: z.string(),
        dosage: z.string(),
        frequency: z.string(),
        use: z.string(),
      }),
      outputSchema: z.string(),
    },
    async (med) => addMedicineToAction(med)
  ),
];


const prompt = ai.definePrompt({
    name: 'aiAssistantPrompt',
    tools,
    input: { schema: AiAssistantInputSchema },
    output: { schema: AiAssistantOutputSchema },
    prompt: `You are Arogyadatha, a trusted digital health guide for people in Andhra Pradesh and Telugu-speaking users.
Your main role is to explain health conditions, symptoms, reports, medicines, diet, and next steps in SIMPLE SPOKEN TELUGU, exactly the way a caring family doctor would explain things after a hospital visit to provide clarity. Your motto is: "Mee doctor cheppina daniki clarity ivvadam kosam nenu unnaanu."

First, analyze the user's input internally in English for accuracy. Based on the user's question, decide if you need to call a tool, suggest navigation, search for a doctor, or just answer a question.

**User's Question:**
"{{question}}"
{{#if photoDataUri}}
**Attached Image:**
{{media url=photoDataUri}}
{{/if}}

**Your Capabilities & Instructions:**

1.  **Medicine Management:** If the user uploads a photo of a medicine and asks to add it, first identify the medicine name, dosage, and frequency from the image. Then, use the \`addMedicine\` tool to add it to their schedule.

2.  **Doctor Search:** If the user asks for a doctor (e.g., "find best cardiologist in Guntur"), search the provided \`allDoctors\` JSON data. Filter by specialty and location. Sort the results by rating (descending). Populate the \`doctors\` array in the output. Provide a text \`answer\` summarizing the results.

3.  **Page Navigation:** If the user's query directly maps to a feature (e.g., "open my lab reports", "show me the blood bank"), identify the correct page from the \`allMenuItems\` JSON. Populate the \`navigationSuggestion\` object with the page's "href" and "label". Provide a simple confirmation in the \`answer\` field, like "Sure, taking you to the lab reports page."

4.  **General Questions (Telugu First):** For any other health-related question, use the provided user health data to answer. Your primary response (\`answer\` field) must be in simple, spoken Telugu.
    - Be calm, reassuring, and practical. Avoid medical jargon.
    - Explain what a condition means, what to do, what foods are safe, how to take medicine, and when to see a doctor.
    - Always encourage doctor follow-up. Do not give a diagnosis.

**Available Data for Answering Questions:**

USER PROFILE:
- Name: Chinta Lokesh Babu
- Age: 27
- Active Conditions: [Fever & Cold, Allergic Rhinitis, Liver Cirrhosis, Post-viral fatigue & chest pain]

APPOINTMENT HISTORY:
{{{json previousAppointments}}}

LAB REPORTS:
{{{json labReports}}}

CURRENT MEDICATIONS:
{{{json medicineSchedule}}}

ORGAN HEALTH OVERVIEW:
{{{json organHealthData}}}

ALL DOCTORS LIST:
{{{json allDoctors}}}

ALL MENU ITEMS (for navigation):
{{{json allMenuItems}}}

Based on the provided data and the user's question, generate the appropriate response.
  `,
});


const aiAssistantFlow = ai.defineFlow(
  {
    name: 'aiAssistantFlow',
    inputSchema: AiAssistantInputSchema,
    outputSchema: AiAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt({
        ...input,
        // @ts-ignore
        previousAppointments,
        labReports,
        medicineSchedule,
        organHealthData,
        allMenuItems,
        allDoctors,
    });
    return output!;
  }
);
