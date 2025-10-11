import React from 'react';

const BankTable = ({ rows = [] }) => {
  if (!rows?.length) return null;
  return (
    <section style={{ padding: '80px 40px', background: 'var(--secondary-olive)' }}>
      <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="caption" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
            DONATION CHANNELS
          </div>
          <h2 className="heading-1" style={{ marginBottom: '20px' }}>
            Official Banking Partners
          </h2>
          <p className="body-large" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
            Use these verified banking details for direct contributions to the fund
          </p>
        </div>

        {/* Bank Cards Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '32px' 
        }}>
          {rows.map((bank, idx) => (
            <div
              key={idx}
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
              {/* Bank Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '24px',
                paddingBottom: '16px',
                borderBottom: '2px solid var(--border-medium)'
              }}>
                <h3 className="heading-4" style={{ color: 'var(--brand-primary)' }}>
                  {bank.bank || bank.label}
                </h3>
                <div style={{
                  padding: '6px 12px',
                  background: 'var(--secondary-olive)',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  color: 'var(--brand-primary)'
                }}>
                  {bank.label}
                </div>
              </div>

              {/* Account Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div className="caption" style={{ marginBottom: '4px', color: 'var(--brand-primary)' }}>
                    ACCOUNT NAME
                  </div>
                  <div className="body-medium" style={{ fontWeight: 600 }}>
                    {bank.account_name}
                  </div>
                </div>

                <div>
                  <div className="caption" style={{ marginBottom: '4px', color: 'var(--brand-primary)' }}>
                    ACCOUNT NUMBER
                  </div>
                  <div className="body-medium" style={{ 
                    fontFamily: 'monospace', 
                    background: 'var(--secondary-olive)',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    fontWeight: 600
                  }}>
                    {bank.account_number}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <div className="caption" style={{ marginBottom: '4px', color: 'var(--brand-primary)' }}>
                      IFSC CODE
                    </div>
                    <div className="body-small" style={{ 
                      fontFamily: 'monospace',
                      fontWeight: 600,
                      background: 'var(--secondary-olive)',
                      padding: '6px 8px',
                      borderRadius: '6px'
                    }}>
                      {bank.ifsc}
                    </div>
                  </div>

                  {bank.swift && (
                    <div>
                      <div className="caption" style={{ marginBottom: '4px', color: 'var(--brand-primary)' }}>
                        SWIFT CODE
                      </div>
                      <div className="body-small" style={{ 
                        fontFamily: 'monospace',
                        fontWeight: 600,
                        background: 'var(--secondary-olive)',
                        padding: '6px 8px',
                        borderRadius: '6px'
                      }}>
                        {bank.swift}
                      </div>
                    </div>
                  )}
                </div>

                {bank.branch && (
                  <div>
                    <div className="caption" style={{ marginBottom: '4px', color: 'var(--brand-primary)' }}>
                      BRANCH
                    </div>
                    <div className="body-small">{bank.branch}</div>
                  </div>
                )}
              </div>

              {/* Accent Line */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, var(--brand-primary) 0%, var(--secondary-yellow) 100%)'
              }} />
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: '60px',
          padding: '24px',
          background: 'rgba(217, 251, 6, 0.05)',
          border: '2px solid var(--border-medium)',
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <p className="body-medium" style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>
            <strong style={{ color: 'var(--brand-primary)' }}>Important:</strong> Always verify account details on the official fund portal before making any contributions.
          </p>
          <p className="caption" style={{ color: 'var(--text-secondary)' }}>
            Contributions are eligible for tax benefits under Section 80G of the Income Tax Act
          </p>
        </div>
      </div>

      <style>{`
        .bank-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(217, 251, 6, 0.15);
          border-color: var(--brand-primary);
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

export default BankTable;
