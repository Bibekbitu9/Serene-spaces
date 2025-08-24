import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Crown, Palette, TreePine, Sun, Moon, Lightbulb, Zap, Star } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface QuizProps {
  onOpenCallback?: (quizResult?: string) => void;
}

export default function Quiz({ onOpenCallback }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [result, setResult] = useState<{ style: string; description: string } | null>(null);
  const { toast } = useToast();

  const saveQuizMutation = useMutation({
    mutationFn: async (data: { answers: string[]; resultStyle: string; resultDescription: string }) => {
      return apiRequest('POST', '/api/quiz-results', data);
    },
    onSuccess: () => {
      toast({
        title: "Quiz completed!",
        description: "Your results have been saved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save quiz results.",
        variant: "destructive",
      });
    }
  });

  const questions = [
    {
      title: "What describes your ideal living space?",
      options: [
        { id: "modern", icon: Home, title: "Clean & Modern", description: "Minimalist with sleek lines and contemporary fixtures" },
        { id: "traditional", icon: Crown, title: "Classic & Traditional", description: "Timeless elegance with rich fabrics and warm colors" },
        { id: "eclectic", icon: Palette, title: "Eclectic & Unique", description: "Mix of styles with personal touches and bold colors" },
        { id: "rustic", icon: TreePine, title: "Rustic & Cozy", description: "Natural materials with warm, inviting atmosphere" }
      ]
    },
    {
      title: "What's your preferred color palette?",
      options: [
        { id: "neutral", icon: () => <div className="w-8 h-8 bg-gray-300 rounded-full" />, title: "Neutral & Calm", description: "Whites, grays, and beiges for a peaceful environment" },
        { id: "bold", icon: () => <div className="w-8 h-8 bg-red-500 rounded-full" />, title: "Bold & Vibrant", description: "Rich colors that make a statement" },
        { id: "warm", icon: () => <div className="w-8 h-8 bg-orange-400 rounded-full" />, title: "Warm & Earthy", description: "Browns, golds, and natural tones" },
        { id: "cool", icon: () => <div className="w-8 h-8 bg-blue-500 rounded-full" />, title: "Cool & Fresh", description: "Blues, greens, and crisp whites" }
      ]
    },
    {
      title: "How do you prefer your lighting?",
      options: [
        { id: "natural", icon: Sun, title: "Natural & Bright", description: "Lots of natural light with minimal artificial lighting" },
        { id: "ambient", icon: Moon, title: "Warm & Ambient", description: "Soft, warm lighting for a cozy atmosphere" },
        { id: "dramatic", icon: Lightbulb, title: "Dramatic & Layered", description: "Multiple light sources for different moods" },
        { id: "functional", icon: Zap, title: "Bright & Functional", description: "Well-lit spaces for productivity and clarity" }
      ]
    }
  ];

  const handleAnswerSelect = (answerId: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerId;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      showQuizResults();
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const showQuizResults = () => {
    // Simple result logic based on answers
    let resultStyle = 'Modern Minimalist';
    let resultDescription = 'You prefer clean lines, neutral colors, and functional design. Our modern portfolio will inspire your next project!';
    
    if (answers.includes('traditional')) {
      resultStyle = 'Classic Traditional';
      resultDescription = 'You love timeless elegance with rich fabrics and warm colors. Our traditional designs will capture your heart.';
    } else if (answers.includes('eclectic')) {
      resultStyle = 'Eclectic Contemporary';
      resultDescription = 'You enjoy mixing styles with personal touches and bold elements. Our diverse portfolio offers endless inspiration.';
    } else if (answers.includes('rustic')) {
      resultStyle = 'Rustic Modern';
      resultDescription = 'You appreciate natural materials with a cozy, inviting atmosphere. Our rustic designs bring warmth to any space.';
    }
    
    setResult({ style: resultStyle, description: resultDescription });
    setShowResults(true);
    
    // Save quiz result
    saveQuizMutation.mutate({
      answers,
      resultStyle,
      resultDescription
    });
  };

  const viewRecommendedDesigns = () => {
    const portfolioElement = document.getElementById('portfolio');
    if (portfolioElement) {
      portfolioElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (showResults && result) {
    return (
      <section id="quiz" className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center">
              <Star className="mx-auto text-6xl text-terracotta mb-6" />
              <h3 className="text-3xl font-bold text-gray-800 mb-4">
                Your Style: <span className="text-terracotta">{result.style}</span>
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                {result.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={viewRecommendedDesigns}
                  className="bg-terracotta text-white hover:bg-burnt-orange transition-colors"
                  data-testid="button-view-recommended-designs"
                >
                  View Recommended Designs
                </Button>
                <Button 
                  onClick={() => onOpenCallback?.(result.style)}
                  variant="outline"
                  className="border-2 border-sage-green text-sage-green hover:bg-sage-green hover:text-white transition-colors"
                  data-testid="button-get-personal-consultation"
                >
                  Get Personal Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earthy-brown mb-4">Discover Your Design Style</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take our interactive quiz to discover what interior design style resonates with your personality. Get personalized recommendations from our design experts.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
          <div className="quiz-question">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{questions[currentQuestion].title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questions[currentQuestion].options.map((option) => {
                const IconComponent = option.icon;
                const isSelected = answers[currentQuestion] === option.id;
                
                return (
                  <button
                    key={option.id}
                    onClick={() => handleAnswerSelect(option.id)}
                    className={`p-6 border-2 rounded-xl transition-colors text-left ${
                      isSelected 
                        ? 'border-terracotta bg-warm-cream' 
                        : 'border-gray-200 hover:border-terracotta'
                    }`}
                    data-testid={`quiz-option-${option.id}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl text-terracotta">
                        {typeof IconComponent === 'function' ? (
                          <IconComponent />
                        ) : (
                          IconComponent && <IconComponent className="w-8 h-8" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">{option.title}</h4>
                        <p className="text-gray-600">{option.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quiz Navigation */}
          <div className="flex justify-between items-center mt-8 pt-8 border-t border-gray-200">
            <Button
              onClick={previousQuestion}
              variant="ghost"
              className={`text-gray-500 hover:text-gray-700 ${currentQuestion === 0 ? 'invisible' : ''}`}
              data-testid="button-previous-question"
            >
              ← Previous
            </Button>
            <div className="flex space-x-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    index <= currentQuestion ? 'bg-terracotta' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <Button
              onClick={nextQuestion}
              disabled={!answers[currentQuestion]}
              className="bg-terracotta text-white hover:bg-burnt-orange transition-colors disabled:opacity-50"
              data-testid="button-next-question"
            >
              {currentQuestion === questions.length - 1 ? (
                <>See Results <Star className="ml-2 w-4 h-4" /></>
              ) : (
                <>Next →</>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
