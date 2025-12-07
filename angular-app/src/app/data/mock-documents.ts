import { DocumentItem } from '../models/document.model';

export const mockDocuments: DocumentItem[] = [
  {
    id: '1',
    title: 'Engine Maintenance Procedure - Compressor Section',
    author: 'John Mitchell',
    airworthiness_classification: 'Category A',
    engine_series: 'CFM56-7B',
    document_number: 'EMP-2024-001',
    date: '2024-01-15',
    relevance_score: 0.95,
    excerpt:
      'This document outlines the standard maintenance procedures for the compressor section of CFM56-7B engines...',
  },
  {
    id: '2',
    title: 'Turbine Blade Inspection Guidelines',
    author: 'Sarah Chen',
    airworthiness_classification: 'Category B',
    engine_series: 'GE90-115B',
    document_number: 'TBI-2024-042',
    date: '2024-02-20',
    relevance_score: 0.89,
    excerpt:
      'Comprehensive guidelines for visual and non-destructive inspection of high-pressure turbine blades...',
  },
  {
    id: '3',
    title: 'Fuel System Troubleshooting Manual',
    author: 'David Park',
    airworthiness_classification: 'Category A',
    engine_series: 'LEAP-1A',
    document_number: 'FST-2023-087',
    date: '2023-11-08',
    relevance_score: 0.87,
    excerpt: 'Step-by-step troubleshooting procedures for fuel delivery and control systems...',
  },
  {
    id: '4',
    title: 'Oil System Component Replacement',
    author: 'Maria Rodriguez',
    airworthiness_classification: 'Category C',
    engine_series: 'CFM56-5B',
    document_number: 'OSC-2024-015',
    date: '2024-03-01',
    relevance_score: 0.82,
    excerpt:
      'Procedures for replacing oil pumps, filters, and associated components in CFM56-5B engines...',
  },
  {
    id: '5',
    title: 'Accessory Gearbox Overhaul Procedures',
    author: 'Robert Kim',
    airworthiness_classification: 'Category B',
    engine_series: 'GEnx-1B',
    document_number: 'AGO-2024-023',
    date: '2024-01-28',
    relevance_score: 0.79,
    excerpt: 'Complete overhaul procedures for the accessory gearbox including gear train inspection...',
  },
  {
    id: '6',
    title: 'Engine Performance Monitoring Standards',
    author: 'Lisa Thompson',
    airworthiness_classification: 'Category A',
    engine_series: 'LEAP-1B',
    document_number: 'EPM-2023-156',
    date: '2023-12-12',
    relevance_score: 0.76,
    excerpt:
      'Standards and procedures for continuous engine performance monitoring and trend analysis...',
  },
  {
    id: '7',
    title: 'Combustion Chamber Repair Manual',
    author: 'James Wilson',
    airworthiness_classification: 'Category A',
    engine_series: 'CF6-80C2',
    document_number: 'CCR-2024-008',
    date: '2024-02-05',
    relevance_score: 0.74,
    excerpt:
      'Repair techniques and limits for combustion chamber components including liners and fuel nozzles...',
  },
  {
    id: '8',
    title: 'Bearing Replacement Criteria',
    author: 'Emily Davis',
    airworthiness_classification: 'Category B',
    engine_series: 'PW1100G',
    document_number: 'BRC-2024-031',
    date: '2024-03-10',
    relevance_score: 0.71,
    excerpt:
      'Criteria for determining bearing replacement necessity including wear limits and inspection intervals...',
  },
];

export const airworthinessOptions = ['Category A', 'Category B', 'Category C'];
export const engineSeriesOptions = [
  'CFM56-5B',
  'CFM56-7B',
  'LEAP-1A',
  'LEAP-1B',
  'GE90-115B',
  'GEnx-1B',
  'CF6-80C2',
  'PW1100G',
];

export const summaryQuestions = [
  'What are the key maintenance requirements outlined in the selected documents?',
  'What safety precautions should be observed during these procedures?',
  'What are the recommended inspection intervals?',
  'What tools and equipment are required?',
  'Are there any common failure modes or issues to watch for?',
  'What are the certification requirements for performing these tasks?',
];

export const mockSummaryAnswers = [
  'Based on the selected documents, the key maintenance requirements include regular inspection intervals, component replacement schedules, and adherence to manufacturer specifications. Each document outlines specific procedures for their respective engine systems.',
  'Critical safety precautions include: lockout/tagout procedures, proper PPE usage, verification of system depressurization, and following hot work permits when applicable. Always ensure proper grounding of equipment.',
  'Recommended inspection intervals vary by component: 500 flight hours for visual inspections, 1000 hours for detailed inspections, and major overhauls at 5000-10000 hours depending on the engine series.',
  'Required tools include calibrated torque wrenches, borescope equipment, dial indicators, specialized engine lifting fixtures, and manufacturer-approved measuring devices. All tools must be within calibration dates.',
  'Common failure modes include: bearing wear, blade tip erosion, seal degradation, and fuel nozzle coking. Early detection through vibration monitoring and performance trending is recommended.',
  'Technicians must hold appropriate A&P certificates with specific engine type ratings. Some procedures require Inspector Authorization (IA) approval. Training records must be current.',
];
