import Image, { type StaticImageData } from 'next/image'

interface ProjectCoverProps {
  image: StaticImageData
}

// Desktop sits every screenshot in the same browser frame and backdrop so mismatched captures read as a set.
export function ProjectCover({ image }: ProjectCoverProps) {
  return (
    <div className="md:border-b md:border-line md:bg-band md:px-6 md:pt-6">
      <div className="overflow-hidden rounded-xl border border-line bg-card md:rounded-b-none md:rounded-t-lg md:border-b-0 md:shadow-sm">
        <div className="hidden h-6 items-center gap-1.5 border-b border-line px-2.5 md:flex">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </div>
        <Image src={image} alt="" sizes="(min-width: 768px) 33vw, 85vw" className="aspect-[16/9] w-full object-cover object-top" />
      </div>
    </div>
  )
}
