import educationData from '../data/education.json'

export type Education = {
  id: string
  institution: string
  course: string
  period: string
  description?: string
}

export const education = educationData as Education[]
