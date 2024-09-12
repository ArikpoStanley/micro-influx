import { useRouter } from "next/router";

export default function useGoBack(){

    const router = useRouter();
    const goBack = ()=>{
        router.back()
    }
    return goBack;
}