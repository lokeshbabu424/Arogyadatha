
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Gift, Copy, Share2, Wallet, Users, Banknote, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const referralCode = "AROGYA-LOKESH-24";
const walletBalance = 150;

export default function ReferAndEarnPage() {
    const { toast } = useToast();
    const [isWithdrawing, setIsWithdrawing] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(referralCode);
        toast({
            title: "Copied to Clipboard!",
            description: "Your referral code has been copied.",
        });
    };
    
    const handleWithdraw = () => {
        setIsWithdrawing(true);
        setTimeout(() => {
            setIsWithdrawing(false);
            toast({
                title: "Withdrawal Request Submitted",
                description: "Your request to withdraw ₹150 is being processed.",
            });
        }, 1500);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2">
                <div className="inline-block p-3 bg-primary/10 rounded-full">
                     <Gift className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold">Refer & Earn</h1>
                <p className="text-muted-foreground">Share the benefits of Arogyadhatha and earn rewards!</p>
            </div>

            <Card className="border text-center">
                <CardHeader>
                    <CardTitle>Your Referral Code</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 p-3 border-2 border-dashed rounded-lg bg-muted/50">
                        <p className="text-2xl font-bold tracking-widest flex-1">{referralCode}</p>
                        <Button onClick={handleCopy} size="icon" variant="ghost">
                            <Copy className="h-6 w-6" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

             <Card className="border">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5"/>How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-left">
                    <div className="flex items-start gap-4">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold flex-shrink-0">1</div>
                        <div>
                            <h3 className="font-semibold">Share Your Code</h3>
                            <p className="text-sm text-muted-foreground">Share your unique referral code with friends and family.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                         <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold flex-shrink-0">2</div>
                        <div>
                            <h3 className="font-semibold">They Sign Up</h3>
                            <p className="text-sm text-muted-foreground">Your friend downloads the app and signs up using your referral code.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                         <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold flex-shrink-0">3</div>
                        <div>
                            <h3 className="font-semibold">You Both Earn!</h3>
                            <p className="text-sm text-muted-foreground">You both receive <span className="font-bold text-primary">₹20 cashback</span> in your Arogyadhatha wallets instantly!</p>
                        </div>
                    </div>
                </CardContent>
                <CardContent>
                     <Button className="w-full" variant="secondary">
                        <Share2 className="mr-2 h-4 w-4" /> Share via WhatsApp
                    </Button>
                </CardContent>
            </Card>

            <Card className="border">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wallet className="h-5 w-5"/>My Wallet</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="text-center p-6 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">Current Balance</p>
                        <p className="text-5xl font-extrabold text-primary">₹{walletBalance}</p>
                    </div>
                    <Button onClick={handleWithdraw} disabled={isWithdrawing || walletBalance === 0} className="w-full h-12 text-base">
                         {isWithdrawing ? (
                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Processing...</>
                         ) : (
                            <><Banknote className="mr-2 h-5 w-5" />Withdraw to Bank Account</>
                         )}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
