import {
  Drawer,
  DrawerContent,
  DrawerOverlay,
  Modal,
  ModalContent,
  ModalOverlay,
  useMediaQuery,
  useToast,
  VStack,
} from '@chakra-ui/react';
import {useState} from 'react';
import BookingFirstComp from './first-comp';
import BookingSecondComp from './second-comp';
import BookingThirdComp from './third-comp';
import BookingFourthComp from './fourth-comp';
import BookingFifthComp from './fifth-comp';
import {useFormik} from 'formik';
import {formatTimeToAMPM} from '@/utils/formatting/date';
import axios from 'axios';
import {BaseURL_ONE} from '@/constants/routes';
import {PlanProps} from '@/constants/plans';

type disclosureProps = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
};

export type Steps = 'first' | 'second' | 'third' | 'fourth' | 'fifth';
export interface FormValues {
  whatsapp_country_code: string;
  whatsapp_number: string;
  phone_number_country_code: string;
  phone_number: string;
  email: string;
  package_name: string;
  full_name: string;
  property_type: string;
  building_type: string;
  no_of_bedrooms: string;
  no_of_bathrooms: string;
  age_of_building: string;
  images: string[]; // adjust if it's File[] or something else
  region_and_state: string;
  street_name_and_number: string;
  address: string;
  date: string;
  time: string;
}

const BookingModal = ({disclosure, plan}: {disclosure: disclosureProps; plan?: PlanProps}) => {
  const [isNotMobile] = useMediaQuery('(min-width: 768px)');
  const [step, setStep] = useState<Steps>('first');
  const [sending, setSending] = useState(false);
  const toast = useToast();

  const formik = useFormik<FormValues>({
    initialValues: {
      whatsapp_country_code: '+234',
      whatsapp_number: '',
      phone_number_country_code: '+234',
      phone_number: '',
      email: '',
      package_name: '',
      full_name: '',
      property_type: '',
      building_type: '',
      no_of_bedrooms: '',
      no_of_bathrooms: '',
      age_of_building: '',
      images: [],
      region_and_state: '',
      street_name_and_number: '',
      address: '',
      date: '',
      time: '',
    },
    onSubmit: async values => {
      if (plan) {
        const dataToSubmit = {
          ...values,
          time: formatTimeToAMPM(values.time),
          building_type: values.property_type?.toLocaleLowerCase(),
          property_type: values.property_type?.toLocaleLowerCase(),
          package_name: plan.type || '',
        };

        try {
          setSending(true);
          const response = await axios.post(`${BaseURL_ONE}/snagging/request/`, dataToSubmit);
          const data = response?.data;
          console.log('data', data);
          toast({
            description: 'Request submitted successfully',
            status: 'success',
            duration: 3000,
            position: 'top-right',
          });
          disclosure?.onClose();
        } catch (err) {
          console.log('err', err);
          toast({
            description: 'An error occurred',
            status: 'error',
            duration: 3000,
            position: 'top-right',
          });
        } finally {
          setSending(false);
        }
      }
    },
  });

  const props = {
    formik: formik,
    onClose: disclosure.onClose,
    setStep: setStep,
  };

  const comps = {
    first: <BookingFirstComp {...props} />,
    second: <BookingSecondComp {...props} />,
    third: <BookingThirdComp {...props} />,
    fourth: <BookingFourthComp {...props} />,
    fifth: <BookingFifthComp {...props} sending={sending} />,
  };

  return isNotMobile ? (
    <Modal
      isOpen={disclosure.isOpen}
      onClose={disclosure.onClose}
      isCentered
      onCloseComplete={() => {
        setStep('first');
        formik.resetForm();
      }}
    >
      <ModalOverlay />
      <ModalContent
        maxW={'475px'}
        as={VStack}
        w="full"
        h="600px"
        justify={'space-between'}
        align={'stretch'}
        borderRadius={'24px'}
      >
        {comps[step]}
      </ModalContent>
    </Modal>
  ) : (
    <Drawer
      isOpen={disclosure.isOpen}
      onClose={disclosure.onClose}
      onCloseComplete={() => {
        setStep('first');
        formik.resetForm();
      }}
    >
      <DrawerOverlay />
      <DrawerContent
        maxW={'full'}
        as={VStack}
        w="full"
        h="100dvh"
        justify={'space-between'}
        align={'stretch'}
      >
        {comps[step]}
      </DrawerContent>
    </Drawer>
  );
};

export default BookingModal;
