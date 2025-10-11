/**
 * Section Components Registry
 * Maps section.component string to actual React component
 */

import RichTextSection from './RichTextSection';
import FinancialTable from './FinancialTable';
import TimelineSection from './TimelineSection';
import BankAccountsSection from './BankAccountsSection';
import MediaGallerySection from './MediaGallerySection';
import SourceListSection from './SourceListSection';

export const SECTION_COMPONENTS = {
  RichText: RichTextSection,
  FinancialTable: FinancialTable,
  Timeline: TimelineSection,
  BankAccounts: BankAccountsSection,
  MediaGallery: MediaGallerySection,
  SourceList: SourceListSection
};

/**
 * Get component by name
 * @param {String} componentName - Name of the component
 * @returns {React.Component|null} - Component or null if not found
 */
export const getComponent = (componentName) => {
  return SECTION_COMPONENTS[componentName] || null;
};

/**
 * Check if component exists
 * @param {String} componentName - Name of the component
 * @returns {Boolean} - True if component exists
 */
export const hasComponent = (componentName) => {
  return componentName in SECTION_COMPONENTS;
};
