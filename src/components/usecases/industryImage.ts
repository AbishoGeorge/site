import { images, type ImageRecord } from '../../content/images';

/**
 * The scene illustration (3:2) for each use case, by industry id: the top of its card on /use-cases/ and, larger,
 * under the title in the use case panel. Illustrative only, like the examples themselves.
 */
export const industryImage: Record<string, ImageRecord> = {
  cybersecurity: images.scene16BankSecurity,
  'b2b-software': images.scene17FinanceSoftware,
  'it-services': images.scene18Acquisition,
  logistics: images.scene19Warehouse,
  fintech: images.scene20CrossBorder,
  'hr-staffing': images.scene21Hiring,
  healthcare: images.scene22DigitalHospital,
  industrial: images.scene23PackagingLine,
  'erp-testing': images.scene24ErpMigration,
};
