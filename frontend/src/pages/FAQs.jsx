import { useState } from 'react'
import { blogEntries } from '../data/blogs'

const faqs = [
  {
    id: 1,
    question: 'What are the acceptable properties as collateral?',
    answer: 'We accept lot, residential, or commercial properties.',
  },
  {
    id: 2,
    question: 'Interest Rate?',
    answer:
      'Our interest rates are: Real Estate Loan - 1.3%, Real Estate Take-Out - 1.3%, Real Estate SME Home and Commercial Property Loan - 1.1%',
  },
  {
    id: 3,
    question: 'What is the maximum term?',
    answer:
      'Real Estate Loan and Real Estate Take-Out - up to 5 years. Real Estate SME Home and Commercial Property Loan - up to 10 years.',
  },
  {
    id: 4,
    question: 'Maximum Loan Amount?',
    answer: 'The maximum loanable amount is Php 15M.',
  },
  {
    id: 5,
    question: 'How much is the maximum appraisal/loan value?',
    answer: 'Maximum approval is from 70% - 80% of the appraisal value.',
  },
  {
    id: 6,
    question: 'How do I apply?',
    answer:
      'We accept applications through walk-in, accredited Loan Consultants, and online via email.',
  },
  {
    id: 7,
    question: 'What are the requirements?',
    answer:
      'Copy of title (TCT / CCT), Latest copy of Tax Declaration, Real Estate Tax Receipt, and Tax Clearance (Land and Building), Vicinity map, Latest copy of SOA from bank or financing (for Real Estate Take-out only), Two valid IDs of borrower and co-borrower, Application Form, Source of Income.',
  },
  {
    id: 8,
    question: 'Coverage location?',
    answer:
      'At the moment, we accept properties within NCR, Cavite, Pampanga, Batangas, and Cebu.',
  },
  {
    id: 9,
    question: 'How much is the Appraisal Fee?',
    answer:
      'The appraisal fee can go from Php 5,000.00 - Php12,000.00, based on the location.',
  },
  {
    id: 10,
    question: 'How many days will it take to process my application?',
    answer:
      'Processing of applications will take 1 week upon submission of complete documents.',
  },
]

function FAQItem({ item }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-3 sm:py-4 text-left hover:text-red-500 transition min-h-[44px] sm:min-h-auto"
      >
        <h3 className="font-bold text-sm sm:text-base text-gray-800 pr-2">{item.question}</h3>
        <span className={`text-xl sm:text-2xl transition-transform shrink-0`}>
          {isOpen ? '−' : '+'}
        </span>
      </button>
      {isOpen && (
        <div className="pb-3 sm:pb-4 text-xs sm:text-sm text-gray-600">
          <p className="leading-relaxed">{item.answer}</p>
        </div>
      )}
    </div>
  )
}

function BlogCard({ blog }) {
  const isEmbed = Boolean(blog.embedUrl)
  const previewHeight = isEmbed ? Math.min(blog.embedHeight || 520, 430) : null

  return (
    <article className={`mx-auto flex h-full w-full max-w-[320px] flex-col overflow-hidden rounded-2xl border border-[#dbe3ff] bg-white shadow-[0_18px_40px_rgba(26,31,78,0.10)] ${isEmbed ? 'max-w-[360px]' : ''}`}>
      {blog.embedUrl ? (
        <div className="bg-white p-3">
          <div className="mx-auto overflow-hidden rounded-2xl border border-[#e2e8f0]">
            <iframe
              src={blog.embedUrl}
              width="100%"
              height={previewHeight}
              style={{ border: 'none', overflow: 'hidden' }}
              scrolling="no"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              title={blog.title}
            />
          </div>
        </div>
      ) : blog.image ? (
        <img
          src={blog.image}
          alt={blog.imageAlt || `${blog.title} cover`}
          className="h-48 w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-[linear-gradient(135deg,#1a1f4e_0%,#304a9b_100%)] px-6 text-center text-white/80">
          Add an image in src/data/blogs.js to show a blog preview here.
        </div>
      )}

      <div className={`flex flex-1 flex-col gap-4 ${isEmbed ? 'p-5 pt-2' : 'p-5'}`}>
        <h3 className="text-lg font-semibold leading-snug text-[#1a1f4e]">
          {blog.title}
        </h3>
        <a
          href={blog.href}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-2 rounded-xl bg-[#1a1f4e] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#11183d]"
        >
          Open article
          <span aria-hidden="true">+</span>
        </a>
      </div>
    </article>
  )
}

export default function FAQs() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-12 md:py-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(130deg,#0d143d_0%,#1a1f4e_45%,#304a9b_100%)]" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/85">Find answers to common questions about our loans and services</p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-1">
            {faqs.map((faq) => (
              <FAQItem key={faq.id} item={faq} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-600">Blog Updates</p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#1a1f4e]">Articles, announcements, and Facebook posts</h2>
            <p className="mt-3 text-xs sm:text-sm md:text-base leading-relaxed text-[#475569]">
              Add blog links in src/data/blogs.js with a title, destination link, and preview image. The homepage and FAQ blog cards will update together automatically.
            </p>
          </div>

          {blogEntries.length > 0 ? (
            <div className="mt-8 grid justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
              {blogEntries.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-[#cbd5e1] bg-white p-4 sm:p-6 md:p-8 shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-[#1a1f4e]">No blog links added yet</h3>
              <p className="mt-3 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#475569]">
                When you are ready, open src/data/blogs.js and add a new item with a title, href, and image. Once you save the file, the blog card will appear here automatically.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4">Still Have Questions?</h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-8">
            Contact our support team anytime. We're here to help.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-4 sm:px-8 py-2.5 sm:py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition min-h-[40px] text-sm sm:text-base"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}
