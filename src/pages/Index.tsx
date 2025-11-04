import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CoverLetterEditor } from '@/components/CoverLetterEditor';
import { generateCoverLetter } from '@/lib/coverLetterGenerator';
import { FileText, Copy, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const Index = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [questions, setQuestions] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [showEditor, setShowEditor] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!jobTitle.trim() || !jobDescription.trim()) {
      toast.error('Please fill in at least the job title and description');
      return;
    }

    const letter = generateCoverLetter({
      jobTitle: jobTitle.trim(),
      jobDescription: jobDescription.trim(),
      questions: questions.trim(),
    });

    setGeneratedLetter(letter);
    setShowEditor(true);
    toast.success('Cover letter generated successfully');
  };

  const handleCopy = () => {
    const textContent = generatedLetter.replace(/<[^>]*>/g, '');
    navigator.clipboard.writeText(textContent);
    setCopied(true);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setJobTitle('');
    setJobDescription('');
    setQuestions('');
    setGeneratedLetter('');
    setShowEditor(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container max-w-6xl py-8 px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <FileText className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Upwork Cover Letter Generator
          </h1>
          <p className="text-muted-foreground text-lg">
            Create professional, human-written cover letters in seconds
          </p>
        </div>

        {!showEditor ? (
          <Card className="shadow-xl border-primary/10">
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
              <CardDescription>
                Enter the job information from Upwork to generate your personalized cover letter
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="jobTitle">Job Title</Label>
                <Input
                  id="jobTitle"
                  placeholder="e.g., Full Stack Developer for SaaS Platform"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="jobDescription">Job Description</Label>
                <Textarea
                  id="jobDescription"
                  placeholder="Paste the job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="min-h-[200px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="questions">Questions (Optional)</Label>
                <Textarea
                  id="questions"
                  placeholder="Paste any questions the client wants you to answer (one per line)"
                  value={questions}
                  onChange={(e) => setQuestions(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>

              <Button
                onClick={handleGenerate}
                className="w-full h-12 text-lg font-semibold"
                size="lg"
              >
                Generate Cover Letter
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <Card className="shadow-xl border-primary/10">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Your Cover Letter</CardTitle>
                  <CardDescription>
                    Customize your cover letter using the editor below
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                  >
                    New Letter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <CoverLetterEditor
                  content={generatedLetter}
                  onContentChange={setGeneratedLetter}
                />
              </CardContent>
            </Card>

            <div className="flex justify-center gap-3">
              <Button
                onClick={handleCopy}
                size="lg"
                className="px-8"
              >
                {copied ? 'Copied' : 'Copy to Clipboard'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
