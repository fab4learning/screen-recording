import { EmptyState } from "@/components/EmptyState";
import { Header } from "@/components/Header";
import { VideoCard } from "@/components/VideoCard";
import { ICONS } from "@/constants";
import { getAllVideosByUser } from "@/lib/actions/video";
import { redirect } from "next/navigation";

const Page = async ({ params, searchParams }: ParamsWithSearch) => {
  const { id } = await params;
  const { query, filter } = await searchParams;

  const { user, videos } = await getAllVideosByUser(id, query, filter);

  if (!user) redirect("/404");

  const emptyUserImg = "/assets/images/dummy.jpg";

  return (
    <div className="wrapper page">
      <Header
        title={user.name}
        subHeader={user.email}
        userImg={user.image || emptyUserImg}
      />
      {videos.length > 0 ? (
        <section className="video-grid">
          {videos.map(({ video, user }) => (
            <VideoCard
              key={video.id}
              userImg={user?.image || emptyUserImg}
              username={user?.name || "Guest"}
              thumbnail={`https://${video.thumbnailUrl}`}
              {...video}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          icon={ICONS.video}
          title="No Video Available Yet"
          description="Videos will show up once you upload them"
        />
      )}
    </div>
  );
};

export default Page;
