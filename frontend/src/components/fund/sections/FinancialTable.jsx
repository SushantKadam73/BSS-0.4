import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { formatCrores, formatRupees, formatIndianNumber } from '../../../utils/formatters';

const FinancialTable = ({ title, icon, data }) => {
  const [activeTab, setActiveTab] = useState('disbursements');
  const IconComponent = icon ? LucideIcons[icon] : null;
  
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

        {/* Tabs */}
        {(data.disbursements || data.collections || data.corpusGrowth) && (
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            marginBottom: '40px', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            {data.disbursements && (
              <button
                onClick={() => setActiveTab('disbursements')}
                style={{
                  padding: '12px 32px',
                  borderRadius: '10rem',
                  border: activeTab === 'disbursements' ? '2px solid var(--brand-primary)' : '2px solid var(--border-medium)',
                  background: activeTab === 'disbursements' ? 'var(--brand-primary)' : 'var(--bg-page)',
                  color: activeTab === 'disbursements' ? 'var(--bg-page)' : 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textTransform: 'uppercase'
                }}
              >
                Disbursements
              </button>
            )}
            {data.collections && (
              <button
                onClick={() => setActiveTab('collections')}
                style={{
                  padding: '12px 32px',
                  borderRadius: '10rem',
                  border: activeTab === 'collections' ? '2px solid var(--brand-primary)' : '2px solid var(--border-medium)',
                  background: activeTab === 'collections' ? 'var(--brand-primary)' : 'var(--bg-page)',
                  color: activeTab === 'collections' ? 'var(--bg-page)' : 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textTransform: 'uppercase'
                }}
              >
                Collections
              </button>
            )}
            {data.corpusGrowth && (
              <button
                onClick={() => setActiveTab('corpus')}
                style={{
                  padding: '12px 32px',
                  borderRadius: '10rem',
                  border: activeTab === 'corpus' ? '2px solid var(--brand-primary)' : '2px solid var(--border-medium)',
                  background: activeTab === 'corpus' ? 'var(--brand-primary)' : 'var(--bg-page)',
                  color: activeTab === 'corpus' ? 'var(--bg-page)' : 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textTransform: 'uppercase'
                }}
              >
                Corpus Growth
              </button>
            )}
          </div>
        )}

        {/* Disbursements Table */}
        {activeTab === 'disbursements' && data.disbursements && (
          <div style={{ 
            background: 'var(--bg-page)', 
            border: '2px solid var(--border-medium)', 
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '40px'
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--secondary-olive)', borderBottom: '2px solid var(--border-medium)' }}>
                    <th className="body-small" style={{ padding: '20px', textAlign: 'left', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                      Fiscal Year
                    </th>
                    {data.disbursements[0].disbursed !== undefined && (
                      <th className="body-small" style={{ padding: '20px', textAlign: 'right', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                        Disbursed
                      </th>
                    )}
                    {data.disbursements[0].receipts !== undefined && (
                      <th className="body-small" style={{ padding: '20px', textAlign: 'right', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                        Receipts
                      </th>
                    )}
                    {data.disbursements[0].expenditure !== undefined && (
                      <th className="body-small" style={{ padding: '20px', textAlign: 'right', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                        Expenditure
                      </th>
                    )}
                    {data.disbursements[0].beneficiaries !== undefined && (
                      <th className="body-small" style={{ padding: '20px', textAlign: 'right', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                        Beneficiaries
                      </th>
                    )}
                    {data.disbursements[0].avgPerBeneficiary !== undefined && (
                      <th className="body-small" style={{ padding: '20px', textAlign: 'right', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                        Avg/Beneficiary
                      </th>
                    )}
                    {data.disbursements[0].closingBalance !== undefined && (
                      <th className="body-small" style={{ padding: '20px', textAlign: 'right', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                        Closing Balance
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {data.disbursements.map((row, index) => (
                    <tr key={index} style={{ borderBottom: index < data.disbursements.length - 1 ? '1px solid var(--border-medium)' : 'none' }}>
                      <td className="body-medium" style={{ padding: '20px', fontWeight: 600 }}>
                        FY {row.fiscalYear}
                      </td>
                      {row.disbursed !== undefined && (
                        <td className="body-medium" style={{ padding: '20px', textAlign: 'right', fontFamily: 'monospace' }}>
                          {formatCrores(row.disbursed)}
                        </td>
                      )}
                      {row.receipts !== undefined && (
                        <td className="body-medium" style={{ padding: '20px', textAlign: 'right', fontFamily: 'monospace' }}>
                          {formatCrores(row.receipts)}
                        </td>
                      )}
                      {row.expenditure !== undefined && (
                        <td className="body-medium" style={{ padding: '20px', textAlign: 'right', fontFamily: 'monospace' }}>
                          {formatCrores(row.expenditure)}
                        </td>
                      )}
                      {row.beneficiaries !== undefined && (
                        <td className="body-medium" style={{ padding: '20px', textAlign: 'right', fontFamily: 'monospace' }}>
                          {formatIndianNumber(row.beneficiaries)}
                        </td>
                      )}
                      {row.avgPerBeneficiary !== undefined && (
                        <td className="body-medium" style={{ padding: '20px', textAlign: 'right', fontFamily: 'monospace' }}>
                          {formatRupees(row.avgPerBeneficiary)}
                        </td>
                      )}
                      {row.closingBalance !== undefined && (
                        <td className="body-medium" style={{ padding: '20px', textAlign: 'right', fontFamily: 'monospace', color: 'var(--brand-primary)', fontWeight: 700 }}>
                          {formatCrores(row.closingBalance)}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Collections Table */}
        {activeTab === 'collections' && data.collections && (
          <div style={{ 
            background: 'var(--bg-page)', 
            border: '2px solid var(--border-medium)', 
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '40px'
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--secondary-olive)', borderBottom: '2px solid var(--border-medium)' }}>
                    <th className="body-small" style={{ padding: '20px', textAlign: 'left', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                      Fiscal Year
                    </th>
                    <th className="body-small" style={{ padding: '20px', textAlign: 'right', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                      Amount Collected
                    </th>
                    {data.collections[0].breakdown && (
                      <th className="body-small" style={{ padding: '20px', textAlign: 'left', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                        Breakdown
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {data.collections.map((row, index) => (
                    <tr key={index} style={{ borderBottom: index < data.collections.length - 1 ? '1px solid var(--border-medium)' : 'none' }}>
                      <td className="body-medium" style={{ padding: '20px', fontWeight: 600 }}>
                        FY {row.fiscalYear}
                      </td>
                      <td className="body-medium" style={{ padding: '20px', textAlign: 'right', fontFamily: 'monospace', color: 'var(--brand-primary)', fontWeight: 700 }}>
                        {formatCrores(row.amount)}
                      </td>
                      {row.breakdown && (
                        <td className="body-small" style={{ padding: '20px', color: 'var(--text-secondary)' }}>
                          {row.breakdown}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Corpus Growth Table */}
        {activeTab === 'corpus' && data.corpusGrowth && (
          <div style={{ 
            background: 'var(--bg-page)', 
            border: '2px solid var(--border-medium)', 
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '40px'
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--secondary-olive)', borderBottom: '2px solid var(--border-medium)' }}>
                    <th className="body-small" style={{ padding: '20px', textAlign: 'left', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                      Year
                    </th>
                    <th className="body-small" style={{ padding: '20px', textAlign: 'right', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-primary)' }}>
                      Corpus
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.corpusGrowth.map((row, index) => (
                    <tr key={index} style={{ borderBottom: index < data.corpusGrowth.length - 1 ? '1px solid var(--border-medium)' : 'none' }}>
                      <td className="body-medium" style={{ padding: '20px', fontWeight: 600 }}>
                        {row.year}
                      </td>
                      <td className="body-medium" style={{ padding: '20px', textAlign: 'right', fontFamily: 'monospace', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '1.1rem' }}>
                        {formatCrores(row.corpus)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tax Benefit Callout */}
        {data.taxBenefit && (
          <div style={{
            background: 'rgba(217, 251, 6, 0.05)',
            border: '2px solid var(--brand-primary)',
            borderRadius: '12px',
            padding: '32px',
            marginBottom: '40px',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <LucideIcons.Info size={32} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '4px' }} />
              <div>
                <h3 className="heading-5" style={{ marginBottom: '12px', color: 'var(--brand-primary)' }}>
                  Tax Benefit Information
                </h3>
                <p className="body-medium" style={{ marginBottom: '12px', lineHeight: '1.7' }}>
                  {data.taxBenefit.description}
                </p>
                <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', marginTop: '16px' }}>
                  {data.taxBenefit.section && (
                    <div>
                      <div className="caption" style={{ color: 'var(--brand-primary)', marginBottom: '4px' }}>
                        SECTION
                      </div>
                      <div className="body-medium" style={{ fontWeight: 700 }}>
                        {data.taxBenefit.section}
                      </div>
                    </div>
                  )}
                  {data.taxBenefit.deduction && (
                    <div>
                      <div className="caption" style={{ color: 'var(--brand-primary)', marginBottom: '4px' }}>
                        DEDUCTION
                      </div>
                      <div className="body-medium" style={{ fontWeight: 700 }}>
                        {data.taxBenefit.deduction}
                      </div>
                    </div>
                  )}
                  {data.taxBenefit.pan && (
                    <div>
                      <div className="caption" style={{ color: 'var(--brand-primary)', marginBottom: '4px' }}>
                        PAN
                      </div>
                      <div className="body-medium" style={{ fontWeight: 700, fontFamily: 'monospace' }}>
                        {data.taxBenefit.pan}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notable Points */}
        {data.notablePoints && data.notablePoints.length > 0 && (
          <div style={{ maxWidth: '900px', margin: '40px auto 0' }}>
            <h3 className="heading-5" style={{ marginBottom: '20px', color: 'var(--brand-primary)' }}>
              Important Notes
            </h3>
            <ul style={{ paddingLeft: '24px', listStyle: 'disc' }}>
              {data.notablePoints.map((point, index) => (
                <li key={index} className="body-medium" style={{ marginBottom: '12px', lineHeight: '1.7' }}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <style>{`
        table td, table th {
          white-space: nowrap;
        }
        
        @media (max-width: 767px) {
          section {
            padding: 60px 20px !important;
          }
          
          table {
            font-size: 0.85rem;
          }
          
          table td, table th {
            padding: 12px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FinancialTable;
