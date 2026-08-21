import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { VideoCard } from "@/components/VideoCard";
import { ICONS } from "@/constants";
import { getAllVideos } from "@/lib/actions/video";

const Page = async ({ searchParams }: SearchParams) => {
  const { query, filter, page } = await searchParams;

  const { videos, pagination } = await getAllVideos(
    query,
    filter,
    Number(page) || 1,
  );

  return (
    <main className="wrapper page">
      <Header title="All Videos" subHeader="Public Library" />
      {videos?.length > 0 ? (
        <section className="video-grid">
          {videos.map(({ video, user }) => (
            <VideoCard
              key={video.id}
              userImg={user?.image || ""}
              username={user?.name || "Guest"}
              thumbnail={`https://${video.thumbnailUrl}`}
              {...video}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          icon={ICONS.video}
          title="No Video Found"
          description="Try to adjusting your search"
        />
      )}
    </main>
  );
};

export default Page;
