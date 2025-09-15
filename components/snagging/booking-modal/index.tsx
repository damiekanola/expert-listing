import {
  Drawer,
  DrawerContent,
  DrawerOverlay,
  Modal,
  ModalContent,
  ModalOverlay,
  useMediaQuery,
  VStack,
} from '@chakra-ui/react';
import FirstComp from './first-comp';
import {useState} from 'react';
import SecondComp from './second-comp';
import ThirdComp from './third-comp';
import FourthComp from './fourth-comp';
import FifthComp from './fifth-comp';

type Props = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
};

export type Steps = 'first' | 'second' | 'third' | 'fourth' | 'fifth';

const BookingModal = ({disclosure}: {disclosure: Props}) => {
  const [isNotMobile] = useMediaQuery('(min-width: 768px)');
  const [step, setStep] = useState<Steps>('first');

  const comps = {
    first: <FirstComp onClose={disclosure.onClose} setStep={setStep} />,
    second: <SecondComp onClose={disclosure.onClose} setStep={setStep} />,
    third: <ThirdComp onClose={disclosure.onClose} setStep={setStep} />,
    fourth: <FourthComp onClose={disclosure.onClose} setStep={setStep} />,
    fifth: <FifthComp onClose={disclosure.onClose} setStep={setStep} />,
  };

  return isNotMobile ? (
    <Modal
      isOpen={disclosure.isOpen}
      onClose={disclosure.onClose}
      isCentered
      onCloseComplete={() => setStep('first')}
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
      onCloseComplete={() => setStep('first')}
    >
      <DrawerOverlay />
      <DrawerContent
        maxW={'full'}
        as={VStack}
        w="full"
        h="100vh"
        justify={'space-between'}
        align={'stretch'}
      >
        {comps[step]}
      </DrawerContent>
    </Drawer>
  );
};

export default BookingModal;
