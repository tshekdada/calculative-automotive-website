import { Hero } from '@/components/home/hero'
import { FaqAccordion } from '@/components/faqs/faq-accordion'
import {
  CheckboxField,
  SelectField,
  TextField,
  TextareaField,
} from '@/components/forms/field'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { Button, ButtonLink } from '@/components/ui/button'
import { VehicleGrid } from '@/components/vehicle/vehicle-grid'
import { selectLatestVehicles } from '@/features/inventory/domain/catalogue'
import { getFaqsRepository } from '@/server/faqs'
import { getInventoryRepository } from '@/server/inventory'

const FEATURED_VEHICLES_LIMIT = 8

const whyChooseUs = [
  {
    title: 'Inspected UK stock',
    body: 'Vehicles are carefully selected for condition, value and export suitability before being offered.',
  },
  {
    title: 'Clear buying guidance',
    body: 'We explain the options plainly so customers can compare vehicle, shipping and documentation costs.',
  },
  {
    title: 'Secure, supported process',
    body: 'You get friendly support from first enquiry through purchase, handover and export preparation.',
  },
  {
    title: 'Southern Africa focused',
    body: 'We understand buyers exporting to Botswana, Zimbabwe, Namibia and South Africa.',
  },
]

const featuredCategories = [
  'SUVs',
  'Sedans',
  'Pickup Trucks',
  'Commercial Trucks',
  'Luxury Vehicles',
]

const processSteps = [
  {
    title: 'Choose or request',
    body: 'Browse available stock or tell us the make, model, year and budget you need.',
  },
  {
    title: 'Confirm the details',
    body: 'We help you review condition, pricing, paperwork and practical next steps before purchase.',
  },
  {
    title: 'Arrange export support',
    body: 'We assist with shipping guidance and documentation support for your destination market.',
  },
]

const shippingMarkets = [
  { flag: '🇧🇼', country: 'Botswana' },
  { flag: '🇿🇼', country: 'Zimbabwe' },
  { flag: '🇳🇦', country: 'Namibia' },
  { flag: '🇿🇦', country: 'South Africa' },
]

const testimonials = [
  {
    quote:
      'Excellent service from start to finish. The buying process was smooth and stress-free.',
    name: 'Customer feedback',
  },
  {
    quote:
      'Professional, honest and reliable. I felt informed at every stage.',
    name: 'Customer feedback',
  },
]

export default async function HomePage() {
  const [vehicles, faqCategories] = await Promise.all([
    getInventoryRepository().listVehicles(),
    getFaqsRepository().listFaqCategories(),
  ])
  const featured = selectLatestVehicles(vehicles, FEATURED_VEHICLES_LIMIT)
  const hasFaqs = faqCategories.some((category) => category.faqs.length > 0)

  return (
    <>
      <Hero />

      <Section className="home-reveal pt-0 md:-mt-14">
        <Container>
          <div className="relative grid overflow-hidden border border-slate-200 bg-white shadow-lg lg:grid-cols-[1fr_1fr_1fr_1.15fr]">
            <QuickPanel
              title="Vehicles in Stock"
              body="Browse cars, SUVs, pickups, luxury vehicles and commercial trucks."
              href="/vehicles-for-sale"
              linkLabel="View stock"
            />
            <QuickPanel
              title="Need a Vehicle?"
              body="Tell us what you need and we’ll help source the right vehicle."
              href="#contact"
              linkLabel="Send enquiry"
            />
            <QuickPanel
              title="Sell Your Vehicle"
              body="Have a car or truck to sell? Send the details and we’ll review it."
              href="#sell"
              linkLabel="Start here"
            />
            <div className="bg-navy-900 p-6 text-white md:p-8">
              <h2 className="text-2xl font-bold">Contact Us</h2>
              <dl className="mt-5 space-y-3 text-white/90">
                <div>
                  <dt className="sr-only">WhatsApp</dt>
                  <dd>
                    <a className="underline" href="https://wa.me/447869701476">
                      WhatsApp +44 7869 701476
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Email</dt>
                  <dd>
                    <a
                      className="underline"
                      href="mailto:info@calculativeautomotive.co.uk"
                    >
                      info@calculativeautomotive.co.uk
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">UK office</dt>
                  <dd>86 Howland, Peterborough PE2 5RA</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="featured-vehicles" className="home-reveal" tone="muted">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
                Latest stock
              </p>
              <h2 className="mt-3 text-3xl font-bold">Featured Vehicles</h2>
              <p className="mt-2 text-slate-600">
                Discover our latest cars, trucks and export-ready stock.
              </p>
            </div>
            <ButtonLink href="/vehicles-for-sale" variant="secondary">
              View All Vehicles
            </ButtonLink>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {featuredCategories.map((category) => (
              <li
                key={category}
                className="rounded-button text-navy-900 border border-slate-200 bg-white px-3 py-1 text-sm font-semibold"
              >
                {category}
              </li>
            ))}
          </ul>
          {featured.length > 0 ? (
            <div className="mt-6">
              <VehicleGrid vehicles={featured} />
            </div>
          ) : (
            <p className="mt-4 text-slate-600">
              New stock is on its way. Check back soon, or contact us for
              what&rsquo;s coming in.
            </p>
          )}
        </Container>
      </Section>

      <Section className="home-reveal bg-white">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="max-w-xl">
            <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
              Trusted service
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Why Choose Calculative Automotive?
            </h2>
            <p className="mt-4 max-w-2xl text-slate-600">
              We make buying quality cars and trucks simple, from sourcing the
              right vehicle to helping with shipping and export support.
            </p>
            <div className="text-navy-900 mt-6 flex flex-wrap gap-3 text-sm font-semibold">
              <span className="rounded-button border border-slate-200 bg-grey-50 px-3 py-2">
                UK sourced
              </span>
              <span className="rounded-button border border-slate-200 bg-grey-50 px-3 py-2">
                Export support
              </span>
              <span className="rounded-button border border-slate-200 bg-grey-50 px-3 py-2">
                Southern Africa focused
              </span>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((point, index) => (
              <li
                key={point.title}
                className="border border-slate-200 bg-grey-50 p-5 shadow-sm"
              >
                <span className="text-navy-600 text-sm font-bold">
                  0{index + 1}
                </span>
                <h3 className="text-navy-900 mt-3 text-xl font-bold">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {point.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="home-reveal bg-grey-50">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
                How it works
              </p>
              <h2 className="mt-3 text-3xl font-bold">
                A simple route from enquiry to export.
              </h2>
              <p className="mt-4 text-slate-600">
                Buyers should never feel lost in the process. This gives them a
                clear idea of what happens next before they contact the business.
              </p>
            </div>
            <ol className="grid gap-4 md:grid-cols-3">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="text-navy-600 text-sm font-bold">
                    {index + 1}
                  </span>
                  <h3 className="text-navy-900 mt-3 text-xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section id="shipping" className="home-reveal" tone="muted">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
              Export destinations
            </p>
            <h2 className="mt-3 text-3xl font-bold">We Ship To</h2>
            <p className="mt-3 max-w-xl text-slate-600">
              We help customers buy with confidence from the UK and arrange
              shipping support across Southern Africa.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {shippingMarkets.map((market) => (
                <li
                  key={market.country}
                  className="rounded-card border border-slate-200 bg-white p-4 text-lg font-semibold"
                >
                  <span className="mr-2" aria-hidden="true">
                    {market.flag}
                  </span>
                  {market.country}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-3xl font-bold">Need a Specific Vehicle?</h2>
            <p className="mt-4 text-slate-600">
              Can’t find what you’re looking for? Tell us the make, model, year,
              and your budget, and our team will help source the right vehicle
              for you.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              <li>Make, model and preferred year</li>
              <li>Budget and destination country</li>
              <li>Must-have features or body style</li>
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#contact">Send Enquiry</ButtonLink>
              <ButtonLink
                href="https://wa.me/447869701476"
                external
                variant="whatsapp"
              >
                WhatsApp Us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="home-reveal bg-white">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
                Customer confidence
              </p>
              <h2 className="mt-3 text-3xl font-bold">
                What customers value most.
              </h2>
            </div>
            <p className="max-w-xl text-slate-600">
              Early homepage proof helps reassure buyers before they enquire,
              especially when purchasing internationally.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.quote}
                className="border border-slate-200 bg-grey-50 p-6"
              >
                <blockquote className="text-lg leading-8 text-navy-900">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-slate-600">
                  {testimonial.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="sell" className="home-reveal bg-grey-50">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
              Sell your vehicle
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Have a car or truck to sell?
            </h2>
            <p className="mt-4 text-slate-600">
              Send us the make, model, year, mileage and condition. We’ll review
              it and tell you the next step.
            </p>
            <ul className="mt-6 space-y-3 text-slate-600">
              <li>Vehicle make, model and year</li>
              <li>Mileage, condition and service history</li>
              <li>Photos or video if available</li>
              <li>Your preferred contact details</li>
            </ul>
          </div>
          <form
            className="space-y-5 bg-white p-6 shadow-sm md:p-8"
            aria-describedby="home-sell-form-status"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="home-sell-name"
                name="name"
                label="Full name"
                required
              />
              <TextField
                id="home-sell-company"
                name="company"
                label="Company (optional)"
              />
            </div>
            <TextField
              id="home-sell-email"
              name="email"
              type="email"
              label="Email"
              required
            />
            <TextField
              id="home-sell-phone"
              name="phone"
              type="tel"
              label="Telephone"
              required
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <TextField
                id="home-sell-make"
                name="make"
                label="Make"
                required
              />
              <TextField
                id="home-sell-model"
                name="model"
                label="Model"
                required
              />
              <TextField
                id="home-sell-year"
                name="year"
                label="Year"
                required
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="home-sell-mileage"
                name="mileage"
                label="Mileage (km)"
              />
              <SelectField
                id="home-sell-gearbox"
                name="gearbox"
                label="Gearbox"
              >
                <option value="manual">Manual</option>
                <option value="automatic">Automatic</option>
              </SelectField>
            </div>
            <TextareaField
              id="home-sell-notes"
              name="notes"
              label="Anything else we should know?"
              hint="Condition, service history, photos you can share separately."
            />
            <CheckboxField
              id="home-sell-consent"
              name="consent"
              label="I agree to be contacted about this vehicle."
              required
            />
            <div>
              <Button type="submit" disabled>
                Get a Price For Your Vehicle
              </Button>
              <p
                id="home-sell-form-status"
                className="mt-2 text-sm text-slate-600"
              >
                Online submission is coming soon. For now, call or WhatsApp us.
              </p>
            </div>
          </form>
        </Container>
      </Section>

      <Section id="contact" className="home-reveal bg-white">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Ready to buy your next vehicle?
            </h2>
            <p className="mt-3 text-slate-600">
              Quality Vehicles. Trusted Service. Delivered with Confidence.
            </p>
            <dl className="mt-6 space-y-4 text-slate-600">
              <div>
                <dt className="text-navy-900 font-semibold">
                  Phone / WhatsApp
                </dt>
                <dd>
                  <a className="underline" href="tel:+447869701476">
                    +44 7869 701476
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-navy-900 font-semibold">Email</dt>
                <dd>
                  <a
                    className="underline"
                    href="mailto:info@calculativeautomotive.co.uk"
                  >
                    info@calculativeautomotive.co.uk
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-navy-900 font-semibold">UK office</dt>
                <dd>86 Howland, Peterborough PE2 5RA, United Kingdom</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href="https://wa.me/447869701476"
                external
                variant="whatsapp"
              >
                WhatsApp Us
              </ButtonLink>
            </div>
          </div>
          <form
            className="text-navy-900 space-y-5 bg-grey-50 p-6 md:p-8"
            aria-describedby="home-contact-form-status"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id="home-contact-name"
                name="name"
                label="Full name"
                required
              />
              <TextField
                id="home-contact-email"
                name="email"
                type="email"
                label="Email"
                required
              />
            </div>
            <TextField
              id="home-contact-phone"
              name="phone"
              type="tel"
              label="Phone (optional)"
            />
            <SelectField
              id="home-contact-subject"
              name="subject"
              label="Subject"
              required
            >
              <option value="general">General</option>
              <option value="buying">Buying a vehicle</option>
              <option value="selling">Selling a vehicle</option>
              <option value="shipping">Shipping & export</option>
              <option value="other">Other</option>
            </SelectField>
            <TextareaField
              id="home-contact-message"
              name="message"
              label="Message"
              required
            />
            <CheckboxField
              id="home-contact-consent"
              name="consent"
              label="I agree to be contacted about my enquiry."
              required
            />
            <div>
              <Button type="submit" disabled>
                Send Message
              </Button>
              <p
                id="home-contact-form-status"
                className="mt-2 text-sm text-slate-600"
              >
                Online submission is coming soon. Please call, WhatsApp, or
                email us directly in the meantime.
              </p>
            </div>
          </form>
        </Container>
      </Section>

      <Section id="faqs" className="home-reveal" tone="muted">
        <Container>
          <div className="max-w-2xl">
            <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
              FAQs
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Common questions, answered clearly.
            </h2>
          </div>
          <div className="mt-8">
            {hasFaqs ? (
              <FaqAccordion categories={faqCategories} />
            ) : (
              <p className="text-lg text-slate-600">
                We’re still putting the FAQs together. For now, WhatsApp or
                email us and we’ll answer directly.
              </p>
            )}
          </div>
        </Container>
      </Section>

      <Section id="about" className="home-reveal bg-white">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-navy-600 text-sm font-semibold tracking-[0.2em] uppercase">
              About Calculative Automotive
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Quality vehicles from the UK, supplied with confidence.
            </h2>
          </div>
          <div className="space-y-4 text-lg leading-8 text-slate-600">
            <p>
              Calculative Automotive sources carefully selected cars and trucks
              for customers in Botswana and across Southern Africa.
            </p>
            <p>
              We focus on reliable stock, clear communication, honest pricing,
              and practical support from enquiry through export and delivery.
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}

function QuickPanel({
  body,
  href,
  linkLabel,
  title,
}: Readonly<{
  body: string
  href: string
  linkLabel: string
  title: string
}>) {
  return (
    <div className="border-b border-slate-200 p-6 md:p-8 lg:border-r lg:border-b-0">
      <h2 className="text-xl font-bold tracking-wide uppercase">{title}</h2>
      <p className="mt-3 text-slate-600">{body}</p>
      <ButtonLink href={href} variant="ghost" className="mt-3 px-0 py-0">
        {linkLabel}
      </ButtonLink>
    </div>
  )
}
