export type PlanProps = {
  title: string;
  desc: string;
  benefits: string[];
  color: string;
  bg: string;
  type: string;
};

export const plans = [
  {
    title: 'Basic - ₦100,000.00',
    desc: 'Budget-friendly option covering the fundamentals with fast turnaround time',
    benefits: [
      'Internal Walls',
      'Windows & Doors',
      'Basic Plumbing',
      'Carpentry & Joinery',
      '24 to 48hrs turn around time',
    ],
    color: '#0D4029',
    bg: '#DFEBCE',
    type: 'basic',
  },

  {
    title: 'Standard - ₦200,000.00',
    desc: 'Thorough inspection of major systems with detailed documentation and professional recommendations',
    benefits: [
      'All features in Basic',
      'Electrical Systems',
      'Ceiling Integrity',
      'Detailed Plumbing',
      '2 - 4 days  turn around time',
    ],
    color: '#105B48',
    bg: '#CFE5C3',
    type: 'standard',
  },

  {
    title: 'Premium - ₦400,000.00',
    desc: 'Ultimate protection with cutting-edge inspection methods and premium documentation.',
    benefits: [
      'All features in Standard',
      'Thermal Imaging',
      'Fire Protection',
      'A/C & Ventilation',
      'Appliance Check',
      'Pool Inspection',
    ],
    color: '#0D4029',
    bg: '#CDFC97',
    type: 'premium',
  },
];
