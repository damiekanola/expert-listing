import {Box, ListItem, Text, UnorderedList, Link} from '@chakra-ui/react';

const headerStyle = {
  fontSize: '28px',
  fontWeight: 600,
  lineHeight: '100%',
  color: 'rgba(0, 0, 0, 0.92)',
};

const boldStyle = {
  fontSize: '17px',
  fontWeight: 600,
  color: 'rgba(0, 0, 0, 0.80)',
  lineHeight: '26px',
};

const paraStyle = {
  fontSize: '17px',
  fontWeight: 400,
  lineHeight: '26px',
  color: ' rgba(0, 0, 0, 0.64)',
};

const sections = [
  {
    id: 'Introduction',
    title: 'Introduction',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Introduction</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>Welcome to Expert Listing!</Text>

            <Text mt={{base: '18px', md: '24px'}}>
              This Subscription and Service Agreement (“Agreement”) is entered into by and between
              Expert Listing Limited, a private limited liability company duly incorporated under
              the laws of the Federal Republic of Nigeria (“Expert Listing,” “we,” “our,” or “us”),
              and you\ (the “Subscriber,” “you,” or “your”).
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              By subscribing to, registering for, or otherwise using any paid services, features, or
              access rights through the Expert Listing technology platform (the “Platform”), you
              expressly and irrevocably agree to be legally bound by this Agreement.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Scope',
    title: 'Scope of Services',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Scope of Services</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              This Agreement governs the Subscriber’s access to and use of enhanced and/or premium
              features of the Platform, which may include:
            </Text>
            <UnorderedList pl="10px" mt={{base: '18px', md: '24px'}} {...boldStyle}>
              <ListItem>Verified property or service listings;</ListItem>
              <ListItem>Prioritized visibility in search results and homepage carousels;</ListItem>
              <ListItem>Direct access to verified leads, analytics, or request data;</ListItem>
              <ListItem>Advanced messaging tools, chatbots, or integrations;</ListItem>
              <ListItem>Reporting dashboards and portfolio management utilities.</ListItem>
            </UnorderedList>
            <Text mt={{base: '18px', md: '24px'}}>
              The nature and configuration of services available to a Subscriber are based on the
              selected subscription tier as paid for and described on the Expert Listing pricing
              portal, and may vary from time to time.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing shall be entitled to make product or feature modifications, additions,
              or removals in its sole discretion. Such changes shall not entitle Subscriber to any
              refunds or claims, provided that substantially equivalent functionality remains
              available during the subscription term.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Term',
    title: 'Term and automatic renewal',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Term and automatic renewal</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Subscriptions commence on the date payment is confirmed and continue on a recurring
              basis (monthly, quarterly, or annually) as selected by the subscriber during
              registration, unless terminated by either Party in accordance with this Agreement.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Unless cancelled prior to renewal, the subscription will automatically renew at the
              then- current rate, and Subscriber authorizes Expert Listing to charge the payment
              method on file accordingly.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Where User is an Agent or Developer, they shall be informed with a 30 days’ prior
              written notice in the event of subscription price increase, with an option to cancel
              their subscription before the next renewal date. Any fee adjustment shall take effect
              only at the next renewal period and shall not apply mid-cycle.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Fees',
    title: 'Fees, payment and refund policy',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Fees, payment and refund policy</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              All fees are due in full at the start of the applicable billing period and are
              strictly non- refundable, except where otherwise required by law or explicitly
              approved in writing by Expert Listing.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing reserves the right to suspend or terminate service in the event of
              failed or delayed payment. Subscriber remains responsible for any outstanding balance.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Refunds, if granted, are limited to the following narrowly defined circumstances:
            </Text>
            <UnorderedList pl="10px" {...boldStyle}>
              <ListItem>Double billing caused by platform error;</ListItem>
              <ListItem>
                System-wide outage exceeding 72 consecutive hours (excluding maintenance);
              </ListItem>
              <ListItem>
                Failure to deliver core subscription features due to verified technical fault.
              </ListItem>
            </UnorderedList>
            <Text mt={{base: '18px', md: '24px'}}>
              Refunds shall be granted at Expert Listing’s sole and final discretion and shall be
              issued only to the original method of payment.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Listing',
    title: 'Listing conduct, content rights, and compliance',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Listing conduct, content rights, and compliance</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Subscriber is fully responsible for all content, listings, images, media, metadata,
              and information uploaded through its account.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>Subscriber agrees not to:</Text>
            <UnorderedList pl="10px" {...boldStyle}>
              <ListItem>
                Post false, misleading, deceptive, incomplete, or unlawful information;
              </ListItem>
              <ListItem>
                Misrepresent ownership of properties or licenses to offer services;
              </ListItem>
              <ListItem>
                Solicit or process payments outside the Platform, unless unprecedented or in
                situations of platform failure;
              </ListItem>
              <ListItem>
                Use automated bots or circumvent visibility rules or subscriptions.
              </ListItem>
            </UnorderedList>

            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing reserves the right, at its sole discretion, to review, moderate,
              remove, shadow- ban, or deprioritize any listing or content that:
            </Text>
            <UnorderedList pl="10px" {...boldStyle}>
              <ListItem>Violates applicable laws, regulations, or this Agreement;</ListItem>
              <ListItem>Undermines user experience or platform integrity;</ListItem>
              <ListItem>Involves fraud, harassment, impersonation, or brand abuse.</ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Platform',
    title: 'Platform role and disclaimers',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Platform role and disclaimers</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Expert Listing provides a neutral, technology-enabled environment for users to
              discover, connect, and engage. It does not:
            </Text>
            <UnorderedList pl="10px" {...boldStyle}>
              <ListItem>
                Verify or guarantee the accuracy, legal compliance, or suitability of any listing;
              </ListItem>
              <ListItem>Guarantee leads, bookings, conversions, or revenue;</ListItem>
              <ListItem>
                Act as a broker, agent, fiduciary, or guarantor of any user interaction.
              </ListItem>
            </UnorderedList>

            <Text mt={{base: '18px', md: '24px'}}>
              All decisions made based on leads, traffic data, or exposure analytics are made at
              Subscriber’s sole risk.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing shall not be responsible for missed opportunities, tenant defaults,
              failed appointments, false leads, impersonators, misrepresentations or fraudulent
              inquiries.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Service',
    title: 'Service level disclaimer',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Service level disclaimer</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Expert Listing makes no express or implied warranties with respect to uptime, speed,
              accuracy, or responsiveness of the Platform.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              While we strive for consistent performance, the Platform is provided on an “as-is” and
              “as- available” basis, and no minimum service levels are contractually guaranteed.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              Platform maintenance, upgrades, or external events (e.g., DDoS attacks, DNS errors, or
              power outages) may result in temporary disruption without compensation.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Termination',
    title: 'Termination, cancellation, and effect',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Termination, cancellation, and effect</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Subscriber may cancel their subscription through the account dashboard at any time.
              Cancellation will take effect at the end of the current billing period and no refund
              shall be due.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing may suspend or terminate a Subscriber’s access to the Platform at any
              time, with or without notice, for:
            </Text>
            <UnorderedList pl="10px" {...boldStyle}>
              <ListItem>Breach of this Agreement;</ListItem>
              <ListItem>Non-payment;</ListItem>
              <ListItem>Fraudulent or unlawful conduct;</ListItem>
              <ListItem>Reputational harm, misconduct or misuse of platform resources.</ListItem>
            </UnorderedList>

            <Text mt={{base: '18px', md: '24px'}}>Upon termination:</Text>
            <UnorderedList pl="10px" {...boldStyle}>
              <ListItem>
                All active listings and access to analytics and privileged features shall be
                revoked;
              </ListItem>
              <ListItem>
                Archived content may be retained in Expert Listing’s backup systems or audit logs;
              </ListItem>
              <ListItem>Subscriber remains liable for all prior fees accrued.</ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Limitation',
    title: 'Limitation of liability',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Limitation of liability</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, EXPERT LISTING SHALL NOT BE LIABLE TO
              SUBSCRIBER OR ANY THIRD PARTY FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR
              EXEMPLARY DAMAGES (INCLUDING LOST PROFITS, LOST BUSINESS OPPORTUNITIES, OR LOSS OF
              DATA).
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              EXPERT LISTING’S TOTAL LIABILITY UNDER THIS AGREEMENT SHALL NOT EXCEED THE TOTAL
              AMOUNT OF SUBSCRIPTION FEES ACTUALLY PAID BY SUBSCRIBER IN THE THREE (3) MONTHS
              IMMEDIATELY PRECEDING THE CLAIM.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              NO ACTION, SUIT, OR PROCEEDING SHALL BE BROUGHT AGAINST EXPERT LISTING:
            </Text>
            <UnorderedList pl="10px" {...boldStyle}>
              <ListItem>
                MORE THAN TWELVE TO TWENTY-FOUR (12-24) MONTHS AFTER THE EVENT GIVING RISE TO THE
                CAUSE OF ACTION, FOR NORMAL MONETARY CLAIMS
              </ListItem>
            </UnorderedList>
            <Text mt={{base: '18px', md: '24px'}}>
              WHERE THE CLAIMS OR SUIT BROUGHT AGAINST EXPERT LISTING IS OF A SENSITIVE NATURE, SUCH
              AS: FRAUD, INTELLECTUAL PROPERTY VIOLATIONS, DATA BREACHES, ETC. THERE SHALL BE NO
              SHORTENED OR LIMITED PERIOD TO BRING SUCH CLAIMS.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Indemnification',
    title: 'Indemnification',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Indemnification</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Subscriber agrees to indemnify, defend, and hold harmless Expert Listing and its
              directors, officers, agents, and affiliates from and against any third-party claims,
              losses, damages, liabilities, costs, and legal fees arising out of or related to:
            </Text>
            <UnorderedList pl="10px" {...boldStyle}>
              <ListItem>Subscriber’s use or misuse of the Platform;</ListItem>
              <ListItem>Any content or listings submitted;</ListItem>
              <ListItem>Any violation of this Agreement or applicable laws.</ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Force',
    title: 'Force majeure',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Force majeure</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Expert Listing shall not be liable for any delay, failure, or interruption in
              performance due to causes beyond its reasonable control, including but not limited to
              natural disasters, civil unrest, strikes, governmental orders, cyberattacks, or
              third-party platform outages.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Governing',
    title: 'Governing law and jurisdiction',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Governing Law and Jurisdiction</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              This Agreement shall be governed by and construed in accordance with the laws of the
              Federal Republic of Nigeria.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Any dispute, controversy, or claim shall be resolved by binding arbitration in Lagos
              under the Arbitration and Mediation Act 2023. The language of arbitration shall be
              English. The arbitrator’s award shall be final and enforceable in any competent
              jurisdiction.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Subscriber expressly waives any right to participate in any class action, group
              litigation, or collective proceeding against Expert Listing.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Entire',
    title: 'Entire Agreement and non-reliance',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Entire Agreement and non-reliance</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              This Agreement constitutes the entire understanding between the Parties and supersedes
              all prior oral or written agreements.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Subscriber acknowledges and agrees that it is not relying on any representations,
              warranties, or promises not expressly set out in this Agreement.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              If any provision is deemed illegal or unenforceable, that provision shall be severed
              to the extent of its invalidity and the remaining provisions shall remain in full
              force and effect.s
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Contact',
    title: 'Contact Information',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Contact Information</Text>

          <Text {...paraStyle}>
            <Text mt="24px">
              All communications, legal notices, and support inquiries shall be addressed to: Expert
              Listing Legal Team
            </Text>
            <Text>HSE C, Alternative Route, Off Chevron Drive, Lekki, Lagos State, Nigeria</Text>
            <Text>
              Email: <Link href="mailto:hello@expertlisting.ng">hello@expertlisting.ng</Link> 
            </Text>
          </Text>
        </Box>
        <Box mt={{base: '20px', md: '24px'}} />
      </>
    ),
  },
];

export default sections;
