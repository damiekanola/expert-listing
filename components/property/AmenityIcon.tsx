import { AirConditionerIcon, BalconyIcon, BuildingsIcon, LightbulbIcon, LoungeIcon, SpeakerIcon, WifiIcon } from '../assets';
import {
  BathsIcon,
  BedsIcon,
  DefaultAmenitiesIcon,
  GardenIcon,
  HomeOfficeIcon,
  KitchenIcon,
  OceanViewIcon,
  PoolIcon,
  SecurityIcon,
  SmartHomeIcon,
  TwoCarGarageIcon,
} from '../assets/property/amenities';
import { TbElevator, TbHomeDollar, TbPower, TbSunElectricity } from "react-icons/tb";

import { AssetProps } from '../assets/types';
import { Icon } from '@chakra-ui/react';
import { BiCctv } from 'react-icons/bi';
import { MdOutlineHandyman } from "react-icons/md";
import { LuHeater, LuPiano, LuSofa, LuToilet } from 'react-icons/lu';
import { PiFireTruckBold } from 'react-icons/pi';

interface AmenityIconProps extends AssetProps {
  type: string;
}

export const AmenityIcon = ({type, ...rest}: AmenityIconProps) => {
  const displayAmenityIcon = () => {
    if(/kitchen/i.test(type)) return <KitchenIcon {...rest} />;
    else if (/speaker/i.test(type)) return <SpeakerIcon {...rest} />;
    else if (/air condition/i.test(type)) return <AirConditionerIcon {...rest} />;
    else if (/(bath|shower)/i.test(type)) return <BathsIcon {...rest} />;
    else if (/(bed|room)/i.test(type)) return <BedsIcon {...rest} />;
    else if (/(new|buil)/i.test(type)) return <BuildingsIcon {...rest} />;
    else if (/(quarter|bq)/i.test(type)) return <Icon as={TbHomeDollar} width="22px" size={22} style={{ minWidth: "22px" }} />;
    else if (/cctv/i.test(type)) return <Icon as={BiCctv} width="18px" size={18} style={{ minWidth: "18px" }} />;
    else if (/chandelier/i.test(type)) return <LightbulbIcon {...rest} />;
    else if (/pool/i.test(type)) return <PoolIcon {...rest} />;
    else if (/electric/i.test(type)) return <Icon as={TbSunElectricity} width="22px" size={22} style={{ minWidth: "22px" }} />;
    else if (/elevator/i.test(type)) return <Icon as={TbElevator} width="22px" size={22} style={{ minWidth: "22px" }} />;
    else if (/fire/i.test(type)) return <Icon as={PiFireTruckBold} width="22px" size={22} style={{ minWidth: "22px" }} />;
    else if (/(furnish|couch)/i.test(type)) return <Icon as={LuSofa} width="22px" size={22} style={{ minWidth: "22px" }} />;
    else if (/(area|garden)/i.test(type)) return <GardenIcon {...rest} />;
    else if (/generator/i.test(type)) return <Icon as={TbPower} width="22px" size={22} style={{ minWidth: "22px" }} />;
    else if (/handyman/i.test(type)) return <Icon as={MdOutlineHandyman} width="18px" size={18} style={{ minWidth: "18px" }} />;
    else if (/heater/i.test(type)) return <Icon as={LuHeater} width="22px" size={22} style={{ minWidth: "22px" }} />;
    else if (/(garage|park)/i.test(type)) return <TwoCarGarageIcon {...rest} />;
    else if (/lounge/i.test(type)) return <LoungeIcon {...rest} />;
    else if (/piano/i.test(type)) return <Icon as={LuPiano} width="22px" size={22} style={{ minWidth: "22px" }} />
    else if (/smart/i.test(type)) return <SmartHomeIcon {...rest} />;
    else if (/office/i.test(type)) return <HomeOfficeIcon {...rest} />;
    else if (/security/i.test(type)) return <SecurityIcon {...rest} />;
    else if (/(roof|terrace)/i.test(type)) return <BalconyIcon {...rest} />;
    else if (/toilet/i.test(type)) return <Icon as={LuToilet} width="22px" size={22} style={{ minWidth: "22px" }} />;
    else if (/(view|water)/i.test(type)) return <OceanViewIcon {...rest} />;
    else if (/wifi/i.test(type)) return <WifiIcon {...rest} />;
    else return <DefaultAmenitiesIcon {...rest} />;
  };

  return <>{displayAmenityIcon()}</>;
};