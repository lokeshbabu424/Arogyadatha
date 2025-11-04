
'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Sparkles, Loader2, CheckCircle, XCircle, Info, FileText, Upload, Phone, ShieldAlert, BookOpen, User, Calendar, Briefcase, Bot, Paperclip, Send, Hospital, Share2, Download, Eye, EyeOff, ShieldCheck, FileWarning, Camera } from "lucide-react";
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
        name: "Dr. YSR Aarogyasri",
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
        id: "CLAIM-1654321098",
        hospital: "Guntur Government Hospital",
        procedure: "Appendectomy",
        claimDate: "2023-11-15",
        sanctionedAmount: 50000,
        status: "Closed & Verified",
        expenditure: [
            { item: "Room Rent (General Ward)", amount: 5000 },
            { item: "Surgeon Fees", amount: 15000 },
            { item: "Anesthetist Fees", amount: 5000 },
            { item: "Pharmacy & Consumables", amount: 12000 },
            { item: "Diagnostic Tests (Blood, USG)", amount: 8000 },
            { item: "Post-op Care", amount: 5000 },
        ]
    },
    {
        id: "CLAIM-1701234567",
        hospital: "Care Hospital, Guntur",
        procedure: "Angioplasty",
        claimDate: "2024-03-22",
        sanctionedAmount: 125000,
        status: "Pending Verification",
        expenditure: [
            { item: "Stent & Balloon Cost", amount: 60000 },
            { item: "Cardiologist Fees", amount: 25000 },
            { item: "Cath Lab Charges", amount: 15000 },
            { item: "ICU Stay (2 days)", amount: 10000 },
            { item: "Pharmacy & Injections", amount: 15000 },
        ]
    }
];

function InsuranceCard({
    title,
    policyName,
    policyId,
    validity,
    frontImage,
    backImage,
    children
}: {
    title: string,
    policyName: string,
    policyId: string,
    validity?: string,
    frontImage: string,
    backImage: string,
    children?: React.ReactNode
}) {
    const { toast } = useToast();
    const handleShare = () => {
        navigator.clipboard.writeText(`Insurance: ${title}\nPolicy: ${policyName}\nID: ${policyId}`);
        toast({ title: "Copied to Clipboard", description: "Insurance details copied." });
    };

    return (
        <Card className="border-2 border-foreground shadow-md">
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{policyName}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted border">
                    <div>
                        <p className="text-sm font-semibold">Policy ID</p>
                        <p className="font-bold text-lg">{policyId}</p>
                    </div>
                    {validity && (
                        <div className="text-right">
                            <p className="text-sm font-semibold">Validity</p>
                            <p className="font-bold text-lg">{validity}</p>
                        </div>
                    )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Image src={frontImage} alt={`${title} front`} width={200} height={125} data-ai-hint="insurance card front" className="rounded-lg cursor-pointer w-full" />
                        </DialogTrigger>
                        <DialogContent>
                            <Image src={frontImage} alt={`${title} front`} width={600} height={375} data-ai-hint="insurance card front" className="rounded-lg w-full" />
                        </DialogContent>
                    </Dialog>
                    <Dialog>
                        <DialogTrigger asChild>
                             <Image src={backImage} alt={`${title} back`} width={200} height={125} data-ai-hint="insurance card back" className="rounded-lg cursor-pointer w-full" />
                        </DialogTrigger>
                         <DialogContent>
                            <Image src={backImage} alt={`${title} back`} width={600} height={375} data-ai-hint="insurance card back" className="rounded-lg w-full" />
                        </DialogContent>
                    </Dialog>
                </div>
                {children}
            </CardContent>
            <CardFooter className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="border"><Download className="mr-2 h-4 w-4" /> Download</Button>
                <Button variant="outline" className="border"><Upload className="mr-2 h-4 w-4" /> Upload New</Button>
                <Button variant="outline" onClick={handleShare} className="border"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
            </CardFooter>
        </Card>
    );
}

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
        <Card className="border-2 border-foreground shadow-md">
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span className="flex items-center gap-2"><GovIdIcon className="h-6 w-6 text-primary" style={{color: 'hsl(var(--primary))'}} /> {title}</span>
                    {isVerified && <Badge className="bg-green-100 text-green-800 border-green-300"><ShieldCheck className="mr-1.5 h-3 w-3" /> Verified</Badge>}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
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
             <CardFooter className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="border"><Download className="mr-2 h-4 w-4" /> Download</Button>
                <Button variant="outline" className="border"><Upload className="mr-2 h-4 w-4" /> Upload New</Button>
                <Button variant="outline" onClick={handleShare} className="border"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
            </CardFooter>
        </Card>
    );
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
            // Here you'd close the dialog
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
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Item</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {claim.expenditure.map((item: any, index: number) => (
                                        <TableRow key={index}>
                                            <TableCell>{item.item}</TableCell>
                                            <TableCell className="text-right">₹{item.amount.toLocaleString('en-IN')}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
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
                                    </label>
                                </Button>
                                <input type="file" accept="image/*" capture="user" className="hidden" onChange={(e) => setSelfie(e.target.files?.[0] || null)} />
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

export default function InsurancesPage() {
    const [editableAarogyasri, setEditableAarogyasri] = useState(insuranceData.aarogyasri);

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold" style={{color: 'hsl(var(--primary))'}}>Insurances & Govt. IDs</h1>
                <p className="text-muted-foreground mt-2">Manage your health IDs and insurance policies.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 items-start">
                <div className="space-y-6">
                    <GovIdCard
                        title="Dr. YSR Aarogyasri"
                        idLabel="UHID Number"
                        idValue={editableAarogyasri.uhid}
                        frontImage={editableAarogyasri.frontImage}
                        backImage={editableAarogyasri.backImage}
                    />

                    <InsuranceCard
                        title="Star Health Insurance"
                        policyName="Family Health Optima"
                        policyId="P/12345/01/2023/000123"
                        validity="Dec 2025"
                        frontImage="https://picsum.photos/seed/star_front/400/250"
                        backImage="https://picsum.photos/seed/star_back/400/250"
                    />

                    <GovIdCard
                        title="ABHA ID Card"
                        idLabel="ABHA Address"
                        idValue="lokesh.chinta@abha"
                        frontImage={insuranceData.abha.frontImage}
                        backImage={insuranceData.abha.backImage}
                    />

                </div>
                 <div className="space-y-6">
                    <Card className="border-2 border-foreground shadow-md">
                        <CardHeader>
                            <CardTitle>AI Pre-Authorization</CardTitle>
                            <CardDescription>Get AI-powered necessity checks for cashless claims before hospital admission.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Link href="/pre-authorization" passHref>
                                <Button className="w-full" style={{backgroundColor: 'hsl(var(--primary))'}}>
                                    <Sparkles className="mr-2 h-4 w-4" /> Start New Pre-Auth
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    <Card className="border-2 border-foreground shadow-md">
                        <CardHeader>
                            <CardTitle>Your Aarogyasri Claim History</CardTitle>
                            <CardDescription>A transparent log of all your past claims.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {pastClaims.map((claim) => (
                                <Card key={claim.id} className="p-4 border">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <p className="font-bold">{claim.procedure}</p>
                                            <p className="text-sm text-muted-foreground">{claim.hospital}</p>
                                            <p className="text-xs text-muted-foreground">{claim.claimDate}</p>
                                        </div>
                                        <Badge variant={claim.status === 'Closed & Verified' ? 'default' : 'destructive'} className={cn(claim.status === 'Closed & Verified' && 'bg-green-100 text-green-800')}>{claim.status}</Badge>
                                    </div>
                                    <CardFooter className="p-0 pt-4 mt-2 border-t">
                                        <VerificationDialog claim={claim}>
                                            <Button 
                                                variant="outline" 
                                                className="w-full border"
                                                disabled={claim.status === 'Closed & Verified'}
                                            >
                                                {claim.status === 'Closed & Verified' ? <CheckCircle className="mr-2 h-4 w-4" /> : <FileText className="mr-2 h-4 w-4" />}
                                                {claim.status === 'Closed & Verified' ? 'Verified' : 'View & Verify Bill'}
                                            </Button>
                                        </VerificationDialog>
                                    </CardFooter>
                                </Card>
                            ))}
                        </CardContent>
                    </Card>
                 </div>
            </div>
        </div>
    );
}
