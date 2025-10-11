import React from 'react';
import * as LucideIcons from 'lucide-react';

const SourceListSection = ({ title, icon, data }) => {
  const IconComponent = icon ? LucideIcons[icon] : null;
  
  const getDataQualityColor = (quality) => {
    switch(quality?.toUpperCase()) {
      case 'A': return 'var(--brand-primary)';
      case 'B': return 'var(--secondary-yellow)';
      case 'C': return '#ff9966';
      default: return 'var(--text-secondary)';
    }
  };

  const getDataQualityLabel = (quality) => {
    switch(quality?.toUpperCase()) {
      case 'A': return 'Excellent - Multiple official sources verified';
      case 'B': return 'Good - Official sources with cross-referencing';
      case 'C': return 'Fair - Limited official documentation';
      default: return 'Unknown';
    }
  };

  return (
    <section style={{ padding: '80px 40px', background: 'var(--secondary-olive)' }}>
      <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ marginBottom: '60px', textAlign: 'center' }}>
          {IconComponent && (
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(217, 251, 6, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px',
              margin: '0 auto 24px'
            }}>
              <IconComponent size={32} color="var(--brand-primary)" />
            </div>
          )}
          <h2 className="heading-2" style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>
            {title}
          </h2>
          {data.description && (
            <p className="body-medium" style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-secondary)' }}>
              {data.description}
            </p>
          )}
        </div>

        {/* Data Quality Badge */}
        {data.dataQuality && (
          <div style={{
            maxWidth: '700px',
            margin: '0 auto 60px',
            padding: '24px',
            background: 'var(--bg-page)',
            border: `2px solid ${getDataQualityColor(data.dataQuality)}`,
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '8px' }}>
              <LucideIcons.Award size={24} color={getDataQualityColor(data.dataQuality)} />
              <span className="heading-5" style={{ color: getDataQualityColor(data.dataQuality) }}>
                Data Quality: {data.dataQuality.toUpperCase()}
              </span>
            </div>
            <p className="body-small" style={{ margin: 0, color: 'var(--text-secondary)' }}>
              {getDataQualityLabel(data.dataQuality)}
            </p>
            {data.lastVerified && (
              <p className="caption" style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>
                Last Verified: {data.lastVerified}
              </p>
            )}
          </div>
        )}

        {/* Source Categories */}
        {data.categories && data.categories.map((category, catIndex) => (
          <div 
            key={catIndex}
            style={{
              marginBottom: catIndex < data.categories.length - 1 ? '60px' : '0'
            }}
          >
            <h3 className="heading-4" style={{ 
              marginBottom: '32px', 
              color: 'var(--brand-primary)',
              paddingBottom: '16px',
              borderBottom: '2px solid var(--border-medium)'
            }}>
              {category.name}
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '24px'
            }}>
              {category.sources.map((source, sourceIndex) => (
                <div
                  key={sourceIndex}
                  style={{
                    background: 'var(--bg-page)',
                    border: '2px solid var(--border-medium)',
                    borderRadius: '12px',
                    padding: '24px',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                  className="source-card"
                >
                  {/* Verified Badge */}
                  {source.verified && (
                    <div style={{
                      position: 'absolute',
                      top: '16px',
                      right: '16px',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'var(--brand-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <LucideIcons.CheckCircle2 size={18} color="var(--bg-page)" />
                    </div>
                  )}

                  {/* Source Name */}
                  <h4 className="heading-6" style={{ marginBottom: '8px', paddingRight: source.verified ? '40px' : '0' }}>
                    {source.url ? (
                      <a 
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: 'var(--brand-primary)',
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          transition: 'opacity 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                      >
                        {source.name}
                        <LucideIcons.ExternalLink size={14} />
                      </a>
                    ) : (
                      <span style={{ color: 'var(--text-primary)' }}>{source.name}</span>
                    )}
                  </h4>

                  {/* Source Type */}
                  {source.type && (
                    <div style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      background: 'rgba(217, 251, 6, 0.1)',
                      borderRadius: '16px',
                      marginBottom: '12px'
                    }}>
                      <span className="caption" style={{ color: 'var(--brand-primary)' }}>
                        {source.type}
                      </span>
                    </div>
                  )}

                  {/* Description */}
                  {source.description && (
                    <p className="body-small" style={{ margin: 0, lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                      {source.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Notes */}
        {data.notes && (
          <div style={{
            marginTop: '60px',
            padding: '32px',
            background: 'var(--bg-page)',
            border: '2px solid var(--border-medium)',
            borderRadius: '12px',
            maxWidth: '900px',
            margin: '60px auto 0'
          }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <LucideIcons.Info size={24} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 className="heading-6" style={{ marginBottom: '12px', color: 'var(--brand-primary)' }}>
                  Verification Notes
                </h4>
                <p className="body-medium" style={{ margin: 0, lineHeight: '1.7' }}>
                  {data.notes}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .source-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(217, 251, 6, 0.15);
          border-color: var(--brand-primary);
        }
        
        @media (max-width: 767px) {
          section {
            padding: 60px 20px !important;
          }
          
          div[style*="gridTemplateColumns: repeat(auto-fill, minmax(320px, 1fr))"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default SourceListSection;
