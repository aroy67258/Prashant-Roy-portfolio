import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';
import { 
  LayoutDashboard,
  Home,
  FolderKanban, 
  Briefcase,
  Cpu,
  FileText,
  Download,
  Mail,
  Image,
  Globe,
  Palette,
  Settings,
  Users,
  ExternalLink,
  Compass,
  BookOpen,
  Phone,
  LogOut
} from 'lucide-react';

export const AdminSidebar = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const adminLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Home Content', path: '/admin/home-content', icon: Home },
    { name: 'About Page', path: '/admin/about', icon: BookOpen },
    { name: 'Contact Page', path: '/admin/contact', icon: Phone },
    { name: 'Projects CRUD', path: '/admin/projects', icon: FolderKanban },
    { name: 'Experience CRUD', path: '/admin/experience', icon: Briefcase },
    { name: 'Skills CRUD', path: '/admin/skills', icon: Cpu },
    { name: 'Portfolio PDF', path: '/admin/portfolio-pdf', icon: FileText },
    { name: 'Resume PDF', path: '/admin/resume', icon: Download },
    { name: 'Inquiries Inbox', path: '/admin/inquiries', icon: Mail },
    { name: 'Media Library', path: '/admin/media', icon: Image },
    { name: 'SEO Settings', path: '/admin/seo', icon: Globe },
    { name: 'Theme Settings', path: '/admin/theme', icon: Palette },
    { name: 'Website Settings', path: '/admin/settings', icon: Settings },
    { name: 'User Management', path: '/admin/users', icon: Users }
  ];

  const handleSignOut = async () => {
    localStorage.removeItem('admin_authenticated');
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    addToast('Admin signed out successfully.', 'info');
    navigate('/admin/login');
  };

  return (
    <aside className="w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col h-screen sticky top-0 shrink-0">
      {/* CMS Brand */}
      <div className="h-20 px-6 flex items-center gap-3 border-b border-neutral-800 shrink-0">
        <div className="w-8 h-8 rounded bg-amber-500 flex items-center justify-center text-neutral-950 font-bold">
          <Compass className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-heading font-bold text-sm text-neutral-100">PR ARCH CMS</h2>
          <span className="text-[10px] font-mono text-amber-400 uppercase">Control Panel</span>
        </div>
      </div>

      {/* Admin Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {adminLinks.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Back to Public Website & Sign Out Links */}
      <div className="p-3 border-t border-neutral-800 shrink-0 space-y-1">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono text-neutral-400 hover:text-amber-400 hover:bg-neutral-800 transition-colors"
        >
          <span>Live Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <button
          onClick={handleSignOut}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
        >
          <span>Sign Out Session</span>
          <LogOut className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
