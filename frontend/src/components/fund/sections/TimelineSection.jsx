import React from 'react';
import * as LucideIcons from 'lucide-react';

const TimelineSection = ({ title, icon, data }) => {
  const IconComponent = icon ? LucideIcons[icon] : null;
  
  return (
    <section style={{ padding: '80px 40px', background: 'var(--bg-page)' }}>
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
          <h2 className="heading-2" style={{ color: 'var(--text-primary)' }}>
            {title}
          </h2>
        </div>

        {/* Timeline */}
        <div className="timeline-container">
          {data.events && data.events.map((event, index) => (
            <div 
              key={index} 
              className="timeline-item"
              style={{
                display: 'flex',
                gap: '40px',
                marginBottom: index < data.events.length - 1 ? '60px' : '0',
                position: 'relative',
                paddingLeft: '80px'
              }}
            >
              {/* Year Marker */}
              <div style={{
                position: 'absolute',
                left: '0',
                top: '0',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'var(--secondary-olive)',
                border: '3px solid var(--brand-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '0.85rem',
                color: 'var(--brand-primary)',
                zIndex: 2
              }}>
                {event.year}
              </div>

              {/* Connecting Line */}
              {index < data.events.length - 1 && (
                <div style={{
                  position: 'absolute',
                  left: '29px',
                  top: '60px',
                  width: '2px',
                  height: 'calc(100% + 0px)',
                  background: 'linear-gradient(180deg, var(--brand-primary) 0%, var(--border-medium) 100%)',
                  zIndex: 1
                }} />
              )}

              {/* Content */}
              <div style={{ flex: 1 }}>
                {/* Date if available */}
                {event.date && (
                  <div className="caption" style={{ color: 'var(--brand-primary)', marginBottom: '8px' }}>
                    {event.date}
                  </div>
                )}

                {/* Title */}
                <h3 className="heading-4" style={{ marginBottom: '12px' }}>
                  {event.title}
                </h3>

                {/* Description */}
                <p className="body-medium" style={{ marginBottom: '20px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                  {event.description}
                </p>

                {/* Image or Placeholder */}
                <div style={{
                  background: 'var(--secondary-olive)',
                  border: '2px solid var(--border-medium)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  aspectRatio: event.image ? 'auto' : '16/9',
                  maxWidth: '600px'
                }}>
                  {event.image ? (
                    <img 
                      src={event.image} 
                      alt={event.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '40px 20px',
                      textAlign: 'center'
                    }}>
                      <LucideIcons.ImageOff size={48} color="var(--text-secondary)" style={{ marginBottom: '16px', opacity: 0.5 }} />
                      <p className="body-small" style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                        {event.imagePlaceholder || 'Image placeholder - to be added'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .timeline-item {
            padding-left: 60px !important;
            gap: 20px !important;
            margin-bottom: 40px !important;
          }
          
          .timeline-item > div:first-child {
            width: 50px !important;
            height: 50px !important;
            font-size: 0.75rem !important;
          }
          
          .timeline-item ~ div[style*="left: 29px"] {
            left: 24px !important;
          }
          
          section {
            padding: 60px 20px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default TimelineSection;
