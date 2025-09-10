import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, Inbox, Calendar, Zap, Puzzle, FileText, Grid3X3, Trello, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRefs = useRef({});

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (activeDropdown && dropdownRefs.current[activeDropdown] && 
          !dropdownRefs.current[activeDropdown].contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeDropdown]);

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const featuresDropdownContent = {
    title: "Explore the features that help your team succeed",
    items: [
      {
        icon: Inbox,
        title: "Inbox",
        description: "Capture every vital detail from emails, Slack, and more directly into your Trello Inbox.",
        color: "#0052cc"
      },
      {
        icon: Calendar,
        title: "Planner",
        description: "Sync your calendar and allocate focused time slots to boost productivity.",
        color: "#6554c0"
      },
      {
        icon: Zap,
        title: "Automation",
        description: "Automate tasks and workflows with Butler automation.",
        color: "#ff5630"
      },
      {
        icon: Puzzle,
        title: "Power-Ups",
        description: "Power up your teams by linking their favorite tools with Trello plugins.",
        color: "#00875a"
      },
      {
        icon: FileText,
        title: "Templates",
        description: "Give your team a blueprint for success with easy-to-use templates from industry leaders and the Trello community.",
        color: "#ff8b00"
      },
      {
        icon: Grid3X3,
        title: "Integrations",
        description: "Find the apps your team is already using or discover new ways to get work done in Trello.",
        color: "#6554c0"
      }
    ]
  };

  const solutionsDropdownContent = {
    title: "Solutions for every team",
    items: [
      {
        icon: Trello,
        title: "Marketing Teams",
        description: "Manage campaigns, content calendars, and creative workflows.",
        color: "#ff5630"
      },
      {
        icon: Trello,
        title: "Software Development",
        description: "Track sprints, manage releases, and coordinate development work.",
        color: "#0052cc"
      },
      {
        icon: Trello,
        title: "HR Teams",
        description: "Streamline hiring, onboarding, and employee management processes.",
        color: "#00875a"
      },
      {
        icon: Trello,
        title: "Design Teams",
        description: "Organize design projects, feedback, and creative collaboration.",
        color: "#6554c0"
      }
    ]
  };

  const plansDropdownContent = {
    title: "Choose the right plan for your team",
    items: [
      {
        icon: Trello,
        title: "Free",
        description: "Perfect for personal use and small teams getting started.",
        color: "#00875a"
      },
      {
        icon: Trello,
        title: "Standard",
        description: "For teams that need more features and flexibility.",
        color: "#0052cc"
      },
      {
        icon: Trello,
        title: "Premium",
        description: "For teams that need advanced features and reporting.",
        color: "#6554c0"
      },
      {
        icon: Trello,
        title: "Enterprise",
        description: "For organizations that need security, compliance, and control.",
        color: "#ff8b00"
      }
    ]
  };

  const resourcesDropdownContent = {
    title: "Learn and grow with Trello",
    items: [
      {
        icon: FileText,
        title: "Help Center",
        description: "Get answers to your questions and learn how to use Trello.",
        color: "#0052cc"
      },
      {
        icon: Trello,
        title: "Community",
        description: "Connect with other Trello users and share best practices.",
        color: "#00875a"
      },
      {
        icon: FileText,
        title: "Blog",
        description: "Stay up to date with the latest Trello news and tips.",
        color: "#ff5630"
      },
      {
        icon: Trello,
        title: "Developers",
        description: "Build integrations and customize Trello for your needs.",
        color: "#6554c0"
      }
    ]
  };

  const getDropdownContent = (dropdown) => {
    switch(dropdown) {
      case 'features': return featuresDropdownContent;
      case 'solutions': return solutionsDropdownContent;
      case 'plans': return plansDropdownContent;
      case 'resources': return resourcesDropdownContent;
      default: return null;
    }
  };

  const DropdownMenu = ({ dropdown, content }) => {
    if (!content) return null;

    return (
      <div 
        ref={el => dropdownRefs.current[dropdown] = el}
        style={{
          position: 'absolute',
          top: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#ffffff',
          borderRadius: '12px',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
          border: '1px solid #e4e6ea',
          width: '480px',
          maxWidth: '90vw',
          zIndex: 1000,
          overflow: 'hidden',
          marginTop: '8px',
          opacity: activeDropdown === dropdown ? 1 : 0,
          visibility: activeDropdown === dropdown ? 'visible' : 'hidden',
          transform: activeDropdown === dropdown ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(-10px)',
          transition: 'all 0.2s ease'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '24px 24px 16px',
          borderBottom: '1px solid #f1f2f4'
        }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '700',
            color: '#172b4d',
            margin: 0,
            lineHeight: '1.3'
          }}>
            {content.title}
          </h3>
        </div>

        {/* Content */}
        <div style={{ padding: '8px 0 16px' }}>
          {content.items.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <a
                key={index}
                href="#"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  padding: '16px 24px',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'all 0.2s ease',
                  borderRadius: '0',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f8f9fa';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveDropdown(null);
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: `${item.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '2px'
                }}>
                  <IconComponent size={20} color={item.color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#172b4d',
                    marginBottom: '4px',
                    lineHeight: '1.3'
                  }}>
                    {item.title}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: '#5e6c84',
                    lineHeight: '1.4'
                  }}>
                    {item.description}
                  </div>
                </div>
                <ArrowRight 
                  size={16} 
                  color="#8993a4"
                  style={{
                    flexShrink: 0,
                    marginTop: '2px',
                    opacity: 0,
                    transition: 'opacity 0.2s ease'
                  }}
                />
              </a>
            );
          })}
        </div>

        {/* Meet Trello Section for Features */}
        {dropdown === 'features' && (
          <div style={{
            background: '#f8f9fa',
            padding: '20px 24px',
            borderTop: '1px solid #e4e6ea'
          }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '700',
              color: '#172b4d',
              marginBottom: '8px'
            }}>
              Meet Trello
            </h4>
            <p style={{
              fontSize: '14px',
              color: '#5e6c84',
              lineHeight: '1.5',
              margin: 0
            }}>
              Trello makes it easy for your team to get work done. No matter the project, workflow, or type of team, Trello can help keep things organized. It's simple – sign-up, create a board, and you're off! Productivity awaits.
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Global Styles */}
      <style>{`
        * {
          box-sizing: border-box;
        }
        
        .navbar {
          background: #ffffff;
          border-bottom: 1px solid #e4e6ea;
          position: sticky;
          top: 0;
          z-index: 100;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Noto Sans", "Ubuntu", "Droid Sans", "Helvetica Neue", sans-serif;
        }
        
        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 64px;
          position: relative;
        }
        
        .navbar-left {
          display: flex;
          align-items: center;
        }
        
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: #172b4d;
          font-weight: 700;
          font-size: 18px;
          transition: all 0.2s ease;
        }
        
        .navbar-brand:hover {
          color: #0052cc;
        }
        
        .navbar-logo {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #0052cc, #667eea);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .navbar-center {
          display: flex;
          align-items: center;
        }
        
        .navbar-nav {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .nav-item {
          position: relative;
        }
        
        .nav-link {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 10px 16px;
          text-decoration: none;
          color: #5e6c84;
          font-weight: 500;
          font-size: 16px;
          border-radius: 8px;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .nav-link:hover {
          color: #172b4d;
          background: #f8f9fa;
        }
        
        .nav-link.active {
          color: #0052cc;
          background: #e4edfc;
        }
        
        .navbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .btn {
          padding: 10px 20px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          transition: all 0.2s ease;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        
        .btn-outline {
          color: #5e6c84;
          background: transparent;
          border: 2px solid #e4e6ea;
        }
        
        .btn-outline:hover {
          color: #172b4d;
          border-color: #c1c7d0;
          background: #f8f9fa;
        }
        
        .btn-primary {
          color: #ffffff;
          background: linear-gradient(135deg, #0052cc, #667eea);
          box-shadow: 0 4px 8px rgba(0, 82, 204, 0.2);
        }
        
        .btn-primary:hover {
          background: linear-gradient(135deg, #003d99, #5a6fd8);
          box-shadow: 0 6px 12px rgba(0, 82, 204, 0.3);
          transform: translateY(-1px);
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #5e6c84;
          cursor: pointer;
          padding: 8px;
          border-radius: 6px;
          transition: all 0.2s ease;
        }
        
        .mobile-menu-btn:hover {
          color: #172b4d;
          background: #f8f9fa;
        }
        
        .mobile-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: #ffffff;
          border-top: 1px solid #e4e6ea;
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
          padding: 16px 24px;
        }
        
        @media (max-width: 768px) {
          .navbar-center,
          .navbar-right .btn {
            display: none;
          }
          
          .mobile-menu-btn {
            display: flex;
          }
          
          .mobile-menu {
            display: block;
          }
        }
      `}</style>

      <header className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-left">
            <a href="/" className="navbar-brand">
              <div className="navbar-logo">
                <Trello size={20} color="white" />
              </div>
              <span>TrelloClone</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="navbar-center">
            <nav className="navbar-nav">
              <div className="nav-item">
                <a 
                  href="#" 
                  className={`nav-link ${activeDropdown === 'features' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown('features');
                  }}
                >
                  Features <ChevronDown size={16} />
                </a>
                <DropdownMenu dropdown="features" content={getDropdownContent('features')} />
              </div>
              
              <div className="nav-item">
                <a 
                  href="#" 
                  className={`nav-link ${activeDropdown === 'solutions' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown('solutions');
                  }}
                >
                  Solutions <ChevronDown size={16} />
                </a>
                <DropdownMenu dropdown="solutions" content={getDropdownContent('solutions')} />
              </div>
              
              <div className="nav-item">
                <a 
                  href="#" 
                  className={`nav-link ${activeDropdown === 'plans' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown('plans');
                  }}
                >
                  Plans <ChevronDown size={16} />
                </a>
                <DropdownMenu dropdown="plans" content={getDropdownContent('plans')} />
              </div>
              
              <div className="nav-item">
                <a href="#" className="nav-link">Pricing</a>
              </div>
              
              <div className="nav-item">
                <a 
                  href="#" 
                  className={`nav-link ${activeDropdown === 'resources' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown('resources');
                  }}
                >
                  Resources <ChevronDown size={16} />
                </a>
                <DropdownMenu dropdown="resources" content={getDropdownContent('resources')} />
              </div>
            </nav>
          </div>

          {/* Auth Buttons */}
          <div className="navbar-right">
            <a href="/login" className="btn btn-outline">Log in</a>
            <a href="/register" className="btn btn-primary">Get TrelloClone for free</a>

            {/* Mobile menu button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="mobile-menu">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <a href="#" className="nav-link">Features</a>
                <a href="#" className="nav-link">Solutions</a>
                <a href="#" className="nav-link">Plans</a>
                <a href="#" className="nav-link">Pricing</a>
                <a href="#" className="nav-link">Resources</a>
                <div style={{ borderTop: '1px solid #e4e6ea', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a href="/login" className="btn btn-outline" style={{ width: '100%' }}>Log in</a>
                  <a href="/register" className="btn btn-primary" style={{ width: '100%' }}>Get TrelloClone for free</a>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;