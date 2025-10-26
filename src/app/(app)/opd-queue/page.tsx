
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Clock, Stethoscope, Briefcase, Plane, Users } from "lucide-react";
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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

export default function OpdQueuePage() {
    const [isClient, setIsClient] = useState(false);
    
    useEffect(() => {
        setIsClient(true);
    }, []);

    const doctorStatus = "Available";
    const currentStatusInfo = getStatusInfo(doctorStatus);
    const StatusIcon = currentStatusInfo.icon;
    
    return (
        <div className="max-w-md mx-auto space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold" style={{color: 'hsl(var(--nav-chat))'}}>Smart OPD Status</h1>
            </div>

            <Card className="border">
                <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                         <Avatar className="h-16 w-16 border-2" style={{borderColor: 'hsl(var(--nav-chat))'}}>
                            <AvatarImage src="https://picsum.photos/seed/govdoc2/100/100" data-ai-hint="hospital icon" />
                            <AvatarFallback>OP</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="font-bold text-xl">Orthopedics OP</h2>
                            <p className="text-muted-foreground font-semibold">AIMS, Mangalagiri</p>
                        </div>
                    </div>
                     <div className={cn('flex items-center gap-3 p-3 mt-4 rounded-lg border', currentStatusInfo.bgColor)}>
                        <StatusIcon className={cn('h-6 w-6', currentStatusInfo.color)}/>
                        <div className='flex-1'>
                             <div className="flex items-baseline gap-2">
                                <p className={cn('font-bold text-lg', currentStatusInfo.color)}>
                                    {doctorStatus}
                                </p>
                                <p className={cn('font-medium text-xs', currentStatusInfo.color)}>({currentStatusInfo.teluguStatus})</p>
                            </div>
                            <p className={cn('text-xs font-medium', currentStatusInfo.color)}>{currentStatusInfo.details}</p>
                            <p className={cn('text-xs font-medium', currentStatusInfo.color)}>{currentStatusInfo.teluguDetails}</p>
                        </div>
                        {currentStatusInfo.indicator && (
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-600"></span>
                            </span>
                        )}
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
                <Card className="text-center border">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base text-muted-foreground">Currently Serving</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold" style={{color: 'hsl(var(--nav-chat))'}}>19</p>
                    </CardContent>
                </Card>
                 <Card className="text-center border-2 border-primary shadow-lg" style={{borderColor: 'hsl(var(--nav-chat))'}}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base font-semibold" style={{color: 'hsl(var(--nav-chat))'}}>Your Token</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold animation-blink" style={{color: 'hsl(var(--nav-chat))'}}>23</p>
                    </CardContent>
                </Card>
            </div>

             <Card className="text-center border">
                <CardHeader className="pb-2">
                    <CardTitle className="text-base text-muted-foreground flex items-center justify-center gap-2">
                        <Users className="h-5 w-5" />
                        Total OPs for Doctor Today
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-4xl font-bold text-muted-foreground">154</p>
                </CardContent>
            </Card>

        </div>
    );
}
