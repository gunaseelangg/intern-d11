export const profile = {
  name: 'Gunaseelan.G',
  shortName: 'Gunaseelan',
  initials: 'GG',
  degree: 'B.E. Computer Science and Engineering',
  college: 'Kathir College of Engineering',
  location: 'Tamil Nadu, India',
  graduation: '2028',
  email: 'gunaseelan662007@gmail.com',
  github: 'https://github.com/gunaseelangg',
  linkedin: 'https://www.linkedin.com/in/gunaseelan-g-aa0352375',
}

export type Project = {
  id: string
  title: string
  category: string
  filter: 'Web apps' | 'AI projects' | 'Data analysis'
  type: string
  description: string
  challenge: string
  features: string[]
  technologies: string[]
  art: 'medical' | 'learning' | 'data' | 'store'
  link?: string
}

export const projects: Project[] = [
  {
    id: '01', title: 'MedAI', category: 'Healthcare · Web application',
    filter: 'AI projects', type: 'Live project', art: 'medical',
    description: 'An AI-powered healthcare web experience for exploring health information and personal wellness tools.',
    challenge: 'Explore how a responsive interface can bring health information, reports and everyday wellness tools together in one place.',
    features: ['AI symptom checker and medical assistant', 'Medical report analysis and health dashboard', 'Medicine search and BMI calculator'],
    technologies: ['React', 'JavaScript', 'CSS', 'AI integration'],
    link: 'https://project-medical-one.vercel.app/',
  },
  {
    id: '02', title: 'CogniLearn AI', category: 'Education · Accessibility',
    filter: 'AI projects', type: 'Team project', art: 'learning',
    description: 'An inclusive learning platform concept combining personalized education with accessible communication tools.',
    challenge: 'Design a learning experience that supports students with different abilities through personalized content and assistive features.',
    features: ['Personalized learning and AI tutoring', 'Text-to-speech and speech-to-text', 'Head tracking and sign-language recognition concepts'],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'AI'],
  },
  {
    id: '03', title: 'Unemployment Analysis', category: 'Python · Data exploration',
    filter: 'Data analysis', type: 'Internship task', art: 'data',
    description: 'A Python data analysis task exploring unemployment trends and the impact of COVID-19.',
    challenge: 'Clean and explore unemployment data to identify patterns over time and communicate findings through visualizations.',
    features: ['Data cleaning and exploration', 'Trend visualization and comparison', 'Investigation of pandemic-period changes'],
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Jupyter'],
  },
  {
    id: '04', title: 'Flipkart UI Clone', category: 'Frontend · Interface practice',
    filter: 'Web apps', type: 'Learning project', art: 'store',
    description: 'An e-commerce interface recreated to practice product layouts, grids and responsive styling.',
    challenge: 'Practice structuring a familiar shopping interface using reusable layout patterns and CSS Grid.',
    features: ['Product image grid', 'E-commerce navigation layout', 'HTML and CSS styling practice'],
    technologies: ['HTML', 'CSS', 'CSS Grid'],
  },
]

export const skillGroups = [
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'Data & AI', items: ['Python', 'Pandas', 'NumPy', 'AI integration'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Vite', 'Vercel', 'Jupyter'] },
  { title: 'Collaboration', items: ['Communication', 'Teamwork', 'Coordination'] },
]
