import Image from "next/image";
import letters from "@/app/key/letters.json";

export default function Brand() {
  return (
    <span className="site-brand" aria-label="YZ Control">
      <Image src="/key/crest.svg" width={34} height={36} alt="" />
      <svg viewBox="0 0 44 3.4" role="img" aria-label="YZ CONTROL">
        <path fill="currentColor" d={letters.yz} />
        <path fill="currentColor" fillRule="evenodd" d={letters.control} />
      </svg>
    </span>
  );
}
