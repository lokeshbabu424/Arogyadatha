
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Video, Mic, MicOff, VideoOff, Phone, Clock, AlertTriangle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import React, { useState, useEffect } from 'react';

function VideoCallContent() {
    const searchParams = useSearchParams();
    const [isMicMuted, setIsMicMuted] = useState(false);
    const [isCamOff, setIsCamOff] = useState(false);
    const [timeLeft, setTimeLeft] = useState({ minutes: 5, seconds: 0 });

    const doctorName = searchParams.get('doctorName') || "Dr. Placeholder";
    const specialty = searchParams.get('specialty') || "Specialty";
    const avatar = searchParams.get('avatar') || "https://picsum.photos/seed/doc/100/100";
    const dataAiHint = searchParams.get('dataAiHint') || "doctor";
    const reason = searchParams.get('reason') || "Consultation";

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                }
                if (prev.minutes > 0) {
                    return { minutes: prev.minutes - 1, seconds: 59 };
                }
                return prev;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const isTimeUp = timeLeft.minutes === 0 && timeLeft.seconds === 0;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Card className="border">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12 border-2" style={{borderColor: 'hsl(var(--nav-appointments))'}}>
                            <AvatarImage src={avatar} data-ai-hint={dataAiHint} />
                            <AvatarFallback>{doctorName.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle>{doctorName}</CardTitle>
                            <CardDescription>{specialty}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="font-semibold text-lg">Reason for Visit: <span className="font-bold text-primary" style={{color: 'hsl(var(--nav-appointments))'}}>{reason}</span></p>
                </CardContent>
            </Card>

            <Card className="border overflow-hidden">
                <div className="aspect-video bg-black relative flex items-center justify-center">
                    <p className="text-white z-10">Doctor's video will appear here</p>
                    <div className="absolute bottom-4 right-4 h-24 w-20 bg-gray-700 rounded-lg border-2 border-white">
                        <p className="text-white text-xs text-center p-1">Your video</p>
                    </div>
                </div>
                 <CardContent className="p-4 bg-muted/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" onClick={() => setIsMicMuted(!isMicMuted)}>
                            {isMicMuted ? <MicOff className="h-5 w-5"/> : <Mic className="h-5 w-5"/>}
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => setIsCamOff(!isCamOff)}>
                            {isCamOff ? <VideoOff className="h-5 w-5"/> : <Video className="h-5 w-5"/>}
                        </Button>
                    </div>
                    <Button variant="destructive" size="lg">
                        <Phone className="mr-2 h-5 w-5"/> End Call
                    </Button>
                </CardContent>
            </Card>

            <Card className="border">
                <CardContent className="p-4">
                    <div className="flex items-center justify-center gap-4">
                        <Clock className="h-8 w-8 text-primary" style={{color: 'hsl(var(--nav-appointments))'}}/>
                        <div className="text-center">
                            {isTimeUp ? (
                                <p className="text-xl font-bold text-green-600">The doctor will join shortly.</p>
                            ) : (
                                <>
                                    <p className="text-muted-foreground">Your consultation will begin in:</p>
                                    <p className="text-2xl font-bold">
                                        {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-yellow-700 mt-1 flex-shrink-0"/>
                        <div>
                            <h4 className="font-semibold text-yellow-800">Please be prepared!</h4>
                            <p className="text-sm text-yellow-700">
                                Have your medical records, a list of your symptoms, and any questions you have for the doctor ready. Find a quiet, well-lit place for the best experience.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

function VideoCallSkeleton() {
    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="w-full aspect-video" />
            <Skeleton className="h-20 w-full" />
        </div>
    );
}

export default function VideoCallPage() {
    return (
        <Suspense fallback={<VideoCallSkeleton />}>
            <VideoCallContent />
        </Suspense>
    )
}
