import React, { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

const FundDetailLayout = ({ fund, leftNav, centerContent, rightPane }) => {
  const [activeSection, setActiveSection] = useState('overview');

  // Track active section on window scroll (single scrollbar on page)
  useEffect(() => {
    const handleScroll = () => {
      if (!fund?.sections) return;
      const sections = fund.sections.map(s => document.getElementById(s.id)).filter(Boolean);
      const scrollPosition = window.scrollY + 150; // Offset for header
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [fund]);

  if (!fund) return null;

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        padding: '160px 40px 80px',
        background: 'var(--secondary-olive)'
      }}>
        {/* Hero Background Image */}
        {fund.meta.featuredImage && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden',
            zIndex: 0
          }}>
            <img
              src={fund.meta.featuredImage}
              alt={fund.meta.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
                opacity: 0.15
              }}
            />
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(26,28,27,0.95) 0%, rgba(63,72,22,0.9) 100%)'
            }} />
          </div>
        )}

        {/* Hero Content */}
        <div className="container-custom" style={{ 
          maxWidth: '87.5rem', 
          margin: '0 auto', 
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{ maxWidth: '900px' }}>
            <div className="caption" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
              {fund.meta.category}
            </div>
            
            <h1 className="brand-display" style={{ 
              marginBottom: '24px',
              fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
              lineHeight: '1.15',
              wordBreak: 'keep-all',
              hyphens: 'auto'
            }}>
              {fund.meta.name}
            </h1>
            
            <p className="body-large" style={{ 
              marginBottom: '40px',
              maxWidth: '700px',
              lineHeight: '1.7',
              color: 'var(--text-secondary)'
            }}>
              {fund.meta.tagline}
            </p>

            {/* CTA Button */}
            {fund.meta.officialUrl && (
              <a
                href={fund.meta.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  textDecoration: 'none',
                  padding: '16px 32px',
                  fontSize: '1.05rem',
                  boxShadow: '0 8px 24px rgba(217, 251, 6, 0.3)'
                }}
              >
                Visit Official Portal
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      {fund.impact && (
        <section style={{
          padding: '40px',
          background: 'var(--bg-page)',
          borderBottom: '2px solid var(--border-medium)'
        }}>
          <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '32px'
            }}>
              {fund.impact.totalDisbursed && (
                <div style={{ textAlign: 'center' }}>
                  <div className="heading-3" style={{ marginBottom: '8px', color: 'var(--brand-primary)' }}>
                    ₹{fund.impact.totalDisbursed} Cr
                  </div>
                  <div className="caption">
                    {fund.impact.fiscalYear ? `Disbursed (FY ${fund.impact.fiscalYear})` : 'Total Disbursed'}
                  </div>
                </div>
              )}
              {fund.impact.totalCorpus && (
                <div style={{ textAlign: 'center' }}>
                  <div className="heading-3" style={{ marginBottom: '8px', color: 'var(--brand-primary)' }}>
                    ₹{fund.impact.totalCorpus} Cr
                  </div>
                  <div className="caption">Current Corpus</div>
                </div>
              )}
              {fund.impact.beneficiariesSupported && (
                <div style={{ textAlign: 'center' }}>
                  <div className="heading-3" style={{ marginBottom: '8px', color: 'var(--brand-primary)' }}>
                    {fund.impact.beneficiariesSupported.toLocaleString('en-IN')}
                  </div>
                  <div className="caption">Beneficiaries Supported</div>
                </div>
              )}
              {fund.meta.establishedYear && (
                <div style={{ textAlign: 'center' }}>
                  <div className="heading-3" style={{ marginBottom: '8px', color: 'var(--brand-primary)' }}>
                    {fund.meta.establishedYear}
                  </div>
                  <div className="caption">Established</div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 3-Pane Layout */}
      <div className="fund-detail-layout">
        <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto' }}>
          <div className="layout-grid">
            {/* Left Navigation */}
            <aside className="left-nav">
              {React.cloneElement(leftNav, { activeSection, onSectionChange: setActiveSection })}
            </aside>

            {/* Center Scrollable Content */}
            <main className="center-content" id="fund-scroll">
              {centerContent}
            </main>

            {/* Right Sticky Pane (Donate/CTA) */}
            <aside className="right-pane">
              {rightPane}
            </aside>
          </div>
        </div>
      </div>

      <style>{`
        .fund-detail-layout {
          background: var(--bg-page);
        }
        
        .layout-grid {
          display: grid;
          grid-template-columns: 300px minmax(0, 1fr) 340px;
          gap: 24px;
          align-items: start;
        }
        
        .left-nav {
          position: sticky;
          top: 100px;
          align-self: start;
        }
        
        .center-content { min-width: 0; }
        .right-pane { position: sticky; top: 100px; align-self: start; }
        
        /* Tablet */
        @media (max-width: 1199px) {
          .layout-grid {
            grid-template-columns: 240px 1fr 300px;
            gap: 20px;
          }
        }
        
        /* Mobile */
        @media (max-width: 767px) {
          .layout-grid {
            grid-template-columns: 1fr;
            gap: 0;
          }
          
          .left-nav {
            position: static;
          }
          
          .right-pane { position: static; }
          section {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default FundDetailLayout;
