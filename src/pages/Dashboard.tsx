
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  PlusCircle, Trash2, Search, Filter, Clock, MoreHorizontal, 
  Cloud, Star, Grid, ArrowUpDown, Calendar, Edit, Users,
  FolderOpen, Bookmark, ChevronDown, Settings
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const Dashboard = () => {
  // This is a placeholder with enhanced mock data
  const mockProjects = [
    { 
      id: 1, 
      title: "AWS Web Application", 
      lastEdited: "2 hours ago", 
      cloudProvider: "AWS",
      thumbnail: "/placeholder.svg",
      favorite: true,
      collaborators: 3
    },
    { 
      id: 2, 
      title: "Microservices Architecture", 
      lastEdited: "Yesterday", 
      cloudProvider: "Azure",
      thumbnail: "/placeholder.svg",
      favorite: false,
      collaborators: 5
    },
    { 
      id: 3, 
      title: "Data Pipeline Infrastructure", 
      lastEdited: "3 days ago", 
      cloudProvider: "GCP",
      thumbnail: "/placeholder.svg",
      favorite: true,
      collaborators: 2
    },
    { 
      id: 4, 
      title: "Multi-Cloud Deployment", 
      lastEdited: "1 week ago", 
      cloudProvider: "Multi-Cloud",
      thumbnail: "/placeholder.svg",
      favorite: false,
      collaborators: 4
    },
    { 
      id: 5, 
      title: "Serverless Event Processing", 
      lastEdited: "2 weeks ago", 
      cloudProvider: "AWS",
      thumbnail: "/placeholder.svg",
      favorite: false,
      collaborators: 1
    },
    { 
      id: 6, 
      title: "Container Orchestration", 
      lastEdited: "3 weeks ago", 
      cloudProvider: "Azure",
      thumbnail: "/placeholder.svg",
      favorite: false,
      collaborators: 3
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation - Similar to Whimsical's clean navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="font-bold text-xl text-blue-600">Arch AI</div>
            <nav className="hidden md:flex space-x-1">
              <Button variant="ghost" className="text-gray-600">
                <FolderOpen className="h-4 w-4 mr-2" />
                Files
              </Button>
              <Button variant="ghost" className="text-gray-600">
                <Bookmark className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button variant="ghost" className="text-gray-600">
                <Users className="h-4 w-4 mr-2" />
                Team
              </Button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="text-gray-600">
              <Settings className="h-5 w-5" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold">My Cloud Architectures</h1>
            <p className="text-gray-500 mt-1">Create and manage cloud infrastructure diagrams</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Grid className="h-4 w-4" />
              <span>Templates</span>
            </Button>
            <Button asChild className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
              <Link to="/editor/new">
                <PlusCircle className="h-4 w-4" /> 
                <span>New Diagram</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Search and Filter Bar - Clean, minimal like Whimsical */}
        <div className="mb-6 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Search diagrams..." className="pl-10 bg-white" />
          </div>
          <div className="flex gap-2 self-end">
            <Button variant="outline" size="sm" className="flex-shrink-0 gap-2">
              <Filter className="h-4 w-4" /> Filter
            </Button>
            <Button variant="outline" size="sm" className="flex-shrink-0 gap-2">
              <ArrowUpDown className="h-4 w-4" /> Sort
              <ChevronDown className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </div>

        {/* Tabs - Similar to Miro's clean tab design */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="bg-white border border-gray-200">
            <TabsTrigger value="all" className="data-[state=active]:bg-gray-100">All Diagrams</TabsTrigger>
            <TabsTrigger value="favorites" className="data-[state=active]:bg-gray-100">Favorites</TabsTrigger>
            <TabsTrigger value="recent" className="data-[state=active]:bg-gray-100">Recent</TabsTrigger>
            <TabsTrigger value="shared" className="data-[state=active]:bg-gray-100">Shared with Me</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all">
            {/* Grid Layout for Projects - Inspired by Miro's card grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {/* New Diagram Card - Clean, minimal design */}
              <div className="bg-white rounded-xl shadow-sm border border-dashed border-gray-300 overflow-hidden flex flex-col items-center justify-center h-64 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer group">
                <Link 
                  to="/editor/new" 
                  className="flex flex-col items-center justify-center w-full h-full p-6 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <PlusCircle className="h-7 w-7 text-blue-600" />
                  </div>
                  <h3 className="font-medium mb-2 text-gray-800">Create New Diagram</h3>
                  <p className="text-sm text-gray-500">Start from scratch or use templates</p>
                </Link>
              </div>
              
              {/* Project Cards - Inspired by Whimsical's clean card design */}
              {mockProjects.map((project) => (
                <div 
                  key={project.id} 
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all group"
                >
                  <div className="h-36 bg-gradient-to-br from-gray-50 to-gray-100 relative">
                    <div className="absolute top-3 right-3 flex space-x-2">
                      <Badge variant={getProviderVariant(project.cloudProvider)} className="font-normal text-xs">
                        {getProviderIcon(project.cloudProvider)}
                        {project.cloudProvider}
                      </Badge>
                    </div>
                    {project.favorite && (
                      <div className="absolute top-3 left-3">
                        <Badge variant="outline" className="bg-white/80 backdrop-blur-sm">
                          <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" /> Favorite
                        </Badge>
                      </div>
                    )}
                    <div className="flex items-center justify-center h-full text-gray-400">
                      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-30">
                        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
                        <path d="M13 5v14"></path>
                        <path d="M7 7h3"></path>
                        <path d="M7 11h3"></path>
                        <path d="M7 15h3"></path>
                        <path d="M17 7h.01"></path>
                        <path d="M17 11h.01"></path>
                        <path d="M17 15h.01"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900">{project.title}</h3>
                    <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                      <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {project.lastEdited}</span>
                      <span className="flex items-center"><Calendar className="h-3 w-3 mr-1" /> Apr 4, 2025</span>
                    </div>
                    <Separator className="my-3" />
                    <div className="flex justify-between items-center">
                      <div className="flex -space-x-2">
                        {Array.from({ length: project.collaborators }).map((_, idx) => (
                          <Avatar key={idx} className="h-6 w-6 border-2 border-white">
                            <AvatarFallback className="bg-blue-500 text-[10px] text-white">
                              {String.fromCharCode(65 + idx)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button asChild variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-gray-100">
                          <Link to={`/editor/${project.id}`}>
                            <Edit className="h-4 w-4" />
                          </Link>
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-gray-100">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem className="gap-2">
                              {project.favorite ? 
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> : 
                                <Star className="h-4 w-4" />
                              }
                              {project.favorite ? 'Remove from favorites' : 'Add to favorites'}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Users className="h-4 w-4" /> Share
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <PlusCircle className="h-4 w-4" /> Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Edit className="h-4 w-4" /> Rename
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-500 gap-2">
                              <Trash2 className="h-4 w-4" /> Move to Trash
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
        
        {/* Recycle Bin Link - Subtle, clean footer element */}
        <div className="mt-12 text-center pb-8">
          <Link to="/recycle-bin" className="text-gray-400 hover:text-gray-600 inline-flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">
            <Trash2 className="h-4 w-4" />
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
      return <Grid className="h-3 w-3 mr-1" />;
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
