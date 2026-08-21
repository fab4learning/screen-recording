"use client";

import { FileInput } from "@/components/FileInput";
import { FormField } from "@/components/FormField";
import { MAX_THUMBNAIL_SIZE, MAX_VIDEO_SIZE } from "@/constants";
import {
  getThumbnailUploadURL,
  getVideoUploadURL,
  saveVideoDetails,
} from "@/lib/actions/video";
import { useFileInput } from "@/lib/hooks/useFileInput";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";

const uploadFileToBunny = (
  file: File,
  uploadURL: string,
  accessKey: string,
): Promise<void> => {
  return fetch(uploadURL, {
    method: "PUT",
    headers: {
      "Content-Type": file.type,
      AccessKey: accessKey,
    },
    body: file,
  }).then((response) => {
    if (!response.ok) throw new Error("Upload failed");
  });
};

type FormDataFields = {
  title: "";
  description: "";
  visibility: Visibility;
};

const Page = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);

  const [formData, setFormData] = useState<FormDataFields>({
    title: "",
    description: "",
    visibility: "public",
  });
  const [error, setError] = useState("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const video = useFileInput(MAX_VIDEO_SIZE);
  const thumbnail = useFileInput(MAX_THUMBNAIL_SIZE);

  useEffect(() => {
    if (video.duration !== null || 0) {
      setVideoDuration(video.duration);
    }
  }, [videoDuration]);

  useEffect(() => {
    const checkForRecordedVideo = async () => {
      try {
        const stored = sessionStorage.getItem("recordedVideo");

        if (!stored) return;

        const { url, name, type, duration } = JSON.parse(stored);
        const blob = await fetch(url).then((res) => res.blob());
        const file = new File([blob], name, { type, lastModified: Date.now() });

        if (video.inputRef.current) {
          const dataTransfer = new DataTransfer();
          dataTransfer.items.add(file);
          video.inputRef.current.files = dataTransfer.files;

          const event = new Event("change", { bubbles: true });
          video.inputRef.current.dispatchEvent(event);

          video.handleFileChange({
            target: { files: dataTransfer.files },
          } as ChangeEvent<HTMLInputElement>);
        }

        if (duration) setVideoDuration(duration);

        sessionStorage.removeItem("recordedVideo");
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error(error, "Error loading recorded video");
      }
    };

    checkForRecordedVideo();
  }, [video]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      if (!video.file || !thumbnail.file) {
        setError("Please upload video and thumbnail");
        return;
      }
      if (!formData.title || !formData.description) {
        setError("Please fill in all the details");
        return;
      }

      // Upload video to Bunny
      const {
        videoId,
        accessKey: videoAccessKey,
        uploadURL: videoUploadURL,
      } = await getVideoUploadURL();

      if (!videoUploadURL || !videoAccessKey)
        throw new Error("Failed to get video upload credentials");

      await uploadFileToBunny(video.file, videoUploadURL, videoAccessKey);

      // Upload thumbnail to Bunny
      const {
        cdnURL: thumbnailCdnURL,
        accesskey: thumbnailAccessKey,
        uploadURL: thumbnailUploadURL,
      } = await getThumbnailUploadURL(videoId);

      if (!thumbnailUploadURL || !thumbnailAccessKey || !thumbnailCdnURL)
        throw new Error("Failed to get thumbnail upload credentials");

      await uploadFileToBunny(
        thumbnail.file,
        thumbnailUploadURL,
        thumbnailAccessKey,
      );

      // Create a new entry in DB for video details
      await saveVideoDetails({
        videoId,
        thumbnailUrl: thumbnailCdnURL,
        ...formData,
        duration: videoDuration,
      });

      router.push(`/video/${videoId}`);
    } catch (error) {
      console.log("Error submitting form: ", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="wrapper-md upload-page">
      <h1>Upload a video</h1>
      {error && <div className="error-field">{error}</div>}
      <form
        onSubmit={handleSubmit}
        className="rounded-20 shadow-10 flex w-full flex-col gap-6 px-5 py-7.5"
      >
        <FormField
          id="title"
          label="Title"
          value={formData.title}
          onChange={handleInputChange}
          placeholder="Enter a clear and concise video title"
        />
        <FormField
          as="textarea"
          id="description"
          label="Description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Describe what this video is about"
        />
        <FileInput
          id="video"
          type="video"
          label="Video"
          accept="video/*"
          file={video.file}
          inputRef={video.inputRef}
          onReset={video.resetFile}
          previewUrl={video.previewUrl}
          onChange={video.handleFileChange}
        />
        <FileInput
          id="thumbnail"
          type="image"
          label="Thumbnail"
          accept="images/*"
          file={thumbnail.file}
          inputRef={thumbnail.inputRef}
          onReset={thumbnail.resetFile}
          previewUrl={thumbnail.previewUrl}
          onChange={thumbnail.handleFileChange}
        />
        <FormField
          as="select"
          id="visibility"
          label="Visibility"
          value={formData.visibility}
          onChange={handleInputChange}
          options={[
            { value: "public", label: "Public" },
            { value: "private", label: "Private" },
          ]}
        />
        <button type="submit" disabled={isSubmitting} className="submit-button">
          {isSubmitting ? "Uploading..." : "Upload video"}
        </button>
      </form>
    </div>
  );
};

export default Page;
