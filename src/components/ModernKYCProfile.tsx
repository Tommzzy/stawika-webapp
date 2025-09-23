import { useState } from 'react';
import { useApp } from './ModernStawikaApp';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Shield, CheckCircle, Upload, User, FileText, MapPin, Briefcase, Users } from 'lucide-react';
import StawikaLogo from './StawikaLogo';

export default function ModernKYCProfile() {
  const { navigateTo, user, setUser } = useApp();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    // Personal Information
    idNumber: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    nationality: 'Kenyan',

    // Address Information
    county: '',
    subCounty: '',
    ward: '',
    location: '',
    subLocation: '',
    village: '',

    // Employment Information
    employmentStatus: '',
    employerName: '',
    jobTitle: '',
    workLocation: '',
    monthlyIncome: '',
    employmentDuration: '',

    // Next of Kin
    nextOfKinName: '',
    nextOfKinRelation: '',
    nextOfKinPhone: '',
    nextOfKinLocation: '',

    // Referee 1
    referee1Name: '',
    referee1Phone: '',
    referee1Relation: '',
    referee1Location: '',

    // Referee 2
    referee2Name: '',
    referee2Phone: '',
    referee2Relation: '',
    referee2Location: ''
  });

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigateTo('dashboard');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('KYC Profile submitted:', formData);

    // Update user verification status
    if (user) {
      setUser({ ...user, isVerified: true });
    }

    navigateTo('dashboard');
  };

  const stepIcons = [User, MapPin, Briefcase, Users];
  const stepTitles = ['Personal Details', 'Address Info', 'Employment Info', 'Contacts'];

  return (
    <div className="min-h-screen py-8 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 glow-effect floating-animation">
            <StawikaLogo size="lg" showText={false} />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Profile Verification</h1>
          <p className="text-xl text-muted-foreground">Complete your profile to unlock premium features</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((step) => {
              const Icon = stepIcons[step - 1];
              return (
                <div key={step} className="flex items-center space-x-2">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${step <= currentStep
                    ? 'bg-gradient-to-br from-accent to-orange-600 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-400'
                    }`}>
                    {step < currentStep ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <div className="hidden sm:block">
                    <p className={`font-medium ${step <= currentStep ? 'text-primary' : 'text-muted-foreground'}`}>
                      {stepTitles[step - 1]}
                    </p>
                  </div>
                  {step < 4 && (
                    <div className={`hidden lg:block w-24 h-1 rounded-full ml-4 ${step < currentStep ? 'bg-gradient-to-r from-accent to-orange-600' : 'bg-gray-200'
                      }`} />
                  )}
                </div>
              );
            })}
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-accent to-orange-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <Card className="glass-card border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <User className="h-6 w-6 text-accent" />
                  <span>Personal Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="idNumber" className="text-primary font-semibold">
                      National ID Number *
                    </Label>
                    <Input
                      id="idNumber"
                      value={formData.idNumber}
                      onChange={(e) => handleInputChange('idNumber', e.target.value)}
                      placeholder="12345678"
                      required
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent focus:bg-white/80"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth" className="text-primary font-semibold">
                      Date of Birth *
                    </Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                      required
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent focus:bg-white/80"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-primary font-semibold">
                      Gender *
                    </Label>
                    <Select value={formData.gender} onValueChange={(value: string) => handleInputChange('gender', value)}>
                      <SelectTrigger className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maritalStatus" className="text-primary font-semibold">
                      Marital Status *
                    </Label>
                    <Select value={formData.maritalStatus} onValueChange={(value: string) => handleInputChange('maritalStatus', value)}>
                      <SelectTrigger className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">Single</SelectItem>
                        <SelectItem value="married">Married</SelectItem>
                        <SelectItem value="divorced">Divorced</SelectItem>
                        <SelectItem value="widowed">Widowed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Address Information */}
          {currentStep === 2 && (
            <Card className="glass-card border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <MapPin className="h-6 w-6 text-accent" />
                  <span>Address Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 p-8">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-primary flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>Current Address</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input
                      placeholder="County"
                      value={formData.county}
                      onChange={(e) => handleInputChange('county', e.target.value)}
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                    <Input
                      placeholder="Sub-County"
                      value={formData.subCounty}
                      onChange={(e) => handleInputChange('subCounty', e.target.value)}
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                    <Input
                      placeholder="Ward"
                      value={formData.ward}
                      onChange={(e) => handleInputChange('ward', e.target.value)}
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                    <Input
                      placeholder="Location"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                    <Input
                      placeholder="Sub-Location"
                      value={formData.subLocation}
                      onChange={(e) => handleInputChange('subLocation', e.target.value)}
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                    <Input
                      placeholder="Village"
                      value={formData.village}
                      onChange={(e) => handleInputChange('village', e.target.value)}
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Employment Information */}
          {currentStep === 3 && (
            <Card className="glass-card border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <Briefcase className="h-6 w-6 text-accent" />
                  <span>Employment Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-primary font-semibold">Employment Status *</Label>
                    <Select value={formData.employmentStatus} onValueChange={(value: string) => handleInputChange('employmentStatus', value)}>
                      <SelectTrigger className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="employed">Employed</SelectItem>
                        <SelectItem value="self-employed">Self Employed</SelectItem>
                        <SelectItem value="unemployed">Unemployed</SelectItem>
                        <SelectItem value="student">Student</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-primary font-semibold">Monthly Income (KSh) *</Label>
                    <Input
                      placeholder="50000"
                      value={formData.monthlyIncome}
                      onChange={(e) => handleInputChange('monthlyIncome', e.target.value)}
                      type="number"
                      required
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-primary font-semibold">Employer/Business Name</Label>
                    <Input
                      placeholder="Company name or business"
                      value={formData.employerName}
                      onChange={(e) => handleInputChange('employerName', e.target.value)}
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-primary font-semibold">Job Title/Position</Label>
                    <Input
                      placeholder="Your job title or business type"
                      value={formData.jobTitle}
                      onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                  </div>
                </div>

                {/* Referees Section */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-primary flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>References</span>
                  </h3>

                  {/* Referee 1 */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-muted-foreground">Referee 1</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Full Name *"
                        value={formData.referee1Name}
                        onChange={(e) => handleInputChange('referee1Name', e.target.value)}
                        required
                        className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                      />
                      <Input
                        placeholder="Phone Number *"
                        value={formData.referee1Phone}
                        onChange={(e) => handleInputChange('referee1Phone', e.target.value)}
                        required
                        className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                      />
                    </div>
                  </div>

                  {/* Referee 2 */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-muted-foreground">Referee 2</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Full Name *"
                        value={formData.referee2Name}
                        onChange={(e) => handleInputChange('referee2Name', e.target.value)}
                        required
                        className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                      />
                      <Input
                        placeholder="Phone Number *"
                        value={formData.referee2Phone}
                        onChange={(e) => handleInputChange('referee2Phone', e.target.value)}
                        required
                        className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Contacts */}
          {currentStep === 4 && (
            <Card className="glass-card border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <Users className="h-6 w-6 text-accent" />
                  <span>Contact Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 p-8">
                {/* Next of Kin Section */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-primary flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>Next of Kin</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Full Name *"
                      value={formData.nextOfKinName}
                      onChange={(e) => handleInputChange('nextOfKinName', e.target.value)}
                      required
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                    <Input
                      placeholder="Phone Number *"
                      value={formData.nextOfKinPhone}
                      onChange={(e) => handleInputChange('nextOfKinPhone', e.target.value)}
                      required
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                    <div className="space-y-2">
                      <Label htmlFor="nextOfKinRelation" className="text-primary font-semibold">
                        Relationship *
                      </Label>
                      <Select value={formData.nextOfKinRelation} onValueChange={(value: string) => handleInputChange('nextOfKinRelation', value)}>
                        <SelectTrigger className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent">
                          <SelectValue placeholder="Select relationship" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="parent">Parent</SelectItem>
                          <SelectItem value="sibling">Sibling</SelectItem>
                          <SelectItem value="spouse">Spouse</SelectItem>
                          <SelectItem value="child">Child</SelectItem>
                          <SelectItem value="guardian">Guardian</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Input
                      placeholder="Location *"
                      value={formData.nextOfKinLocation}
                      onChange={(e) => handleInputChange('nextOfKinLocation', e.target.value)}
                      required
                      className="h-12 bg-input-background/50 border-2 border-transparent focus:border-accent"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8">
            <Button
              type="button"
              onClick={handleBack}
              variant="outline"
              className="flex items-center space-x-2 h-12 px-8 border-2 border-primary/20 hover:border-accent hover:bg-accent/5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{currentStep === 1 ? 'Back to Dashboard' : 'Previous'}</span>
            </Button>

            {currentStep < totalSteps ? (
              <Button
                type="button"
                onClick={handleNext}
                className="flex items-center space-x-2 h-12 px-8 bg-gradient-to-r from-accent to-orange-600 hover:from-orange-600 hover:to-accent shadow-lg glow-effect"
              >
                <span>Next Step</span>
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </Button>
            ) : (
              <Button
                type="submit"
                className="flex items-center space-x-2 h-12 px-8 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Complete Verification</span>
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}