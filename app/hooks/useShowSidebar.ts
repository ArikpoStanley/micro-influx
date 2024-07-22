import { authPages } from "@/helpers";
import { usePathname } from "next/navigation";

export const OmitSidebarPages = [...authPages, '/']

export default function useShowSidebar(){
  const pathname = usePathname();
  return !OmitSidebarPages.includes(pathname);
}
