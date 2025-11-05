import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CoverLetterEditor } from '@/components/CoverLetterEditor';
import { generateCoverLetterWithAI } from '@/lib/openai';
import { FileText, Copy, CheckCircle, Settings, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const Index = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [questions, setQuestions] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [showEditor, setShowEditor] = useState(false);
  const [copied, setCopied] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [refinementInstructions, setRefinementInstructions] = useState('');

  useEffect(() => {
    const savedKey = localStorage.getItem('openai_api_key');
    if (savedKey) {
      setApiKey(savedKey);
    }
  }, []);

  const saveApiKey = (key: string) => {
    localStorage.setItem('openai_api_key', key);
    setApiKey(key);
    setShowSettings(false);
    toast.success('API key saved');
  };

  const handleGenerate = async (isRefinement = false) => {
    if (!jobTitle.trim() || !jobDescription.trim()) {
      toast.error('Please fill in at least the job title and description');
      return;
    }

    if (!apiKey.trim()) {
      toast.error('Please add your OpenAI API key in settings');
      setShowSettings(true);
      return;
    }

    setIsGenerating(true);
    try {
      const letter = await generateCoverLetterWithAI({
        jobTitle: jobTitle.trim(),
        jobDescription: jobDescription.trim(),
        questions: questions.trim(),
        apiKey: apiKey.trim(),
        refinementInstructions: isRefinement ? refinementInstructions.trim() : undefined,
      });

      setGeneratedLetter(letter);
      setShowEditor(true);
      setRefinementInstructions('');
      toast.success('Cover letter generated successfully');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to generate cover letter');
    } finally {
      setIsGenerating(false);
    }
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
          <div className="flex items-center justify-center gap-2 mb-4">
            <FileText className="h-10 w-10 text-primary" />
            <Dialog open={showSettings} onOpenChange={setShowSettings}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="ml-auto">
                  <Settings className="h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>OpenAI API Key</DialogTitle>
                  <DialogDescription>
                    Your API key is stored locally in your browser only. Get your key from{' '}
                    <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                      OpenAI Platform
                    </a>
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <Input
                    type="password"
                    placeholder="sk-..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                  />
                  <Button onClick={() => saveApiKey(apiKey)} className="w-full">
                    Save API Key
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Upwork Cover Letter Generator
          </h1>
          <p className="text-muted-foreground text-lg">
            Create professional, human-written cover letters powered by AI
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
                onClick={() => handleGenerate(false)}
                className="w-full h-12 text-lg font-semibold"
                size="lg"
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Cover Letter'
                )}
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
                
                <div className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="refinement">Want to refine it? Tell us what to change:</Label>
                    <Textarea
                      id="refinement"
                      placeholder="e.g., Make it shorter, emphasize my Python skills, sound more enthusiastic..."
                      value={refinementInstructions}
                      onChange={(e) => setRefinementInstructions(e.target.value)}
                      className="min-h-[80px]"
                    />
                  </div>
                  <Button
                    onClick={() => handleGenerate(true)}
                    disabled={isGenerating || !refinementInstructions.trim()}
                    variant="outline"
                    className="w-full"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Regenerating...
                      </>
                    ) : (
                      'Regenerate with Changes'
                    )}
                  </Button>
                </div>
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
