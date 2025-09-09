import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AuthForm } from "@/components/auth/AuthForm";
import { Header } from "@/components/layout/Header";
import { ImageUpload } from "@/components/analysis/ImageUpload";
import { AnalysisResults } from "@/components/analysis/AnalysisResults";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@supabase/supabase-js";
import { Brain, Scan, FileText, Zap } from "lucide-react";

const Index = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    // التحقق من المستخدم الحالي
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      setIsLoading(false);
    });

    // الاستماع لتغييرات الحالة
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAuthSuccess = () => {
    // سيتم تحديث المستخدم تلقائياً عبر onAuthStateChange
  };

  const handleSignOut = () => {
    setUser(null);
  };

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setAnalysisResults(null);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setAnalysisResults(null);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    
    try {
      // محاكاة تحليل الصورة - في الواقع ستتصل بخدمة AI
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // نتائج وهمية للعرض
      const mockResults = {
        cracks: [
          {
            id: "1",
            type: "تشقق طولي",
            severity: "متوسط" as const,
            width: 2.5,
            length: 15.2,
            x: 120,
            y: 80,
            confidence: 0.89
          },
          {
            id: "2", 
            type: "تشقق عرضي",
            severity: "عالي" as const,
            width: 4.1,
            length: 8.7,
            x: 200,
            y: 150,
            confidence: 0.94
          }
        ],
        overallCondition: 65,
        recommendations: [
          "ينصح بإجراء صيانة للتشققات العرضية العالية الخطورة في المنطقة المحددة",
          "تطبيق مواد مانعة للتسرب على التشققات الطولية المتوسطة",
          "مراقبة دورية كل 3 أشهر لتتبع تطور التشققات",
          "فحص أساسات البلاطة للتأكد من عدم وجود مشاكل هيكلية أساسية"
        ]
      };

      setAnalysisResults(mockResults);
      
      toast({
        title: "تم التحليل بنجاح",
        description: `تم اكتشاف ${mockResults.cracks.length} تشقق في البلاطة`,
      });
      
    } catch (error) {
      toast({
        title: "خطأ في التحليل",
        description: "حدث خطأ أثناء تحليل الصورة",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return <AuthForm onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Header user={user} onSignOut={handleSignOut} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* مقدمة */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              تحليل ذكي للبلاطات والمهابط
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              استخدم الذكاء الاصطناعي لاكتشاف التشققات والعيوب وإنشاء تقارير صيانة دقيقة ومرئية
            </p>
          </div>

          {/* المزايا */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-glow transition-smooth">
              <CardContent className="p-6">
                <Brain className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">ذكاء اصطناعي متقدم</h3>
                <p className="text-sm text-muted-foreground">
                  تحليل دقيق باستخدام أحدث تقنيات الذكاء الاصطناعي
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-glow transition-smooth">
              <CardContent className="p-6">
                <Scan className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-semibold mb-2">كشف شامل</h3>
                <p className="text-sm text-muted-foreground">
                  تحديد جميع أنواع التشققات والعيوب بدقة عالية
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-glow transition-smooth">
              <CardContent className="p-6">
                <FileText className="w-12 h-12 text-warning mx-auto mb-4" />
                <h3 className="font-semibold mb-2">تقارير مفصلة</h3>
                <p className="text-sm text-muted-foreground">
                  تقارير شاملة مع توصيات صيانة واضحة
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover:shadow-glow transition-smooth">
              <CardContent className="p-6">
                <Zap className="w-12 h-12 text-destructive mx-auto mb-4" />
                <h3 className="font-semibold mb-2">سرعة فائقة</h3>
                <p className="text-sm text-muted-foreground">
                  نتائج فورية خلال ثوانٍ معدودة
                </p>
              </CardContent>
            </Card>
          </div>

          {/* رفع الصورة */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>رفع صورة للتحليل</CardTitle>
              <CardDescription>
                ارفع صورة واضحة للبلاطة أو المهبط للحصول على تحليل شامل
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ImageUpload
                onImageSelect={handleImageSelect}
                isAnalyzing={isAnalyzing}
                selectedImage={selectedImage}
                onClear={handleClearImage}
              />
              
              {selectedImage && !analysisResults && (
                <div className="mt-6 text-center">
                  <Button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="bg-gradient-primary hover:shadow-glow transition-smooth px-8 py-3"
                  >
                    {isAnalyzing ? (
                      <>
                        <LoadingSpinner size="sm" className="text-primary-foreground mr-2" />
                        جاري التحليل...
                      </>
                    ) : (
                      <>
                        <Brain className="w-5 h-5 mr-2" />
                        بدء التحليل
                      </>
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* النتائج */}
          {analysisResults && (
            <AnalysisResults
              cracks={analysisResults.cracks}
              overallCondition={analysisResults.overallCondition}
              recommendations={analysisResults.recommendations}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
