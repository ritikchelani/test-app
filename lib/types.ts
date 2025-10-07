export type Interest = 'Hot' | 'Warm' | 'Cold'
export type FollowUp = 'Need Follow Up' | 'Done' | 'Scheduled'

export interface LeadBasic {
  id: string
  firstName: string
  lastName: string
  phone?: string
  email?: string
  gender?: 'Male' | 'Female' | 'Other'
  dob?: string
  heightCm?: number
  weightKg?: number
}

export interface LeadPreferences {
  activityLevel?: 'very active' | 'active' | 'moderate' | 'light'
  wellnessGoals?: 'lose weight' | 'gain muscle' | 'general fitness' | 'rehab'
  focus?: 'Gym workout' | 'Yoga' | 'Crossfit' | 'Cardio'
  preferredTime?: 'Morning' | 'Afternoon' | 'Evening'
  intensity?: 'Light' | 'Medium' | 'High'
  medical?: string
  prevGym?: 'yes' | 'no'
}

export interface LeadStatus {
  inquiryDate?: string
  assignedTo?: string
  interest?: Interest
  followUp?: FollowUp
  preferredPackage?: string
  preferredPT?: string
  heardVia?: string
  notes?: { date: string; text: string }[]
}

export interface Lead extends LeadBasic {
  preferences?: LeadPreferences
  status?: LeadStatus
  lastInteraction?: string
}
