import React from 'react';
import { ExternalLink, Building2, Shield, TrendingUp, FileCheck } from 'lucide-react';
import { scrollToSection } from '../../utils/scrollUtils';

const ContributeCTA = ({ officialUrl, fundName, fundSlug, variant = 'full' }) => {
  
  const handleViewBankDetails = () => {
    scrollToSection('banking', 100);
  };

  if (variant === 'sidebar') {
    return (
      <aside style={{
        background: 'var(--secondary-olive)',
        border: '2px solid var(--border-medium)',
        borderRadius: '12px',
        padding: '20px',
        maxWidth: '100%'
      }}>
        <div className="caption" style={{ marginBottom: '8px', color: 'var(--brand-primary)' }}>
          DONATE
        </div>
        <h3 className="heading-4" style={{ marginBottom: '12px' }}>
          Support {fundName}
        </h3>
        <p className="body-small" style={{ marginBottom: '16px', lineHeight: 1.6 }}>
          Contribute securely via the official portal or see verified bank details below.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a
            href={officialUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ width: '100%' }}
          >
            Official Portal <ExternalLink size={16} style={{ marginLeft: 8 }} />
          </a>
          <button onClick={handleViewBankDetails} className="btn-secondary" style={{ width: '100%' }}>
            Bank Details <Building2 size={16} style={{ marginLeft: 8 }} />
          </button>
        </div>

        <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-medium)', paddingTop: '12px' }}>
          <div className="caption" style={{ color: 'var(--text-secondary)' }}>
            We never handle donations; you pay the fund directly.
          </div>
        </div>
      </aside>
    );
  }

  return (
    <section style={{
      padding: '120px 40px',
      background: 'linear-gradient(135deg, var(--bg-page) 0%, var(--secondary-olive) 50%, var(--bg-page) 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 30% 70%, rgba(217, 251, 6, 0.1) 0%, transparent 50%)',
        pointerEvents: 'none'
      }} />

      <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        
        {/* Header */}
        <div className="caption" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
          MAKE A DIFFERENCE
        </div>
        <h2 className="heading-1" style={{ marginBottom: '24px' }}>
          Ready to Contribute?
        </h2>
        <p className="body-large" style={{ 
          marginBottom: '48px', 
          maxWidth: '700px', 
          margin: '0 auto 48px',
          lineHeight: '1.7',
          color: 'var(--text-secondary)'
        }}>
          All contributions must be made through <strong style={{ color: 'var(--brand-primary)' }}>official government portals</strong> or verified bank accounts. 
          We do not process any donations directly.
        </p>

        {/* CTA Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          justifyContent: 'center', 
          flexWrap: 'wrap',
          marginBottom: '80px'
        }}>
          <a
            href={officialUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              textDecoration: 'none',
              padding: '18px 40px',
              fontSize: '1.1rem',
              fontWeight: 600,
              boxShadow: '0 8px 24px rgba(217, 251, 6, 0.3)'
            }}
          >
            Donate via Official Portal
            <ExternalLink size={22} />
          </a>

          <button
            onClick={handleViewBankDetails}
            className="btn-secondary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '18px 40px',
              fontSize: '1.1rem',
              fontWeight: 600
            }}
          >
            View Bank Details
            <Building2 size={22} />
          </button>
        </div>

        {/* Trust Indicators */}
        <div style={{ marginBottom: '60px' }}>
          <div className="caption" style={{ marginBottom: '32px', color: 'var(--brand-primary)', letterSpacing: '0.1em' }}>
            WHY CONTRIBUTE THROUGH OFFICIAL CHANNELS?
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'var(--brand-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                transition: 'transform 0.3s ease'
              }}
              className="trust-icon">
                <Shield size={36} color="var(--bg-page)" strokeWidth={2.5} />
              </div>
              <h4 className="heading-6" style={{ marginBottom: '8px' }}>
                Government Verified
              </h4>
              <p className="caption" style={{ color: 'var(--text-secondary)' }}>
                Direct to official fund accounts
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'var(--brand-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                transition: 'transform 0.3s ease'
              }}
              className="trust-icon">
                <TrendingUp size={36} color="var(--bg-page)" strokeWidth={2.5} />
              </div>
              <h4 className="heading-6" style={{ marginBottom: '8px' }}>
                100% to Beneficiaries
              </h4>
              <p className="caption" style={{ color: 'var(--text-secondary)' }}>
                No middlemen or processing fees
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'var(--brand-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                transition: 'transform 0.3s ease'
              }}
              className="trust-icon">
                <FileCheck size={36} color="var(--bg-page)" strokeWidth={2.5} />
              </div>
              <h4 className="heading-6" style={{ marginBottom: '8px' }}>
                80G Tax Benefits
              </h4>
              <p className="caption" style={{ color: 'var(--text-secondary)' }}>
                Tax exemption certificates available
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'var(--brand-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                transition: 'transform 0.3s ease'
              }}
              className="trust-icon">
                <ExternalLink size={36} color="var(--bg-page)" strokeWidth={2.5} />
              </div>
              <h4 className="heading-6" style={{ marginBottom: '8px' }}>
                Transparent Audits
              </h4>
              <p className="caption" style={{ color: 'var(--text-secondary)' }}>
                Annual reports publicly available
              </p>
            </div>
          </div>
        </div>

        {/* Important Note */}
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '32px',
          background: 'rgba(217, 251, 6, 0.05)',
          border: '2px solid var(--border-medium)',
          borderRadius: '16px'
        }}>
          <p className="body-medium" style={{ 
            margin: 0, 
            lineHeight: '1.7',
            color: 'var(--text-secondary)'
          }}>
            <strong style={{ color: 'var(--brand-primary)' }}>Important:</strong> Bhartiya Sena Seva is an information aggregator. 
            We do not collect, process, or handle any donations. Always verify account details on the official fund website before making any contribution.
          </p>
        </div>
      </div>

      <style>{`
        .trust-icon:hover {
          transform: scale(1.1) rotate(5deg);
        }
        
        @media (max-width: 767px) {
          section {
            padding: 80px 20px !important;
          }
          
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(220px, 1fr))"] {
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)) !important;
          }
          
          .btn-primary, .btn-secondary {
            width: 100%;
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ContributeCTA;
