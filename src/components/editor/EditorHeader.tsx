
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  Save, 
  Share, 
  HelpCircle,
  Settings,
  ChevronDown,
  Users,
  Star,
  History,
  Copy,
  Download,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

interface EditorHeaderProps {
  diagramName: string;
  onNameChange: (name: string) => void;
  onSave: () => void;
  onExport: () => void;
}

const EditorHeader = ({
  diagramName,
  onNameChange,
  onSave,
  onExport
}: EditorHeaderProps) => {
  const [isEditing, setIsEditing] = useState(false);
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onNameChange(e.target.value);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
    }
  };
  
  return (
    <div className="bg-white border-b border-gray-200 py-2 px-4 flex items-center justify-between shadow-sm z-10">
      <div className="flex items-center gap-4">
        <Link to="/dashboard" className="text-gray-600 hover:text-gray-900 mr-2 flex items-center gap-1 p-1.5 rounded-md hover:bg-gray-100 transition-colors">
          <ChevronLeft className="h-5 w-5" />
          <span className="font-medium hidden sm:inline">Dashboard</span>
        </Link>
        
        <div className="flex items-center gap-3">
          {isEditing ? (
            <Input
              value={diagramName}
              onChange={handleNameChange}
              onBlur={() => setIsEditing(false)}
              onKeyDown={handleKeyDown}
              autoFocus
              className="border-0 shadow-none focus-visible:ring-1 focus-visible:ring-blue-500 text-lg font-medium px-2 max-w-[250px] bg-gray-50"
            />
          ) : (
            <h1 
              className="text-lg font-medium cursor-pointer hover:text-blue-600 transition-colors px-2 flex items-center"
              onClick={() => setIsEditing(true)}
            >
              {diagramName}
              <Button variant="ghost" size="icon" className="h-6 w-6 ml-1 text-gray-400 hover:text-gray-600">
                <FileText className="h-3.5 w-3.5" />
              </Button>
            </h1>
          )}
          <Badge variant="outline" className="ml-1 bg-blue-50 text-blue-600 hover:bg-blue-100 border-none">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse mr-2"></span>
            Autosaving
          </Badge>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="hidden md:flex -space-x-2 mr-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Avatar className="h-7 w-7 border-2 border-white">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback className="bg-blue-500 text-white text-xs">JD</AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent>You</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Avatar className="h-7 w-7 border-2 border-white">
                <AvatarFallback className="bg-green-500 text-white text-xs">AB</AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent>Alex Brown</TooltipContent>
          </Tooltip>
          <Button variant="outline" size="icon" className="h-7 w-7 rounded-full bg-white">
            <Plus className="h-3.5 w-3.5 text-gray-600" />
          </Button>
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          className="text-gray-600 hover:text-gray-900 gap-2"
        >
          <Star className="h-4 w-4" />
          <span className="hidden sm:inline">Favorite</span>
        </Button>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={onSave}
          className="text-gray-600 hover:text-gray-900 gap-2"
        >
          <History className="h-4 w-4" />
          <span className="hidden sm:inline">History</span>
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="outline" 
              size="sm"
              className="text-gray-600 hover:text-gray-900 gap-2"
            >
              <Share className="h-4 w-4" />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-3 py-2 text-sm font-medium text-gray-700">Share this diagram</div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2">
              <Users className="h-4 w-4" /> Invite collaborators
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2">
              <Copy className="h-4 w-4" /> Copy link
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2" onClick={onExport}>
              <Download className="h-4 w-4" /> Export as PNG
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <div className="hidden sm:block h-6 w-px bg-gray-200 mx-1"></div>
        
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-gray-600 hover:text-gray-900 h-8 w-8"
            >
              <HelpCircle className="h-5 w-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Help</TooltipContent>
        </Tooltip>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-gray-600 hover:text-gray-900 h-8 w-8"
            >
              <Settings className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>File Settings</DropdownMenuItem>
            <DropdownMenuItem>Editor Preferences</DropdownMenuItem>
            <DropdownMenuItem>View Documentation</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

// Small Plus icon component for the invite button
const Plus = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

export default EditorHeader;
