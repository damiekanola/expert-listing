import dynamic from 'next/dynamic';

const DynamicComponent = dynamic(() => import('@/components/property/PropertyPageComponent'), {
  ssr: false
});

export default function PropertyPage({
  params,
}: {
  params: {id: string};
  searchParams: {[key: string]: string | string[] | undefined};
}) {
  return <DynamicComponent propertyId={String(params.id)}/>;
}
