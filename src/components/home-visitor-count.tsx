"use client";
import { usePathname } from "next/navigation";
import { VisitorCount } from "@/components/visitor-count";
export function HomeVisitorCount(){return usePathname()==="/"?<VisitorCount/>:null;}
