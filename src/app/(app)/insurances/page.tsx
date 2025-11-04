

'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Sparkles, Loader2, CheckCircle, XCircle, Info, FileText, Upload, Phone, ShieldAlert, BookOpen, User, Calendar, Briefcase, Bot, Paperclip, Send, Hospital, Share2, Download, Eye, EyeOff, ShieldCheck, FileWarning, Camera, ArrowRight, Check, Wallet, Banknote, Gift, MessageSquare, View, ChevronDown } from "lucide-react";
import { preAuth, PreAuthOutput } from '@/ai/flows/ai-pre-auth';
import { previousAppointments } from '@/lib/appointments-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { GovIdIcon } from '@/components/icons/gov-id-icon';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';


const insuranceData = {
    star: {
        name: "Star Health Insurance",
        policyName: "Family Health Optima",
        policyId: "P/12345/01/2023/000123",
        validity: "Dec 2025",
        frontImage: "https://picsum.photos/seed/star_front/400/250",
        backImage: "https://picsum.photos/seed/star_back/400/250",
    },
    aarogyasri: {
        name: "Dr. NTR Aarogyasri Trust",
        uhid: "AARYS123456789",
        frontImage: "https://picsum.photos/seed/ysr_front/400/250",
        backImage: "https://picsum.photos/seed/ysr_back/400/250",
    },
    abha: {
        name: "ABHA ID Card",
        abhaId: "12-3456-7890-1234",
        frontImage: "https://abdm.gov.in/assets/images/abha_card_2.png",
        backImage: "https://abdm.gov.in/assets/images/abha_card_2.png"
    }
};

const pastClaims = [
    {
        id: "ARS-2025-00487",
        hospital: "Sunrise Multispeciality, Vijayawada",
        procedure: "Appendectomy",
        claimDate: "2023-11-02",
        sanctionedAmount: 50000,
        finalBillAmount: 40000,
        refundAmount: 10000,
        status: "Claim Settled",
        expenditure: [
            { item: "Room Rent (General Ward)", amount: 5000, details: "2 days stay in General Ward at ₹2500/day." },
            { item: "Surgeon Fees", amount: 15000, details: "Dr. Ashok's fee for Appendectomy surgery." },
            { item: "Anesthetist Fees", amount: 5000, details: "Anesthesia administration for the procedure." },
            { item: "Pharmacy & Consumables", amount: 8000, details: [ { med: 'IV Fluids', cost: 1000 }, { med: 'Antibiotics', cost: 3000 }, { med: 'Painkillers', cost: 1500 }, { med: 'Surgical Supplies', cost: 2500 } ] },
            { item: "Diagnostic Tests (Blood, USG)", amount: 7000, details: [ { test: 'Complete Blood Count', result: 'Normal', bill: 500 }, { test: 'Ultrasound Abdomen', result: 'Shows inflamed appendix', bill: 1500 }, { test: 'Post-op Blood Test', result: 'Normal', bill: 500 } ] },
        ],
        tracking: [
            { stage: "Report Uploaded", status: "Completed", date: "2023-11-02", details: "Hospital has uploaded your medical reports and treatment details for Appendectomy." },
            { stage: "AI Verification Completed", status: "Completed", date: "2023-11-02", details: "Arogyadhatha AI has verified your reports for accuracy and confirmed medical necessity based on the diagnosis." },
            { stage: "Doctor Review / Pre-Authorization", status: "Completed", date: "2023-11-03", details: "Your case was reviewed and approved by an Aarogyasri-empanelled doctor." },
            { stage: "Arogyadhatha Verified", status: "Completed", date: "2023-11-03", details: "Your pre-authorization is approved. You are now Arogyadhatha Verified and ready for treatment." },
            { stage: "Patient Admitted", status: "Completed", date: "2023-11-03", details: "You have been admitted to the hospital under Aarogyasri for the scheduled procedure." },
            { stage: "Treatment in Progress", status: "Completed", date: "2023-11-04", details: "Your Appendectomy surgery was successfully completed." },
            { stage: "Discharge Summary Uploaded", status: "Completed", date: "2023-11-05", details: "Hospital has uploaded your discharge summary and final bill for settlement." },
            { stage: "Patient OTP & Selfie Verification", status: "Completed", date: "2023-11-05", details: "You have successfully verified your discharge and treatment completion using OTP and Selfie verification." },
            { stage: "Claim Under Settlement", status: "Completed", date: "2023-11-06", details: "Your verified claim is being processed for payment to the hospital." },
            { stage: "Claim Settled", status: "Completed", date: "2023-11-06", details: "Payment of ₹40,000 has been released to the hospital." },
            { stage: "Refund to Government (if any)", status: "Completed", date: "2023-11-07", details: "Hospital returned ₹10,000 unutilized amount from the sanctioned amount to the government." },
            { stage: "Case Closed", status: "Completed", date: "2023-11-07", details: "Your Aarogyasri claim is successfully completed. Thank you for using Arogyadhatha." },
        ]
    },
    {
        id: "CLAIM-1701234567",
        hospital: "Care Hospital, Guntur",
        procedure: "Angioplasty",
        claimDate: "2024-03-22",
        sanctionedAmount: 125000,
        finalBillAmount: null,
        refundAmount: null,
        status: "Doctor Review / Pre-Authorization",
        expenditure: [],
        tracking: [
            { stage: "Report Uploaded", status: "Completed", date: "2024-03-22", details: "Hospital has uploaded medical reports for Angioplasty." },
            { stage: "AI Verification Completed", status: "Completed", date: "2024-03-22", details: "Arogyadhatha AI has flagged the reports for manual review due to missing diagnostic details." },
            { stage: "Doctor Review / Pre-Authorization", status: "Active", date: "2024-03-23", details: "Your case is under review by Aarogyasri doctors to confirm necessity." },
            { stage: "Arogyadhatha Verified", status: "Pending", details: "Pending doctor review." },
            { stage: "Patient Admitted", status: "Pending", details: "Pending pre-authorization." },
            { stage: "Treatment in Progress", status: "Pending", details: "Pending admission." },
            { stage: "Discharge Summary Uploaded", status: "Pending", details: "Pending treatment completion." },
            { stage: "Patient OTP & Selfie Verification", status: "Pending", details: "Pending discharge." },
            { stage: "Claim Under Settlement", status: "Pending", details: "Pending patient verification." },
            { stage: "Claim Settled", status: "Pending", details: "Pending settlement process." },
            { stage: "Refund to Government (if any)", status: "Pending", details: "Claim not yet settled." },
            { stage: "Case Closed", status: "Pending", details: "Claim not yet settled." },
        ]
    }
];

function GovIdCard({
    title,
    idLabel,
    idValue,
    frontImage,
    backImage,
    isVerified = true
}: {
    title: string,
    idLabel: string,
    idValue: string,
    frontImage: string,
    backImage: string,
    isVerified?: boolean
}) {
    const { toast } = useToast();
    const [showId, setShowId] = useState(false);
    const [showPhoto, setShowPhoto] = useState(false);

    const handleShare = () => {
        navigator.clipboard.writeText(`${title}: ${idValue}`);
        toast({ title: "Copied to Clipboard", description: `${title} copied.` });
    };

    const maskedId = `**** **** ${idValue.slice(-4)}`;

    return (
        <Card className="border-2 border-foreground shadow-md flex flex-col">
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span className="flex items-center gap-2"><GovIdIcon className="h-6 w-6 text-primary" style={{color: 'hsl(var(--primary))'}} /> {title}</span>
                    {isVerified && <Badge className="bg-green-100 text-green-800 border-green-300"><ShieldCheck className="mr-1.5 h-3 w-3" /> Verified</Badge>}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted border">
                    <div>
                        <p className="text-sm font-semibold">{idLabel}</p>
                        <p className="font-bold text-lg tracking-wider">{showId ? idValue : maskedId}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setShowId(!showId)}>
                        {showId ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </Button>
                </div>
                 <div className="space-y-2">
                    <Button variant="outline" onClick={() => setShowPhoto(!showPhoto)} className="w-full border">
                        {showPhoto ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                        {showPhoto ? 'Hide Card Photos' : 'Show Card Photos'}
                    </Button>
                    {showPhoto && (
                        <div className="grid grid-cols-2 gap-4 pt-2">
                           <Dialog>
                                <DialogTrigger asChild>
                                    <div className="space-y-1 text-center cursor-pointer">
                                        <Image src={frontImage} alt={`${title} front`} width={200} height={125} data-ai-hint="government id card front" className="rounded-lg w-full" />
                                        <p className="text-xs text-muted-foreground font-semibold">Front</p>
                                    </div>
                                </DialogTrigger>
                                <DialogContent>
                                    <Image src={frontImage} alt={`${title} front`} width={600} height={375} data-ai-hint="government id card front" className="rounded-lg w-full" />
                                </DialogContent>
                            </Dialog>
                           <Dialog>
                                <DialogTrigger asChild>
                                     <div className="space-y-1 text-center cursor-pointer">
                                        <Image src={backImage} alt={`${title} back`} width={200} height={125} data-ai-hint="government id card back" className="rounded-lg w-full" />
                                        <p className="text-xs text-muted-foreground font-semibold">Back</p>
                                    </div>
                                </DialogTrigger>
                                 <DialogContent>
                                    <Image src={backImage} alt={`${title} back`} width={600} height={375} data-ai-hint="government id card back" className="rounded-lg w-full" />
                                </DialogContent>
                            </Dialog>
                        </div>
                    )}
                </div>
            </CardContent>
             <CardFooter className="flex-col gap-2">
                <Link href={`/pre-authorization?name=${encodeURIComponent(title)}`} className="w-full">
                    <Button className="w-full font-bold" style={{backgroundColor: 'hsl(var(--primary))'}}>
                        <Sparkles className="mr-2 h-4 w-4" /> Start Pre-Authorization
                    </Button>
                </Link>
                <div className="grid grid-cols-3 gap-2 w-full">
                    <Button variant="outline" className="border"><Download className="mr-2 h-4 w-4" /> Download</Button>
                    <Button variant="outline" className="border"><Upload className="mr-2 h-4 w-4" /> Upload</Button>
                    <Button variant="outline" onClick={handleShare} className="border"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
                </div>
            </CardFooter>
        </Card>
    );
}

const ClaimTracker = ({ claim }: { claim: any }) => {
    return (
        <div className="space-y-4">
            {claim.tracking.map((step: any, index: number) => (
                 <div key={index} className="flex items-start gap-4">
                     <div className="flex flex-col items-center">
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center border-2",
                            step.status === 'Completed' && "bg-primary text-primary-foreground border-primary",
                            step.status === 'Active' && "bg-blue-500 text-white border-blue-500",
                            step.status === 'Pending' && "bg-muted border-dashed"
                        )}>
                            {step.status === 'Completed' ? <Check className="h-5 w-5" /> : <p className="font-bold text-xs">{index + 1}</p>}
                            {step.status === 'Active' && <span className="absolute h-8 w-8 rounded-full animate-ping bg-blue-500 opacity-75"></span>}
                        </div>
                        {index < claim.tracking.length - 1 && (
                            <div className={cn("w-0.5 flex-1", step.status === 'Completed' ? "bg-primary" : "bg-border")} />
                        )}
                    </div>
                    <div className="flex-1 pb-4">
                        <div className="flex justify-between items-center">
                             <p className={cn("font-semibold", step.status === 'Active' && "text-blue-600", step.status === 'Completed' && "text-primary")}>{step.stage}</p>
                             {step.details && (
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="link" size="sm" className="p-0 h-auto text-xs">View Details</Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Details for: {step.stage}</DialogTitle>
                                        </DialogHeader>
                                        <div className="py-4 text-sm text-muted-foreground">{step.details}</div>
                                    </DialogContent>
                                </Dialog>
                             )}
                        </div>
                        <p className="text-xs text-muted-foreground">{step.date || 'Pending'}</p>
                    </div>
                </div>
            ))}

            {claim.refundAmount > 0 && (
                <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                         <div className="w-8 h-8 rounded-full flex items-center justify-center border-2 bg-green-100 text-green-700 border-green-300">
                           <Banknote className="h-5 w-5"/>
                        </div>
                    </div>
                     <div>
                        <p className="font-semibold text-green-700">Refund to Government</p>
                        <p className="text-xs text-muted-foreground">₹{claim.refundAmount.toLocaleString('en-IN')} returned to the government.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

function ExpenditureDetailDialog({ item }: { item: any }) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <button className="w-full text-left text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors">
                    <div className="flex justify-between font-semibold">
                        <span>{item.item}</span>
                        <span>₹{item.amount.toLocaleString('en-IN')}</span>
                    </div>
                </button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Expenditure Details: {item.item}</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                    {typeof item.details === 'string' && <p>{item.details}</p>}
                    {Array.isArray(item.details) && item.details[0]?.med && (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Medicine/Consumable</TableHead>
                                    <TableHead className="text-right">Cost</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {item.details.map((d: any, i: number) => (
                                    <TableRow key={i}>
                                        <TableCell>{d.med}</TableCell>
                                        <TableCell className="text-right">₹{d.cost.toLocaleString('en-IN')}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                     {Array.isArray(item.details) && item.details[0]?.test && (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Test Name</TableHead>
                                    <TableHead>Result</TableHead>
                                    <TableHead className="text-right">Bill</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {item.details.map((d: any, i: number) => (
                                    <TableRow key={i}>
                                        <TableCell>{d.test}</TableCell>
                                        <TableCell><Badge variant="outline">{d.result}</Badge></TableCell>
                                        <TableCell className="text-right">₹{d.bill.toLocaleString('en-IN')}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}

function VerificationDialog({ claim, children }: { claim: any, children: React.ReactNode }) {
    const { toast } = useToast();
    const [otp, setOtp] = useState('');
    const [selfie, setSelfie] = useState<File | null>(null);
    const [isVerifying, setIsVerifying] = useState(false);
    
    const handleVerify = () => {
        setIsVerifying(true);
        setTimeout(() => {
            setIsVerifying(false);
            toast({
                title: "Claim Verified & Closed",
                description: `Claim ID ${claim.id} has been successfully verified and closed.`,
            });
        }, 2000);
    }
    
    const totalExpenditure = claim.expenditure.reduce((acc: number, item: any) => acc + item.amount, 0);
    const difference = claim.sanctionedAmount - totalExpenditure;

    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-lg border">
                <DialogHeader>
                    <DialogTitle>Verify Final Bill for Claim: {claim.id}</DialogTitle>
                    <DialogDescription>
                        Please review the hospital's final expenditure report and verify with OTP and selfie to close the claim.
                    </DialogDescription>
                </DialogHeader>
                <div className="max-h-[60vh] overflow-y-auto p-1 space-y-4">
                    <Card className="border">
                        <CardHeader className="p-4">
                            <CardTitle>Expenditure Breakdown</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                            <div className="space-y-1">
                                {claim.expenditure.map((item: any, index: number) => (
                                    <ExpenditureDetailDialog key={index} item={item} />
                                ))}
                            </div>
                             <Separator className="my-4" />
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between font-semibold"><p>Total Sanctioned:</p> <p>₹{claim.sanctionedAmount.toLocaleString('en-IN')}</p></div>
                                <div className="flex justify-between font-semibold"><p>Total Spent:</p> <p>₹{totalExpenditure.toLocaleString('en-IN')}</p></div>
                                <div className={cn("flex justify-between font-bold text-base", difference >= 0 ? "text-green-600" : "text-red-600")}>
                                    <p>{difference >= 0 ? "Refundable to Govt:" : "Over-billed:"}</p>
                                    <p>₹{Math.abs(difference).toLocaleString('en-IN')}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border">
                        <CardHeader className="p-4">
                            <CardTitle>Patient Verification</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 p-4">
                             <div className="space-y-2">
                                <Label htmlFor="otp">Enter OTP sent to your registered mobile</Label>
                                <Input id="otp" type="number" placeholder="Enter 6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
                            </div>
                             <div className="space-y-2">
                                <Label>Discharge Selfie</Label>
                                <Button asChild variant="outline" className="w-full border-dashed border-2">
                                    <label className="cursor-pointer">
                                        <Camera className="mr-2 h-4 w-4"/>
                                        {selfie ? selfie.name : "Take Verification Selfie"}
                                        <input type="file" accept="image/*" capture="user" className="hidden" onChange={(e) => setSelfie(e.target.files?.[0] || null)} />
                                    </label>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <DialogFooter className="flex-col sm:flex-row gap-2">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="destructive" className="w-full sm:w-auto">
                                <FileWarning className="mr-2 h-4 w-4" /> Raise a Complaint
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Raise Complaint for Claim: {claim.id}</DialogTitle>
                            </DialogHeader>
                            <Textarea placeholder="Please describe your issue with the billing or treatment..." rows={5}/>
                            <Button variant="destructive" className="w-full">Submit Complaint</Button>
                        </DialogContent>
                    </Dialog>
                    <Button 
                        className="w-full sm:w-auto" 
                        style={{backgroundColor: 'hsl(var(--primary))'}} 
                        disabled={!otp || !selfie || isVerifying}
                        onClick={handleVerify}
                    >
                        {isVerifying ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <CheckCircle className="mr-2 h-4 w-4" />}
                        {isVerifying ? 'Verifying...' : 'Verify & Close Claim'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

function PrivateInsuranceCard() {
    const { toast } = useToast();
    const data = insuranceData.star;

    const handleShare = () => {
        navigator.clipboard.writeText(`Insurance: ${data.name}, Policy ID: ${data.policyId}`);
        toast({ title: "Copied to Clipboard", description: "Insurance details copied." });
    };

    return (
        <Card className="border-2 border-foreground shadow-md flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><User className="h-6 w-6 text-primary" /> {data.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow">
                <div className="p-3 rounded-lg bg-muted border">
                    <p className="text-sm font-semibold">Policy Name</p>
                    <p className="font-bold text-lg">{data.policyName}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted border">
                    <p className="text-sm font-semibold">Policy ID</p>
                    <p className="font-bold text-lg">{data.policyId}</p>
                </div>
                <div className="p-3 rounded-lg bg-muted border">
                    <p className="text-sm font-semibold">Validity</p>
                    <p className="font-bold text-lg">{data.validity}</p>
                </div>
            </CardContent>
             <CardFooter className="flex-col gap-2">
                 <Link href={`/pre-authorization?name=${encodeURIComponent(data.name)}`} className="w-full">
                    <Button className="w-full font-bold" style={{backgroundColor: 'hsl(var(--primary))'}}>
                        <Sparkles className="mr-2 h-4 w-4" /> Start Pre-Authorization
                    </Button>
                </Link>
                <div className="grid grid-cols-3 gap-2 w-full">
                    <Button variant="outline" className="border"><Download className="mr-2 h-4 w-4" /> Download</Button>
                    <Button variant="outline" className="border"><Upload className="mr-2 h-4 w-4" /> Upload</Button>
                    <Button variant="outline" onClick={handleShare} className="border"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
                </div>
            </CardFooter>
        </Card>
    )
}

function InsurancesPageComponent() {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold" style={{color: 'hsl(var(--primary))'}}>Insurance & Claims Hub</h1>
                <p className="text-muted-foreground mt-2">Manage IDs, pre-authorize procedures, and track claims.</p>
            </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                 <GovIdCard
                    title="Dr. NTR Aarogyasri Trust"
                    idLabel="UHID Number"
                    idValue={insuranceData.aarogyasri.uhid}
                    frontImage={insuranceData.aarogyasri.frontImage}
                    backImage={insuranceData.aarogyasri.backImage}
                />
                <GovIdCard
                    title="ABHA ID Card"
                    idLabel="ABHA Address"
                    idValue="lokesh.chinta@abha"
                    frontImage={insuranceData.abha.frontImage}
                    backImage={insuranceData.abha.backImage}
                />
                <PrivateInsuranceCard />
            </div>

            <Card className="border-2 border-foreground shadow-md">
                <CardHeader>
                    <CardTitle>Your Aarogyasri Claim History</CardTitle>
                    <CardDescription>A transparent log of all your past claims and their status.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {pastClaims.map((claim) => {
                        const isArogyadhathaVerified = claim.tracking.find(s => s.stage === 'Arogyadhatha Verified' && s.status === 'Completed');
                        
                        return (
                             <Collapsible key={claim.id} className="border-2 rounded-lg">
                                <CollapsibleTrigger className="w-full p-4 flex items-center justify-between hover:bg-muted/50">
                                    <div className="text-left flex-1 min-w-0">
                                        <p className="font-bold text-lg truncate">{claim.procedure}</p>
                                        <p className="text-sm text-muted-foreground truncate">{claim.hospital}</p>
                                        <p className="text-xs text-muted-foreground">{format(new Date(claim.claimDate), "dd MMM, yyyy")}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2 ml-4">
                                        <Badge variant={claim.status === 'Claim Settled' ? 'default' : 'destructive'} className={cn('w-fit', claim.status === 'Claim Settled' && 'bg-green-100 text-green-800 border-green-200')}>
                                            {claim.status}
                                        </Badge>
                                        <ChevronDown className="h-5 w-5 transition-transform duration-200 group-data-[state=open]:-rotate-180" />
                                    </div>
                                </CollapsibleTrigger>
                                <CollapsibleContent className="px-4 pb-4">
                                    <div className="space-y-4 pt-4 border-t">
                                        {isArogyadhathaVerified && (
                                            <div className="flex items-center gap-2">
                                                <Badge className="bg-green-100 text-green-800 border-green-200">
                                                    <ShieldCheck className="mr-1.5 h-3 w-3" /> Arogyadhatha Verified
                                                </Badge>
                                            </div>
                                        )}
                                        {claim.status === 'Claim Settled' && (
                                             <div className="text-sm font-semibold">
                                                 <p>Claim Amount: <span className="font-bold text-primary">₹{claim.sanctionedAmount.toLocaleString('en-IN')}</span></p>
                                             </div>
                                        )}
                                        <div>
                                            <h4 className="text-sm font-semibold mb-3">Claim Status Tracker</h4>
                                            <ClaimTracker claim={claim} />
                                        </div>
                                        <div className="p-0 pt-4 mt-4 border-t">
                                            <VerificationDialog claim={claim}>
                                                <Button 
                                                    variant="outline" 
                                                    className="w-full border"
                                                >
                                                    {claim.status === 'Claim Settled' ? <FileText className="mr-2 h-4 w-4" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                                                    {claim.status === 'Claim Settled' ? 'View Final Bill' : 'View & Verify Bill'}
                                                </Button>
                                            </VerificationDialog>
                                        </div>
                                    </div>
                                </CollapsibleContent>
                            </Collapsible>
                        )
                    })}
                </CardContent>
            </Card>
        </div>
    );
}


export default function InsurancesPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <InsurancesPageComponent />
        </Suspense>
    )
}
