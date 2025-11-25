
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Sparkles, Loader2, CheckCircle, XCircle, Info, FileText, Upload, Phone, ShieldAlert, BookOpen, User, Calendar, Briefcase, Bot, Paperclip, Send, Hospital, Share2, Download, Eye, EyeOff, ShieldCheck, FileWarning, Camera, ArrowRight, Check, Wallet, Banknote, Gift, MessageSquare, View, ChevronDown, Star, Users, ChevronRightIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const familyDetailsData = [
    { name: "Chinta Lokesh Babu", uhid: "10074478890", relation: "Self", age: 27 },
    { name: "Lakshmi Narayana", uhid: "10074478891", relation: "Father", age: 52 },
    { name: "Shiva Parvathi", uhid: "10074478892", relation: "Mother", age: 48 },
    { name: "Chinta Ashok", uhid: "10074478893", relation: "Brother", age: 24 },
];

const recentOPCases = [
    { date: "15-Jul-2024", hospital: "Guntur Government Hospital", department: "General Medicine", doctor: "Dr. Srinivas" },
    { date: "28-Jun-2024", hospital: "Guntur Government Hospital", department: "Orthopedics", doctor: "Dr. K. Rao" },
    { date: "10-May-2024", hospital: "AIIMS, Mangalagiri", department: "Cardiology", doctor: "Dr. P. Sharma" },
];

const opStatisticsData = [
  { hospital: 'GGH, Guntur', cases: 1200 },
  { hospital: 'AIIMS, Mangalagiri', cases: 850 },
  { hospital: 'KGH, Vizag', cases: 980 },
  { hospital: 'RIMS, Kadapa', cases: 750 },
  { hospital: 'SVIMS, Tirupati', cases: 920 },
];


export default function NTRVaidyasevaPage() {
    return (
        <div className="space-y-4 max-w-md mx-auto">
            <Button variant="default" className="w-full h-auto p-3 text-left justify-between bg-primary">
                <div className="font-bold">
                    <p className="text-xs">UHID:</p>
                    <p className="text-lg tracking-wider">10074478890</p>
                </div>
                <ChevronRightIcon className="h-6 w-6" />
            </Button>
            
            <Card className="border-2">
                <CardContent className="p-4">
                    <p className="font-semibold">Address :</p>
                    <p>RENTALA</p>
                    <p>RENTACHINTALA</p>
                    <p>GUNTUR</p>
                    <p>ANDHRA PRADESH</p>
                </CardContent>
            </Card>

            <Collapsible className="border-2 rounded-lg bg-background">
                <CollapsibleTrigger className="w-full p-4 flex items-center justify-between font-bold text-lg">
                    Family details
                    <ChevronDown className="h-5 w-5 transition-transform duration-200 group-data-[state=open]:-rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-4 pb-4">
                    <div className="space-y-2 pt-2 border-t">
                        {familyDetailsData.map(member => (
                            <div key={member.uhid} className="p-2 border rounded-lg">
                                <p className="font-bold">{member.name} <span className="text-sm text-muted-foreground">({member.relation})</span></p>
                                <p className="text-xs">UHID: {member.uhid} | Age: {member.age}</p>
                            </div>
                        ))}
                    </div>
                </CollapsibleContent>
            </Collapsible>
            
            <Card className="border-2 text-center p-4">
                <CardContent className="p-0">
                    <p className="font-semibold text-muted-foreground">NO IP Cases Found</p>
                </CardContent>
            </Card>

            <Collapsible className="border-2 rounded-lg bg-background">
                <CollapsibleTrigger className="w-full p-4 flex items-center justify-between font-bold text-lg">
                    Recent OP case
                    <ChevronDown className="h-5 w-5 transition-transform duration-200 group-data-[state=open]:-rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-4 pb-4">
                    <div className="space-y-2 pt-2 border-t">
                         {recentOPCases.map(opCase => (
                            <div key={opCase.date} className="p-2 border rounded-lg">
                                <p className="font-bold">{opCase.hospital}</p>
                                <p className="text-sm"><span className="font-semibold">{opCase.department}</span> - {opCase.doctor}</p>
                                <p className="text-xs text-muted-foreground">{opCase.date}</p>
                            </div>
                        ))}
                    </div>
                </CollapsibleContent>
            </Collapsible>

            <Card className="border-2">
                <CardHeader>
                    <CardTitle>Data Analytics: OP Visits</CardTitle>
                    <CardDescription>Based on Govt. statistics</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={opStatisticsData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis dataKey="hospital" type="category" width={80} tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="cases" fill="hsl(var(--primary))" name="OP Cases" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

        </div>
    );
}
