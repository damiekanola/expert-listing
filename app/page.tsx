import dynamic from 'next/dynamic';

const DynamicComponent = dynamic(() => import('@/components/home/HomePageComponent'), {
  ssr: false
})

export default function HomePage() {
  return <DynamicComponent />;
}
