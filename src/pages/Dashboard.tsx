
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  PlusCircle, Trash2, Search, Filter, Clock, MoreHorizontal, 
  Cloud, CloudOff, ArrowUpDown, Calendar, Edit
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  // This is a placeholder with enhanced mock data
  const mockProjects = [
    { 
      id: 1, 
      title: "AWS Web Application", 
      lastEdited: "2 hours ago", 
      cloudProvider: "AWS",
      thumbnail: "/placeholder.svg",
      favorite: true
    },
    { 
      id: 2, 
      title: "Microservices Architecture", 
      lastEdited: "Yesterday", 
      cloudProvider: "Azure",
      thumbnail: "/placeholder.svg",
      favorite: false
    },
    { 
      id: 3, 
      title: "Data Pipeline Infrastructure", 
      lastEdited: "3 days ago", 
      cloudProvider: "GCP",
      thumbnail: "/placeholder.svg",
      favorite: true
    },
    { 
      id: 4, 
      title: "Multi-Cloud Deployment", 
      lastEdited: "1 week ago", 
      cloudProvider: "Multi-Cloud",
      thumbnail: "/placeholder.svg",
      favorite: false
    },
    { 
      id: 5, 
      title: "Serverless Event Processing", 
      lastEdited: "2 weeks ago", 
      cloudProvider: "AWS",
      thumbnail: "/placeholder.svg",
      favorite: false
    },
    { 
      id: 6, 
      title: "Container Orchestration", 
      lastEdited: "3 weeks ago", 
      cloudProvider: "Azure",
      thumbnail: "/placeholder.svg",
      favorite: false
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold">My Architecture Diagrams</h1>
            <p className="text-gray-500 mt-1">Manage and organize your cloud infrastructure diagrams</p>
          </div>
          <Button asChild>
            <Link to="/editor/new" className="whitespace-nowrap">
              <PlusCircle className="mr-2 h-4 w-4" /> New Diagram
            </Link>
          </Button>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Search diagrams..." className="pl-10" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-shrink-0">
                <Filter className="mr-2 h-4 w-4" /> Filter
              </Button>
              <Button variant="outline" size="sm" className="flex-shrink-0">
                <ArrowUpDown className="mr-2 h-4 w-4" /> Sort
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList>
            <TabsTrigger value="all">All Diagrams</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="shared">Shared with Me</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* New Diagram Card */}
          <div className="bg-white rounded-lg shadow-sm border border-dashed border-gray-300 overflow-hidden flex flex-col items-center justify-center h-64 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
            <Link 
              to="/editor/new" 
              className="flex flex-col items-center justify-center w-full h-full p-6 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <PlusCircle className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-medium mb-2">Create New Diagram</h3>
              <p className="text-sm text-gray-500">Start from scratch or use our templates</p>
            </Link>
          </div>
          
          {/* Project Cards */}
          {mockProjects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="h-40 bg-gray-100 relative">
                <div className="absolute top-2 right-2">
                  <Badge variant={getProviderVariant(project.cloudProvider)} className="font-normal">
                    {getProviderIcon(project.cloudProvider)}
                    {project.cloudProvider}
                  </Badge>
                </div>
                {project.favorite && (
                  <div className="absolute top-2 left-2">
                    <Badge variant="outline" className="bg-white">★ Favorite</Badge>
                  </div>
                )}
                <div className="flex items-center justify-center h-full">
                  <div className="text-gray-400">Preview</div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-lg">{project.title}</h3>
                <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
                  <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {project.lastEdited}</span>
                  <span className="flex items-center"><Calendar className="h-3 w-3 mr-1" /> Apr 4, 2025</span>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/editor/${project.id}`}>
                      <Edit className="h-4 w-4 mr-1" /> Edit
                    </Link>
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>{project.favorite ? 'Remove from favorites' : 'Add to favorites'}</DropdownMenuItem>
                      <DropdownMenuItem>Share</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem>Rename</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-500">
                        <Trash2 className="h-4 w-4 mr-2" /> Move to Trash
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Recycle Bin Link */}
        <div className="mt-8 text-center">
          <Link to="/recycle-bin" className="text-gray-500 hover:text-gray-700 flex items-center justify-center">
            <Trash2 className="h-4 w-4 mr-2" />
            Recycle Bin
          </Link>
        </div>
      </main>
    </div>
  );
};

// Helper functions for provider icons and badge variants
const getProviderIcon = (provider: string) => {
  switch(provider) {
    case "AWS": 
    case "Azure":
    case "GCP":
      return <Cloud className="h-3 w-3 mr-1" />;
    case "Multi-Cloud":
      return <CloudOff className="h-3 w-3 mr-1" />;
    default:
      return <Cloud className="h-3 w-3 mr-1" />;
  }
};

const getProviderVariant = (provider: string) => {
  switch(provider) {
    case "AWS": return "secondary";
    case "Azure": return "default";
    case "GCP": return "outline";
    case "Multi-Cloud": return "destructive";
    default: return "default";
  }
};

export default Dashboard;
