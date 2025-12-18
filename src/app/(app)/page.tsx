
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { HeartPulse, MessageSquare, Siren, Users, TestTube, FlaskConical, LifeBuoy, Stethoscope, Microscope, Pill, Headset, Activity, FileText, MapPin, UserPlus, Shield, CheckCircle, ChevronLeft, ChevronRight, AlertTriangle, Globe, BookOpenCheck, HandHeart, Users2, Gift, Award, HeartHandshake, Search, Volume2, Repeat, AlarmClock, Utensils, AudioLines, Heart, Baby, Leaf, Droplets, Wind, Brain, LayoutGrid, CalendarCheck, User, Phone, Link2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import React, { useRef, useEffect, useState } from 'react';
import { PregnantLadyIcon } from '@/components/icons/pregnant-lady-icon';
import { GovIdIcon } from '@/components/icons/gov-id-icon';
import { formatDistanceToNow } from "date-fns";
import { HealthOverview } from './health-overview';
import { OrganHealthDialog } from '@/components/layout/organ-health-dialog';
import { organHealthData } from '@/lib/organ-health-data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/context/language-context';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { textToSpeech, TTSOutput } from '@/ai/flows/tts-flow';
import { LiverIcon } from '@/components/icons/liver-icon';
import { KidneysIcon } from '@/components/icons/kidneys-icon';
import { StomachIcon } from '@/components/icons/stomach-icon';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const quickAccessItems = [
  { href: '/symptom-checker', icon: HeartPulse, label: 'AI Symptom Checker', telugu: 'వైద్య లక్షణాలు తనిఖీ', color: 'hsl(var(--nav-symptoms))' },
  { href: '/appointments', icon: CalendarCheck, label: 'Book appointment & History', telugu: 'సమయం నమోదు చేసుకోండి', color: 'hsl(var(--nav-appointments))' },
  { href: '/opd-queue', icon: MessageSquare, label: 'OP STATUS', telugu: 'OP స్థితి', color: 'hsl(var(--nav-chat))' },
  { href: '/aarogyasri-claims', label: 'NTR Vaidyaseva', telugu: 'ఎన్టీఆర్ వైద్యసేవ', icon: GovIdIcon, color: 'hsl(var(--primary))' },
  { href: '/lab-reports', icon: TestTube, label: 'Diagnostics', telugu: 'రిపోర్టులు చూడండి', color: 'hsl(var(--nav-diagnostics))' },
  { href: '/medicines', icon: Pill, label: 'My Medicines', telugu: 'మీ మందులు', color: 'hsl(var(--nav-medicines))' },
  { href: '/functional-nutrition', icon: Leaf, label: 'Functional Nutrition', telugu: 'ఫంక్షనల్ న్యూట్రిషన్', color: 'hsl(var(--primary))' },
  { href: '/health-knowledge', icon: BookOpenCheck, label: 'Health Knowledge', telugu: 'ఆరోగ్య పరిజ్ఞానం', color: 'hsl(var(--nav-profile))' },
  { href: '/insurances', icon: Shield, label: 'Insurances', telugu: 'భీమా', color: 'hsl(var(--nav-profile))' },
  { href: '/community-fund', icon: Gift, label: 'Crowd Funding', telugu: 'క్రౌడ్ ఫండింగ్', color: 'hsl(var(--nav-blood-bank))' },
  { href: '/blood-bank', icon: Droplets, label: 'Blood Bank', telugu: 'రక్త నిధి', color: 'hsl(var(--nav-blood-bank))' },
  { href: '/jeevandan', icon: Award, label: 'Jeevandan', telugu: 'జీవన్‌దాన్', color: 'hsl(var(--nav-symptoms))' },
  { href: '/health-tracker', label: 'Health Tracker', telugu: 'ఆరోగ్య ట్రాకర్', icon: Activity, color: 'hsl(var(--nav-profile))' },
  { href: '/junior-doctors', icon: Phone, label: '24/7 Jr. Doctors', telugu: 'ఉచిత సలహా', color: 'hsl(var(--nav-junior-doctors))' },
  { href: '/pregnancy-tracker', label: 'Pregnancy Care', telugu: 'గర్భం', icon: Baby, color: 'hsl(var(--nav-appointments))' },
  { href: '/old-age-assistant', label: 'Old Age Assistant', telugu: 'వృద్ధాప్య సహాయం', icon: HeartHandshake, color: 'hsl(var(--nav-old-age))' },
  { href: '/profile', icon: User, label: 'Profile', telugu: 'ప్రొఫైల్', color: 'hsl(var(--nav-profile))' },
  { href: '/emergency', icon: Siren, label: 'Emergency', telugu: 'తక్షణ సహాయం', color: 'hsl(var(--nav-emergency))' },
  { href: '/surgery-care', label: 'Surgery Care', telugu: 'సర్జరీ కేర్', icon: Stethoscope, color: 'hsl(var(--nav-appointments))'},
];

const medicineAssistanceItems = [
    { 
        icon: FlaskConical, 
        title: 'AI Medicine Assistant',
        description: 'Get instant answers about your medications.',
        buttonText: 'Ask AI',
        href: '/medicine-assistant'
    },
    { 
        icon: Users, 
        title: 'Pharmacist Consultation',
        description: 'Speak with a licensed pharmacist for expert advice.',
        buttonText: 'Consult',
        href: '#'
    },
];

const carouselSlides = [
    {
        title: "50% OFF on All Doctor Consultations!",
        description: "Use code AROGYADHATHA to get half price on any consultation booking.",
        buttonText: "Book an Appointment",
        buttonIcon: CheckCircle,
        href: "/appointments",
        textColor: "text-white",
        bgColor: "bg-teal-500",
    },
    {
        title: "Daily Health Tip: Stay hydrated by drinking at least 8 glasses of water throughout the day!",
        buttonText: "Learn More",
        buttonIcon: Leaf,
        href: "/health-tracker",
        textColor: "text-white",
        bgColor: "bg-green-500",
    },
    {
        title: "New Feature: Link your NTR Vaidyaseva & ABHA ID to manage all health records in one place.",
        buttonText: "Link Now",
        buttonIcon: Link2,
        href: "/insurances#gov-health-ids",
        textColor: "text-white",
        bgColor: "bg-indigo-500",
    },
    {
        title: "Limited Time Offer: Get 20% off on all master health checkups this month!",
        buttonText: "Book Now",
        buttonIcon: TestTube,
        href: "/lab-reports",
        textColor: "text-white",
        bgColor: "bg-purple-500",
    },
];

const initialHealthJourneySteps = [
    { id: 1, title: "Symptom Checked", subTitle: "AI symptom check", teluguTitle: "లక్షణాలు తనిఖీ", teluguSubTitle: "AI తో లక్షణాల పరిశీలన", icon: Search, status: "Completed", href: "/symptom-checker" },
    { id: 2, title: "Appointment Booked", subTitle: "Doctor visit confirmed", teluguTitle: "అపాయింట్‌మెంట్ బుక్ అయింది", teluguSubTitle: "డాక్టర్ గారితో ఖరారైంది", icon: CalendarCheck, status: "Booked", href: "/opd-queue" },
    { id: 3, title: "Lab Tests Suggested", subTitle: "Doctor advised tests", teluguTitle: "టెస్టులు సూచించారు", teluguSubTitle: "డాక్టర్ చెప్పిన టెస్టులు", icon: TestTube, status: "Pending", href: "/lab-reports?tests=CBC,Widal" },
    { id: 4, title: "Report Explanation", subTitle: "AI explains reports", teluguTitle: "రిపోర్ట్ వివరణ", teluguSubTitle: "AI రిపోర్టును వివరిస్తుంది", icon: Headset, status: "Completed", href: "/lab-reports" },
    { id: 5, title: "Medicines Prescribed", subTitle: "Medication list ready", teluguTitle: "మందులు ఇచ్చారు", teluguSubTitle: "మందుల జాబితా సిద్ధం", icon: Pill, status: "Active", href: "/medicines?date=2024-08-01" },
    { id: 6, title: "Diet Guidance", subTitle: "Food do's & don'ts", teluguTitle: "ఆహార సలహా", teluguSubTitle: "ఏం తినాలో, తినకూడదో", icon: Utensils, status: "Active", href: "/medicines?action=diet" },
    { id: 7, title: "Solution Plan", subTitle: "Lifestyle changes", teluguTitle: "పరిష్కార ప్రణాళిక", teluguSubTitle: "జీవనశైలి మార్పులు", icon: Activity, status: "Active", href: "/health-tracker" },
    { id: 8, title: "Medicine Schedule", subTitle: "Daily dose tracking", teluguTitle: "మందుల షెడ్యూల్", teluguSubTitle: "రోజువారీ మోతాదు ట్రాకింగ్", icon: AlarmClock, status: "Ongoing", href: "/medicines" },
    { id: 9, title: "Follow-up Reminder", subTitle: "Next visit scheduled", teluguTitle: "ఫాలో-అప్ రిమైండర్", teluguSubTitle: "తదుపరి విజిట్ షెడ్యూల్డ్", icon: CalendarCheck, status: "Scheduled", href: "/appointments?tab=history" },
    { id: 10, title: "Cycle Repeats", subTitle: "Full history saved", teluguTitle: "సైకిల్ పునరావృతం", teluguSubTitle: "పూర్తి చరిత్ర సేవ్ చేయబడింది", icon: Repeat, status: "Loop", href: "/appointments?tab=history" },
];

const statusOptions = ["Completed", "Booked", "Pending", "Active", "Ongoing", "Scheduled", "Loop"];

const statusTranslations: { [key: string]: { en: string; te: string } } = {
  "Completed": { en: "Completed", te: "పూర్తయింది" },
  "Booked": { en: "Booked", te: "బుక్ చేయబడింది" },
  "Pending": { en: "Pending", te: "పెండింగ్‌లో ఉంది" },
  "Active": { en: "Active", te: "క్రియాశీలం" },
  "Ongoing": { en: "Ongoing", te: "కొనసాగుతోంది" },
  "Scheduled": { en: "Scheduled", te: "షెడ్యూల్ చేయబడింది" },
  "Loop": { en: "Loop", te: "లూప్" },
};

const HealthJourneyCard = ({ step, onPlayAudio, onStatusChange }: { step: typeof initialHealthJourneySteps[0], onPlayAudio: (text: string) => void, onStatusChange: (id: number, newStatus: string) => void }) => {
    const { language } = useLanguage();
    
    const getStatusClasses = (status: string) => {
        let badgeClasses = "absolute top-0 z-10 text-xs px-2 py-0.5 border ";
        let borderClasses = "";
        
        switch (status) {
            case "Completed": 
                badgeClasses += "bg-green-100 text-green-800 border-green-300"; 
                borderClasses = "border-green-500";
                break;
            case "Booked":
            case "Scheduled": 
                badgeClasses += "bg-yellow-100 text-yellow-800 border-yellow-300";
                borderClasses = "border-yellow-500";
                break;
            case "Pending": 
                badgeClasses += "bg-red-100 text-red-800 border-red-300"; 
                borderClasses = "border-orange-500";
                break;
            case "Active": 
            case "Ongoing": 
                badgeClasses += "bg-blue-100 text-blue-800 border-blue-300 animation-blink";
                borderClasses = "border-blue-500";
                break;
            case "Loop": 
                badgeClasses += "bg-purple-100 text-purple-800 border-purple-300";
                borderClasses = "border-purple-500";
                break;
            default: 
                badgeClasses += "bg-gray-100 text-gray-800 border-gray-300";
                borderClasses = "border-gray-300";
                break;
        }
        
        return { badge: badgeClasses, border: borderClasses };
    };

    const title = language === 'en' ? step.title : step.teluguTitle;
    const { badge, border } = getStatusClasses(step.status);

    return (
        <div className="relative flex flex-col items-center gap-2 text-center">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                     <Button variant="ghost" className={cn(badge, "h-auto cursor-pointer")}>
                        {statusTranslations[step.status][language]}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                    <DropdownMenuRadioGroup value={step.status} onValueChange={(newStatus) => onStatusChange(step.id, newStatus)}>
                        {statusOptions.map(option => (
                             <DropdownMenuRadioItem key={option} value={option}>{statusTranslations[option][language]}</DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>
            
            <div className="flex flex-col items-center gap-2">
                <Link href={step.href} passHref>
                    <div className={cn("relative p-1 rounded-full bg-galaxy-green", border)} style={{ borderWidth: '3px' }}>
                        <div className="bg-galaxy-green rounded-full p-2 flex items-center justify-center h-14 w-14">
                            <step.icon className="w-7 h-7 text-white" />
                        </div>
                    </div>
                    <p className="font-bold text-sm leading-tight text-white">{title}</p>
                </Link>
                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full h-9 w-9 bg-white/10 hover:bg-white/20"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const textToSpeak = language === 'en' ? `${step.title}: ${step.subTitle}` : `${step.teluguTitle}: ${step.teluguSubTitle}`;
                        onPlayAudio(textToSpeak);
                    }}
                >
                    <Volume2 className="w-5 h-5 text-white" />
                </Button>
            </div>
        </div>
    );
};


const CircularProgress = ({ percentage, children, size = 100, strokeWidth = 8, color } : { percentage: number | null, children: React.ReactNode, size?: number, strokeWidth?: number, color?: string }) => {
    const validPercentage = (percentage === null || isNaN(percentage)) ? 0 : percentage;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (validPercentage / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center" style={{width: size, height: size}}>
            <svg width={size} height={size} className="transform -rotate-90">
                <circle
                    className="text-muted/30"
                    stroke="currentColor"
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    r={radius}
                    cx={size/2}
                    cy={size/2}
                />
               {percentage !== null && (
                 <circle
                    stroke={color || "hsl(var(--primary))"}
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    r={radius}
                    cx={size/2}
                    cy={size/2}
                />
               )}
            </svg>
            <div className="absolute">{children}</div>
        </div>
    );
};


export default function DashboardPage() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const { language } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [healthJourneySteps, setHealthJourneySteps] = useState(initialHealthJourneySteps);
  const viewportRef = React.useRef<HTMLDivElement>(null);
 
  useEffect(() => {
    if (!api) {
      return
    }
 
    setCurrent(api.selectedScrollSnap() + 1)
 
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

    const handlePlayAudio = async (text: string) => {
        if (isPlaying) {
            audioRef.current?.pause();
            setIsPlaying(false);
            return;
        }
        try {
            setIsPlaying(true);
            const res = await textToSpeech({ text });
            if (res.audio) {
                if (!audioRef.current) {
                    audioRef.current = new Audio();
                }
                audioRef.current.src = res.audio;
                audioRef.current.play();
                audioRef.current.onended = () => setIsPlaying(false);
            } else {
                setIsPlaying(false);
            }
        } catch (error) {
            console.error("Error with text-to-speech:", error);
            setIsPlaying(false);
        }
    };
    
    const handleStatusChange = (id: number, newStatus: string) => {
        setHealthJourneySteps(prevSteps => 
            prevSteps.map(step => 
                step.id === id ? { ...step, status: newStatus } : step
            )
        );
    };

      const handleScrollRight = () => {
        if (viewportRef.current) {
            const scrollAmount = 200;
            viewportRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      };

      const handleScrollLeft = () => {
        if (viewportRef.current) {
            const scrollAmount = -200;
            viewportRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      };


  return (
    <div className="space-y-6">
        
        <div className="text-center">
            <p className="text-xs md:text-base font-bold text-foreground">
                {language === 'en'
                    ? "Right disease for right doctor + Right Diet = 99% cure"
                    : "సరైన వ్యాధికి సరైన డాక్టర్ + సరైన ఆహారం = 99% నివారణ"
                }
            </p>
        </div>


        <section className="-mt-4">
            <Card className="shadow-md border-2 border-foreground">
                <CardHeader>
                    <CardTitle className="text-lg font-semibold">{language === 'en' ? 'Quick Access' : 'త్వరిత యాక్సెస్'}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-4 gap-2">
                        {quickAccessItems.map((item) => (
                            <Link key={item.label} href={item.href} passHref>
                                <div
                                className="transition-colors hover:bg-background cursor-pointer h-full flex flex-col items-center justify-start text-center gap-1 p-2 rounded-lg"
                                >
                                <div className="mb-1 flex items-center justify-center h-10 w-10">
                                    <item.icon className="h-8 w-8" style={{color: item.color}} />
                                </div>
                                <p className="font-bold text-xs leading-tight text-foreground">{language === 'en' ? item.label : item.telugu}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </section>

        <section>
             <Card className="shadow-md border-2 border-foreground bg-galaxy-green">
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg font-semibold text-white">My Health Journey</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="relative">
                        <div className="absolute top-0 left-0 h-full flex items-center pl-2 bg-gradient-to-r from-galaxy-green via-galaxy-green to-transparent w-12 z-10">
                            <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 rounded-full h-8 w-8 border border-white/20 text-white" onClick={handleScrollLeft}>
                                <ChevronLeft className="h-5 w-5" />
                            </Button>
                        </div>
                        <ScrollArea className="w-full" viewportRef={viewportRef}>
                            <div className="relative px-4">
                                <div className="flex items-center gap-4 py-4 horizontal-timeline">
                                    {healthJourneySteps.map((step, index) => (
                                        <React.Fragment key={step.id}>
                                            <div className="relative flex flex-col items-center">
                                                <HealthJourneyCard step={step} onPlayAudio={handlePlayAudio} onStatusChange={handleStatusChange} />
                                            </div>
                                             {index < healthJourneySteps.length - 1 && (
                                                <div className="flex-1 flex items-center justify-center">
                                                    <div className="timeline-connector">
                                                        <div className="timeline-arrow"></div>
                                                    </div>
                                                </div>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </div>
                            <ScrollBar orientation="horizontal" className="h-2.5 mx-4 timeline-scrollbar" />
                        </ScrollArea>
                        <div className="absolute top-0 right-0 h-full flex items-center pr-2 bg-gradient-to-l from-galaxy-green via-galaxy-green to-transparent w-12 z-10">
                            <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 rounded-full h-8 w-8 border border-white/20 text-white" onClick={handleScrollRight}>
                                <ChevronRight className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>
        
        <section>
          <Card className="shadow-md border-2 border-foreground">
            <CardHeader className="pb-2">
                <CardTitle>{language === 'en' ? 'Organ Health Overview' : 'అవయవాల ఆరోగ్య స్థూలదృష్టి'}</CardTitle>
            </CardHeader>
            <CardContent>
                 <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-2">
                    {organHealthData.map((organ) => {
                        const Icon = organ.icon;
                        return (
                         <OrganHealthDialog key={organ.name} organ={organ}>
                            <Card className="p-2 flex flex-col items-center text-center cursor-pointer hover:bg-muted/50 border">
                                <CircularProgress percentage={organ.healthScore} size={60} strokeWidth={5} color={organ.color}>
                                    <Icon className="h-7 w-7" style={{ color: organ.color }} />
                                </CircularProgress>
                                <p className="mt-2 text-xs font-bold">{organ.name}</p>
                                {organ.healthScore !== null ? (
                                    <p className="font-semibold text-sm" style={{color: organ.color}}>{organ.healthScore}%</p>
                                ) : (
                                    <p className="font-semibold text-sm" style={{color: organ.color}}>--%</p>
                                )}
                                <p className="text-xs font-semibold" style={{color: organ.color}}>{organ.status}</p>
                            </Card>
                        </OrganHealthDialog>
                    )})}
                </div>
            </CardContent>
          </Card>
        </section>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold mb-2">{language === 'en' ? 'App Updates & Health Tips' : 'యాప్ అప్‌డేట్‌లు & ఆరోగ్య చిట్కాలు'}</h2>
          <Carousel
              setApi={setApi}
              plugins={[plugin.current]}
              className="w-full shadow-md border-2 border-foreground rounded-lg overflow-hidden"
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
          >
              <CarouselContent>
                  {carouselSlides.map((slide, index) => (
                      <CarouselItem key={index}>
                          <div 
                              className={cn("p-6 flex items-center justify-center text-center min-h-[180px] relative", slide.textColor, slide.bgColor)}
                          >
                               <div className="space-y-3 z-20 flex flex-col items-center justify-center h-full">
                                  <p className="font-bold text-xl drop-shadow-md max-w-lg mx-auto">{slide.title}</p>
                                  {slide.description && <p className="text-sm drop-shadow-sm">{slide.description}</p>}
                                  <Link href={slide.href}>
                                      <Button variant="outline" className="bg-background/80 hover:bg-background font-bold shrink-0 border text-foreground">
                                          <slide.buttonIcon className="mr-2 h-4 w-4" /> {slide.buttonText}
                                      </Button>
                                  </Link>
                              </div>
                          </div>
                      </CarouselItem>
                  ))}
              </CarouselContent>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex justify-center gap-2 z-30">
                  {carouselSlides.map((_, index) => (
                      <button
                          key={index}
                          onClick={() => api?.scrollTo(index)}
                          className={cn(
                              "h-2 w-2 rounded-full transition-all bg-white/50",
                              current === index + 1 ? "w-4 bg-white" : "hover:bg-white/80"
                          )}
                          aria-label={`Go to slide ${index + 1}`}
                      />
                  ))}
              </div>
          </Carousel>
        </div>

        <section>
          <h2 className="text-lg font-semibold mb-2">{language === 'en' ? 'Medicine Assistance' : 'మందుల సహాయం'}</h2>
          <div className="space-y-4">
            {medicineAssistanceItems.map((item) => (
               <Link key={item.title} href={item.href} passHref>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer border-2 border-foreground shadow-md">
                      <CardContent className="p-4 flex items-center gap-4">
                          <div className="bg-primary/10 p-3 rounded-full">
                              <item.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                              <h3 className="font-semibold">{item.title}</h3>
                              <p className="text-sm text-muted-foreground">{item.description}</p>

                          </div>
                          <Button size="sm" variant="ghost" className="text-primary">{item.buttonText}</Button>
                      </CardContent>
                  </Card>
              </Link>
            ))}
          </div>
        </section>
        
        <section className="text-center py-6">
          <h2 className="text-lg font-semibold mb-2">{language === 'en' ? 'Download The App' : 'యాప్‌ను డౌన్‌లోడ్ చేసుకోండి'}</h2>
          <div className="flex justify-center gap-4">
            <Link href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                width={150}
                height={50}
                data-ai-hint="google play badge"
              />
            </Link>
            <Link href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/640px-Download_on_the_App_Store_Badge.svg.png"
                alt="Download on the App Store"
                width={134}
                height={50}
                data-ai-hint="app store badge"
              />
            </Link>
          </div>
        </section>
      </div>
  );
}
