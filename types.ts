
export enum TechCategory {
  RAIL_INSPECTION = 'Rail Inspection',
  WHEEL_INSPECTION = 'Wheel Inspection',
  OVERHEAD_INSPECTION = 'Overhead Line Inspection'
}

export interface Specification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: TechCategory;
  subCategory?: string; // e.g., "Eddy Current" or "Ultrasonic"
  description: string;
  features: string[];
  specs: Specification[];
  imageUrl: string;
}

export interface AnswerOption {
  id: string;
  label: string;
  description?: string;
  icon?: string; // Lucide icon name
  nextStepId: string; // Can be a Question ID or a Product ID
}

export interface Question {
  id: string;
  text: string;
  subText?: string;
  options: AnswerOption[];
}

export type DecisionNode = Question | Product;
