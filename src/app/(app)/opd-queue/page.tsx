

'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Clock, Stethoscope, Briefcase, Plane, Users, Globe, Phone, MapPin, HelpCircle, Video, Hospital as HospitalIcon } from "lucide-react";
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const getStatusInfo = (status: string) => {
    switch (status) {
        case "Available":
            return {
                icon: Stethoscope,
                color: "text-green-600",
                bgColor: "bg-green-100",
                indicator: true,
                details: "The doctor is available for consultation.",
                teluguStatus: "అందుబాటులో ఉన్నారు",
                teluguDetails: "డాక్టర్ సంప్రదింపులకు అందుబాటులో ఉన్నారు."
            };
        case "In Surgery":
            return {
                icon: Briefcase,
                color: "text-yellow-600",
                bgColor: "bg-yellow-100",
                details: "Estimated back in 2 hours",
                indicator: false,
                teluguStatus: "శస్త్రచికిత్సలో ఉన్నారు",
                teluguDetails: "సుమారు 2 గంటలలో తిరిగి వస్తారు"
            };
        case "On Leave":
            return {
                icon: Plane,
                color: "text-red-600",
                bgColor: "bg-red-100",
                details: "Doctor will be back tomorrow.",
                indicator: false,
                teluguStatus: "సెలవులో ఉన్నారు",
                teluguDetails: "డాక్టర్ రేపు తిరిగి వస్తారు."
            };
        default:
            return {
                icon: Stethoscope,
                color: "text-muted-foreground",
                bgColor: "bg-muted",
                indicator: false,
                details: "Status unavailable",
                teluguStatus: "స్థితి అందుబాటులో లేదు",
                teluguDetails: "దయచేసి తర్వాత ప్రయత్నించండి."
            };
    }
};

const hospitalsData: Record<string, { location: string; address: string; phone: string; website: string; }> = {
    "Guntur Kidney & Multispeciality Hospital": {
        location: "Guntur",
        address: "Kothapet, Guntur, Andhra Pradesh 522001",
        phone: "8008334948",
        website: "https://gunturkidneyhospital.com"
    },
    "AIMS, Mangalagiri": {
        location: "Mangalagiri",
        address: "Mangalagiri, Guntur, Andhra Pradesh 522503",
        phone: "08645 295 000",
        website: "https://www.aiimsmangalagiri.edu.in/"
    },
    "Guntur Government Hospital": {
        location: "Guntur",
        address: "Medical College Rd, Kanna Vari Thota, Guntur, Andhra Pradesh 522004",
        phone: "0863 223 4594",
        website: "https://gmc.ap.gov.in/ggh-guntur.html"
    }
};

function OpdQueueContent() {
    const searchParams = useSearchParams();
    const [doctorStatus, setDoctorStatus] = useState("Available");
    
    const doctorName = searchParams.get('doctorName') || "Orthopedics OP";
    const hospitalName = searchParams.get('hospital') || "AIMS, Mangalagiri";
    const specialty = searchParams.get('specialty') || "Orthopedic Surgeon";
    const avatar = searchParams.get('avatar') || "https://picsum.photos/seed/govdoc2/100/100";
    const dataAiHint = searchParams.get('dataAiHint') || "hospital icon";
    const reason = searchParams.get('reason') || "General Consultation";
    const consultationType = searchParams.get('consultationType') || "Offline";
    const hospitalInfo = hospitalsData[hospitalName];

    const currentStatusInfo = getStatusInfo(doctorStatus);
    const StatusIcon = currentStatusInfo.icon;
    
    return (
        <div className="max-w-md mx-auto space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold" style={{color: 'hsl(var(--primary))'}}>Smart OPD Status</h1>
                 <p className="text-lg font-bold mt-2">{reason}</p>
                 <Badge variant="outline" className="mt-2 font-semibold">
                    {consultationType === 'Online' ? <Video className="mr-2 h-4 w-4"/> : <HospitalIcon className="mr-2 h-4 w-4"/>}
                    {consultationType === 'Online' ? 'Online Video Consultation' : 'In-person Hospital Visit'}
                 </Badge>
            </div>

            <Card className="border">
                <CardHeader>
                    <div className="flex items-center gap-4">
                         <Avatar className="h-16 w-16 border-2" style={{borderColor: 'hsl(var(--primary))'}}>
                            <AvatarImage src={avatar} data-ai-hint={dataAiHint} />
                            <AvatarFallback>{doctorName.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="font-bold text-xl">{doctorName}</h2>
                            <p className="font-semibold" style={{color: 'hsl(var(--primary))'}}>{specialty}</p>
                            <p className="text-muted-foreground font-semibold">{hospitalName}</p>
                        </div>
                    </div>
                     <div className={cn('flex items-center gap-3 p-3 mt-4 rounded-lg border', currentStatusInfo.bgColor)}>
                        <StatusIcon className={cn('h-6 w-6', currentStatusInfo.color)}/>
                        <div className='flex-1 flex items-center justify-between'>
                             <div className="flex items-center gap-2">
                                <p className={cn('font-bold text-lg', currentStatusInfo.color)}>
                                    {doctorStatus}
                                </p>
                                <p className={cn('text-xs font-medium', currentStatusInfo.color)}>({currentStatusInfo.teluguStatus})</p>
                            </div>
                            {currentStatusInfo.indicator && (
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-600"></span>
                                </span>
                            )}
                        </div>
                    </div>
                </CardHeader>
                {hospitalInfo && (
                <CardContent className="space-y-2 text-sm pt-0">
                    <p className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-1 flex-shrink-0"/> {hospitalInfo.address}</p>
                    <p className="flex items-center gap-2"><Phone className="h-4 w-4"/> {hospitalInfo.phone}</p>
                    <Link href={hospitalInfo.website} target="_blank" rel="noopener noreferrer">
                        <Button variant="link" className="p-0 h-auto text-sm flex items-center gap-2">
                           <Globe className="h-4 w-4"/> Visit Website
                        </Button>
                    </Link>
                </CardContent>
                )}
            </Card>

            <div className="grid grid-cols-3 gap-2">
                <Card className="text-center p-2 border">
                    <CardHeader className="p-0 mb-1">
                        <CardTitle className="text-xs font-semibold text-muted-foreground">Currently Serving</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <p className="text-3xl font-bold" style={{color: 'hsl(var(--primary))'}}>19</p>
                    </CardContent>
                </Card>
                 <Card className="text-center p-2 border">
                    <CardHeader className="p-0 mb-1">
                        <CardTitle className="text-xs font-semibold text-muted-foreground flex items-center justify-center gap-1">
                            <Users className="h-3 w-3" />
                            Total OPs
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <p className="text-3xl font-bold text-muted-foreground">154</p>
                    </CardContent>
                </Card>
                 <Card className="text-center p-2 border-2 border-primary shadow-lg" style={{borderColor: 'hsl(var(--primary))'}}>
                    <CardHeader className="p-0 mb-1">
                        <CardTitle className="text-xs font-semibold" style={{color: 'hsl(var(--primary))'}}>Your Token</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <p className="text-3xl font-bold animation-blink" style={{color: 'hsl(var(--primary))'}}>23</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}


export default function OpdQueuePage() {
    return (
        <Suspense fallback={<OpdQueueSkeleton />}>
            <OpdQueueContent />
        </Suspense>
    );
}


function OpdQueueSkeleton() {
    return (
        <div className="max-w-md mx-auto space-y-6">
            <div className="text-center">
                <Skeleton className="h-8 w-48 mx-auto" />
            </div>
            <Card className="border">
                <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-16 w-16 rounded-full" />
                        <div className="space-y-2">
                            <Skeleton className="h-6 w-40" />
                            <Skeleton className="h-4 w-32" />
                        </div>
                    </div>
                    <Skeleton className="h-16 w-full mt-4" />
                </CardContent>
            </Card>
            <div className="grid grid-cols-3 gap-2">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
        </div>
    )
}
