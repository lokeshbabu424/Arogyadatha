
'use client';

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Hospital, Search, Eye, EyeOff, Download, Printer, ShieldAlert, Upload, Loader2, FileUp, X, View, Sparkles, Users, FileText, Send, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GovIdIcon } from "@/components/icons/gov-id-icon";
import Image from 'next/image';
import { Separator } from "@/components/ui/separator";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";

const networkHospitals = [
  { name: "Ahalya Ivf And Nursing Home", address: "Backside Sivalayam, Kothapet ( City - Guntur )" },
  { name: "Ahalya Nursing Home", address: "12-12-54, Behind Sivalayam Temple, Kothapet, ( City - Guntur )" },
  { name: "Amar Orthopaedic Hospital", address: "13-2-12, 1St Lane, Old Club Road, Near Gunturvarithita, Opposite Blood Bank, Kothapet, ( City - Guntur )" },
  { name: "Amaravathi Institute Of Medical Sciences Pvt Ltd", address: "D.No:13-4-74, M.N.R Plaza, Oldclub Road, Kothapet ( City - Guntur )" },
  { name: "American Oncology Insititute", address: "Mangalagiri Road, Nri Hospital Campus, Chinakakani ( City - Mangalagiri )" },
  { name: "American Oncology Institute - A Unit Of Cancer Treatment Services Hyderabad Pvt. Ltd", address: "Mangalagiri Road, Nri Hospital Campus, Chinakakani, Guntur, Andhra Pradesh" },
];

const auditTrailData = [
  { claimId: 'CL-AAR-210923', surgery: 'Liver Cirrhosis Consultation', hospital: 'Vijaya Diagnostics', amount: '₹1,500', status: 'Approved', date: '2021-09-23' },
  { claimId: 'CL-AAR-100724', surgery: 'Liver Transplant Readiness', hospital: 'Yoda Diagnostics', amount: '₹25,000', status: 'Pending', date: '2024-07-10' },
  { claimId: 'CL-AAR-050824', surgery: 'Myocarditis Consultation', hospital: 'Apollo Diagnostics', amount: '₹3,000', status: 'Approved', date: '2024-08-05' },
];

function ViewCardDialog({ frontImage, backImage, cardType, trigger }: { frontImage: string; backImage: string; cardType: string; trigger: React.ReactNode }) {
    return (
        <Dialog>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className="sm:max-w-2xl h-[60vh] flex flex-col p-0 border">
                <DialogHeader className="p-4 border-b">
                    <DialogTitle>View {cardType} Card</DialogTitle>
                </DialogHeader>
                <div className="flex-1 overflow-hidden relative">
                    <Carousel className="w-full h-full">
                        <CarouselContent className="h-full">
                            <CarouselItem className="h-full">
                                <div className="p-4 h-full">
                                    <div className="relative w-full h-full bg-muted/30 rounded-lg overflow-hidden border">
                                        <Image src={frontImage} alt={`${cardType} Card Front`} fill style={{ objectFit: 'contain' }} data-ai-hint="health id card" />
                                    </div>
                                    <p className="text-center text-sm font-semibold mt-2">Front</p>
                                </div>
                            </CarouselItem>
                            <CarouselItem className="h-full">
                                <div className="p-4 h-full">
                                    <div className="relative w-full h-full bg-muted/30 rounded-lg overflow-hidden border">
                                        <Image src={backImage} alt={`${cardType} Card Back`} fill style={{ objectFit: 'contain' }} data-ai-hint="card back" />
                                    </div>
                                     <p className="text-center text-sm font-semibold mt-2">Back</p>
                                </div>
                            </CarouselItem>
                        </CarouselContent>
                        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
                        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
                    </Carousel>
                </div>
            </DialogContent>
        </Dialog>
    )
}

function EditInsuranceDialog({ id, data, setData, children }: { id: 'starHealth' | 'abha' | 'aarogyasri', data: any, setData: (data: any) => void, children: React.ReactNode }) {
    const [formData, setFormData] = useState(data);
    const [frontFileName, setFrontFileName] = useState('');
    const [backFileName, setBackFileName] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setData((prevData: any) => ({
                ...prevData,
                [id]: formData
            }));
            setIsSaving(false);
            // Here you would find a way to close the parent dialog
        }, 1000);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-md border">
                <DialogHeader>
                    <DialogTitle>Edit {data.cardName}</DialogTitle>
                    <DialogDescription>Update your insurance details below.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto px-1">
                    {Object.keys(data).map(key => {
                        if (['cardName', 'frontImage', 'backImage'].includes(key)) return null;
                        return (
                            <div key={key} className="space-y-2">
                                <Label htmlFor={key} className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</Label>
                                <Input
                                    id={key}
                                    value={formData[key]}
                                    onChange={e => setFormData({ ...formData, [key]: e.target.value })}
                                    className="border"
                                />
                            </div>
                        )
                    })}
                     <div className="space-y-2">
                        <Label>Card Photo (Front)</Label>
                        <Button asChild variant="outline" className="w-full justify-start text-left border-dashed border-2">
                            <label className="cursor-pointer flex items-center">
                                <Upload className="mr-2 h-4 w-4"/>
                                <span className="text-muted-foreground flex-1">{frontFileName || 'Upload new front image'}</span>
                                <input type="file" className="hidden" onChange={(e) => setFrontFileName(e.target.files?.[0].name || '')} />
                            </label>
                        </Button>
                    </div>
                     <div className="space-y-2">
                        <Label>Card Photo (Back)</Label>
                        <Button asChild variant="outline" className="w-full justify-start text-left border-dashed border-2">
                            <label className="cursor-pointer flex items-center">
                                <Upload className="mr-2 h-4 w-4"/>
                                <span className="text-muted-foreground flex-1">{backFileName || 'Upload new back image'}</span>
                                <input type="file" className="hidden" onChange={(e) => setBackFileName(e.target.files?.[0].name || '')} />
                            </label>
                        </Button>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancel</Button>
                    </DialogClose>
                     <DialogClose asChild>
                        <Button onClick={handleSave} disabled={isSaving} style={{ backgroundColor: 'hsl(var(--primary))' }}>
                            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
                            Save Changes
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

const getStatusBadgeVariant = (status: string) => {
    switch (status) {
        case 'Approved': return 'bg-green-100 text-green-800 border-green-200';
        case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'Rejected': return 'bg-red-100 text-red-800 border-red-200';
        default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
};

export default function InsurancesPage() {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [showUhid, setShowUhid] = React.useState(false);
    const [showAbha, setShowAbha] = React.useState(false);

     const [insuranceData, setInsuranceData] = useState({
        starHealth: {
            cardName: "Star Health Insurance",
            planName: "Family Health Optima",
            policyId: "P/12345/01/2023/000123",
            status: "Active",
            frontImage: "https://picsum.photos/seed/starhealth_front/856/540",
            backImage: "https://picsum.photos/seed/starhealth_back/856/540",
        },
        abha: {
            cardName: "ABHA Card",
            id: "12-3456-7890-1234",
            frontImage: "https://abdm.gov.in/assets/img/ABHA_Card_new.png",
            backImage: "https://picsum.photos/seed/abha_back/856/540",
        },
        aarogyasri: {
            cardName: "Aarogyasri Card",
            uhid: "UHID123456789",
            frontImage: "https://picsum.photos/seed/aarogyasri/856/540",
            backImage: "https://picsum.photos/seed/aarogyasri_back/856/540",
        }
    });

    const filteredHospitals = networkHospitals.filter(hospital =>
        hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.address.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold" style={{color: 'hsl(var(--primary))'}}>Insurances</h1>
                <p className="text-muted-foreground mt-2">Manage your insurance policies and network hospitals.</p>
            </div>
            
            <Card className="border-2 border-foreground shadow-md">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>{insuranceData.starHealth.cardName}</CardTitle>
                            <CardDescription>{insuranceData.starHealth.planName}</CardDescription>
                        </div>
                        <EditInsuranceDialog id="starHealth" data={insuranceData.starHealth} setData={setInsuranceData}>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Pencil className="h-4 w-4" /></Button>
                        </EditInsuranceDialog>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 font-semibold text-lg">
                        <Shield style={{color: 'hsl(var(--primary))'}}/> Status: <Badge className="bg-green-100 text-green-800 text-base border">{insuranceData.starHealth.status}</Badge>
                    </div>
                     <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="link" className="p-0 h-auto text-base" style={{color: 'hsl(var(--primary))'}}>View Network Hospitals</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[625px] border">
                            <DialogHeader>
                                <DialogTitle>Network Hospitals</DialogTitle>
                            </DialogHeader>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input
                                    placeholder="Search hospital name or address..."
                                    className="pl-10 border"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="max-h-[400px] overflow-y-auto space-y-4 pr-3">
                                {filteredHospitals.map((hospital, index) => (
                                    <div key={index} className="flex items-start gap-4 p-3 border rounded-lg">
                                        <div className="p-2 bg-muted rounded-full mt-1">
                                            <Hospital className="h-5 w-5" style={{color: 'hsl(var(--primary))'}}/>
                                        </div>
                                        <div>
                                            <p className="font-semibold">{hospital.name}</p>
                                            <p className="text-sm text-muted-foreground">{hospital.address}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </DialogContent>
                    </Dialog>
                </CardContent>
                 <CardFooter className="flex-col sm:flex-row gap-2 border-t pt-4">
                    <Button asChild className="w-full sm:w-auto bg-green-600 hover:bg-green-700">
                        <Link href={`/pre-authorization?type=insurance&name=${encodeURIComponent(insuranceData.starHealth.cardName)}`}>
                            <Sparkles className="mr-2 h-4 w-4"/> AI Pre-Authorization
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full sm:w-auto border"><Link href="/appointments"><Users className="mr-2 h-4 w-4"/> Get Second Opinion</Link></Button>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="w-full sm:w-auto border"><FileText className="mr-2 h-4 w-4"/> View Audit Trail</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-3xl border">
                            <DialogHeader>
                                <DialogTitle>Claim Audit Trail</DialogTitle>
                                <DialogDescription>History of your insurance claims.</DialogDescription>
                            </DialogHeader>
                            <div className="max-h-[60vh] overflow-y-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Claim ID</TableHead>
                                            <TableHead>Surgery/Procedure</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Date</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {auditTrailData.map((claim) => (
                                            <TableRow key={claim.claimId}>
                                                <TableCell className="font-medium">{claim.claimId}</TableCell>
                                                <TableCell>{claim.surgery}</TableCell>
                                                <TableCell>{claim.amount}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className={getStatusBadgeVariant(claim.status)}>{claim.status}</Badge>
                                                </TableCell>
                                                <TableCell>{format(new Date(claim.date), 'dd-MMM-yyyy')}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </DialogContent>
                    </Dialog>
                    <Button variant="secondary" className="w-full sm:w-auto"><Send className="mr-2 h-4 w-4"/>Submit to Insurance</Button>
                </CardFooter>
            </Card>

            <Card id="gov-health-ids" className="border-2 border-foreground shadow-md">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <GovIdIcon className="h-8 w-8" style={{color: 'hsl(var(--primary))'}}/>
                        <div>
                            <CardTitle>Government Health IDs</CardTitle>
                            <CardDescription>Aarogyasri (UHID) & ABHA ID</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4 p-4 border rounded-lg">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                             <h4 className="font-bold text-lg">{insuranceData.abha.cardName}</h4>
                             <div className="flex gap-2 shrink-0">
                                <EditInsuranceDialog id="abha" data={insuranceData.abha} setData={setInsuranceData}>
                                    <Button variant="outline" size="sm" className="border">
                                        <Pencil className="mr-2 h-4 w-4" /> Edit
                                    </Button>
                                </EditInsuranceDialog>
                                 <Button variant="outline" onClick={() => setShowAbha(!showAbha)} className="border w-24">
                                    {showAbha ? <EyeOff className="mr-2 h-4 w-4"/> : <Eye className="mr-2 h-4 w-4"/>}
                                    {showAbha ? "Hide" : "Show"}
                                 </Button>
                            </div>
                        </div>
                        {showAbha ? (
                             <div className="border rounded-lg p-4 bg-blue-50/50" style={{borderColor: 'hsl(var(--primary))'}}>
                                <div className="grid grid-cols-2 gap-4">
                                     <div>
                                        <p className="font-semibold text-center text-sm mb-2">Front</p>
                                        <Image src={insuranceData.abha.frontImage} alt="ABHA Card Front" width={428} height={270} className="rounded-lg shadow-md w-full border" data-ai-hint="ABHA card"/>
                                     </div>
                                      <div>
                                        <p className="font-semibold text-center text-sm mb-2">Back</p>
                                        <Image src={insuranceData.abha.backImage} alt="ABHA Card Back" width={428} height={270} className="rounded-lg shadow-md w-full border" data-ai-hint="card back"/>
                                     </div>
                                </div>
                                <div className="mt-4 flex gap-2 justify-end">
                                    <Button size="sm" variant="outline" className="border">
                                        <Download className="mr-2 h-4 w-4"/> Download
                                    </Button>
                                    <ViewCardDialog 
                                        frontImage={insuranceData.abha.frontImage}
                                        backImage={insuranceData.abha.backImage}
                                        cardType="ABHA"
                                        trigger={
                                            <Button size="sm" style={{backgroundColor: 'hsl(var(--primary))'}}>
                                                <View className="mr-2 h-4 w-4"/> View Full Card
                                            </Button>
                                        }
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="border rounded-lg p-6 flex flex-col items-center justify-center text-center bg-muted/40 min-h-[150px]">
                                <ShieldAlert className="h-10 w-10 text-muted-foreground mb-2"/>
                                <h3 className="font-bold">ABHA Card Hidden</h3>
                                <p className="text-sm text-muted-foreground">Click "Show" to view your ABHA details.</p>
                            </div>
                        )}
                    </div>

                    <div className="space-y-4 p-4 border rounded-lg">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                           <h4 className="font-bold text-lg">{insuranceData.aarogyasri.cardName}</h4>
                            <div className="flex gap-2 shrink-0">
                               <EditInsuranceDialog id="aarogyasri" data={insuranceData.aarogyasri} setData={setInsuranceData}>
                                    <Button variant="outline" size="sm" className="border">
                                        <Pencil className="mr-2 h-4 w-4" /> Edit
                                    </Button>
                                </EditInsuranceDialog>
                                <Button variant="outline" onClick={() => setShowUhid(!showUhid)} className="border w-24">
                                    {showUhid ? <EyeOff className="mr-2 h-4 w-4"/> : <Eye className="mr-2 h-4 w-4"/>}
                                    {showUhid ? "Hide" : "Show"}
                                </Button>
                            </div>
                        </div>
                        {showUhid ? (
                             <div className="border rounded-lg p-4 bg-green-50/50" style={{borderColor: 'hsl(var(--primary))'}}>
                                <div className="grid grid-cols-2 gap-4">
                                     <div>
                                        <p className="font-semibold text-center text-sm mb-2">Front</p>
                                        <Image src={insuranceData.aarogyasri.frontImage} alt="Aarogyasri Card Front" width={428} height={270} className="rounded-lg shadow-md w-full border" data-ai-hint="Aarogyasri card"/>
                                     </div>
                                      <div>
                                        <p className="font-semibold text-center text-sm mb-2">Back</p>
                                        <Image src={insuranceData.aarogyasri.backImage} alt="Aarogyasri Card Back" width={428} height={270} className="rounded-lg shadow-md w-full border" data-ai-hint="card back"/>
                                     </div>
                                </div>
                                 <div className="mt-4 flex gap-2 justify-end">
                                    <Button size="sm" variant="outline" className="border">
                                        <Download className="mr-2 h-4 w-4"/> Download
                                    </Button>
                                    <ViewCardDialog 
                                        frontImage={insuranceData.aarogyasri.frontImage}
                                        backImage={insuranceData.aarogyasri.backImage}
                                        cardType="Aarogyasri"
                                        trigger={
                                            <Button size="sm" style={{backgroundColor: 'hsl(var(--primary))'}}>
                                                <View className="mr-2 h-4 w-4"/> View Full Card
                                            </Button>
                                        }
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="border rounded-lg p-6 flex flex-col items-center justify-center text-center bg-muted/40 min-h-[150px]">
                                <ShieldAlert className="h-10 w-10 text-muted-foreground mb-2"/>
                                <h3 className="font-bold">Aarogyasri Card Hidden</h3>
                                <p className="text-sm text-muted-foreground">Click "Show" to view your Aarogyasri details.</p>
                            </div>
                        )}
                        <Separator />
                         <div className="flex flex-col sm:flex-row gap-2">
                             <Button asChild className="w-full sm:w-auto bg-green-600 hover:bg-green-700">
                                <Link href="/pre-authorization?type=aarogyasri">
                                    <Sparkles className="mr-2 h-4 w-4"/> AI Pre-Authorization
                                </Link>
                             </Button>
                             <Button asChild variant="outline" className="w-full sm:w-auto border"><Link href="/appointments"><Users className="mr-2 h-4 w-4"/> Get Second Opinion</Link></Button>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" className="w-full sm:w-auto border"><FileText className="mr-2 h-4 w-4"/> View Audit Trail</Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-3xl border">
                                    <DialogHeader>
                                        <DialogTitle>Claim Audit Trail (Aarogyasri)</DialogTitle>
                                        <DialogDescription>History of your claims under the Aarogyasri scheme.</DialogDescription>
                                    </DialogHeader>
                                    <div className="max-h-[60vh] overflow-y-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Claim ID</TableHead>
                                                    <TableHead>Procedure</TableHead>
                                                    <TableHead>Amount</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead>Date</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {auditTrailData.map((claim) => (
                                                    <TableRow key={claim.claimId}>
                                                        <TableCell className="font-medium">{claim.claimId}</TableCell>
                                                        <TableCell>{claim.surgery}</TableCell>
                                                        <TableCell>{claim.amount}</TableCell>
                                                        <TableCell>
                                                            <Badge variant="outline" className={getStatusBadgeVariant(claim.status)}>{claim.status}</Badge>
                                                        </TableCell>
                                                        <TableCell>{format(new Date(claim.date), 'dd-MMM-yyyy')}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </DialogContent>
                            </Dialog>
                             <Button className="w-full sm:w-auto" style={{backgroundColor: 'hsl(var(--primary))'}}><Send className="mr-2 h-4 w-4"/>Submit to Aarogyamithra</Button>
                         </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
