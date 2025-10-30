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
              Expert Listing Limited (“Expert Listing,” “we,” “us,” or “our”) is committed to
              protecting your personal data and complying with all applicable data protection laws,
              including the Nigeria Data Protection Regulation (NDPR) and, where applicable, the
              General Data Protection Regulation (GDPR) of the European Union. This Privacy Policy
              outlines how we collect, use, disclose, and protect personal data when you use our
              website, mobile applications, and services (collectively, the “Platform”).
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Definitions',
    title: 'Definitions',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Definitions</Text>

          <Text {...paraStyle}>
            <UnorderedList pl="10px">
              <ListItem mt={'24px'}>
                <Text as="span" {...boldStyle}>
                  Personal Data
                </Text>
                 means any information relating to an identified or identifiable natural person,
                including but not limited to names, contact information, identification numbers,
                location data, and online identifiers.
              </ListItem>
              <ListItem mt={{base: '18px', md: '24px'}}>
                <Text as="span" {...boldStyle}>
                  Data Subject
                </Text>
                 means an individual whose personal data is processed on the Platform.
              </ListItem>
              <ListItem mt={{base: '18px', md: '24px'}}>
                <Text as="span" {...boldStyle}>
                  Processing includes
                </Text>{' '}
                any operation performed on personal data, such as collection, recording, storage,
                modification, retrieval, use, disclosure, or erasure..
              </ListItem>
              <ListItem mt={{base: '18px', md: '24px'}}>
                <Text as="span" {...boldStyle}>
                  Third Party
                </Text>
                 means any person or entity other than the Data Subject, Expert Listing, or our
                authorized data processors.
              </ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Lawful',
    title: 'Lawful Basis for Processing',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Lawful Basis for Processing</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              We only process your personal data based on at least one of the following lawful
              bases:
            </Text>
            <UnorderedList pl="10px" {...boldStyle} mt={{base: '18px', md: '24px'}}>
              <ListItem>Your explicit consent;</ListItem>
              <ListItem> Processing is necessary for the performance of a contract;</ListItem>
              <ListItem>To comply with a legal obligation;</ListItem>
              <ListItem>
                For legitimate business interests, provided such interests do not override your
                fundamental rights and freedoms.
              </ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Types',
    title: 'Types of Data collected',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Types of data collected</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>We may collect the following categories of personal data:</Text>
            <UnorderedList pl="10px" mt={{base: '18px', md: '24px'}}>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Identification Data:
                </Text>
                Full name, phone number, email, national ID (e.g., NIN, BVN);
              </ListItem>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Demographic Data:
                </Text>
                Age, gender, location;
              </ListItem>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Property Data:
                </Text>{' '}
                Information relating to properties listed, rented, or owned;
              </ListItem>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Usage Data:
                </Text>
                Browsing activity, session logs, IP address, device information;
              </ListItem>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Communication Data:
                </Text>
                Messages, reviews, support queries;
              </ListItem>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Payment Data:
                </Text>
                Card or account details processed through third-party gateways (we do not store full
                card details);
              </ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'How',
    title: 'How we use personal data',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>How we use personal data</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              We use your personal data only for specific, lawful purposes, to:
            </Text>
            <UnorderedList pl="10px" {...boldStyle} mt={{base: '18px', md: '24px'}}>
              <ListItem>Provide, maintain, and improve the Platform;</ListItem>
              <ListItem>Facilitate user verification and identity checks;</ListItem>
              <ListItem>Match users with relevant listings or service providers;</ListItem>
              <ListItem>Process payments and invoices;</ListItem>
              <ListItem>Enforce our terms and policies;</ListItem>
              <ListItem>Comply with legal and regulatory obligations;</ListItem>
              <ListItem>
                Send service updates, transaction alerts, and (where permitted) marketing
                communications.
              </ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Data',
    title: 'Data Retention',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Data retention</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              We retain personal data only for as long as necessary to fulfil the purposes for which
              it was collected as stated above or to comply with legal, regulatory, accounting, or
              reporting obligations. For example:
            </Text>
            <UnorderedList pl="10px" {...boldStyle} mt={{base: '18px', md: '24px'}}>
              <ListItem>
                Identity data may be retained for up to 7 years under AML requirements;
              </ListItem>
              <ListItem>
                Communication logs may be retained for customer support and audit purposes for up to
                24 months;
              </ListItem>
              <ListItem>Property data may be anonymized after account closure</ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Sharing',
    title: 'Sharing of personal data',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Sharing Of personal data</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>We may share your personal data with:</Text>
            <UnorderedList pl="10px" mt={{base: '18px', md: '24px'}}>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Service providers:
                </Text>{' '}
                Hosting, analytics, payment processors, and KYC vendors under strict confidentiality
                obligations;
              </ListItem>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Other users:
                </Text>{' '}
                When necessary for transactions (e.g., sharing contact info with a landlord or
                artisan);
              </ListItem>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Regulatory or legal authorities:
                </Text>{' '}
                In response to lawful requests or for compliance;
              </ListItem>
              <ListItem>
                <Text as="span" {...boldStyle}>
                  Corporate affiliates or acquirers:
                </Text>{' '}
                In the event of a reorganization, merger, or sale.
              </ListItem>
            </UnorderedList>
            <Text mt={{base: '18px', md: '24px'}}>
              We do not sell personal data to third parties.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'International',
    title: 'International data transfers',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>International data transfer</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              If we transfer your personal data outside Nigeria or the European Economic Area (EEA),
              we will ensure it is done under NDPA Safeguards and apply adequate protection through:
            </Text>
            <UnorderedList pl="10px" mt={{base: '18px', md: '24px'}} {...boldStyle}>
              <ListItem>Adequacy decisions;</ListItem>
              <ListItem>Standard contractual clauses;</ListItem>
              <ListItem>Data processing agreements;</ListItem>
              <ListItem>Explicit consent where required.</ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Your',
    title: 'Your Rights',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Your Rights</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'} textTransform={'uppercase'}>
              Subject to applicable law, you have the following rights:
            </Text>
            <UnorderedList textTransform={'uppercase'} pl="10px" mt={{base: '18px', md: '24px'}}>
              <ListItem>Right to access your personal data;</ListItem>
              <ListItem>Right to rectify inaccurate or incomplete data;</ListItem>
              <ListItem>
                Right to withdraw consent at any time (without affecting prior processing);
              </ListItem>
              <ListItem>Right to erasure (“right to be forgotten”);</ListItem>
              <ListItem>Right to data portability;</ListItem>
              <ListItem>
                Right to lodge a complaint with the Nigeria Data Protection Commision (NDPC) or
                other relevant authority.
              </ListItem>
            </UnorderedList>
            <Text textTransform={'uppercase'} mt={{base: '18px', md: '24px'}}>
              Requests to exercise these rights may be made via our contact details below.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Security',
    title: 'Security Measures',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Security Measures</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              We implement appropriate technical and organisational measures to protect your data,
              including:
            </Text>
            <UnorderedList pl="10px" mt={{base: '18px', md: '24px'}} {...boldStyle}>
              <ListItem>Encryption in transit and at rest;</ListItem>
              <ListItem>Access control and authentication protocols;</ListItem>
              <ListItem>Routine vulnerability scans and audits;</ListItem>
              <ListItem>Data minimization and role-based access controls.</ListItem>
            </UnorderedList>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Use',
    title: 'Use of cookies and tracking technologies',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Use of Cookies and Tracking Technologies</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>We may use cookies and similar technologies to:</Text>
            <UnorderedList pl="10px" mt={{base: '18px', md: '24px'}} {...boldStyle}>
              <ListItem>Enhance site functionality;</ListItem>
              <ListItem>Remember user preferences;</ListItem>
              <ListItem>Analyse usage trends;</ListItem>
              <ListItem>Serve personalized content and ads (where legally permitted).</ListItem>
            </UnorderedList>
            <Text mt={{base: '18px', md: '24px'}}>
              You can manage cookie preferences in your browser settings or within the app.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Children',
    title: "Children's Privacy",
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Children’s Privacy</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              The Platform is not intended for individuals under 18 years of age. We do not
              knowingly collect data from minors. If you believe we have inadvertently collected
              such data, please contact us immediately and any profile found to have erroneously
              registered as a platform will be deleted or disabled instantly.
            </Text>
          </Text>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Changes',
    title: 'Changes to this policy',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Changes to this policy</Text>

          <Text {...paraStyle}>
            <Text mt={'24px'}>
              We reserve the right to update this Privacy Policy at any time. Material changes will
              be communicated via email or Platform notifications. Continued use of the Platform
              constitutes as consent and acceptance of the revised policy.
            </Text>
          </Text>
        </Box>
        <Box mt={{base: '20px', md: '24px'}} />
      </>
    ),
  },
  {
    id: 'Contact',
    title: 'Contact Us',
    comp: (
      <>
        <Box w={{base: 'full', md: '675px'}}>
          <Text {...headerStyle}>Contact Us</Text>

          <Text {...paraStyle}>
            <Text mt="24px">
              For any questions, requests, or complaints regarding this Privacy Policy or your
              personal data, please contact:
            </Text>
            <Text mt="24px" {...boldStyle}>
              Data Protection Officer (DPO)
            </Text>
            <Text>
              Expert Listing Limited
              <br />
              HSE C, Alternative Route, Off Chevron Drive, Lekki, Lagos State, Nigeria.
            </Text>
            <Text mt={{base: '18px', md: '24px'}}>
              <Text as="span" {...boldStyle}>
                Email:
              </Text>{' '}
              <Link href="mailto:privacy@expertlisting.com">privacy@expertlisting.com</Link>
            </Text>
          </Text>
        </Box>
        <Box mt={{base: '20px', md: '24px'}} />
      </>
    ),
  },
];

export default sections;
