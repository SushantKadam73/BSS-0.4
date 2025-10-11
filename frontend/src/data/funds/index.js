/**
 * Fund Registry - Central export for all fund data
 * Replaces funds.json with code-embedded data structure
 */

import { AFFDF_DATA } from './armed-forces-flag-day-fund.js';
import { BKV_DATA } from './bharat-ke-veer.js';
import { NDF_DATA } from './national-defence-fund.js';

// All funds array
export const ALL_FUNDS = [
  AFFDF_DATA,
  BKV_DATA,
  NDF_DATA
];

/**
 * Get fund by slug
 * @param {String} slug - Fund slug (e.g., "armed-forces-flag-day-fund")
 * @returns {Object|undefined} - Fund data object
 */
export const getFundBySlug = (slug) => {
  return ALL_FUNDS.find(fund => fund.meta.slug === slug);
};

/**
 * Get funds by category
 * @param {String} category - Category name (e.g., "Veterans & Widows")
 * @returns {Array} - Array of fund objects
 */
export const getFundsByCategory = (category) => {
  if (!category || category === 'all') {
    return ALL_FUNDS;
  }
  return ALL_FUNDS.filter(fund => fund.meta.category === category);
};

/**
 * Get all unique categories
 * @returns {Array} - Array of category names
 */
export const getAllCategories = () => {
  const categories = ALL_FUNDS.map(fund => fund.meta.category);
  return ['all', ...new Set(categories)];
};

/**
 * Get fund by ID
 * @param {String} id - Fund ID (e.g., "affdf")
 * @returns {Object|undefined} - Fund data object
 */
export const getFundById = (id) => {
  return ALL_FUNDS.find(fund => fund.meta.id === id);
};

/**
 * Search funds by query
 * @param {String} query - Search query
 * @returns {Array} - Array of matching funds
 */
export const searchFunds = (query) => {
  if (!query) return ALL_FUNDS;
  
  const lowerQuery = query.toLowerCase();
  
  return ALL_FUNDS.filter(fund => {
    return (
      fund.meta.name.toLowerCase().includes(lowerQuery) ||
      fund.meta.shortName.toLowerCase().includes(lowerQuery) ||
      fund.meta.tagline.toLowerCase().includes(lowerQuery) ||
      fund.meta.managedBy.toLowerCase().includes(lowerQuery) ||
      fund.meta.category.toLowerCase().includes(lowerQuery)
    );
  });
};

/**
 * Get total aggregated impact stats
 * @returns {Object} - Aggregated stats across all funds
 */
export const getAggregatedImpact = () => {
  return ALL_FUNDS.reduce((acc, fund) => {
    return {
      totalDisbursed: acc.totalDisbursed + (fund.impact.totalDisbursed || 0),
      totalBeneficiaries: acc.totalBeneficiaries + (fund.impact.beneficiariesSupported || 0),
      totalCollection: acc.totalCollection + (fund.impact.yearlyCollection || 0)
    };
  }, {
    totalDisbursed: 0,
    totalBeneficiaries: 0,
    totalCollection: 0
  });
};
