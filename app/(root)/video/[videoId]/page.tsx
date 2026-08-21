import { VideoDetailHeader } from "@/components/VideoDetailHeader";
import { VideoPlayer } from "@/components/VideoPlayer";
import { getVideoById } from "@/lib/actions/video";
import { redirect } from "next/navigation";

const Page = async ({ params }: Params) => {
  const { videoId } = await params;

  const { user, video } = await getVideoById(videoId);

  if (!video) redirect("/404");

  return (
    <div className="wrapper page">
      <VideoDetailHeader
        {...video}
        userImg={user?.image}
        ownerId={video.userId}
      />
      <section className="video-details">
        <div className="content">
          <VideoPlayer videoId={video.videoId} />
        </div>
      </section>
    </div>
  );
};

export default Page;
