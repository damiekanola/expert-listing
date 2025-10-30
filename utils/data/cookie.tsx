import {Box, ListItem, Text, UnorderedList, Link, Stack} from '@chakra-ui/react';

const headerStyle = {
  fontSize: '28px',
  fontWeight: 600,
  color: 'rgba(0, 0, 0, 0.92)',
  lineHeight: '100%',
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
    id: 'Introduction',
    title: 'Introduction',
    comp: (
      <>
        <Box w={{base: 'full', md: '85%'}}>
          <Text {...headerStyle}>Introduction</Text>

          <Stack {...paraStyle}>
            <Text mt={'24px'}>Welcome to Expert Listing!</Text>

            <Text mt={{base: '18px', md: '24px'}}>
              This Cookie policy explains how Expert Listing (”we” “our” or “us”) uses cookies and
              similar technologies on our website. By registering with and making use of our
              Website, you unequivocally consent to the use of cookies as described in this Policy.
            </Text>
          </Stack>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Cookies?',
    title: 'What are Cookies?',
    comp: (
      <>
        <Box w={{base: 'full', md: '85%'}}>
          <Text {...headerStyle}>What are Cookies?</Text>

          <Stack {...paraStyle}>
            <Text mt={'24px'}>
              Cookies are small text files stored on your device when you visit a website. They
              enable the site to remember your actions and preferences over time to help us improve
              your browsing experience. When you visit our Website, we collect information such as
              IP address, device identifiers, browser type, operating system and information about
              your website to help customize your experience with us.
            </Text>

            <Stack mt={{base: '18px', md: '24px'}}>
              <Text fontWeight={'700'}>We use these Cookies to:</Text>
              <UnorderedList pl="10px">
                <ListItem>Enable essential website function </ListItem>
                <ListItem>
                  Keep track of your session preferences to better improve user experience
                </ListItem>
                <ListItem>Display relevant advertisements and property recommendations</ListItem>
                <ListItem>Improve our services</ListItem>
              </UnorderedList>
            </Stack>
          </Stack>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'cookiestype',
    title: 'Type of Cookies We Use',
    comp: (
      <>
        <Box w={{base: 'full', md: '85%'}}>
          <Text {...headerStyle}>Type of Cookies We Use</Text>

          <Stack {...paraStyle}>
            <Text mt={'24px'}>
              We make use of the following types of cookies to best memorize and improve your User
              experience.
            </Text>
            <UnorderedList pl="10px">
              <ListItem>
                <b>Essential Cookies:</b> These are necessary for the proper functioning of our
                Website. They enable basic features such as page navigation, and secure access to
                certain areas or information.
              </ListItem>
              <ListItem>
                <b>Performance and Analytics Cookies:</b> These help us understand how visitors use
                and interact with our Website (e.g which pages are visited often, which content
                attracts more traction, etc) so we can improve our content and User experience.
              </ListItem>
              <ListItem>
                <b>Functionality Cookies:</b> These remember your preferences, such as; location,
                choice of language, or saved searches, to personalize your experience on our Website
              </ListItem>
              <ListItem>
                <b>Advertising and Marketing Cookies:</b> These cookies track your browsing activity
                and remember your interests to deliver promotional content based on your interests.
              </ListItem>
            </UnorderedList>
            <Text mt={{base: '18px', md: '24px'}}>
              Cookies do not typically contain any information that personally identifies a user.
              However, the personal information we store about You may be linked to the information
              stored in and obtained from Cookies.
            </Text>
          </Stack>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Managing',
    title: 'Managing Cookies',
    comp: (
      <>
        <Box w={{base: 'full', md: '85%'}}>
          <Text {...headerStyle}>Managing Cookies</Text>

          <Stack {...paraStyle}>
            <Text mt={'24px'}>
              You can control and manage cookies in your browser settings. Most browsers are
              initially set up to accept cookies automatically unless you choose to refuse to accept
              cookies by activating the appropriate settings in your browser. This allows you to: 
            </Text>
            <UnorderedList pl="10px">
              <ListItem>View what cookies are stored  on your device</ListItem>
              <ListItem>Delete existing cookies</ListItem>
              <ListItem>Block all or certain cookies </ListItem>
              <ListItem>Receive a warning before cookies are stored</ListItem>
            </UnorderedList>
            <Text mt={{base: '18px', md: '24px'}}>
              However, please note that disabling cookies that are strictly necessary will likely
              affect our Websites functionality or performance.
            </Text>
          </Stack>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Policy',
    title: 'Policy Updates',
    comp: (
      <>
        <Box w={{base: 'full', md: '85%'}}>
          <Text {...headerStyle}>Policy Updates</Text>

          <Stack {...paraStyle}>
            <Text mt={'24px'}>
              We may update this Cookie Policy periodically to reflect changes in technology, legal
              requirements, website updates or our business practices. Any updates will be duly
              communicated to you via this Website.
            </Text>
          </Stack>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
  {
    id: 'Contact',
    title: 'Contact Us',
    comp: (
      <>
        <Box w={{base: 'full', md: '85%'}}>
          <Text {...headerStyle}>Contact Us</Text>

          <Stack {...paraStyle}>
            <Text mt={'24px'}>
              If you have any questions about our cookie policy or use of cookies, please contact us
              at:
            </Text>
            <UnorderedList pl="10px" {...linkStyle}>
              <ListItem>
                <Link href="mailto:support@expertlisting.ng">support@expertlisting.ng</Link> 
              </ListItem>
              <ListItem>
                <Link href="mailto:hello@expertlisting.ng">hello@expertlisting.ng</Link> 
              </ListItem>
            </UnorderedList>
          </Stack>
        </Box>
        <Box my="36px" borderTop={'1px solid #E4E4E7'} w="full" />
      </>
    ),
  },
];

export default sections;
