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
import {useState} from 'react';
import BookingFirstComp from './first-comp';
import BookingSecondComp from './second-comp';
import BookingThirdComp from './third-comp';
import BookingFourthComp from './fourth-comp';
import BookingFifthComp from './fifth-comp';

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
    first: <BookingFirstComp onClose={disclosure.onClose} setStep={setStep} />,
    second: <BookingSecondComp onClose={disclosure.onClose} setStep={setStep} />,
    third: <BookingThirdComp onClose={disclosure.onClose} setStep={setStep} />,
    fourth: <BookingFourthComp onClose={disclosure.onClose} setStep={setStep} />,
    fifth: <BookingFifthComp onClose={disclosure.onClose} setStep={setStep} />,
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
