/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CompanyProfile {
  companyName: string;
  region: string;
  industry: string[];
  businessAge: string;
  productService: string;
  representativeProduct: string;
  customer: string;
  customerProblem: string;
  solution: string;
  differentiation: string;
  evidence: string[];
  promotionGoal: string;
  channels: string[];
  brandTone: string;
}

export type StepId = 'home' | 'company' | 'customer' | 'core' | 'select' | 'prompt' | 'verify' | 'action';

export interface PromptProject {
  projectId: string;
  companyId: string;
  promptType: string;
  purpose: string;
  channel: string;
  length: string;
  tone: string;
  createdPrompt: string;
  createdDate: string;
  editedDate: string;
}

export interface ValidationResult {
  targetCustomerVisible: 'success' | 'warning' | 'error';
  customerProblemVisible: 'success' | 'warning' | 'error';
  differentiationSpecific: 'success' | 'warning' | 'error';
  customerBenefitVisible: 'success' | 'warning' | 'error';
  callToActionIncluded: 'success' | 'warning' | 'error';
  noUnverifiedClaims: 'success' | 'warning' | 'error';
  overallScore: number;
  improvementPrompt: string;
}

export interface ActionPlan {
  selectedAction: string;
  targetDate: string;
  channel: string;
  requiredMaterials: string;
  completionStatus: boolean;
}
