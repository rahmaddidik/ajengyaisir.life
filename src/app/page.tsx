//#region import
import { WeddingTemplate } from "@/components/templates/WeddingTemplate";
//#endregion

interface IHomeProps {
  searchParams: Promise<{ name?: string }>;
}

export default async function Home({ searchParams }: IHomeProps) {
  const params = await searchParams;
  const guestName = params.name;
  return <WeddingTemplate guestName={guestName} />;
}
