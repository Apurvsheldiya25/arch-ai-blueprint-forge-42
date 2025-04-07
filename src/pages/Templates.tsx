
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Templates = () => {
  // Mock data for templates
  const templates = [
    {
      id: 1,
      title: "Web Application (AWS)",
      description: "Three-tier web application architecture with auto-scaling",
      category: "AWS",
      complexity: "Medium",
    },
    {
      id: 2,
      title: "Microservices Platform (Azure)",
      description: "Containerized microservices with API gateway and service mesh",
      category: "Azure",
      complexity: "Advanced",
    },
    {
      id: 3,
      title: "Data Lake (GCP)",
      description: "Big data processing pipeline with real-time analytics",
      category: "GCP",
      complexity: "Advanced",
    },
    {
      id: 4,
      title: "Serverless API (AWS)",
      description: "API built with Lambda, API Gateway, and DynamoDB",
      category: "AWS",
      complexity: "Basic",
    },
    {
      id: 5,
      title: "E-commerce Platform (Multi-cloud)",
      description: "Scalable e-commerce solution with multi-region failover",
      category: "Multi-cloud",
      complexity: "Advanced",
    },
    {
      id: 6,
      title: "IoT Processing Pipeline (Azure)",
      description: "Process and analyze data from IoT devices in real-time",
      category: "Azure",
      complexity: "Medium",
    },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Architecture Templates</h1>
          <p className="text-gray-600">Start with pre-built templates to accelerate your design process</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-3 py-2 border rounded-md bg-white">
            <option>All Providers</option>
            <option>AWS</option>
            <option>Azure</option>
            <option>GCP</option>
            <option>Multi-cloud</option>
          </select>
          <select className="px-3 py-2 border rounded-md bg-white">
            <option>All Complexity</option>
            <option>Basic</option>
            <option>Medium</option>
            <option>Advanced</option>
          </select>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {templates.map((template) => (
          <div 
            key={template.id} 
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-40 bg-gray-100 relative flex items-center justify-center">
              <div className="text-xl text-gray-400 font-semibold">{template.category}</div>
              <div className="absolute top-2 right-2">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">{template.complexity}</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-medium text-lg">{template.title}</h3>
              <p className="text-gray-600 mt-2 mb-4">{template.description}</p>
              <div className="flex justify-between items-center">
                <Button asChild>
                  <Link to={`/editor/template/${template.id}`}>
                    Use Template
                  </Link>
                </Button>
                <Button variant="outline">Preview</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Templates;
