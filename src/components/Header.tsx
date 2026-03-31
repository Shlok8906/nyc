import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Building2, User, LogOut, LayoutDashboard, Heart, Search, Menu, X, Mail, Home, ChevronRight } from 'lucide-react';

export function Header() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => { await signOut(); navigate('/login'); };
  const getInitials = (email: string) => email.slice(0, 2).toUpperCase();

  const navLinks = [
    { to: '/properties', label: 'Find Properties', icon: Search },
    { to: '/contact', label: 'Contact', icon: Mail },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border/60 shadow-[0_1px_0_0_hsl(220,15%,88%)]">
      {/* Top accent bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[hsl(220,85%,20%)] via-[hsl(4,90%,48%)] to-[hsl(38,100%,50%)]" />

      <div className="container">
        <div className="flex h-16 items-center justify-between gap-6">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-9 h-9 rounded bg-[hsl(220,85%,20%)] flex items-center justify-center shadow-md group-hover:bg-[hsl(220,85%,15%)] transition-colors">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="text-[17px] font-bold tracking-tight text-[hsl(220,25%,8%)]">NexRealty</span>
              <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[hsl(4,90%,48%)]">New York City</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-semibold transition-all duration-150
                  ${isActive(to)
                    ? 'bg-[hsl(220,85%,20%)] text-white'
                    : 'text-[hsl(220,20%,35%)] hover:bg-[hsl(220,15%,93%)] hover:text-[hsl(220,25%,8%)]'
                  }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </Link>
            ))}
            {role === 'admin' && (
              <Link
                to="/admin"
                className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-semibold transition-all duration-150
                  ${isActive('/admin')
                    ? 'bg-[hsl(38,100%,50%)] text-[hsl(220,25%,8%)]'
                    : 'text-[hsl(38,100%,40%)] hover:bg-[hsl(38,100%,96%)]'
                  }`}
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                Admin
              </Link>
            )}
          </nav>

          {/* Right: CTA + User */}
          <div className="flex items-center gap-2">
            <Link
              to="/properties"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded text-sm font-bold bg-[hsl(4,90%,48%)] text-white hover:bg-[hsl(4,90%,42%)] transition-colors shadow-sm"
            >
              List Property
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-9 w-9 rounded-full p-0 border-2 border-[hsl(220,85%,20%)/20] hover:border-[hsl(220,85%,20%)/40] transition-colors">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-[hsl(220,85%,20%)] text-white font-bold text-xs">
                        {getInitials(user.email || 'U')}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-52 border-border shadow-elevated" align="end">
                  <DropdownMenuLabel className="px-3 py-2.5">
                    <p className="text-xs font-bold text-foreground truncate">{user.email}</p>
                    <p className="text-[10px] text-[hsl(4,90%,48%)] font-semibold uppercase tracking-wide mt-0.5">{role || 'Customer'}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer text-sm"><User className="mr-2 h-4 w-4" />Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/my-enquiries" className="cursor-pointer text-sm"><Heart className="mr-2 h-4 w-4" />My Enquiries</Link>
                  </DropdownMenuItem>
                  {role === 'admin' && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="cursor-pointer text-sm"><LayoutDashboard className="mr-2 h-4 w-4" />Dashboard</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive cursor-pointer text-sm">
                    <LogOut className="mr-2 h-4 w-4" />Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors px-3 py-2">Sign In</Link>
                <Link to="/signup" className="text-sm font-bold px-4 py-2 rounded bg-[hsl(220,85%,20%)] text-white hover:bg-[hsl(220,85%,15%)] transition-colors">Get Started</Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-border py-3 space-y-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors">
                <Icon className="h-4 w-4" />{label}
              </Link>
            ))}
            {!user && (
              <div className="flex gap-2 px-4 pt-2">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex-1 text-center text-sm font-semibold border border-border rounded py-2 hover:bg-muted transition-colors">Sign In</Link>
                <Link to="/signup" onClick={() => setMobileMenuOpen(false)} className="flex-1 text-center text-sm font-bold bg-[hsl(220,85%,20%)] text-white rounded py-2 hover:bg-[hsl(220,85%,15%)] transition-colors">Get Started</Link>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
