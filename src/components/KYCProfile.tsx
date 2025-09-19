import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader } from './ui/card';
import { Separator } from './ui/separator';
import { ArrowLeft } from 'lucide-react';

interface KYCProfileProps {
  onComplete?: () => void;
  onBack?: () => void;
}

export default function KYCProfile({ onComplete, onBack }: KYCProfileProps) {
  const [formData, setFormData] = useState({
    // Next of Kin
    nextOfKinName: '',
    nextOfKinPhone: '',
    nextOfKinRelationship: '',
    // Referee 1
    referee1Name: '',
    referee1Phone: '',
    // Referee 2
    referee2Name: '',
    referee2Phone: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('KYC Profile submitted:', formData);
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 py-12 px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        {onBack && (
          <Button 
            onClick={onBack} 
            variant="ghost" 
            className="mb-6 text-primary hover:text-primary/80"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        )}
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-primary mb-4">
            Complete Your Profile Verification
          </h1>
          <p className="text-xl text-muted-foreground">
            Please provide the following details for your next of kin and referees.
          </p>
        </div>

        {/* Main Form Card */}
        <Card className="shadow-xl border-0 bg-white">
          <CardContent className="p-12">
            <form onSubmit={handleSubmit} className="space-y-12">
              
              {/* Next of Kin Section */}
              <div>
                <h3 className="text-2xl font-semibold text-primary mb-8">Next of Kin</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="nextOfKinName" className="text-lg">Full Name</Label>
                    <Input
                      id="nextOfKinName"
                      name="nextOfKinName"
                      type="text"
                      value={formData.nextOfKinName}
                      onChange={handleInputChange}
                      className="h-12 bg-input-background border-border focus:border-primary"
                      placeholder="Enter full name"
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="nextOfKinPhone" className="text-lg">Phone Number</Label>
                    <Input
                      id="nextOfKinPhone"
                      name="nextOfKinPhone"
                      type="tel"
                      value={formData.nextOfKinPhone}
                      onChange={handleInputChange}
                      className="h-12 bg-input-background border-border focus:border-primary"
                      placeholder="Enter phone number"
                      required
                    />
                  </div>

                  <div className="space-y-3 md:col-span-2">
                    <Label htmlFor="nextOfKinRelationship" className="text-lg">Relationship</Label>
                    <Input
                      id="nextOfKinRelationship"
                      name="nextOfKinRelationship"
                      type="text"
                      value={formData.nextOfKinRelationship}
                      onChange={handleInputChange}
                      className="h-12 bg-input-background border-border focus:border-primary"
                      placeholder="e.g., Spouse, Parent, Sibling"
                      required
                    />
                  </div>
                </div>
              </div>

              <Separator className="my-12" />

              {/* Referees Section */}
              <div>
                <h3 className="text-2xl font-semibold text-primary mb-8">Referees</h3>
                
                {/* Referee 1 */}
                <div className="mb-10">
                  <h4 className="text-xl font-medium text-primary mb-6">Referee 1</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="referee1Name" className="text-lg">Full Name</Label>
                      <Input
                        id="referee1Name"
                        name="referee1Name"
                        type="text"
                        value={formData.referee1Name}
                        onChange={handleInputChange}
                        className="h-12 bg-input-background border-border focus:border-primary"
                        placeholder="Enter full name"
                        required
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="referee1Phone" className="text-lg">Phone Number</Label>
                      <Input
                        id="referee1Phone"
                        name="referee1Phone"
                        type="tel"
                        value={formData.referee1Phone}
                        onChange={handleInputChange}
                        className="h-12 bg-input-background border-border focus:border-primary"
                        placeholder="Enter phone number"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Referee 2 */}
                <div>
                  <h4 className="text-xl font-medium text-primary mb-6">Referee 2</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="referee2Name" className="text-lg">Full Name</Label>
                      <Input
                        id="referee2Name"
                        name="referee2Name"
                        type="text"
                        value={formData.referee2Name}
                        onChange={handleInputChange}
                        className="h-12 bg-input-background border-border focus:border-primary"
                        placeholder="Enter full name"
                        required
                      />
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="referee2Phone" className="text-lg">Phone Number</Label>
                      <Input
                        id="referee2Phone"
                        name="referee2Phone"
                        type="tel"
                        value={formData.referee2Phone}
                        onChange={handleInputChange}
                        className="h-12 bg-input-background border-border focus:border-primary"
                        placeholder="Enter phone number"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-8">
                <Button 
                  type="submit" 
                  className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-xl"
                >
                  Submit for Verification
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer Information */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            All information provided will be kept confidential and used solely for verification purposes. 
            Please ensure all details are accurate as they will be verified with the respective contacts.
          </p>
        </div>
      </div>
    </div>
  );
}