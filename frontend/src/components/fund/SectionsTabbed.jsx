import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FileText, Users, Building2, TrendingUp, Calendar, Shield, Camera, Check, DollarSign, HeartHandshake, BarChart3, Megaphone, MessageCircle, CreditCard } from 'lucide-react';

const SECTION_ICONS = {
  '1. Identity & Origin': FileText,
  '2. Purpose & Beneficiaries': Users,
  '3. Legal & Governance': Building2,
  '4. Financials': TrendingUp,
  '5. Major Events & Publicity': Calendar,
  '6. Operations & Distribution': Shield,
  '7. Images & Media': Camera,
  '8. Verification & Sources': Check,
  '9. Money Flows & Donation Channels': DollarSign,
  '10. Beneficiaries & Usage': HeartHandshake,
  '11. Impact & Verification': BarChart3,
  '12. Communications, PR & Fundraising': Megaphone,
  '13. Stakeholder Insights (if available)': MessageCircle,
  '14. Donation Details (for users)': CreditCard
};

const SectionsTabbed = ({ sections = {}, order = [] }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  const entries = order.length 
    ? order.map(key => [key, sections[key]]).filter(x => x.length === 2 && x[1])
    : Object.entries(sections || {}).filter(([, content]) => content);
    
  if (!entries.length) return null;

  const getTabCategories = () => {
    return [
      {
        name: 'Overview',
        color: 'var(--brand-primary)',
        sections: entries.slice(0, 4)
      },
      {
        name: 'Operations',
        color: 'var(--secondary-yellow)',
        sections: entries.slice(4, 8)
      },
      {
        name: 'Impact & Transparency',
        color: 'var(--brand-primary)',
        sections: entries.slice(8, 12)
      },
      {
        name: 'Engagement',
        color: 'var(--secondary-yellow)',
        sections: entries.slice(12)
      }
    ].filter(category => category.sections.length > 0);
  };

  const categories = getTabCategories();
  const allSections = categories.flatMap(cat => cat.sections);
  const activeSection = allSections[activeTab];

  if (!activeSection) return null;

  return (
    <section style={{ 
      padding: '120px 40px', 
      background: 'var(--bg-page)',
      position: 'relative'
    }}>
      {/* Background Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(217, 251, 6, 0.03) 0%, transparent 50%)',
        pointerEvents: 'none'
      }} />

      <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="caption" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
            COMPREHENSIVE INFORMATION
          </div>
          <h2 className="heading-1" style={{ marginBottom: '20px' }}>
            Everything You Need to Know
          </h2>
          <p className="body-large" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
            Detailed research and verified information about this fund's operations, impact, and contribution methods.
          </p>
        </div>

        {/* Category Pills */}
        <div style={{
          display: 'flex',
          gap: '16px',
          marginBottom: '40px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {categories.map((category, catIdx) => {
            const isActive = allSections.slice(
              categories.slice(0, catIdx).reduce((sum, c) => sum + c.sections.length, 0),
              categories.slice(0, catIdx + 1).reduce((sum, c) => sum + c.sections.length, 0)
            ).some((_, sectionIdx) => 
              categories.slice(0, catIdx).reduce((sum, c) => sum + c.sections.length, 0) + sectionIdx === activeTab
            );

            return (
              <div
                key={catIdx}
                style={{
                  padding: '12px 24px',
                  borderRadius: '10rem',
                  border: isActive ? `2px solid ${category.color}` : '2px solid var(--border-medium)',
                  background: isActive ? 'rgba(217, 251, 6, 0.1)' : 'var(--secondary-olive)',
                  color: isActive ? category.color : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  textTransform: 'uppercase'
                }}
                onClick={() => {
                  const startIndex = categories.slice(0, catIdx).reduce((sum, c) => sum + c.sections.length, 0);
                  setActiveTab(startIndex);
                }}
              >
                {category.name}
              </div>
            );
          })}
        </div>

        {/* Section Navigation */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '60px'
        }}>
          {allSections.map(([title], idx) => {
            const Icon = SECTION_ICONS[title] || FileText;
            const isActive = idx === activeTab;
            
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                style={{
                  padding: '20px',
                  background: isActive ? 'var(--brand-primary)' : 'var(--secondary-olive)',
                  border: isActive ? '2px solid var(--brand-primary)' : '2px solid var(--border-medium)',
                  borderRadius: '12px',
                  color: isActive ? 'var(--bg-page)' : 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '0.875rem',
                  fontWeight: 600
                }}
                className="section-nav-btn"
              >
                <Icon size={20} />
                <span>{title.replace(/^\d+\.\s*/, '')}</span>
              </button>
            );
          })}
        </div>

        {/* Active Section Content */}
        <div style={{
          background: 'var(--secondary-olive)',
          border: '2px solid var(--border-medium)',
          borderRadius: '16px',
          overflow: 'hidden',
          minHeight: '400px'
        }}>
          {/* Section Header */}
          <div style={{
            padding: '32px 40px',
            background: 'linear-gradient(135deg, var(--brand-primary) 0%, #b8d100 100%)',
            borderBottom: '2px solid var(--border-medium)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {React.createElement(SECTION_ICONS[activeSection[0]] || FileText, {
                size: 32,
                color: 'var(--bg-page)'
              })}
              <div>
                <h3 className="heading-3" style={{ color: 'var(--bg-page)', marginBottom: '8px' }}>
                  {activeSection[0].replace(/^\d+\.\s*/, '')}
                </h3>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--bg-page)',
                  opacity: 0.8
                }}>
                  <span className="caption">
                    Section {activeTab + 1} of {allSections.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section Content */}
          <div style={{ padding: '40px' }}>
            <div className="prose prose-invert" style={{
              background: 'var(--bg-page)',
              border: '2px solid var(--border-medium)',
              borderRadius: '12px',
              padding: '32px',
              lineHeight: '1.7'
            }}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {typeof activeSection[1] === 'string' ? activeSection[1] : activeSection[1]?.md || ''}
              </ReactMarkdown>
            </div>
          </div>

          {/* Navigation Controls */}
          <div style={{
            padding: '24px 40px',
            borderTop: '2px solid var(--border-medium)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(217, 251, 6, 0.05)'
          }}>
            <button
              onClick={() => setActiveTab(Math.max(0, activeTab - 1))}
              disabled={activeTab === 0}
              style={{
                padding: '12px 24px',
                borderRadius: '10rem',
                border: '2px solid var(--border-medium)',
                background: activeTab === 0 ? 'transparent' : 'var(--brand-primary)',
                color: activeTab === 0 ? 'var(--text-secondary)' : 'var(--bg-page)',
                cursor: activeTab === 0 ? 'not-allowed' : 'pointer',
                fontSize: '0.875rem',
                fontWeight: 600,
                opacity: activeTab === 0 ? 0.5 : 1,
                transition: 'all 0.3s ease'
              }}
            >
              ← Previous
            </button>

            <div style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}>
              {allSections.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    border: 'none',
                    background: idx === activeTab ? 'var(--brand-primary)' : 'var(--border-medium)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>

            <button
              onClick={() => setActiveTab(Math.min(allSections.length - 1, activeTab + 1))}
              disabled={activeTab === allSections.length - 1}
              style={{
                padding: '12px 24px',
                borderRadius: '10rem',
                border: '2px solid var(--border-medium)',
                background: activeTab === allSections.length - 1 ? 'transparent' : 'var(--brand-primary)',
                color: activeTab === allSections.length - 1 ? 'var(--text-secondary)' : 'var(--bg-page)',
                cursor: activeTab === allSections.length - 1 ? 'not-allowed' : 'pointer',
                fontSize: '0.875rem',
                fontWeight: 600,
                opacity: activeTab === allSections.length - 1 ? 0.5 : 1,
                transition: 'all 0.3s ease'
              }}
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .section-nav-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(217, 251, 6, 0.2);
        }
        
        .prose h1, .prose h2, .prose h3, .prose h4, .prose h5, .prose h6 {
          color: var(--text-primary);
          margin-top: 1.5em;
          margin-bottom: 0.5em;
        }
        
        .prose p {
          color: var(--text-secondary);
          margin-bottom: 1em;
        }
        
        .prose strong {
          color: var(--brand-primary);
          font-weight: 600;
        }
        
        .prose ul, .prose ol {
          margin: 1em 0;
        }
        
        .prose li {
          color: var(--text-secondary);
          margin: 0.5em 0;
        }
        
        .prose a {
          color: var(--brand-primary);
          text-decoration: none;
        }
        
        .prose a:hover {
          text-decoration: underline;
        }
        
        .prose blockquote {
          border-left: 4px solid var(--brand-primary);
          padding-left: 1em;
          margin: 1.5em 0;
          background: rgba(217, 251, 6, 0.05);
          padding: 1em 1em 1em 2em;
          border-radius: 8px;
        }

        @media (max-width: 767px) {
          section {
            padding: 80px 20px !important;
          }
          
          .section-nav-btn {
            font-size: 0.75rem !important;
            padding: 16px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default SectionsTabbed;