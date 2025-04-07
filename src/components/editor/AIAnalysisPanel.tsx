
import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangle, DollarSign, TrendingUp, Play, Check, X, Zap, Info, Shield, Clock } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface AIAnalysisPanelProps {
  isOpen: boolean;
  onClose: () => void;
  canvasElements: any[];
  updateElementWithOptimizations: (elementId: string, optimizations: any) => void;
}

const AIAnalysisPanel = ({ 
  isOpen, 
  onClose, 
  canvasElements,
  updateElementWithOptimizations
}: AIAnalysisPanelProps) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [prompt, setPrompt] = useState("");
  
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    
    // Simulate analysis with timeout
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasAnalyzed(true);
    }, 3000);
  };
  
  const mockIssues = [
    {
      id: 1,
      elementId: canvasElements.length > 0 ? canvasElements[0].id : "element-1",
      type: "performance",
      title: "EC2 Instance Undersized",
      description: "The t2.micro instance may be undersized for your described workload",
      severity: "high",
      icon: <AlertTriangle className="h-5 w-5 text-red-500" />,
      recommendations: [
        "Consider upgrading to t2.medium or t3.medium",
        "Enable detailed monitoring to track performance metrics"
      ]
    },
    {
      id: 2,
      elementId: canvasElements.length > 1 ? canvasElements[1].id : "element-2",
      type: "cost",
      title: "Cost Optimization Opportunity",
      description: "On-demand instances are more expensive than reserved instances for stable workloads",
      severity: "medium",
      icon: <DollarSign className="h-5 w-5 text-amber-500" />,
      recommendations: [
        "Purchase reserved instances for 1 or 3 year term",
        "Consider Savings Plans for more flexibility",
        "Potential savings: $120/month"
      ]
    },
    {
      id: 3,
      elementId: canvasElements.length > 0 ? canvasElements[0].id : "element-1",
      type: "scaling",
      title: "Missing Auto-Scaling",
      description: "No auto-scaling configuration detected for your EC2 instances",
      severity: "medium",
      icon: <TrendingUp className="h-5 w-5 text-blue-500" />,
      recommendations: [
        "Configure Auto Scaling Groups",
        "Set appropriate scaling policies based on CPU utilization or custom metrics",
        "Define minimum and maximum instance counts"
      ]
    }
  ];
  
  // Group issues by element
  const issuesByElement = mockIssues.reduce((acc, issue) => {
    if (!acc[issue.elementId]) {
      acc[issue.elementId] = [];
    }
    acc[issue.elementId].push(issue);
    return acc;
  }, {});
  
  const handleApplyRecommendation = (elementId: string, issueType: string) => {
    // In a real app, this would apply specific changes to the element
    const optimizations = {
      type: issueType,
      applied: true,
      timestamp: new Date().toISOString()
    };
    
    updateElementWithOptimizations(elementId, optimizations);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-25 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full p-2 mr-3">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">AI Architecture Analysis</h2>
              <p className="text-sm text-gray-600">Optimize your cloud architecture with AI suggestions</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <Tabs defaultValue="analyze" className="w-full">
          <div className="px-4 pt-4 border-b border-gray-200">
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="analyze">Analyze</TabsTrigger>
              <TabsTrigger value="issues">Issues & Optimizations</TabsTrigger>
              <TabsTrigger value="summary">Architecture Summary</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="analyze" className="p-4 space-y-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">What would you like to analyze?</label>
                <div className="flex gap-2">
                  <Input 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Check for cost optimization opportunities or scaling issues"
                    className="flex-1"
                  />
                  <Button 
                    onClick={handleAnalyze} 
                    disabled={isAnalyzing || !prompt}
                    className="gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" /> Run Analysis
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <Card className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200">
                  <div className="flex items-center mb-2">
                    <div className="bg-red-100 p-1.5 rounded-md mr-2">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    </div>
                    <span className="font-medium">Performance</span>
                  </div>
                  <p className="text-xs text-gray-600">Identify performance bottlenecks and optimization opportunities</p>
                </Card>
                <Card className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200">
                  <div className="flex items-center mb-2">
                    <div className="bg-amber-100 p-1.5 rounded-md mr-2">
                      <DollarSign className="h-4 w-4 text-amber-500" />
                    </div>
                    <span className="font-medium">Cost</span>
                  </div>
                  <p className="text-xs text-gray-600">Find cost optimization opportunities and potential savings</p>
                </Card>
                <Card className="p-3 bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200">
                  <div className="flex items-center mb-2">
                    <div className="bg-blue-100 p-1.5 rounded-md mr-2">
                      <TrendingUp className="h-4 w-4 text-blue-500" />
                    </div>
                    <span className="font-medium">Scaling</span>
                  </div>
                  <p className="text-xs text-gray-600">Evaluate scalability and recommend improvements</p>
                </Card>
              </div>

              {hasAnalyzed && (
                <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
                  <div className="flex items-center gap-3 mb-3">
                    <Check className="h-5 w-5 text-green-500" />
                    <h3 className="font-medium text-blue-800">Analysis Complete</h3>
                  </div>
                  <p className="text-sm text-blue-700 mb-3">The analysis has identified several issues and optimization opportunities in your architecture.</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className="bg-red-100 text-red-700 hover:bg-red-200 border-none">
                      <AlertTriangle className="h-3 w-3 mr-1" /> 1 Performance Issue
                    </Badge>
                    <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-none">
                      <DollarSign className="h-3 w-3 mr-1" /> 1 Cost Optimization
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none">
                      <TrendingUp className="h-3 w-3 mr-1" /> 1 Scaling Suggestion
                    </Badge>
                  </div>
                  <Button variant="default" className="w-full">View Detailed Results</Button>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="issues" className="h-[500px] flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-gray-800">Issues & Recommendations</h3>
                <div className="flex gap-2">
                  <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-200 border-none">
                    All
                  </Badge>
                  <Badge className="bg-red-100 text-red-600 hover:bg-red-200 border-none">
                    Performance
                  </Badge>
                  <Badge className="bg-amber-100 text-amber-600 hover:bg-amber-200 border-none">
                    Cost
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-200 border-none">
                    Scaling
                  </Badge>
                </div>
              </div>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {Object.entries(issuesByElement).map(([elementId, issues]) => {
                  const element = canvasElements.find(el => el.id === elementId) || { label: "Unknown Element" };
                  
                  return (
                    <Card key={elementId} className="overflow-hidden border border-gray-200">
                      <div className="p-3 bg-gray-50 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4 text-gray-500" />
                            <h3 className="font-medium text-gray-700">{element.label}</h3>
                          </div>
                          <Badge variant="outline" className="bg-gray-100 text-xs font-normal">
                            {element.provider || "Unknown Provider"}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="divide-y divide-gray-100">
                        {(issues as any[]).map(issue => (
                          <div key={issue.id} className="p-3">
                            <div className="flex items-start gap-3 mb-2">
                              <div className={cn(
                                "p-1.5 rounded-md",
                                issue.type === "performance" ? "bg-red-100" : 
                                issue.type === "cost" ? "bg-amber-100" : "bg-blue-100"
                              )}>
                                {issue.icon}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-800">{issue.title}</h4>
                                <p className="text-sm text-gray-600 mt-1">{issue.description}</p>
                                
                                <div className="mt-3">
                                  <h5 className="text-xs font-medium text-gray-500 mb-1">RECOMMENDATIONS</h5>
                                  <ul className="text-sm space-y-1.5">
                                    {issue.recommendations.map((rec: string, idx: number) => (
                                      <li key={idx} className="flex items-start gap-2">
                                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                                        <span className="text-gray-700">{rec}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                
                                <div className="mt-3 flex justify-end">
                                  <Button 
                                    onClick={() => handleApplyRecommendation(elementId, issue.type)}
                                    size="sm" variant="default"
                                  >
                                    Apply Recommendations
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  );
                })}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="summary" className="h-[500px]">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium text-gray-800 mb-2">Architecture Summary</h3>
              <p className="text-sm text-gray-600">Overview of your cloud architecture and key metrics</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 p-4">
              <Card className="p-4 border border-gray-200">
                <h4 className="text-sm font-medium text-gray-500 mb-2">ARCHITECTURE STATISTICS</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Total Resources</span>
                    <span className="font-medium">{canvasElements.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">AWS Resources</span>
                    <span className="font-medium">{canvasElements.filter(el => el.provider === "AWS").length || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Azure Resources</span>
                    <span className="font-medium">{canvasElements.filter(el => el.provider === "Azure").length || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">GCP Resources</span>
                    <span className="font-medium">{canvasElements.filter(el => el.provider === "GCP").length || 0}</span>
                  </div>
                </div>
              </Card>
              
              <Card className="p-4 border border-gray-200">
                <h4 className="text-sm font-medium text-gray-500 mb-2">ESTIMATED COSTS</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Monthly Cost</span>
                    <span className="font-medium">$320/month</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Optimized Cost</span>
                    <span className="font-medium text-green-600">$210/month</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Potential Savings</span>
                    <span className="font-medium text-green-600">$110/month (34%)</span>
                  </div>
                </div>
              </Card>
              
              <Card className="p-4 border border-gray-200 col-span-2">
                <h4 className="text-sm font-medium text-gray-500 mb-3">SECURITY & COMPLIANCE</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Info className="h-4 w-4 text-blue-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Enable CloudTrail Logging</p>
                      <p className="text-xs text-gray-600">For comprehensive audit trails and security monitoring</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">S3 Bucket Public Access</p>
                      <p className="text-xs text-gray-600">Check S3 bucket permissions to prevent unauthorized access</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Regular Backup Implementation</p>
                      <p className="text-xs text-gray-600">Configure automated backups for critical data</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between">
            <Button variant="outline" onClick={onClose}>Close</Button>
            <Button>Generate Report</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AIAnalysisPanel;
