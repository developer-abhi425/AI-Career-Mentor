import { useState, useEffect } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { Step, UserProfile, CareerGoal, Roadmap, AssessmentResult } from './types';
import { RegistrationForm } from './components/onboarding/RegistrationForm';
import { DomainSelection } from './components/onboarding/DomainSelection';
import { RoadmapView } from './components/roadmap/RoadmapView';
import { RequirementsView } from './components/roadmap/RequirementsView';
import { AssessmentView } from './components/assessment/AssessmentView';
import { ResultsView } from './components/assessment/ResultsView';
import { ResumeGenerator } from './components/resume/ResumeGenerator';
import { JobFeed } from './components/jobs/JobFeed';
import { LandingPage } from './components/home/LandingPage';
import { BlogsPage } from './components/blogs/BlogsPage';
import { AboutPage } from './components/about/AboutPage';
import { Navbar } from './components/layout/Navbar';

export default function App() {
  const [currentStep, setCurrentStep] = useState<Step>('landing');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [careerGoal, setCareerGoal] = useState<CareerGoal | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [assessmentType, setAssessmentType] = useState<'short' | 'major' | 'skills_mastery'>('short');

  useEffect(() => {
    // Load local progress if exists
    const savedProfile = localStorage.getItem('user_profile');
    const savedGoal = localStorage.getItem('career_goal');
    const savedStep = localStorage.getItem('current_step') as Step;
    const savedResult = localStorage.getItem('latest_result');

    if (savedProfile) setUserProfile(JSON.parse(savedProfile));
    if (savedGoal) setCareerGoal(JSON.parse(savedGoal));
    if (savedResult) setAssessmentResult(JSON.parse(savedResult));
    if (savedStep && savedStep !== 'landing') {
      setCurrentStep(savedStep);
    } else {
      setCurrentStep('landing');
    }
  }, []);

  const updateStep = (newStep: Step) => {
    setCurrentStep(newStep);
    localStorage.setItem('current_step', newStep);
  };

  const handleBack = () => {
    switch (currentStep) {
      case 'onboarding':
        updateStep('landing');
        break;
      case 'domain_selection':
      case 'roadmap_initial':
        updateStep('domain_selection');
        break;
      case 'assessment_short':
        updateStep('roadmap_initial');
        break;
      case 'roadmap_final':
        updateStep('assessment_short');
        break;
      case 'assessment_major':
        updateStep('roadmap_final');
        break;
      case 'results':
        updateStep('assessment_major');
        break;
      case 'resume':
        updateStep('results');
        break;
      case 'job_feed':
        updateStep('resume');
        break;
      default:
        break;
    }
  };

  const handleRegistration = (profile: UserProfile) => {
    const userData = { ...profile, id: 'local-user', createdAt: new Date().toISOString() };
    setUserProfile(userData);
    localStorage.setItem('user_profile', JSON.stringify(userData));
    updateStep('domain_selection');
  };

  const handleDomainSelection = (goal: CareerGoal) => {
    setCareerGoal(goal);
    localStorage.setItem('career_goal', JSON.stringify(goal));
    updateStep('roadmap_initial');
  };

  const handleRequirementsComplete = (skills: string[], type: 'short' | 'skills_mastery') => {
    setSelectedSkills(skills);
    setAssessmentType(type);
    updateStep('assessment_short');
  };

  const handleAssessmentComplete = (result: AssessmentResult) => {
    setAssessmentResult(result);
    localStorage.setItem('latest_result', JSON.stringify(result));
    if (currentStep === 'assessment_short') {
      updateStep('roadmap_final');
    } else {
      updateStep('results');
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'landing':
        return <LandingPage onStart={() => updateStep('onboarding')} onNavigate={updateStep} />;
      case 'blogs':
        return <BlogsPage onBack={() => updateStep('landing')} onNavigate={updateStep} onStart={() => updateStep('onboarding')} />;
      case 'about':
        return <AboutPage onNavigate={updateStep} onStart={() => updateStep('onboarding')} />;
      case 'onboarding':
        return <RegistrationForm onComplete={handleRegistration} initialEmail="" />;
      case 'domain_selection':
        return <DomainSelection onComplete={handleDomainSelection} onBack={handleBack} />;
      case 'roadmap_initial':
        return (
          <RequirementsView 
            role={careerGoal?.role || ""} 
            onComplete={handleRequirementsComplete}
            onBack={handleBack}
          />
        );
      case 'roadmap_final':
        return (
          <RoadmapView 
            role={careerGoal?.role || ""} 
            skills={selectedSkills}
            assessmentResult={assessmentResult || undefined}
            isFinal={true}
            onComplete={() => updateStep('assessment_major')}
            onBack={handleBack}
          />
        );
      case 'assessment_short':
      case 'assessment_major':
        return (
          <AssessmentView 
            role={careerGoal?.role || ""} 
            type={currentStep === 'assessment_short' ? assessmentType : 'major'}
            skills={selectedSkills}
            onComplete={handleAssessmentComplete}
            onBack={handleBack}
          />
        );
      case 'results':
        return (
          <ResultsView 
            result={assessmentResult!} 
            onNext={() => updateStep('resume')} 
            onBack={handleBack}
          />
        );
      case 'resume':
        return (
          <ResumeGenerator 
            profile={userProfile!} 
            goal={careerGoal!} 
            onBack={handleBack}
            onNext={() => updateStep('job_feed')}
          />
        );
      case 'job_feed':
        return <JobFeed careerGoal={careerGoal} onBack={handleBack} />;
      default:
        return <div>Initializing...</div>;
    }
  };

  if (currentStep === 'landing' || currentStep === 'blogs' || currentStep === 'about') {
    return renderStep();
  }

  return (
    <AppLayout currentStep={currentStep} onStepChange={updateStep}>
      {renderStep()}
    </AppLayout>
  );
}
