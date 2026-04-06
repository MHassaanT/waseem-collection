import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Unstitched Fabric Collections | Waseem Collection Faisalabad',
  description: 'Browse our full range of lawn, khaddar, cotton, and velvet unstitched fabric at wholesale prices.',
};

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
