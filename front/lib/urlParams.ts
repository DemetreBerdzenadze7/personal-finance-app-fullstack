import { usePathname, useRouter, useSearchParams } from "next/navigation";

const useUrlParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setParam = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }

    if (name !== "page") params.delete("page");

    router.push(`${pathname}?${params}`);
  };

  return { searchParams, setParam };
};

export default useUrlParams;
