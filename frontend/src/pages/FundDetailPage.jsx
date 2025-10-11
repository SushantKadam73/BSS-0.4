import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';

// Import new architecture components
import FundDetailLayout from '../components/fund/FundDetailLayout';
import SectionNav from '../components/fund/SectionNav';
import GratitudeSection from '../components/fund/GratitudeSection';
import ContributeCTA from '../components/fund/ContributeCTA';

// Import section components registry
import { SECTION_COMPONENTS } from '../components/fund/sections';

// Import fund data from new JS modules
import { getFundBySlug } from '../data/funds/index.js';

const FundDetailPage = () => {
  const { slug } = useParams();

  // Get fund from new data structure
  const fund = useMemo(() => {
    return getFundBySlug(slug);
  }, [slug]);

  if (!fund) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-page)', padding: '80px 20px' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="heading-2" style={{ marginBottom: '20px' }}>Fund Not Found</h1>
          <p className="body-medium">The fund you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <FundDetailLayout
      fund={fund}
      leftNav={<SectionNav sections={fund.sections} />}
      rightContent={
        <>
          {/* Render all sections dynamically */}
          {fund.sections.map((section) => {
            const SectionComponent = SECTION_COMPONENTS[section.component];
            
            if (!SectionComponent) {
              console.warn(`Component "${section.component}" not found for section "${section.id}"`);
              return null;
            }

            return (
              <div key={section.id} id={section.id}>
                <SectionComponent
                  title={section.title}
                  icon={section.icon}
                  data={section.data}
                />
              </div>
            );
          })}

          {/* Gratitude Section */}
          <GratitudeSection data={fund.gratitude} />

          {/* Ready to Contribute CTA */}
          <ContributeCTA
            officialUrl={fund.meta.officialUrl}
            fundName={fund.meta.name}
            fundSlug={fund.meta.slug}
          />
        </>
      }
    />
  );
};

export default FundDetailPage;
