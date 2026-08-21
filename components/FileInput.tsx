import { ICONS } from "@/constants";
import Image from "next/image";

export const FileInput = ({
  id,
  type,
  label,
  accept,
  file,
  inputRef,
  onReset,
  previewUrl,
  onChange,
}: FileInputProps) => {
  const midiaTypeToRender = {
    video: () => <video src={previewUrl!} controls />,
    image: () => <Image src={previewUrl!} alt="image" fill />,
  };

  return (
    <section className="file-input">
      <label htmlFor={id}>{label}</label>
      <input
        type="file"
        id={id}
        accept={accept}
        ref={inputRef}
        hidden
        onChange={onChange}
      />
      {!previewUrl ? (
        <figure onClick={() => inputRef.current?.click()}>
          <Image src={ICONS.upload} alt="upload" width={24} height={24} />
          <p>
            Click to upload your <b className="text-pink-100">{id}</b>
          </p>
        </figure>
      ) : (
        <div>
          {midiaTypeToRender[type]()}
          <button type="button" onClick={onReset}>
            <Image src={ICONS.close} alt="close" width={16} height={16} />
          </button>
          <p>{file?.name}</p>
        </div>
      )}
    </section>
  );
};
