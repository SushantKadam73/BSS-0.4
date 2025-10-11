import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const BankAccountsSection = ({ title, icon, data }) => {
  const IconComponent = icon ? LucideIcons[icon] : null;
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    });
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
          <h2 className="heading-1" style={{ marginBottom: '20px', color: 'var(--text-primary)' }}>
            {title}
          </h2>
          
          {/* Disclaimer */}
          {data.disclaimer && (
            <div style={{
              maxWidth: '700px',
              margin: '0 auto',
              padding: '20px 24px',
              background: 'rgba(217, 251, 6, 0.05)',
              border: '2px solid var(--brand-primary)',
              borderRadius: '12px'
            }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <LucideIcons.AlertCircle size={24} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <p className="body-medium" style={{ lineHeight: '1.6', margin: 0 }}>
                  {data.disclaimer}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bank Account Cards */}
        {data.accounts && data.accounts.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '32px',
            marginBottom: '60px'
          }}>
            {data.accounts.map((account, index) => (
              <div
                key={index}
                style={{
                  background: 'var(--bg-page)',
                  border: '2px solid var(--border-medium)',
                  borderRadius: '16px',
                  padding: '32px',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                className="bank-card"
              >
                {/* Accent Line */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: account.primary 
                    ? 'linear-gradient(90deg, var(--brand-primary) 0%, var(--secondary-yellow) 100%)'
                    : 'var(--border-medium)'
                }} />

                {/* Bank Header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '24px',
                  paddingBottom: '16px',
                  borderBottom: '2px solid var(--border-medium)'
                }}>
                  <h3 className="heading-5" style={{ color: 'var(--brand-primary)' }}>
                    {account.bank}
                  </h3>
                  {account.primary && (
                    <div style={{
                      padding: '6px 12px',
                      background: 'var(--brand-primary)',
                      borderRadius: '20px',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: 'var(--bg-page)'
                    }}>
                      Primary
                    </div>
                  )}
                  {account.forInternational && (
                    <div style={{
                      padding: '6px 12px',
                      background: 'rgba(217, 251, 6, 0.1)',
                      border: '1px solid var(--brand-primary)',
                      borderRadius: '20px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      color: 'var(--brand-primary)'
                    }}>
                      International
                    </div>
                  )}
                </div>

                {/* Account Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Account Name */}
                  <div>
                    <div className="caption" style={{ marginBottom: '6px', color: 'var(--brand-primary)' }}>
                      ACCOUNT NAME
                    </div>
                    <div className="body-medium" style={{ fontWeight: 600 }}>
                      {account.accountName}
                    </div>
                  </div>

                  {/* Account Number */}
                  <div>
                    <div className="caption" style={{ marginBottom: '6px', color: 'var(--brand-primary)' }}>
                      ACCOUNT NUMBER
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="body-medium" style={{
                        fontFamily: 'monospace',
                        background: 'var(--secondary-olive)',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        fontWeight: 600,
                        flex: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {account.accountNumber}
                      </div>
                      {account.accountNumber && account.accountNumber.length < 50 && (
                        <button
                          onClick={() => copyToClipboard(account.accountNumber, `acc-${index}`)}
                          style={{
                            padding: '10px',
                            background: copiedField === `acc-${index}` ? 'var(--brand-primary)' : 'var(--secondary-olive)',
                            border: '1px solid var(--border-medium)',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Copy account number"
                        >
                          {copiedField === `acc-${index}` ? (
                            <LucideIcons.Check size={16} color="var(--bg-page)" />
                          ) : (
                            <LucideIcons.Copy size={16} color="var(--brand-primary)" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* IFSC and SWIFT */}
                  <div style={{ display: 'grid', gridTemplateColumns: account.swiftCode ? '1fr 1fr' : '1fr', gap: '20px' }}>
                    {/* IFSC Code */}
                    <div>
                      <div className="caption" style={{ marginBottom: '6px', color: 'var(--brand-primary)' }}>
                        IFSC CODE
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="body-small" style={{
                          fontFamily: 'monospace',
                          fontWeight: 600,
                          background: 'var(--secondary-olive)',
                          padding: '8px 12px',
                          borderRadius: '6px',
                          flex: 1
                        }}>
                          {account.ifscCode}
                        </div>
                        {account.ifscCode && account.ifscCode.length === 11 && (
                          <button
                            onClick={() => copyToClipboard(account.ifscCode, `ifsc-${index}`)}
                            style={{
                              padding: '8px',
                              background: copiedField === `ifsc-${index}` ? 'var(--brand-primary)' : 'transparent',
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              transition: 'all 0.3s ease'
                            }}
                            title="Copy IFSC code"
                          >
                            {copiedField === `ifsc-${index}` ? (
                              <LucideIcons.Check size={14} color="var(--bg-page)" />
                            ) : (
                              <LucideIcons.Copy size={14} color="var(--brand-primary)" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* SWIFT Code */}
                    {account.swiftCode && (
                      <div>
                        <div className="caption" style={{ marginBottom: '6px', color: 'var(--brand-primary)' }}>
                          SWIFT CODE
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="body-small" style={{
                            fontFamily: 'monospace',
                            fontWeight: 600,
                            background: 'var(--secondary-olive)',
                            padding: '8px 12px',
                            borderRadius: '6px',
                            flex: 1
                          }}>
                            {account.swiftCode}
                          </div>
                          <button
                            onClick={() => copyToClipboard(account.swiftCode, `swift-${index}`)}
                            style={{
                              padding: '8px',
                              background: copiedField === `swift-${index}` ? 'var(--brand-primary)' : 'transparent',
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              transition: 'all 0.3s ease'
                            }}
                            title="Copy SWIFT code"
                          >
                            {copiedField === `swift-${index}` ? (
                              <LucideIcons.Check size={14} color="var(--bg-page)" />
                            ) : (
                              <LucideIcons.Copy size={14} color="var(--brand-primary)" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Branch */}
                  {account.branch && (
                    <div>
                      <div className="caption" style={{ marginBottom: '6px', color: 'var(--brand-primary)' }}>
                        BRANCH
                      </div>
                      <div className="body-small">
                        {account.branch}
                      </div>
                    </div>
                  )}

                  {/* Note */}
                  {account.note && (
                    <div style={{
                      marginTop: '8px',
                      padding: '12px',
                      background: 'rgba(217, 251, 6, 0.05)',
                      borderRadius: '8px',
                      borderLeft: '3px solid var(--brand-primary)'
                    }}>
                      <p className="body-small" style={{ margin: 0, fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                        {account.note}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Instructions */}
        {data.instructions && (
          <div style={{
            background: 'var(--bg-page)',
            border: '2px solid var(--border-medium)',
            borderRadius: '16px',
            padding: '40px',
            marginBottom: '40px',
            maxWidth: '900px',
            margin: '0 auto 40px'
          }}>
            <h3 className="heading-4" style={{ marginBottom: '24px', color: 'var(--brand-primary)' }}>
              Instructions
            </h3>
            <div className="instructions-content">
              <ReactMarkdown
                components={{
                  p: ({node, ...props}) => <p className="body-medium" style={{ marginBottom: '16px', lineHeight: '1.7' }} {...props} />,
                  ul: ({node, ...props}) => <ul style={{ marginBottom: '16px', paddingLeft: '24px', listStyle: 'disc' }} {...props} />,
                  ol: ({node, ...props}) => <ol style={{ marginBottom: '16px', paddingLeft: '24px' }} {...props} />,
                  li: ({node, ...props}) => <li className="body-medium" style={{ marginBottom: '8px', lineHeight: '1.7' }} {...props} />,
                  strong: ({node, ...props}) => <strong style={{ color: 'var(--brand-primary)', fontWeight: 700 }} {...props} />
                }}
              >
                {data.instructions}
              </ReactMarkdown>
            </div>
          </div>
        )}

        {/* Contact Information */}
        {data.contactInfo && (
          <div style={{
            background: 'var(--bg-page)',
            border: '2px solid var(--border-medium)',
            borderRadius: '16px',
            padding: '40px',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            <h3 className="heading-4" style={{ marginBottom: '24px', color: 'var(--brand-primary)' }}>
              Contact Information
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {data.contactInfo.address && (
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <LucideIcons.MapPin size={20} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <p className="body-medium" style={{ margin: 0, lineHeight: '1.6' }}>
                    {data.contactInfo.address}
                  </p>
                </div>
              )}
              {data.contactInfo.email && data.contactInfo.email.length > 0 && (
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <LucideIcons.Mail size={20} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    {data.contactInfo.email.map((email, idx) => (
                      <a 
                        key={idx}
                        href={`mailto:${email}`}
                        className="body-medium"
                        style={{ 
                          display: 'block',
                          color: 'var(--brand-primary)',
                          textDecoration: 'none',
                          marginBottom: idx < data.contactInfo.email.length - 1 ? '8px' : '0'
                        }}
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {data.contactInfo.phone && data.contactInfo.phone.length > 0 && (
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <LucideIcons.Phone size={20} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    {data.contactInfo.phone.map((phone, idx) => (
                      <a 
                        key={idx}
                        href={`tel:${phone}`}
                        className="body-medium"
                        style={{ 
                          display: 'block',
                          color: 'var(--brand-primary)',
                          textDecoration: 'none',
                          marginBottom: idx < data.contactInfo.phone.length - 1 ? '8px' : '0'
                        }}
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {data.contactInfo.whatsapp && (
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <LucideIcons.MessageCircle size={20} color="var(--brand-primary)" />
                  <span className="body-medium">{data.contactInfo.whatsapp}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .bank-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(217, 251, 6, 0.15);
          border-color: var(--brand-primary);
        }
        
        .instructions-content ul li::marker {
          color: var(--brand-primary);
        }
        
        @media (max-width: 767px) {
          section {
            padding: 60px 20px !important;
          }
          
          .bank-card {
            padding: 24px !important;
          }
          
          div[style*="gridTemplateColumns: repeat(auto-fit, minmax(350px, 1fr))"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default BankAccountsSection;
