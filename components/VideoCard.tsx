"use client";

import Image from "next/image";
import Link from "next/link";

import { ICONS } from "@/constants";

export const VideoCard = ({
  id,
  title,
  thumbnail,
  createdAt,
  userImg,
  username,
  views,
  visibility,
  duration,
}: VideoCardProps) => {
  const cardTitle = `${title} - ${createdAt.toLocaleDateString("pt-BR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })}`;

  return (
    <Link href={`/video/${id}`} className="video-card">
      <Image
        src={thumbnail}
        alt="thumbnail"
        width={290}
        height={160}
        className="thumbnail"
      />
      <article>
        <div>
          <figure>
            <Image
              src={userImg}
              alt="avatar"
              width={34}
              height={34}
              className="aspect-square rounded-full"
            />
            <figcaption>
              <h3>{username}</h3>
              <p>{visibility}</p>
            </figcaption>
          </figure>
          <aside>
            <Image src={ICONS.eye} alt="views" width={16} height={16} />
            <span>{views}</span>
          </aside>
        </div>
        <h2>{cardTitle}</h2>
      </article>
      <button onClick={() => {}} className="copy-btn">
        <Image src={ICONS.link} alt="copy" width={18} height={18} />
      </button>
      {duration && (
        <div className="duration">{Math.ceil(duration / 60)}min</div>
      )}
    </Link>
  );
};
