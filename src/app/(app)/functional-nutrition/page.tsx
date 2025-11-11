
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Leaf, Award, User, MessageSquare, ChevronRight, Stethoscope, Dna, BrainCircuit, Microscope, TestTube, Scale, Utensils, HeartPulse, Droplets, BookOpen, FileSpreadsheet } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const nutritionists = [
    {
        name: "Dr. Anjali Mehta",
        credentials: "MD, Certified Functional Nutritionist",
        specialty: "Root Cause Analysis, Gut Health",
        avatarUrl: "https://picsum.photos/seed/nutri1/100/100",
        dataAiHint: "female nutritionist portrait",
    },
    {
        name: "Rohan Varma",
        credentials: "M.Sc. Nutrition, Dietetics",
        specialty: "Hormonal Balance, Weight Management",
        avatarUrl: "https://picsum.photos/seed/nutri2/100/100",
        dataAiHint: "male nutritionist smiling",
    },
    {
        name: "Priya Singh",
        credentials: "Certified Clinical Nutritionist",
        specialty: "Autoimmune Disorders, Food Intolerance",
        avatarUrl: "https://picsum.photos/seed/nutri3/100/100",
        dataAiHint: "female nutritionist professional",
    },
];

const tools = [
    { 
        category: "Body Metrics",
        icon: Scale,
        items: [
            { name: "BMR Calculator" }, 
            { name: "BMI Calculator" }, 
            { name: "Body Fat Percentage" }
        ] 
    },
    { 
        category: "Weight Management", 
        icon: Utensils,
        items: [
            { name: "Weight Gain Calculator" }, 
            { name: "Weight Loss Calculator" }
        ] 
    },
    { 
        category: "Nutrition & Diet", 
        icon: Leaf,
        items: [
            { name: "Macros Calculator" }, 
            { name: "Dietary Suggestion Tool" }
        ] 
    },
    { 
        category: "Digestive Health", 
        icon: HeartPulse,
        items: [
            { name: "Bristol Stool Analysis" }, 
            { name: "H. Pylori Test Guide" }
        ] 
    },
    { 
        category: "Vitamins & Minerals", 
        icon: Droplets,
        items: [
            { name: "Vitamins Guide" }, 
            { name: "Minerals Guide" }
        ] 
    },
    { 
        category: "Guides & Plans", 
        icon: BookOpen,
        items: [
            { name: "G1 Free Diet Plan" }, 
            { name: "G1 Protein Guide" }, 
            { name: "Vitamins & Minerals Calendar" }
        ] 
    },
    { 
        category: "Advanced Health", 
        icon: Dna,
        items: [
            { name: "Advanced Gut Health" }, 
            { name: "Food Intolerance Test" },
            { name: "Oxalates Foods List" }
        ] 
    },
];


export default function FunctionalNutritionPage() {
    return (
        <div className="space-y-8">
            <div className="text-center space-y-2">
                <div className="inline-block p-4 bg-green-100 dark:bg-green-900/20 rounded-full">
                    <Leaf className="h-10 w-10 text-green-600 dark:text-green-400" />
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight text-green-700 dark:text-green-400">
                    Functional Nutrition
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Find the root cause of your health issues with advanced tools and expert guidance.
                </p>
            </div>

            <Card className="border-2 border-foreground shadow-md">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold flex items-center gap-3">
                        <Award className="h-7 w-7 text-amber-500" />
                        Meet Our Top Certified Nutritionists
                    </CardTitle>
                    <CardDescription>
                        Our experts analyze where doctors might not, focusing on the root cause to guide you to optimal health.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-6">
                    {nutritionists.map((nutritionist, index) => (
                        <Card key={index} className="p-4 flex flex-col items-center text-center border-2">
                            <Avatar className="w-24 h-24 mb-4 border-4 border-green-500/50">
                                <AvatarImage src={nutritionist.avatarUrl} data-ai-hint={nutritionist.dataAiHint} />
                                <AvatarFallback>{nutritionist.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <h3 className="text-lg font-bold">{nutritionist.name}</h3>
                            <p className="text-sm text-muted-foreground">{nutritionist.credentials}</p>
                            <Badge variant="secondary" className="mt-2 border">{nutritionist.specialty}</Badge>
                            <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">Book Consultation</Button>
                        </Card>
                    ))}
                </CardContent>
            </Card>

            <Separator />
            
            <div className="space-y-8">
                {tools.map((section, index) => (
                    <div key={index}>
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                           <section.icon className="h-6 w-6 text-green-600" />
                           {section.category}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {section.items.map((item, itemIndex) => (
                                <Button
                                    key={itemIndex}
                                    variant="outline"
                                    className="h-auto p-4 flex justify-between items-center text-left border-2 bg-background hover:bg-muted/50 hover:border-primary/50 group"
                                >
                                    <span className="text-base font-semibold">{item.name}</span>
                                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
                                </Button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
