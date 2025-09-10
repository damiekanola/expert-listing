import {PropertyPageComponent} from '@/components/property/PropertyPageComponent';

export default function PropertyPage({
  params,
}: {
  params: {id: string};
  searchParams: {[key: string]: string | string[] | undefined};
}) {
  return <PropertyPageComponent propertyId={String(params.id)}/>;
}
