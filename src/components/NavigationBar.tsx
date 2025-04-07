
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { AlignJustify, X } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const NavigationBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();
  // Simple auth state - in a real app, this would come from authentication context
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleAuthenticatedLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    if (isAuthenticated) {
      navigate(path);
    } else {
      toast({
        title: "Authentication required",
        description: "Please log in to access this feature",
        variant: "destructive",
      });
      navigate("/login");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link to="/" className="flex items-center space-x-2 mr-4">
          <span className="text-2xl font-bold">Arch<span className="text-blue-600">AI</span></span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 items-center justify-between">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <a 
                  href="/dashboard" 
                  onClick={(e) => handleAuthenticatedLink(e, "/dashboard")}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    isActive("/dashboard") && "bg-accent text-accent-foreground",
                    "cursor-pointer"
                  )}
                >
                  Dashboard
                </a>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <a 
                  href="/editor" 
                  onClick={(e) => handleAuthenticatedLink(e, "/editor")}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    isActive("/editor") && "bg-accent text-accent-foreground",
                    "cursor-pointer"
                  )}
                >
                  Editor
                </a>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem href="/docs" title="Documentation">
                      Learn how to use ArchAI effectively
                    </ListItem>
                    <ListItem href="/templates" title="Templates">
                      Pre-built cloud architecture templates
                    </ListItem>
                    <ListItem href="/blog" title="Blog">
                      Tips, tricks and best practices
                    </ListItem>
                    <ListItem href="/pricing" title="Pricing">
                      Our subscription plans
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
                Log Out
              </Button>
            ) : (
              <>
                <Button variant="outline" asChild>
                  <Link to="/login">Log In</Link>
                </Button>
                <Button asChild>
                  <Link to="/signup">Sign Up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
        
        {/* Mobile Navigation Toggle */}
        <div className="flex md:hidden flex-1 justify-end">
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <AlignJustify className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden container py-4 space-y-4">
          <nav className="flex flex-col space-y-2">
            <a 
              href="/dashboard" 
              onClick={(e) => {
                handleAuthenticatedLink(e, "/dashboard");
                setIsMenuOpen(false);
              }}
              className={cn(
                "px-4 py-2 rounded-md hover:bg-accent", 
                isActive("/dashboard") && "bg-accent text-accent-foreground",
                "cursor-pointer"
              )}
            >
              Dashboard
            </a>
            <a 
              href="/editor" 
              onClick={(e) => {
                handleAuthenticatedLink(e, "/editor");
                setIsMenuOpen(false);
              }}
              className={cn(
                "px-4 py-2 rounded-md hover:bg-accent", 
                isActive("/editor") && "bg-accent text-accent-foreground",
                "cursor-pointer"
              )}
            >
              Editor
            </a>
            <Link 
              to="/docs" 
              className="px-4 py-2 rounded-md hover:bg-accent"
              onClick={() => setIsMenuOpen(false)}
            >
              Documentation
            </Link>
            <Link 
              to="/templates" 
              className="px-4 py-2 rounded-md hover:bg-accent"
              onClick={() => setIsMenuOpen(false)}
            >
              Templates
            </Link>
            <div className="pt-4 flex flex-col space-y-2">
              {isAuthenticated ? (
                <Button variant="outline" onClick={() => {
                  setIsAuthenticated(false);
                  setIsMenuOpen(false);
                }}>
                  Log Out
                </Button>
              ) : (
                <>
                  <Button variant="outline" asChild>
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>Log In</Link>
                  </Button>
                  <Button asChild>
                    <Link to="/signup" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

// Helper component for dropdown items
const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { title: string }
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default NavigationBar;
