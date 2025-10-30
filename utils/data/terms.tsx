import {Box, ListItem, Text, UnorderedList, Link,} from '@chakra-ui/react';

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

const linkStyle = {
  textDecoration: 'underline',
  color: '#4545FEA3',
};

const sections = [
  {
    id: 'Important',
    title: 'Important legal notice',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Important Legal Notice</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              This User Agreement (“Agreement”) governs your access to and use of the website,
              mobile applications, and services (collectively, the “Platform”) provided by Expert
              Listing Limited (“Expert Listing,” “we,” “us,” or “our”).
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              By accessing, registering with, or continuing to use the Platform, you unconditionally
              and irrevocably agree to be legally bound by the terms and conditions of this
              Agreement. If you do not agree with any part of these Terms, you must not access or
              use the Platform.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              This Agreement is a legally binding contract between you (“User”) and Expert Listing
              Limited, a private limited liability company incorporated under the laws of the
              Federal Republic of Nigeria.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Scope',
    title: 'Scope of services',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Scope of Services</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Expert Listing operates a digital technology platform that enables Users to access
              property listings and service providers (including landlords, short-let hosts, real
              estate developers, artisans, and verified professionals). The Platform facilitates:
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              <UnorderedList pl="10px" {...boldStyle}>
                <ListItem>Discovery of property and service listings;</ListItem>
                <ListItem>User-to-user interaction through messaging and inquiry forms;</ListItem>
                <ListItem>Bookings, subscriptions, and in-platform communications.</ListItem>
              </UnorderedList>
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing is not a real estate agent, property owner, contractor, or service
              provider, neither is Expert Listing acting under Power of Attorney or any similar
              legal agreement, and disclaims any control over the quality, legality, accuracy, or
              fitness for purpose of any third-party listings or services, unless expressly
              communicated.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Acceptance',
    title: 'Acceptance and amendment',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Acceptance and Amendment</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              User’s access and use of the Platform constitutes full, final, and binding acceptance
              of this Agreement. User waives any right to contest the validity or legality of user’s
              acceptance to this agreement due to the manner/form/method is was given.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing reserves the right to amend or revise the Terms of this agreement, its
              Acceptable Use Policy (AUP) or any related policies as may be necessary from time to
              time. Except in cases where updates are required to address abuse, fraud, security
              issues or legal obligations (in which case changes shall be effective immediately),
              Expert Listing shall provide Users with reasonable advance notice of material policy
              updates.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Whereby User does not consent to the proposed modifications, User may cancel
              modifications at any time before the effective date, and continue using the platform
              under their current terms of payment until expiration.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              User’s continued use of the Platform after any modification, amendment or improvement
              shall constitute your acceptance of the modified Terms.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Eligibility',
    title: 'Eligibility',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Eligibility</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              User must be at least 18 years of age and have full legal capacity under Nigerian law
              at the point of registration and to enjoy full, uninterrupted use the Platform.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              User warrants that all information, data, context and details provided by you during
              registration and use of the Platform is accurate, valid, complete, and up to date. Any
              account suspected to be created with false or misleading information may be suspended
              or terminated without notice.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              User warrants that no fraudulent, illegal or deceitful activity shall be carried out
              while making interactions and arrangements in the use of this platform. Any account
              suspected to be involved with any illegal or fraudulent activity may be suspended or
              terminated without notice.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Where User registers as an Agent, Developer, or any other identifiable property
              contractor, such User shall be required to complete KYC (Know Your Customer)
              verification in accordance with applicable laws and Expert Listing’s policies.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing may, at its discretion, request identity, business, and authorization
              documents for all such users it applies to. This includes, but not limited to, valid
              CAC certificates, licenses, or any other document deemed necessary to verify
              eligibility. Failure to provide such documents may result in suspension or termination
              of access to the Platform.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Users must that all information provided during registration and use of this Platform
              is complete and up-to-date at all times, and shall promptly update their information
              when changes occur.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing reserves the right to conduct ongoing or periodic re-verification of
              User profile, information and documentation. Users agree to cooperate with such
              requests to enjoy continued use of platform.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'License',
    title: 'License to use',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>License to Use</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Expert Listing grants you a limited, non-exclusive, non-transferable, revocable
              license to access and use the Platform strictly in accordance with this Agreement.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              Users shall not:
              <UnorderedList pl="10px" {...boldStyle}>
                <ListItem>Reverse engineer, copy, or exploit any portion of the Platform;</ListItem>
                <ListItem>
                  Attempt to interfere with or gain unauthorized access to our infrastructure;
                </ListItem>
                <ListItem>
                  Use the Platform to engage in fraud, illegal activities, or harassment.
                </ListItem>
              </UnorderedList>
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Payment',
    title: 'Payment, Subscriptions and Fees',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Payment, subscriptions and Fees</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Fees applicable to listings, featured placements, or subscriptions shall be
              communicated to you clearly by email or SMS prior to checkout.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              All payments must be processed through our designated payment providers. Off-platform
              payments or circumvention of our payment system is strictly prohibited and constitutes
              a material breach.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              All fees are final and <b>non-refundable</b>, unless required by applicable law or
              explicitly stated in writing by Expert Listing.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Content',
    title: 'Content and intellectual property',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Content and intellectual property</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              All content uploaded by users remains the property of the respective uploader.
              However, by submitting content to the Platform, users grant Expert Listing an
              irrevocable, global, royalty-free, non-exclusive license to use, reproduce, display,
              distribute, and promote such content for operational and marketing purposes.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Expert Listing retains all intellectual property rights to its trademarks, trade
              names, logos, software, architecture, and systems seen within the platform/website.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Any feedback or suggestions provided to Expert Listing by any user, whether under
              subscription or not, may be used by Expert Listing without any obligation or
              compensation to you.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Users must warrant that everything they upload on the Platform is legally theirs to
              use, and whereby any information or listing uploaded is found to be done by an illegal
              or non-rightful owner, such information would be instantly removed and the User’s page
              rightfully deleted.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              If a User directly or indirectly uses AI-generated content to enhance or falsify
              certain features, such user must disclose the said AI content. Such as like ocean
              views, falsified background images, etc.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Takedown',
    title: 'Takedown and counter notice process',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Takedown and Counter Notice Process:</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Takedown Requests: If User has reasonable grounds to believe that any content on the
              Platform infringes their copyright or other intellectual property rights, said User
              may submit a written Takedown notice to the Company’s designated contact. The Takedown
              Notice must include:
              <UnorderedList pl="10px">
                <ListItem>
                  A clear description of the allegedly infringing content and its location on the
                  Platform.
                </ListItem>
                <ListItem>
                  Evidence of User’s ownership of, or authorization to act on behalf of the owner of
                  the intellectual property right.
                </ListItem>
                <ListItem>User’s full name, address, telephone number and email address.</ListItem>
                <ListItem>
                  A statement that User does, in good faith, believe that the use of the content in
                  the manner complained of is not authorized by the intellectual property owner, its
                  agent, or applicable law.
                </ListItem>
                <ListItem>
                  A declaration that the information provided in the Takedown Notice is accurate.
                </ListItem>
              </UnorderedList>
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Upon receipt of a valid takedown notice, with all requirements satisfied, the Company
              reserves the right to promptly remove, disable or restrict access to the allegedly
              infringing content, without prior notice to the User responsible for posting it.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Whereby, a User believes that his/her content was removed or disabled in error, User
              may submit a written counter-notice to the Company with proven facts, documentation
              and a statement that he/she believes that the content was removed or disabled as a
              result of misidentification or mistake.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Platforms',
    title: 'Platforms relationships and disclaimers',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Platforms relationships and disclaimers</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Takedown Requests: If User has reasonable grounds to believe that any content on the
              Platform infringes their copyright or other intellectual property rights, said User
              may submit a written Takedown notice to the Company’s designated contact. The Takedown
              Notice must include:
              <UnorderedList pl="10px">
                <ListItem>
                  A clear description of the allegedly infringing content and its location on the
                  Platform.
                </ListItem>
                <ListItem>
                  Evidence of User’s ownership of, or authorization to act on behalf of the owner of
                  the intellectual property right.
                </ListItem>
                <ListItem>User’s full name, address, telephone number and email address.</ListItem>
                <ListItem>
                  A statement that User does, in good faith, believe that the use of the content in
                  the manner complained of is not authorized by the intellectual property owner, its
                  agent, or applicable law.
                </ListItem>
                <ListItem>
                  A declaration that the information provided in the Takedown Notice is accurate.
                </ListItem>
              </UnorderedList>
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Upon receipt of a valid takedown notice, with all requirements satisfied, the Company
              reserves the right to promptly remove, disable or restrict access to the allegedly
              infringing content, without prior notice to the User responsible for posting it.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Whereby, a User believes that his/her content was removed or disabled in error, User
              may submit a written counter-notice to the Company with proven facts, documentation
              and a statement that he/she believes that the content was removed or disabled as a
              result of misidentification or mistake.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Operational',
    title: 'Operational Clauses',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Operational Clauses</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              <Text as="span" {...boldStyle}>
                Account Security:{' '}
              </Text>{' '}
              Users are solely responsible for maintaining the confidentiality of their login
              credentials and for all activities conducted under their accounts. Expert Listings
              may, at its sole discretion, require the use of strong passwords, two-factor
              authentication or other security measures. Users agree to promptly notify the Company
              of any unauthorized or suspected breach of their account.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              Availability and Maintenance: Expert Listing does not guarantee continuous,
              uninterrupted or error-free availability of the Platform. Scheduled maintenance,
              upgrades and emergency repairs may result in temporary service interruptions. Expert
              Listings shall, however, use reasonable efforts to notify Users of scheduled downtime
              but shall not be liable for any loss, damage or inconvenience caused by such
              interruptions.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              <Text as="span" {...boldStyle}>
                Acceptable Use:
              </Text>{' '}
              Users shall not engage with any activity that:
              <UnorderedList pl="10px" {...boldStyle}>
                <ListItem>
                  Involves the use of automated tools, bots, scrapers or similar technologies to
                  extract or manipulate data.
                </ListItem>
                <ListItem>
                  Introduce malware, viruses or any other harmful code into the Platform.
                </ListItem>
                <ListItem>User’s full name, address, telephone number and email address.</ListItem>
                <ListItem>
                  Attempts to circumvent, disrupt or exploit security features, visibility systems
                  or payment processes.
                </ListItem>
                <ListItem>
                  Otherwise violates applicable laws, regulations or the rights of other Users.
                </ListItem>
              </UnorderedList>
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'User',
    title: 'User-generated content',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>User-generated content - rate and reviews:</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Users may only post rates, reviews and feedback for transactions they have personally
              experienced and completed, provided that such content is truthful, accurate and
              complies with the Terms of Use.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              We reserve the right, in our sole discretion, to moderate, restrict or remove any
              review that we believe violates the terms provided, or is false, misleading,
              defamatory or offensive to the Platform’s image
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Users may, however, contest the removal of a review by submitting a written appeal
              with any supporting evidence to Expert Listings within seven (7) days of notification.
              Where this is done, Expert Listing will review said appeal in good faith and will
              communicate to the User within a reasonable period.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Privacy',
    title: 'Privacy and data protection',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Privacy and data protection</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Expert Listing values your privacy and are committed to protecting your personal data,
              collected or used on this platform, Following which our collection, use, storage,
              access and sharing of all personal data within this platform are protected by our
              Privacy Policy, incorporated by reference into these Terms.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              User’s acceptance of these terms and continued use of this platform serves as
              acknowledgement and acceptance of our Privacy Policy and also User’s consent to the
              processing of Personal data
            </Text>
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
          <Text {...headerStyle}>Limitation of Liability</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              TO THE MAXIMUM EXTENT PERMITTED UNDER APPLICABLE LAW, IN NO EVENT SHALL EXPERT LISTING
              OR ITS AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, EXEMPLARY, OR
              PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR GOODWILL.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              OUR TOTAL LIABILITY TO YOU FOR ANY CLAIM ARISING OUT OF OR RELATING TO THIS AGREEMENT
              OR THE PLATFORM SHALL NOT EXCEED THE TOTAL AMOUNT YOU HAVE PAID TO EXPERT LISTING IN
              THE SIX (6) MONTHS PRIOR TO THE CLAIM AND SUBJECT TO APPLICABLE LAW.
            </Text>

            <Text mt={{base: '18px', md: '24px'}}>
              NO ACTION, SUIT, OR PROCEEDING SHALL BE BROUGHT AGAINST EXPERT LISTING:
              <UnorderedList pl="10px" {...boldStyle}>
                <ListItem>
                  MORE THAN TWELVE TO TWENTY-FOUR (12-24) MONTHS AFTER THE EVENT GIVING RISE TO THE
                  CAUSE OF ACTION, FOR NORMAL MONETARY CLAIMS
                </ListItem>
              </UnorderedList>
            </Text>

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
    id: 'Suspension',
    title: 'Suspension and termination',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Suspension and termination</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              We reserve the right to suspend, disable, or terminate your account and access to the
              Platform at our sole discretion if we reasonably believe that User have violated these
              Terms or applicable laws.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              You may delete your account at any time, provided that any and all obligations arising
              from previous activities on the platform shall survive account closure.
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
              This Agreement shall be governed exclusively by the laws of the Federal Republic of
              Nigeria. User hereby irrevocably consents to submit to the exclusive jurisdiction of
              the courts of Lagos, Nigeria for the resolution of any disputes arising under this
              Agreement.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Any dispute not resolved through mutual negotiations shall be referred to and finally
              resolved by arbitration under the Arbitration and Mediation Act 2023, Laws of the
              Federation of Nigeria. The seat of arbitration shall be Lagos, and the language of the
              arbitration shall be English.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              You agree that you will not initiate or participate in any class action, group
              litigation, or collective proceedings against Expert Listing, and you waive any right
              to such recourse.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Miscellaneous',
    title: 'Miscellaneous',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Miscellaneous</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              If any provision of this Agreement is found to be illegal or unenforceable by a court
              of competent jurisdiction, such provision shall be severed to the extent of its
              invalidity, and the remainder shall remain in full force.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              Our failure to enforce any right shall not constitute a waiver of future enforcement.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              The Terms of this agreement represent the entire agreement between the parties and
              supersede all prior understandings..
            </Text>
          </Text>
        </Box>
        <Box mt={{base: '20px', md: '24px'}} />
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
              Expert Listing shall not be liable for any delay, failure or interruption in providing
              the Platform that results from events beyond its reasonable control, including but not
              limited to natural disasters, acts of government, strikes, labour disputes, civil
              unrest, acts of terrorism, war, internet or telecommunication outages or any other
              circumstances beyond the control of Expert Listing.
            </Text>
          </Text>
        </Box>
        <Box mt={{base: '20px', md: '24px'}} />
      </>
    ),
  },
  {
    id: 'Third',
    title: 'Third  party services',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Third Party Services</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              Our Platform integrates third-party tools and services, such as Google Maps for
              location services and payment providers for payment processing. Users of these
              services will be subject to their respective terms of use, and we are not responsible
              for their performance or policies
            </Text>
          </Text>
        </Box>
        <Box mt={{base: '20px', md: '24px'}} />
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
            <Text mt="24px" {...boldStyle}>
              Expert Listing Legal Team
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              HSE C, Alternative Route, Off Chevron Drive, Lekki, Lagos State, Nigeria
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              <Text as="span" {...boldStyle}>
                Email:
              </Text>{' '}
              <Link href="mailto:hello@expertlisting.ng" {...linkStyle}>
                hello@expertlisting.ng
              </Link>
              ,{' '}
              <Link href="mailto:support@expertlisting.ng " {...linkStyle}>
                support@expertlisting.ng 
              </Link>
            </Text>
          </Text>
        </Box>
        <Box mt={{base: '20px', md: '24px'}} />
      </>
    ),
  },
];

export default sections;
