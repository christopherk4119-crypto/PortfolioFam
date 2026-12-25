import Image from "next/image";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";

function SitePreviewSection() {
  return (
    <ContainerScroll
      titleComponent={
        <div>
          <span className="font-ui text-xs font-semibold tracking-[0.18em] text-blue-300 uppercase">
            See It In Action
          </span>
          <h2 className="mt-3 text-4xl font-medium tracking-tighter text-white sm:text-5xl">
            A website that
            <span className="text-gradient-blue"> actually converts</span>
          </h2>
        </div>
      }
    >
      <Image
        src="/site-preview.jpg"
        alt="CDigitalStudios homepage preview"
        fill
        className="object-cover object-top"
        sizes="(min-width: 1024px) 1024px, 100vw"
        priority={false}
      />
    </ContainerScroll>
  );
}

export { SitePreviewSection };
