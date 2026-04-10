const remCardImage = '/images/products/RENm1.webp'
const takeoutCardImage = '/images/products/takeout1.webp'
const acquisitionCardImage = '/images/products/acqui1.webp'

const remPageImage = '/images/products/REM-Products.webp'
const takeoutPageImage = '/images/products/takeout-products.webp'
const acquisitionPageImage = '/images/products/AQ-Products.webp'

const productREM = '/images/products/our_products_REM.webp'
const productRET = '/images/products/our_products_RET.webp'
const productREA = '/images/products/our_products_REA.webp'

export const productSections = [
  {
    id: 'product-mortgage',
    title: 'SANGLA TITULO',
    cardTitle: 'Real Estate Loan',
    description:
      "Make the most of your property's value. We accept lot, residential, and commercial assets as collateral for loan.",
    cardDescription:
      'Use your property as collateral for residential or commercial financing with transparent terms and clear next steps.',
    image: remPageImage,
    sectionBgImage: remCardImage,
    thumbImage: productREM,
    ctaLabel: 'Start Application',
    reverse: false,
    processBg: 'bg-gray-50',
    highlights: [
      'Loan approval in 1 - 2 weeks',
      'Maximum approval up to 70% of the appraisal value',
      '0.9% interest rate',
      'Up to 120 months loan term',
    ],
    requirements: [
      'Copy of title (TCT / CCT)',
      'Latest copy of Tax Declaration, Real Estate Tax Receipt, and Tax Clearance (Land and Building)',
      'Vicinity map',
      'Two valid IDs of borrower and co-borrower',
      'Application Form',
      'Source of Income',
    ],
    steps: [
      'Submit application and initial documents',
      'Credit and financial assessment',
      'Property appraisal and verification',
      'Approval and loan agreement signing',
      'Fund disbursement',
    ],
  },
  {
    id: 'product-takeout',
    title: 'REAL ESTATE TAKE-OUT',
    cardTitle: 'Real Estate Take-out',
    description:
      "Switch your housing loan to us. Allow us to reassess your asset's current value to get additional funding for your business needs.",
    cardDescription:
      'Refinance an existing property loan into a clearer structure and unlock extra funding based on updated appraisal value.',
    image: takeoutPageImage,
    sectionBgImage: takeoutCardImage,
    thumbImage: productRET,
    ctaLabel: 'Get Refinance Quote',
    reverse: true,
    processBg: 'bg-white',
    highlights: [
      'Loan approval in 1 - 2 weeks',
      'Maximum approval up to 70% of the appraisal value',
      '0.9% interest rate',
      'Up to 120 months loan term',
    ],
    requirements: [
      'Copy of title (TCT / CCT)',
      'Latest copy of Tax Declaration, Real Estate Tax Receipt, and Tax Clearance (Land and Building)',
      'Vicinity map',
      'Latest copy of SOA from bank or financing',
      'Application Form',
      'Source of Income',
    ],
    steps: [
      'Submit application and initial documents',
      'Credit and financial assessment',
      'Property appraisal and verification',
      'Approval and loan agreement signing',
      'Fund disbursement',
    ],
  },
  {
    id: 'product-acquisition',
    title: 'REAL ESTATE ACQUISITION LOAN',
    cardTitle: 'Acquisition Loan',
    description:
      "Move in to your dream property. Whether it's for residential or commercial use, turn that wish into reality as we help you get the keys that will jumpstart your personal or entrepreneurial life.",
    cardDescription:
      'Fund strategic residential or commercial property purchases with fast pre-approval and longer repayment flexibility.',
    image: acquisitionPageImage,
    sectionBgImage: acquisitionCardImage,
    thumbImage: productREA,
    ctaLabel: 'Explore Acquisition Financing',
    reverse: false,
    processBg: 'bg-gray-50',
    highlights: [
      'Loan pre-approval in 1 - 2 days',
      'Maximum approval up to 80% of the appraisal value',
      '0.9% interest rate',
      'Up to 180 months loan term',
    ],
    requirements: [
      'Copy of title (TCT / CCT)',
      'Latest copy of Tax Declaration, Real Estate Tax Receipt, and Tax Clearance (Land and Building)',
      'Two valid IDs of borrower and co-borrower',
      'Source of Income',
    ],
    steps: [
      'Submit application and initial documents',
      'Pre-approval given based on preliminary assessment',
      'Credit and financial assessment',
      'Property appraisal and verification',
      'Approval and loan agreement signing',
      'Fund disbursement',
    ],
  },
]

export const homeProductExplorer = productSections.map((product) => ({
  id: product.id,
  title: product.cardTitle,
  description: product.cardDescription,
  href: `/services/#${product.id}`,
  thumbImage: product.thumbImage,
  sectionBgImage: product.sectionBgImage,
  highlights: product.highlights,
}))
