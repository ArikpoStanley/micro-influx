import { useRouter } from "next/navigation";

export default function useGoBack(){

    const router = useRouter();
    const goBack = ()=>{
        router.back()
    }
    return goBack;
}