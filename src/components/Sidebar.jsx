import React from 'react';
import {
  Home,
  BarChart3,
  Search,
  GitFork,
  Layers,
  BookOpen,
  Code2,
  Info,
  ChevronRight,
} from 'lucide-react';
import { SidebarIllustration } from './SidebarIllustration.jsx';

const NAV_ITEMS = Object.freeze([
  {
    id: 'home',
    label: 'Home',
    subtitle: null,
    icon: Home,
    available: true,
  },
  {
    id: 'sorting',
    label: 'Sorting Lab',
    subtitle: 'Visualize sorting algorithms',
    icon: BarChart3,
    available: true,
  },
  {
    id: 'search',
    label: 'Search Lab',
    subtitle: 'Binary, Linear & more',
    icon: Search,
    available: false,
  },
  {
    id: 'pathfinding',
    label: 'Pathfinding Lab',
    subtitle: 'BFS, DFS, Dijkstra & more',
    icon: GitFork,
    available: false,
  },
  {
    id: 'datastructures',
    label: 'Data Structures',
    subtitle: 'Arrays, Stacks, Queues, Trees',
    icon: Layers,
    available: false,
  },
  {
    id: 'learn',
    label: 'Learn',
    subtitle: 'Concepts, complexity & notes',
    icon: BookOpen,
    available: true,
  },
  {
    id: 'practice',
    label: 'Practice',
    subtitle: 'Challenges & exercises',
    icon: Code2,
    available: false,
  },
  {
    id: 'about',
    label: 'About',
    subtitle: 'Project info & roadmap',
    icon: Info,
    available: true,
  },
]);

export function Sidebar({ activeView, onSelectView, mobileOpen, onCloseMobile }) {
  const handleNavClick = (item) => {
    if (!item.available) return;
    onSelectView(item.id);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        id="algomotion-sidebar"
        className={`app-sidebar ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Primary navigation"
      >
        <nav className="sidebar-nav">
          <ul className="sidebar-nav-list">
            {NAV_ITEMS.map((item) => {
              const IconComponent = item.icon;
              const isActive = item.available && activeView === item.id;

              return (
                <li key={item.id} className="sidebar-nav-item">
                  <button
                    type="button"
                    disabled={!item.available}
                    aria-disabled={!item.available}
                    aria-current={isActive ? 'page' : undefined}
                    className={`sidebar-nav-btn ${isActive ? 'is-active' : ''} ${
                      !item.available ? 'is-coming-soon' : ''
                    }`}
                    onClick={() => handleNavClick(item)}
                    data-testid={`nav-${item.id}`}
                    title={
                      item.available
                        ? item.label
                        : `${item.label} — Coming Soon in future release`
                    }
                  >
                    <span className="nav-icon-box" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                    <span className="nav-text-wrap">
                      <span className="nav-title-row">
                        <span className="nav-label">{item.label}</span>
                        {!item.available && (
                          <span className="coming-soon-badge">Coming Soon</span>
                        )}
                      </span>
                      {item.subtitle && (
                        <span className="nav-subtitle">{item.subtitle}</span>
                      )}
                    </span>
                    {isActive && (
                      <ChevronRight
                        size={16}
                        className="nav-active-chevron"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <SidebarIllustration />
      </aside>
    </>
  );
}
