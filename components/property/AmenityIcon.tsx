import {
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
import { AssetProps } from '../assets/types';

interface AmenityIconProps extends AssetProps {
  type: string;
}

export const AmenityIcon = ({type, ...rest}: AmenityIconProps) => {
  const displayAmenityIcon = () => {
    if(/kitchen/i.test(type)) return <KitchenIcon {...rest} />;
    else if (/pool/i.test(type)) return <PoolIcon {...rest} />;
    else if (/garden/i.test(type)) return <GardenIcon {...rest} />;
    else if (/(garage|park)/i.test(type)) return <TwoCarGarageIcon {...rest} />;
    else if (/smart/i.test(type)) return <SmartHomeIcon {...rest} />;
    else if (/office/i.test(type)) return <HomeOfficeIcon {...rest} />;
    else if (/security/i.test(type)) return <SecurityIcon {...rest} />;
    else if (/view/i.test(type)) return <OceanViewIcon {...rest} />;
    else return <DefaultAmenitiesIcon {...rest} />;
  };

  return <>{displayAmenityIcon()}</>;
};
