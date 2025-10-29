
'use client';

import React, { useState, useTransition, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Sparkles, Loader2, CheckCircle, XCircle, Info, FileText } from "lucide-react";
import { preAuth, PreAuthOutput } from '@/ai/flows/ai-pre-auth';
import { previousAppointments } from '@/lib/appointments-data';

export default function PreAuthorizationPage() {
    const [selectedProblem, setSelectedProblem] = useState('');
    const [proposedSurgery, setProposedSurgery] = useState('');
    const [isPending, startTransition] = useTransition();
    const [analysisResult, setAnalysisResult] = useState<PreAuthOutput | null>(null);

    const problems = useMemo(() => {
        return previousAppointments.map(appt => appt.problem);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProblem || !proposedSurgery) return;

        setAnalysisResult(null);
        startTransition(async () => {
            const result = await preAuth({
                healthProblem: selectedProblem,
                proposedSurgery: proposedSurgery,
            });
            setAnalysisResult(result);
        });
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold" style={{color: 'hsl(var(--primary))'}}>AI Pre-Authorization</h1>
                <p className="text-muted-foreground mt-2">Verify medical necessity for surgeries before approval.</p>
            </div>

            <Card className="border-2 border-foreground shadow-md">
                <form onSubmit={handleSubmit}>
                    <CardHeader>
                        <CardTitle>Create New Pre-Authorization Request</CardTitle>
                        <CardDescription>Select the patient's condition and enter the proposed surgery.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="health-problem">Patient's Health Problem</Label>
                            <Select onValueChange={setSelectedProblem} value={selectedProblem}>
                                <SelectTrigger id="health-problem" className="border">
                                    <SelectValue placeholder="Select a health problem from history" />
                                </SelectTrigger>
                                <SelectContent>
                                    {problems.map(problem => (
                                        <SelectItem key={problem} value={problem}>{problem}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="proposed-surgery">Proposed Surgery / Procedure</Label>
                            <Input
                                id="proposed-surgery"
                                placeholder="e.g., Liver Transplant, Knee Replacement"
                                value={proposedSurgery}
                                onChange={(e) => setProposedSurgery(e.target.value)}
                                className="border"
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full" style={{backgroundColor: 'hsl(var(--primary))'}} disabled={isPending || !selectedProblem || !proposedSurgery}>
                            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                            {isPending ? 'Analyzing...' : 'Run AI Necessity Check'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>

            {isPending && (
                <Card className="text-center p-8 border-2 border-foreground shadow-md">
                    <Loader2 className="h-12 w-12 text-muted-foreground animate-spin mx-auto"/>
                    <h3 className="text-xl font-bold mt-4">Analyzing Patient History...</h3>
                    <p className="text-muted-foreground">The AI is cross-referencing all available reports, prescriptions, and doctor summaries for "{selectedProblem}".</p>
                </Card>
            )}

            {analysisResult && (
                <Card className="border-2 border-foreground shadow-md">
                    <CardHeader>
                        <CardTitle>AI Analysis Result</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {analysisResult.decision === 'APPROVED' ? (
                            <Alert className="bg-green-50 border-green-200 text-green-800 [&>svg]:text-green-600">
                                <CheckCircle className="h-4 w-4" />
                                <AlertTitle className="font-extrabold text-lg">APPROVED</AlertTitle>
                                <AlertDescription>
                                    The proposed surgery appears to be medically justified based on the available documents.
                                </AlertDescription>
                            </Alert>
                        ) : (
                             <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-800 [&>svg]:text-red-600">
                                <XCircle className="h-4 w-4" />
                                <AlertTitle className="font-extrabold text-lg">FLAGGED FOR REVIEW</AlertTitle>
                                <AlertDescription>
                                    The proposed surgery may not be fully supported by the patient's documented history. Manual review is recommended.
                                </AlertDescription>
                            </Alert>
                        )}
                        <div className="space-y-2 pt-4">
                            <h3 className="font-semibold flex items-center gap-2"><FileText /> AI Reasoning:</h3>
                            <p className="text-muted-foreground text-sm p-3 bg-muted/40 border rounded-lg">{analysisResult.reasoning}</p>
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Alert>
                            <Info className="h-4 w-4" />
                            <AlertTitle>Next Steps</AlertTitle>
                            <AlertDescription>
                                {analysisResult.decision === 'APPROVED' 
                                    ? "You can proceed with submitting this claim to Aarogyasri. This AI approval is attached to the audit trail."
                                    : "This case will be automatically forwarded for a mandatory second opinion from two independent doctors on the Arogyadhatha network."
                                }
                            </AlertDescription>
                        </Alert>
                    </CardFooter>
                </Card>
            )}
        </div>
    );
}
