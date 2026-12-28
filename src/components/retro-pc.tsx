import Image from "next/image";

export function RetroPc() {
  return (
    <figure className="retro-pc">
      <div className="retro-stage">
        <Image
          className="retro-photo retro-photo-light"
          src="/retro/crt-hero-light.jpg"
          alt=""
          width={792}
          height={828}
          preload
          unoptimized
          sizes="(max-width: 839px) 92vw, 38rem"
        />
        <Image
          className="retro-photo retro-photo-dark"
          src="/retro/crt-hero-photo.jpg"
          alt=""
          width={792}
          height={828}
          unoptimized
          sizes="(max-width: 839px) 92vw, 38rem"
        />
      </div>
      <figcaption className="sr-only">
        Retro MC-98 computer with a desktop showing Projects, GitHub, Resume,
        Terminal, Cloud, and About.
      </figcaption>
    </figure>
  );
}
