import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ServicePage from './ServicePage';
import SampleEmergencyInvoice from '@/components/sections/SampleEmergencyInvoice';
import { BUSINESS, SOURCES, YEAR_FOUNDED_LOCAL } from '../data/siteData';
import { EMERGENCY_JOB_PHOTOS, INSURANCE_DOC_PHOTO_BASES } from '@/data/ownerContent';

/** The claim-documentation photos from the Sept 2026 job (D05-7: own photos). */
const DOC_PHOTOS = EMERGENCY_JOB_PHOTOS.filter((ph) =>
  (INSURANCE_DOC_PHOTO_BASES as readonly string[]).includes(ph.base),
);

/**
 * /does-insurance-cover-tree-removal-nc (built 2026-12-10, owner-approved).
 *
 * Playbook basis: D05-9 (a question gets its own guide when it is its own
 * parent topic - "e.g. an insurance-coverage cluster"); Ahrefs parent topic
 * "does homeowners insurance cover tree removal" (700/mo US, KD 9). D01-4 gate:
 * own query, real proof (two itemized insurance-billed invoices, the Sept 2026
 * Jacksonville oak), and no near-duplicate - the long insurance answer that
 * sat on the emergency page moved HERE; the emergency page keeps a summary and
 * links in (D01-3, one URL per intent).
 *
 * Information gain (D05-8) over the top results (GEICO, Nationwide, US News,
 * NJM, NerdWallet - all national, none NC-specific): the NC Department of
 * Insurance $500 provision and its "damaged a structure or blocked the
 * driveway" condition; named-storm deductibles on the coast; real itemized
 * invoices split into mitigation vs haul-away; what a tree crew actually does
 * on a claim.
 *
 * INSURANCE WORDING (DECISIONS.md 2026-10-10): the hedge stays exactly as
 * approved. Never "pay nothing", "waive", "guaranteed", or "deductible and
 * nothing else". No outcome promises.
 */

const SLUG = 'does-insurance-cover-tree-removal-nc';

/** Outbound source link, new tab, as on the permit guide. */
function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-red-500 hover:text-red-400 underline underline-offset-2 transition-colors"
    >
      {children}
    </a>
  );
}

const LINK = 'text-red-500 hover:text-red-400 underline underline-offset-2 transition-colors';

/** Cited answer + the real invoices. JSX so the sources can be links. */
function InsuranceAnswer() {
  return (
    <>
      <section className="bg-gray-950 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            What the North Carolina standard policy says
          </h2>
          <div className="text-gray-300 leading-relaxed text-lg space-y-5">
            <p>
              The{' '}
              <Source href={SOURCES.ncdoiHomeowners.url}>{SOURCES.ncdoiHomeowners.label}</Source>{' '}
              describes the standard provision this way: &ldquo;{SOURCES.ncdoiHomeowners.quote}&rdquo;
            </p>
            <p>
              Read both halves of that condition. The tree has to have damaged a structure, or
              blocked the driveway. A healthy tree that came down across the back lawn in a
              thunderstorm and hit nothing usually meets neither, and then the removal is yours to
              pay for.
            </p>
            <p>
              And the $500 is a removal limit, not a cleanup budget. A mature oak or pine on the
              ground costs several times that in hauling alone. Some carriers write more than the
              standard and a few write less, so your declarations page is the final word.
            </p>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white mt-12 mb-4">
            Named-storm and hurricane deductibles on the coast
          </h3>
          <div className="text-gray-300 leading-relaxed text-lg space-y-5">
            <p>
              The same NC Department of Insurance page notes that some property owners have a
              separate windstorm, hail or &ldquo;named storm&rdquo; deductible, listed on the
              declarations page. In Onslow County that matters: when a named storm brings the tree
              down, the deductible on your claim may not be your everyday one. Check it before you
              decide whether to file. Most of our storm calls here come from summer thunderstorms,
              not hurricanes, and those normally fall under the regular deductible.
            </p>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white mt-12 mb-4">
            The $500 limit and a real storm bill: mitigation vs haul-away
          </h3>
          <div className="text-gray-300 leading-relaxed text-lg space-y-5">
            <p>
              This is the part the national guides skip. On a tree-on-the-house job, most of the
              bill is not &ldquo;tree removal&rdquo; in the sense of that $500 line. Getting the
              tree off the roof and covering the opening is emergency work to stop further damage
              to the house, and adjusters generally treat it as part of the structure claim. The
              debris haul-away afterwards is the part that usually counts against the small tree
              limit.
            </p>
            <p>
              That is why we itemize every storm invoice in two sections, so each line maps to
              something an adjuster can approve. The two real invoices below are from Onslow County
              jobs we billed directly to the homeowner&rsquo;s insurance in 2026, anonymized.
              One of them, a ~60 ft oak with limbs through a roof in central Jacksonville in
              September 2026, came to $6,965: limbs off the roof and a 20x20 ft tarp the same
              visit, then four debris loads. The standing trunk was badly compromised, and the
              insurer also approved taking the rest of the tree. That depends on the policy and
              the adjuster, but we make the case when what is left still threatens the house.
            </p>
          </div>
          {DOC_PHOTOS.length > 0 && (
            <ul className="grid grid-cols-2 gap-4 sm:gap-6 list-none m-0 p-0 mt-8 items-start">
              {DOC_PHOTOS.map((ph) => (
                <li key={ph.base} className="m-0 p-0">
                  <figure className="m-0">
                    <div className="rounded-lg overflow-hidden border-2 border-gray-800 bg-black">
                      <picture>
                        <source type="image/webp" srcSet={`${ph.base}.webp`} />
                        <img
                          src={`${ph.base}.jpg`}
                          alt={`${ph.caption}, Jacksonville, NC, September 2026`}
                          width={ph.width}
                          height={ph.height}
                          sizes="(min-width: 768px) 360px, 45vw"
                          loading="lazy"
                          decoding="async"
                          className="block w-full h-auto"
                        />
                      </picture>
                    </div>
                    <figcaption className="mt-2 text-gray-300 text-sm leading-snug">{ph.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <SampleEmergencyInvoice />

      <section className="bg-gray-950 py-16 border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            When it is your neighbor&rsquo;s tree
          </h2>
          <div className="text-gray-300 leading-relaxed text-lg space-y-5">
            <p>
              You claim on your own policy, even though the tree grew next door. The{' '}
              <Source href={SOURCES.iiiTreeFalls.url}>Insurance Information Institute</Source>{' '}
              puts it simply: &ldquo;{SOURCES.iiiTreeFalls.quote}&rdquo; The exception is a tree
              that was visibly dead or neglected and the owner knew or should have known. Then the
              owner may be liable, and your insurer may recover from theirs. The full set of
              neighbor answers, each cited to a North Carolina source, is on our{' '}
              <Link to="/neighbor-tree-problems-jacksonville-nc" className={LINK}>
                neighbor tree problems page
              </Link>
              .
            </p>
          </div>

          <p className="text-gray-400 leading-relaxed mt-10 pt-6 border-t border-gray-800">
            We are a tree company, not your insurer. None of this is insurance or legal advice about
            your policy; your declarations page and your adjuster decide, and liability questions
            are for an attorney.
          </p>

        </div>
      </section>
    </>
  );
}

export default function InsuranceTreeRemovalNC() {
  return (
    <ServicePage
      title="Does Homeowners Insurance Cover Tree Removal in North Carolina?"
      metaTitle="Does Insurance Cover Tree Removal in NC? | Godhans"
      slug={SLUG}
      faqPosition="late"
      authorUpdated="2026-12-10"
      datePublished="2026-12-10"
      description="In NC, insurance usually covers tree removal when a tree damages a covered structure. A tree that hits nothing is yours unless it blocks the driveway."
      quickAnswer="Usually yes, when the tree has damaged a covered structure such as your house, garage, fence or shed, and your deductible applies. When the tree hits nothing, the standard North Carolina homeowners policy pays up to $500 per loss for tree removal only if the tree damaged a structure or blocked the driveway, so a tree lying in the yard is usually yours to remove."
      sections={[
        {
          heading: 'When a tree hits your house, garage, fence or shed',
          text: "This is the case most people mean. A homeowners policy generally responds when a tree damages a covered structure: the house, a detached garage, a fence or an outbuilding. Getting the tree off the structure and repairing the damage is the covered part, and your deductible applies first.\n\nIf the tree is on your car instead, that is usually your auto policy, under comprehensive coverage, not your homeowners policy.",
        },
        {
          heading: 'When a tree falls and hits nothing',
          text: "This is the answer that surprises people. A tree lying across the lawn that damaged nothing and blocks nothing is usually your problem, not the insurer's. The North Carolina standard policy only pays for tree removal when the tree damaged a structure or blocked the driveway, and then only up to $500 per loss. The exact wording and the source are below.",
        },
        {
          heading: 'Lightning is usually different',
          text: "Lightning is typically a named peril on a homeowners policy in its own right, so a lightning-struck tree is often handled differently from one the wind pushed over. If lightning is what took your tree, say so plainly when you open the claim rather than filing it as general storm damage.",
        },
        {
          heading: "Trees that haven't fallen yet",
          text: "Removing a dead, dying or leaning tree before it falls is generally not covered. Insurance pays for sudden damage, not maintenance. And a tree that was visibly dead for years can give an insurer a reason to question the claim when it finally comes down, so a known problem tree is cheapest to deal with while it is still standing.\n\nFlood is a separate case: flood damage is generally excluded from a standard homeowners policy and handled by a separate flood policy, and tree removal after a flood usually is not covered either.",
        },
        {
          heading: "Don't wait for the adjuster to stop active damage",
          text: "This is the most expensive mistake we see. If there is a hole in your roof and rain coming through it, the damage gets worse by the hour, and policies expect you to take reasonable steps to prevent further loss rather than wait for an appointment.\n\n1. Get everyone clear and stay away from any downed lines.\n2. Photograph everything from several angles before anybody moves anything.\n3. Call your insurer to open the claim.\n4. Get the tree off and the opening covered.\n5. Keep every invoice and photo.\n\nThe photographs are what prove what the storm did versus what the next three days of rain did.",
        },
        {
          heading: 'What we do on our side',
          text: `We photograph the damage before we touch it, tarp the opening as part of the emergency call, and itemize the invoice so each line maps to something an adjuster can approve. We bill your insurance directly and work with your adjuster, doing everything we can so your cost stays at your normal deductible.\n\nWhat we will not do is promise an outcome. Whether a claim is paid is the carrier's decision, and a tree company promising otherwise is promising something it does not control. We have worked these claims in ${BUSINESS.county} since ${YEAR_FOUNDED_LOCAL}.`,
        },
      ]}
      /* D05-12: key links in the first third. Index 0 = house/garage section,
         1 = hits-nothing section. */
      sectionLinks={{
        0: { href: '/emergency-tree-service-jacksonville-nc', label: '24/7 emergency tree removal in Jacksonville, NC' },
        1: { href: '/tree-removal-cost-north-carolina', label: 'What tree removal costs when insurance does not pay' },
      }}
      caseStudy={<InsuranceAnswer />}
      faqs={[
        {
          question: 'Does homeowners insurance cover tree removal in North Carolina?',
          answer:
            'Usually yes when the tree has damaged a covered structure such as the house, garage, fence or shed, and your deductible applies. When the tree hits nothing, the standard North Carolina policy pays up to $500 per loss for removal only if the tree damaged a structure or blocked the driveway. Check your declarations page, because some carriers write more and some less.',
        },
        {
          question: 'How much will insurance pay for tree removal?',
          answer:
            "Under the standard North Carolina provision, up to $500 per loss for removing the tree itself, and only when it damaged a structure or blocked the driveway. Emergency work to get a tree off a damaged house and cover the opening is generally treated as part of the structure claim rather than that $500 line. Your deductible applies, and a named-storm deductible may apply after a named storm.",
        },
        {
          question: "Who pays when a neighbor's tree falls on my house?",
          answer:
            "Usually your own policy, even though the tree grew next door. If the tree was visibly dead or neglected and the owner knew or should have known, the owner may be liable and your insurer may recover from theirs.",
        },
        {
          question: 'Does insurance pay to remove a dead tree before it falls?',
          answer:
            'Generally no. Insurance pays for sudden damage, not tree maintenance, so preventive removal of a dead or dying tree is usually the homeowner\'s cost.',
        },
        {
          question: 'Should I wait for the adjuster before removing a tree from my roof?',
          answer:
            'No. Photograph the damage first, open the claim, then have the tree removed and the opening covered to stop further damage. Policies expect you to prevent further loss, and the photographs document what the storm did.',
        },
      ]}
      finalCta={{
        heading: 'Tree on your house right now?',
        text: 'Call us any time, day or night. We photograph the damage, get the tree off, tarp the opening, and work with your adjuster.',
        buttonText: 'Call now',
      }}
    />
  );
}
