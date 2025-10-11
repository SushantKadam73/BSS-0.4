import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';

const MediaGallerySection = ({ title, icon, data }) => {
  const IconComponent = icon ? LucideIcons[icon] : null;
  const [selectedImage, setSelectedImage] = useState(null);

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
          <h2 className="heading-2" style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>
            {title}
          </h2>
          {data.description && (
            <p className="body-medium" style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-secondary)' }}>
              {data.description}
            </p>
          )}
        </div>

        {/* Media Grid */}
        {data.items && data.items.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '24px',
            marginBottom: '60px'
          }}>
            {data.items.map((item, index) => (
              <div
                key={index}
                style={{
                  background: 'var(--secondary-olive)',
                  border: '2px solid var(--border-medium)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                className="media-item"
                onClick={() => setSelectedImage(item)}
              >
                {item.type === 'image' && (
                  <>
                    <div style={{ 
                      aspectRatio: '16/10', 
                      overflow: 'hidden',
                      background: 'var(--bg-page)'
                    }}>
                      <img
                        src={item.src}
                        alt={item.alt || item.caption}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease'
                        }}
                        className="media-image"
                      />
                    </div>
                    {item.caption && (
                      <div style={{ padding: '16px' }}>
                        <p className="body-small" style={{ margin: 0, lineHeight: '1.5' }}>
                          {item.caption}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Placeholder Information */}
        {data.placeholders && data.placeholders.length > 0 && (
          <div>
            <h3 className="heading-4" style={{ marginBottom: '32px', textAlign: 'center', color: 'var(--brand-primary)' }}>
              Future Media Content
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}>
              {data.placeholders.map((placeholder, index) => (
                <div
                  key={index}
                  style={{
                    background: 'var(--secondary-olive)',
                    border: '2px dashed var(--border-medium)',
                    borderRadius: '12px',
                    padding: '32px 24px',
                    textAlign: 'center'
                  }}
                >
                  <LucideIcons.ImagePlus size={40} color="var(--text-secondary)" style={{ marginBottom: '16px', opacity: 0.5 }} />
                  <h4 className="heading-6" style={{ marginBottom: '12px', color: 'var(--brand-primary)' }}>
                    {placeholder.title}
                  </h4>
                  <p className="body-small" style={{ marginBottom: '12px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    {placeholder.description}
                  </p>
                  <div className="caption" style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    Expected: {placeholder.quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            cursor: 'pointer'
          }}
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'var(--brand-primary)',
              border: 'none',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <LucideIcons.X size={24} color="var(--bg-page)" />
          </button>
          
          <div style={{ maxWidth: '1200px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }} onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt || selectedImage.caption}
              style={{
                maxWidth: '100%',
                maxHeight: 'calc(90vh - 80px)',
                objectFit: 'contain',
                borderRadius: '8px'
              }}
            />
            {selectedImage.caption && (
              <p className="body-medium" style={{ 
                marginTop: '24px', 
                color: 'var(--text-primary)', 
                textAlign: 'center',
                maxWidth: '700px'
              }}>
                {selectedImage.caption}
              </p>
            )}
          </div>
        </div>
      )}

      <style>{`
        .media-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(217, 251, 6, 0.15);
          border-color: var(--brand-primary);
        }
        
        .media-item:hover .media-image {
          transform: scale(1.05);
        }
        
        @media (max-width: 767px) {
          section {
            padding: 60px 20px !important;
          }
          
          div[style*="gridTemplateColumns: repeat(auto-fill, minmax(300px, 1fr))"] {
            grid-template-columns: 1fr !important;
          }
          
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(280px, 1fr))"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default MediaGallerySection;
