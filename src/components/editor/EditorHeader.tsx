
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  Save, 
  Share, 
  HelpCircle,
  Settings,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
    <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between shadow-sm z-10">
      <div className="flex items-center">
        <Link to="/dashboard" className="text-gray-600 hover:text-gray-900 mr-6 flex items-center">
          <ChevronLeft className="h-5 w-5 mr-1" />
          <span className="font-medium">Dashboard</span>
        </Link>
        
        <div className="flex items-center gap-3">
          {isEditing ? (
            <Input
              value={diagramName}
              onChange={handleNameChange}
              onBlur={() => setIsEditing(false)}
              onKeyDown={handleKeyDown}
              autoFocus
              className="border-0 shadow-none focus-visible:ring-1 focus-visible:ring-blue-500 text-lg font-medium px-2 max-w-[300px]"
            />
          ) : (
            <h1 
              className="text-lg font-medium cursor-pointer hover:text-blue-600 transition-colors px-2"
              onClick={() => setIsEditing(true)}
            >
              {diagramName}
            </h1>
          )}
          <Badge variant="outline" className="ml-2 bg-blue-50 text-blue-600 hover:bg-blue-100 border-none">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse mr-2"></span>
            Autosaving
          </Badge>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onSave}
          className="text-gray-600 hover:text-gray-900"
        >
          <Save className="h-4 w-4 mr-2" />
          Save
        </Button>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={onExport}
          className="text-gray-600 hover:text-gray-900"
        >
          <Share className="h-4 w-4 mr-2" />
          Share
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-gray-600 hover:text-gray-900"
            >
              <Settings className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Project Settings</DropdownMenuItem>
            <DropdownMenuItem>User Preferences</DropdownMenuItem>
            <DropdownMenuItem>View Documentation</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <Button 
          variant="ghost" 
          size="icon"
          className="text-gray-600 hover:text-gray-900"
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default EditorHeader;
