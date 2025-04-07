
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { PlusCircle, Trash2 } from "lucide-react";

const Dashboard = () => {
  // This is a placeholder with mock data
  const mockProjects = [
    { id: 1, title: "AWS Web Application", lastEdited: "2 hours ago", cloudProvider: "AWS" },
    { id: 2, title: "Microservices Architecture", lastEdited: "Yesterday", cloudProvider: "Azure" },
    { id: 3, title: "Data Pipeline Infrastructure", lastEdited: "3 days ago", cloudProvider: "GCP" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Architecture Diagrams</h1>
          <Button asChild>
            <Link to="/editor/new"><PlusCircle className="mr-2 h-4 w-4" /> New Diagram</Link>
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {mockProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="h-40 bg-gray-100 flex items-center justify-center">
                <div className="text-gray-400">Preview</div>
              </div>
              <div className="p-4">
                <h3 className="font-medium">{project.title}</h3>
                <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
                  <span>Last edited: {project.lastEdited}</span>
                  <span>{project.cloudProvider}</span>
                </div>
                <div className="flex justify-between mt-4">
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/editor/${project.id}`}>Edit</Link>
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Recycle Bin Link */}
        <div className="mt-12 text-center">
          <Link to="/recycle-bin" className="text-gray-500 hover:text-gray-700 flex items-center justify-center">
            <Trash2 className="h-4 w-4 mr-2" />
            Recycle Bin
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
