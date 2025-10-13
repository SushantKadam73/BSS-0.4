import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Filter, ExternalLink } from 'lucide-react';

// Import fund data from new structure
import { ALL_FUNDS, getAllCategories } from '../data/funds/index.js';
import { formatCrores, formatIndianNumber } from '../utils/formatters';

const FundDirectoryPage = () => {
  const [funds] = useState(ALL_FUNDS);
  const [filteredFunds, setFilteredFunds] = useState(ALL_FUNDS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();
  const { search } = useLocation();

  // Read category from query string
  useEffect(() => {
    const params = new URLSearchParams(search);
    const cat = params.get('category');
    if (cat) setSelectedCategory(cat);
  }, [search]);

  useEffect(() => {
    let result = funds;

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(fund => fund.meta.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      result = result.filter(fund =>
        fund.meta.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fund.meta.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fund.meta.tagline?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fund.meta.managedBy?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fund.beneficiaryTypes?.some(type => type.toLowerCase().includes(searchTerm.toLowerCase())) ||
        fund.supportTypes?.some(type => type.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredFunds(result);
  }, [searchTerm, selectedCategory, funds]);

  const categories = getAllCategories();

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh', paddingTop: '80px' }}>
      {/* Header */}
      <section style={{ padding: '80px 40px 60px', background: 'var(--secondary-olive)' }}>
        <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto' }}>
          <div className="caption" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>FUND DIRECTORY</div>
          <h1 className="heading-1" style={{ marginBottom: '20px' }}>Explore All Funds</h1>
          <p className="body-large" style={{ maxWidth: '700px' }}>
            Comprehensive directory of government-backed welfare funds for Indian Armed Forces
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section style={{ padding: '60px 40px' }}>
        <div className="container-custom" style={{ maxWidth: '87.5rem', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
            {/* Search */}
            <div style={{ flex: '1 1 300px', position: 'relative' }}>
              <Search size={20} color="var(--text-secondary)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search funds..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '14px 16px 14px 48px',
                  background: 'var(--secondary-olive)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '10rem',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  fontFamily: 'Inter, Arial, sans-serif'
                }}
              />
            </div>

            {/* Category Filter */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '12px 24px',
                    borderRadius: '10rem',
                    border: selectedCategory === cat ? '1px solid var(--brand-primary)' : '1px solid var(--border-medium)',
                    background: selectedCategory === cat ? 'var(--brand-primary)' : 'var(--secondary-olive)',
                    color: selectedCategory === cat ? 'var(--text-inverse)' : 'var(--text-primary)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    textTransform: 'capitalize'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <p className="body-small" style={{ marginBottom: '40px' }}>
            Showing {filteredFunds.length} of {funds.length} funds
          </p>

          {/* Funds Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {filteredFunds.map(fund => (
              <div
                key={fund.meta.id}
                style={{
                  background: 'var(--secondary-olive)',
                  border: '2px solid var(--border-medium)',
                  borderRadius: '12px',
                  padding: '40px',
                  display: 'grid',
                  gridTemplateColumns: '1fr auto',
                  gap: '40px',
                  alignItems: 'center',
                  transition: 'all 0.3s ease'
                }}
                className="hover-scale fund-card"
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <h2 className="heading-3">{fund.meta.shortName}</h2>
                    <span className="caption" style={{
                      padding: '4px 12px',
                      background: 'rgba(217, 251, 6, 0.1)',
                      borderRadius: '4px',
                      color: 'var(--brand-primary)'
                    }}>
                      {fund.meta.category}
                    </span>
                  </div>

                  <p className="body-small" style={{ marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.05em' }}>
                    {fund.meta.tagline}
                  </p>

                  <p className="body-medium" style={{ marginBottom: '16px', lineHeight: '1.6' }}>
                    Managed by {fund.meta.managedBy}
                  </p>

                  {/* Beneficiary Types */}
                  {fund.beneficiaryTypes && fund.beneficiaryTypes.length > 0 && (
                    <div style={{ marginBottom: '24px' }}>
                      <div className="caption" style={{ marginBottom: '8px', color: 'var(--brand-primary)' }}>
                        SERVES
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {fund.beneficiaryTypes.slice(0, 4).map((type, idx) => (
                          <span
                            key={idx}
                            style={{
                              padding: '4px 12px',
                              background: 'var(--bg-page)',
                              border: '1px solid var(--border-medium)',
                              borderRadius: '16px',
                              fontSize: '0.75rem',
                              fontWeight: 500
                            }}
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                    <div>
                      <div className="heading-6" style={{ marginBottom: '4px' }}>
                        {fund.impact.totalDisbursed ? formatCrores(fund.impact.totalDisbursed) : 
                         fund.impact.totalCorpus ? formatCrores(fund.impact.totalCorpus) : '—'}
                      </div>
                      <div className="caption">
                        {fund.impact.fiscalYear ? `Disbursed (FY ${fund.impact.fiscalYear})` : 'Total Corpus'}
                      </div>
                    </div>
                    <div>
                      <div className="heading-6" style={{ marginBottom: '4px' }}>
                        {formatIndianNumber(fund.impact.beneficiariesSupported || 0)}
                      </div>
                      <div className="caption">Beneficiaries</div>
                    </div>
                    <div>
                      <div className="heading-6" style={{ marginBottom: '4px' }}>
                        {fund.meta.establishedYear}
                      </div>
                      <div className="caption">Established</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '180px' }}>
                  <button onClick={() => navigate(`/funds/${fund.meta.slug}`)} className="btn-primary">
                    View Details
                  </button>
                  <a href={fund.meta.officialUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', textDecoration: 'none' }}>
                    Official Site
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 767px) {
          .fund-card {
            grid-template-columns: 1fr !important;
          }
        }
        input:focus {
          outline: none;
          border-color: var(--brand-primary);
        }
      `}</style>
    </div>
  );
};

export default FundDirectoryPage;