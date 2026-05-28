
import BBSCaerList from "./components/BBSCaerList";
import { BBSData } from "./types/types";

async function getBBSAllData() {
  const response = await fetch("http://localhost:3000/api/post", {
    cache: "no-store",
  });

  const bbsAllData: BBSData[] = await response.json();

  return bbsAllData;
}

export default async function Home() {
  const bbsAllData = await getBBSAllData()

  
  return (
    <main>
    <BBSCaerList bbsAllData={bbsAllData} />
    </main>
  );
}
