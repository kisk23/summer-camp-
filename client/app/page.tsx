import { notFound } from "next/navigation";
import { getHomePage } from "@/app/data/loader";

import { BlockRenderer } from "./components/BlockRender";

async function loadDATA() {
const data = await getHomePage();
if (!data) 
   
  notFound();

return {...data.data};
}
export default async function HomeRoute() {
  const data = await loadDATA();
  const blocks = data?.blocks || [];
  
console.log(JSON.stringify(blocks[1], null, 2));


  return (
    <BlockRenderer blocks={blocks} />
  )
}
