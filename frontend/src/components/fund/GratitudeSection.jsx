import React from 'react';
import * as LucideIcons from 'lucide-react';

const GratitudeSection = ({ data }) => {
  if (!data) return null;

  return (
    <section style={{
      padding: '120px 40px',
      background: 'linear-gradient(135deg, var(--secondary-olive) 0%, var(--bg-page) 50%, var(--secondary-olive) 100%)',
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
        background: 'radial-gradient(circle at 50% 50%, rgba(217, 251, 6, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto', position: 'relative' }}>
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="caption" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
            YOUR IMPACT
          </div>
          <h2 className="heading-1" style={{ marginBottom: '24px' }}>
            {data.heading}
          </h2>
        </div>

        {/* Impact Cards */}
        {data.impacts && data.impacts.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            marginBottom: '80px'
          }}>
            {data.impacts.map((impact, index) => {
              const ImpactIcon = impact.icon ? LucideIcons[impact.icon] : null;
              return (
                <div
                  key={index}
                  style={{
                    background: 'var(--bg-page)',
                    border: '2px solid var(--border-medium)',
                    borderRadius: '16px',
                    padding: '40px 32px',
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  className="impact-card"
                >
                  {/* Icon Circle */}
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'rgba(217, 251, 6, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px',
                    transition: 'all 0.3s ease'
                  }}
                  className="icon-circle">
                    {ImpactIcon && <ImpactIcon size={40} color="var(--brand-primary)" />}
                  </div>

                  <h3 className="heading-5" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
                    {impact.title}
                  </h3>

                  <p className="body-medium" style={{ lineHeight: '1.7', color: 'var(--text-secondary)', margin: 0 }}>
                    {impact.description}
                  </p>

                  {/* Decorative corner accent */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, transparent 50%, rgba(217, 251, 6, 0.05) 50%)',
                    pointerEvents: 'none'
                  }} />
                </div>
              );
            })}
          </div>
        )}

        {/* Closing Message */}
        {data.closingMessage && (
          <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            padding: '48px 40px',
            background: 'var(--bg-page)',
            border: '2px solid var(--brand-primary)',
            borderRadius: '20px',
            position: 'relative'
          }}>
            {/* Quote Icon */}
            <div style={{
              position: 'absolute',
              top: '-24px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'var(--brand-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <LucideIcons.Heart size={24} color="var(--bg-page)" fill="var(--bg-page)" />
            </div>

            <p className="body-large" style={{ 
              lineHeight: '1.8', 
              fontStyle: 'italic',
              margin: '24px 0 0 0',
              color: 'var(--text-primary)',
              fontWeight: 500
            }}>
              "{data.closingMessage}"
            </p>

            {/* India Flag Emoji or Icon */}
            <div style={{ marginTop: '24px', fontSize: '2rem' }}>
              🇮🇳
            </div>
          </div>
        )}
      </div>

      <style>{`
        .impact-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 40px rgba(217, 251, 6, 0.2);
          border-color: var(--brand-primary);
        }
        
        .impact-card:hover .icon-circle {
          background: var(--brand-primary);
          transform: scale(1.1);
        }
        
        .impact-card:hover .icon-circle svg {
          color: var(--bg-page) !important;
        }
        
        @media (max-width: 767px) {
          section {
            padding: 80px 20px !important;
          }
          
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(280px, 1fr))"] {
            grid-template-columns: 1fr !important;
          }
          
          .impact-card {
            padding: 32px 24px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default GratitudeSection;
