import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { scrollToSection } from '../../utils/scrollUtils';

const SectionNav = ({ sections, activeSection, onSectionChange }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSectionClick = (sectionId) => {
    onSectionChange(sectionId);
    scrollToSection(sectionId, 100);
  };

  // Mobile: Dropdown
  if (isMobile) {
    return (
      <div style={{
        position: 'sticky',
        top: '80px',
        zIndex: 100,
        padding: '20px',
        background: 'var(--bg-page)',
        borderBottom: '2px solid var(--border-medium)',
        marginBottom: '20px'
      }}>
        <label className="caption" style={{ display: 'block', marginBottom: '12px', color: 'var(--brand-primary)' }}>
          JUMP TO SECTION
        </label>
        <select
          value={activeSection}
          onChange={(e) => handleSectionClick(e.target.value)}
          style={{
            width: '100%',
            padding: '14px 16px',
            background: 'var(--secondary-olive)',
            border: '2px solid var(--border-medium)',
            borderRadius: '10rem',
            color: 'var(--text-primary)',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'Inter, Arial, sans-serif'
          }}
        >
          {sections.map((section) => (
            <option key={section.id} value={section.id}>
              {section.navLabel}
            </option>
          ))}
        </select>
      </div>
    );
  }

  // Desktop: Vertical Nav
  return (
    <nav style={{
      position: 'sticky',
      top: '100px',
      height: 'fit-content',
      padding: '32px 0'
    }}>
      <div className="caption" style={{ 
        marginBottom: '24px', 
        color: 'var(--brand-primary)',
        paddingLeft: '20px',
        letterSpacing: '0.1em'
      }}>
        SECTIONS
      </div>
      
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {sections.map((section) => {
          const IconComponent = section.icon ? LucideIcons[section.icon] : null;
          const isActive = activeSection === section.id;
          
          return (
            <li key={section.id} style={{ marginBottom: '8px' }}>
              <button
                onClick={() => handleSectionClick(section.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 20px',
                  background: isActive ? 'rgba(217, 251, 6, 0.1)' : 'transparent',
                  border: 'none',
                  borderLeft: `3px solid ${isActive ? 'var(--brand-primary)' : 'transparent'}`,
                  borderRadius: '0 8px 8px 0',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left',
                  color: isActive ? 'var(--brand-primary)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500
                }}
                className="nav-item"
              >
                {IconComponent && (
                  <IconComponent 
                    size={20} 
                    color={isActive ? 'var(--brand-primary)' : 'var(--text-secondary)'}
                  />
                )}
                <span className="body-medium" style={{ flex: 1 }}>
                  {section.navLabel}
                </span>
                {section.priority === 'high' && (
                  <div style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--brand-primary)'
                  }} />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <style>{`
        .nav-item:hover {
          background: rgba(217, 251, 6, 0.05) !important;
          border-left-color: var(--brand-primary) !important;
          color: var(--brand-primary) !important;
        }
        
        .nav-item:hover svg {
          color: var(--brand-primary) !important;
        }
      `}</style>
    </nav>
  );
};

export default SectionNav;
