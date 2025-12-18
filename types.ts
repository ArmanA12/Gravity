import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  techStack?: string[];
  projectType?: 'Mobile App' | 'Web App' | 'SaaS' | 'Web3' | 'AI System';
  featured?: boolean;
  year?: string;
  link?: string; // Added link property for "Go Live" functionality
}

export interface Skill {
  title: string;
  tags: string[];
  icon: React.ReactNode;
}

export interface LogEntry {
  id: string;
  client: string;
  role: string;
  text: string;
  rating: number;
}

export interface PricingPlan {
  title: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'education' | 'work' | 'achievement';
}