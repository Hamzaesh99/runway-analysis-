import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, CheckCircle, XCircle, TrendingUp, Ruler, MapPin } from "lucide-react";

interface CrackData {
  id: string;
  type: string;
  severity: "منخفض" | "متوسط" | "عالي" | "حرج";
  width: number;
  length: number;
  x: number;
  y: number;
  confidence: number;
}

interface AnalysisResultsProps {
  cracks: CrackData[];
  overallCondition: number;
  recommendations: string[];
}

export function AnalysisResults({ cracks, overallCondition, recommendations }: AnalysisResultsProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "منخفض": return "bg-accent";
      case "متوسط": return "bg-warning";
      case "عالي": return "bg-destructive";
      case "حرج": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "منخفض": return <CheckCircle className="w-4 h-4" />;
      case "متوسط": return <AlertTriangle className="w-4 h-4" />;
      case "عالي": 
      case "حرج": return <XCircle className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getConditionStatus = (condition: number) => {
    if (condition >= 80) return { text: "ممتاز", color: "text-accent" };
    if (condition >= 60) return { text: "جيد", color: "text-warning" };
    if (condition >= 40) return { text: "متوسط", color: "text-warning" };
    return { text: "سيء", color: "text-destructive" };
  };

  const conditionStatus = getConditionStatus(overallCondition);

  return (
    <div className="space-y-6">
      {/* نظرة عامة */}
      <Card className="border-primary/20 shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            نتائج التحليل
          </CardTitle>
          <CardDescription>
            تحليل شامل لحالة البلاطة المفحوصة
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-card/50 rounded-lg border">
              <p className="text-2xl font-bold text-primary">{cracks.length}</p>
              <p className="text-sm text-muted-foreground">عدد التشققات المكتشفة</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-lg border">
              <p className={`text-2xl font-bold ${conditionStatus.color}`}>
                {overallCondition}%
              </p>
              <p className="text-sm text-muted-foreground">درجة الحالة العامة</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-lg border">
              <p className={`text-lg font-semibold ${conditionStatus.color}`}>
                {conditionStatus.text}
              </p>
              <p className="text-sm text-muted-foreground">تقييم الحالة</p>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>حالة البلاطة العامة</span>
              <span className={conditionStatus.color}>{overallCondition}%</span>
            </div>
            <Progress value={overallCondition} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* تفاصيل التشققات */}
      {cracks.length > 0 && (
        <Card className="border-warning/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-warning" />
              تفاصيل التشققات المكتشفة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cracks.map((crack, index) => (
                <div key={crack.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">تشقق #{index + 1}</span>
                      <Badge 
                        variant="secondary" 
                        className={`${getSeverityColor(crack.severity)} text-white`}
                      >
                        {getSeverityIcon(crack.severity)}
                        <span className="mr-1">{crack.severity}</span>
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      دقة الكشف: {Math.round(crack.confidence * 100)}%
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">النوع</p>
                      <p className="font-medium">{crack.type}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Ruler className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">العرض</p>
                        <p className="font-medium">{crack.width.toFixed(1)} مم</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Ruler className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">الطول</p>
                        <p className="font-medium">{crack.length.toFixed(1)} سم</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground">الموقع</p>
                      <p className="font-medium">X:{crack.x}, Y:{crack.y}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* التوصيات */}
      <Card className="border-accent/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-accent" />
            التوصيات والصيانة المقترحة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-sm font-bold mt-0.5">
                  {index + 1}
                </div>
                <p className="flex-1 text-sm leading-relaxed">{recommendation}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}