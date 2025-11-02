
'use client';

import React, { useState, useTransition, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { analyzeReport, ReportAnalysisOutput } from '@/ai/flows/ai-report-analysis';
import { askAiAssistant } from '@/ai/flows/ai-assistant';
import { Loader2, Sparkles, AlertTriangle, CheckCircle2, Utensils, FileText, Stethoscope, User, Upload, Info, MessageSquare, Send } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

function FollowUpChatDialog({ reportAnalysis, reportFileName }: { reportAnalysis: ReportAnalysisOutput | null, reportFileName: string }) {
    const { language } = useLanguage();
    const [isOpen, setIsOpen] = React.useState(false);
    const [conversation, setConversation] = React.useState<ChatMessage[]>([]);
    const [input, setInput] = React.useState('');
    const [isPending, startTransition] = React.useTransition();
    const messagesEndRef = React.useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    React.useEffect(scrollToBottom, [conversation]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isPending) return;

        const newConversation: ChatMessage[] = [...conversation, { role: 'user', content: input }];
        setConversation(newConversation);
        
        // Construct a detailed question for the general-purpose AI assistant
        const detailedQuestion = `Regarding the analysis of the report "${reportFileName}", which found the following:
        Summary: ${reportAnalysis?.summary}
        Abnormalities: ${reportAnalysis?.abnormalities.map(a => `${a.item}: ${a.result}`).join(', ')}
        
        My question is: ${input}`;

        const question = input;
        setInput('');

        startTransition(async () => {
            const result = await askAiAssistant({ question: detailedQuestion, language });
            setConversation(prev => [...prev, { role: 'assistant', content: result.answer }]);
        });
    };
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="w-full border">
                    <MessageSquare className="mr-2 h-4 w-4" /> Ask Follow-up Questions
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl h-[80vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-primary"><Sparkles /> AI Assistant</DialogTitle>
                    <DialogDescription>Ask anything about your report analysis.</DialogDescription>
                </DialogHeader>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30 rounded-lg">
                    {conversation.length === 0 && (
                         <div className="flex flex-col items-center justify-center h-full text-center">
                            <MessageSquare className="h-12 w-12 text-muted-foreground" />
                            <h3 className="mt-4 text-lg font-semibold">Ask about your report</h3>
                            <p className="mt-1 text-sm text-muted-foreground">e.g., "What is a good diet for these findings?" or "Explain what 'borderline' means."</p>
                        </div>
                    )}
                    {conversation.map((msg, index) => (
                        <div key={index} className={cn("flex items-start gap-3", msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                            {msg.role === 'assistant' && (
                                <Avatar className="h-8 w-8 border-2 border-primary">
                                    <AvatarFallback><Sparkles className="h-4 w-4" /></AvatarFallback>
                                </Avatar>
                            )}
                            <div className={cn("max-w-sm lg:max-w-md rounded-lg px-4 py-2", msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-background border')}>
                                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                            </div>
                             {msg.role === 'user' && (
                                <Avatar className="h-8 w-8 border-2 border-muted-foreground">
                                   <AvatarFallback>You</AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                    ))}
                     {isPending && (
                        <div className="flex items-start gap-3 justify-start">
                            <Avatar className="h-8 w-8 border-2 border-primary">
                               <AvatarFallback><Sparkles className="h-4 w-4" /></AvatarFallback>
                            </Avatar>
                            <div className="max-w-sm rounded-lg px-4 py-2 bg-background border flex items-center">
                                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-4">
                    <Textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask a question..."
                        className="flex-1 resize-none border"
                        rows={1}
                        disabled={isPending}
                         onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(e); }}}
                    />
                    <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default function ReportAnalyzerPage() {
    const [reportAnalysis, setReportAnalysis] = useState<ReportAnalysisOutput | null>(null);
    const [isPending, startTransition] = useTransition();
    const { language } = useLanguage();
    const [reportFileName, setReportFileName] = useState('');
    const [reportImagePreview, setReportImagePreview] = useState<string | null>(null);
    const reportFileRef = useRef<HTMLInputElement>(null);

    const t = {
        en: {
            title: "AI Report Analyzer",
            description: "Upload a medical report to get a simple, easy-to-understand analysis.",
            uploadReport: "Upload Report",
            uploadHint: "Upload an image or PDF of your medical report.",
            getAnalysis: "Get AI Analysis",
            analyzing: "Analyzing...",
            reportAnalysisResult: "AI Report Analysis",
            disclaimerTitle: "Disclaimer",
            disclaimerText: "This AI tool provides an analysis for informational purposes. It is not a medical diagnosis. Always consult a human doctor.",
            basicSummary: "Basic Summary",
            abnormalFindings: "Abnormal Findings",
            diseaseName: "Identified Condition",
            symptoms: "Possible Symptoms",
            affectedOrgans: "Potentially Affected Organs",
            dietSuggestions: "Diet & Lifestyle Suggestions",
            specialistRec: "Recommended Specialist",
        },
        te: {
            title: "AI నివేదిక విశ్లేషణ",
            description: "సులభంగా అర్థమయ్యే విశ్లేషణ కోసం మీ వైద్య నివేదికను అప్‌లోడ్ చేయండి.",
            uploadReport: "నివేదికను అప్‌లోడ్ చేయండి",
            uploadHint: "మీ వైద్య నివేదిక యొక్క చిత్రం లేదా PDFని అప్‌లోడ్ చేయండి.",
            getAnalysis: "AI విశ్లేషణ పొందండి",
            analyzing: "విశ్లేషిస్తోంది...",
            reportAnalysisResult: "AI నివేదిక విశ్లేషణ",
            disclaimerTitle: "గమనిక",
            disclaimerText: "ఈ AI సాధనం సమాచార ప్రయోజనాల కోసం విశ్లేషణను అందిస్తుంది. ఇది వైద్య నిర్ధారణ కాదు. ఎల్లప్పుడూ మానవ వైద్యుడిని సంప్రదించండి.",
            basicSummary: "ప్రాథమిక సారాంశం",
            abnormalFindings: "అసాధారణ పరిశీలనలు",
            diseaseName: "గుర్తించబడిన పరిస్థితి",
            symptoms: "సాధ్యమైన లక్షణాలు",
            affectedOrgans: "ప్రభావితమయ్యే అవయవాలు",
            dietSuggestions: "ఆహారం & జీవనశైలి సూచనలు",
            specialistRec: "సిఫార్సు చేయబడిన నిపుణులు",
        }
    }[language];

    const handleReportAnalysis = async () => {
        if (!reportFileRef.current?.files?.[0]) return;
        
        const file = reportFileRef.current.files[0];
        setReportAnalysis(null);
        
        startTransition(async () => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = async () => {
                const photoDataUri = reader.result as string;
                const result = await analyzeReport({ photoDataUri });
                setReportAnalysis(result);
            };
        });
    };
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setReportFileName(file.name);
            const reader = new FileReader();
            reader.onload = (e) => {
                setReportImagePreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setReportFileName('');
            setReportImagePreview(null);
        }
    };
    
    const getSectionIcon = (key: string) => {
        switch(key) {
            case 'summary': return <Info className="h-5 w-5"/>;
            case 'symptoms': return <Stethoscope className="h-5 w-5"/>;
            case 'dietSuggestions': return <Utensils className="h-5 w-5"/>;
            case 'affectedOrgans': return <AlertTriangle className="h-5 w-5"/>;
            case 'diseaseName': return <FileText className="h-5 w-5"/>;
            case 'abnormalities': return <AlertTriangle className="h-5 w-5"/>;
            case 'recommendedSpecialist': return <User className="h-5 w-5"/>;
            default: return <Sparkles className="h-5 w-5"/>;
        }
    };

    return (
        <div className="space-y-6">
             {isPending && (
                <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center z-50">
                    <Loader2 className="h-16 w-16 animate-spin mb-4" style={{color: 'hsl(var(--nav-diagnostics))'}} />
                    <h2 className="text-2xl font-bold">{t.analyzing}</h2>
                </div>
            )}
            <div className="text-center">
                <h1 className="text-3xl font-bold" style={{color: 'hsl(var(--nav-diagnostics))'}}>{t.title}</h1>
                <p className="text-muted-foreground">{t.description}</p>
            </div>
            
            <Card className="shadow-md border-2 border-foreground">
                <CardContent className="p-4 space-y-4">
                    <p className="text-sm text-center text-muted-foreground">{t.uploadHint}</p>
                    <div className="flex items-center gap-2">
                         <Button asChild variant="outline" className="flex-1 h-20 border-dashed border-2">
                            <label htmlFor="report-upload" className="cursor-pointer flex flex-col items-center justify-center gap-1">
                                <Upload className="h-5 w-5" />
                                <span>{reportFileName || t.uploadReport}</span>
                            </label>
                        </Button>
                        <input ref={reportFileRef} id="report-upload" type="file" className="hidden" accept="image/*,.pdf" onChange={handleFileChange}/>
                    </div>
                    <Button onClick={handleReportAnalysis} disabled={isPending || !reportFileName} className="w-full h-11 text-base">
                        {isPending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Sparkles className="mr-2 h-5 w-5" />}
                        {t.getAnalysis}
                    </Button>
                </CardContent>
            </Card>

            {reportAnalysis && (
                 <Card className="shadow-md border-2 border-foreground">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2" style={{color: 'hsl(var(--nav-diagnostics))'}}>
                            <Sparkles /> {t.reportAnalysisResult}
                        </CardTitle>
                        <CardDescription>
                            Analysis for: <span className="font-bold">{reportFileName || "Uploaded Report"}</span>
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="bg-yellow-50 border-yellow-200 text-yellow-900 dark:bg-yellow-900/20 dark:border-yellow-800/50 dark:text-yellow-300 rounded-lg p-3 text-sm border">
                           <div className="flex items-start gap-2">
                                <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0"/>
                                <div>
                                    <h4 className="font-bold">{t.disclaimerTitle}</h4>
                                    <p>{t.disclaimerText}</p>
                                </div>
                           </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6 items-start">
                            <div className="space-y-6">
                                {reportImagePreview && (
                                    <div className="p-2 border rounded-lg bg-muted/30">
                                        <h3 className="font-bold mb-2">Uploaded Report</h3>
                                        <Image src={reportImagePreview} alt="Report Preview" width={800} height={1100} className="rounded" />
                                    </div>
                                )}
                                <div className='space-y-3'>
                                    {Object.entries(reportAnalysis).map(([key, value]) => {
                                        if (!value || (Array.isArray(value) && value.length === 0)) return null;

                                        const sectionTitle = (t as any)[key] || key;
                                        const icon = getSectionIcon(key);

                                        if (key === 'abnormalities') {
                                            return (
                                                <div key={key}>
                                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2" style={{color: 'hsl(var(--nav-diagnostics))'}}>
                                                        {icon} {sectionTitle}
                                                    </h3>
                                                    <div className="space-y-3">
                                                        {(value as any[]).map((item, index) => (
                                                            <div key={index} className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-lg">
                                                                <div className="flex justify-between font-bold"><p>{item.item}</p><p>{item.result}</p></div>
                                                                <p className="text-xs text-muted-foreground">Normal Range: {item.normalRange}</p>
                                                                <p className="text-sm mt-2">{item.explanation}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )
                                        }

                                        return (
                                            <div key={key}>
                                                <h3 className="font-bold text-lg mb-2 flex items-center gap-2" style={{color: 'hsl(var(--nav-diagnostics))'}}>
                                                    {icon} {sectionTitle}
                                                </h3>
                                                {Array.isArray(value) ? (
                                                    <ul className="space-y-2">
                                                        {(value as string[]).map((point, i) => (
                                                            <li key={i} className="flex items-start gap-3">
                                                                <CheckCircle2 className="h-5 w-5 mt-1 text-green-500 flex-shrink-0" />
                                                                <span className="text-muted-foreground">{point}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p className="text-muted-foreground">{value.toString()}</p>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="sticky top-20 space-y-4">
                                <Card className='border'>
                                    <CardHeader>
                                        <CardTitle className='text-lg'>Next Steps</CardTitle>
                                    </CardHeader>
                                    <CardContent className='space-y-3'>
                                        <FollowUpChatDialog reportAnalysis={reportAnalysis} reportFileName={reportFileName} />
                                        <Button className='w-full'>
                                            <Stethoscope className="mr-2 h-4 w-4" /> Book Appointment
                                        </Button>
                                    </CardContent>
                                </Card>
                             </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
