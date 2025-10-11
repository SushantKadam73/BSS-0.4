import React from 'react';
import ReactMarkdown from 'react-markdown';
import * as LucideIcons from 'lucide-react';

const RichTextSection = ({ title, icon, data }) => {
  // Get icon component dynamically
  const IconComponent = icon ? LucideIcons[icon] : null;
  
  return (
    <section style={{ padding: '80px 40px', background: 'var(--bg-page)' }}>
      <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ marginBottom: '60px' }}>
          {IconComponent && (
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(217, 251, 6, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px'
            }}>
              <IconComponent size={32} color="var(--brand-primary)" />
            </div>
          )}
          <h2 className="heading-2" style={{ color: 'var(--text-primary)' }}>
            {title}
          </h2>
        </div>

        {/* Key Stats Cards (if provided) */}
        {data.keyStats && data.keyStats.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            marginBottom: '60px'
          }}>
            {data.keyStats.map((stat, index) => {
              const StatIcon = stat.icon ? LucideIcons[stat.icon] : null;
              return (
                <div
                  key={index}
                  style={{
                    background: 'var(--secondary-olive)',
                    border: '2px solid var(--border-medium)',
                    borderRadius: '12px',
                    padding: '32px 24px',
                    textAlign: 'center',
                    transition: 'all 0.3s ease'
                  }}
                  className="hover-scale"
                >
                  {StatIcon && (
                    <StatIcon 
                      size={28} 
                      color="var(--brand-primary)" 
                      style={{ marginBottom: '16px' }}
                    />
                  )}
                  <div className="heading-4" style={{ marginBottom: '8px', color: 'var(--brand-primary)' }}>
                    {stat.value}
                  </div>
                  <div className="caption" style={{ color: 'var(--text-secondary)' }}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Rich Text Content */}
        <div 
          className="rich-text-content"
          style={{
            maxWidth: '900px',
            margin: '0 auto'
          }}
        >
          <ReactMarkdown
            components={{
              // Headings
              h1: ({node, ...props}) => <h1 className="heading-2" style={{ marginTop: '40px', marginBottom: '20px' }} {...props} />,
              h2: ({node, ...props}) => <h2 className="heading-3" style={{ marginTop: '40px', marginBottom: '20px' }} {...props} />,
              h3: ({node, ...props}) => <h3 className="heading-4" style={{ marginTop: '32px', marginBottom: '16px', color: 'var(--brand-primary)' }} {...props} />,
              h4: ({node, ...props}) => <h4 className="heading-5" style={{ marginTop: '24px', marginBottom: '12px' }} {...props} />,
              
              // Paragraphs
              p: ({node, ...props}) => <p className="body-medium" style={{ marginBottom: '20px', lineHeight: '1.8' }} {...props} />,
              
              // Lists
              ul: ({node, ...props}) => <ul style={{ marginBottom: '20px', paddingLeft: '24px', listStyle: 'disc' }} {...props} />,
              ol: ({node, ...props}) => <ol style={{ marginBottom: '20px', paddingLeft: '24px' }} {...props} />,
              li: ({node, ...props}) => <li className="body-medium" style={{ marginBottom: '12px', lineHeight: '1.7' }} {...props} />,
              
              // Strong/Bold
              strong: ({node, ...props}) => <strong style={{ color: 'var(--brand-primary)', fontWeight: 700 }} {...props} />,
              
              // Emphasis/Italic
              em: ({node, ...props}) => <em style={{ color: 'var(--text-primary)' }} {...props} />,
              
              // Horizontal Rule
              hr: ({node, ...props}) => <hr style={{ border: 'none', borderTop: '2px solid var(--border-medium)', margin: '40px 0' }} {...props} />,
              
              // Blockquote
              blockquote: ({node, ...props}) => (
                <blockquote 
                  style={{
                    borderLeft: '4px solid var(--brand-primary)',
                    paddingLeft: '24px',
                    marginLeft: '0',
                    marginBottom: '24px',
                    fontStyle: 'italic',
                    color: 'var(--text-secondary)'
                  }} 
                  {...props} 
                />
              ),
              
              // Links
              a: ({node, ...props}) => (
                <a 
                  style={{ 
                    color: 'var(--brand-primary)', 
                    textDecoration: 'underline',
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.target.style.opacity = '1'}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...props} 
                />
              )
            }}
          >
            {data.content}
          </ReactMarkdown>
        </div>

        {/* Highlight Boxes (if provided) */}
        {data.highlights && data.highlights.length > 0 && (
          <div style={{ marginTop: '60px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {data.highlights.map((highlight, index) => {
              const bgColors = {
                info: 'rgba(217, 251, 6, 0.05)',
                warning: 'rgba(248, 212, 122, 0.1)',
                success: 'rgba(100, 200, 100, 0.1)'
              };
              const borderColors = {
                info: 'var(--brand-primary)',
                warning: 'var(--secondary-yellow)',
                success: '#64c864'
              };
              
              return (
                <div
                  key={index}
                  style={{
                    background: bgColors[highlight.type] || bgColors.info,
                    border: `2px solid ${borderColors[highlight.type] || borderColors.info}`,
                    borderRadius: '12px',
                    padding: '24px',
                    maxWidth: '900px',
                    margin: '0 auto',
                    width: '100%'
                  }}
                >
                  <p className="body-medium" style={{ margin: 0, lineHeight: '1.7' }}>
                    {highlight.message}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        .rich-text-content ul li::marker {
          color: var(--brand-primary);
        }
        
        .rich-text-content ol li::marker {
          color: var(--brand-primary);
          font-weight: 700;
        }
        
        @media (max-width: 767px) {
          .rich-text-content {
            font-size: 0.9rem;
          }
          
          section {
            padding: 60px 20px !important;
          }
          
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(200px, 1fr))"] {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default RichTextSection;
