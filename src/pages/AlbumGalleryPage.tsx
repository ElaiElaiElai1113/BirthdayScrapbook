import { forwardRef } from "react";
import PhotoAlbum, { type Photo } from "react-photo-album";
import type { AlbumGalleryPageData } from "../content/magazine";
import { MagazinePageFrame } from "../components/MagazinePageFrame";

type AlbumGalleryPageProps = {
  data: AlbumGalleryPageData;
  pageNumber: number;
  side: "left" | "right";
  issueLabel: string;
  issueDate: string;
};

export const AlbumGalleryPage = forwardRef<HTMLDivElement, AlbumGalleryPageProps>(
  ({ data, pageNumber, side, issueLabel, issueDate }, ref) => {
    const photos: Photo[] = data.photos.map((photo) => ({
      src: photo.src,
      width: photo.width,
      height: photo.height,
      alt: photo.alt ?? photo.caption ?? data.heading,
    }));

    return (
      <div ref={ref} className="h-full w-full">
        <MagazinePageFrame
          side={side}
          pageNumber={pageNumber}
          label={issueLabel}
          date={issueDate}
          decorations={data.decorations}
        >
          <div className="grid h-full grid-rows-[auto_1fr] gap-3">
            <header>
              <p className="editorial-label text-sepia/90">Photo Album</p>
              <h2 className="mt-2 font-serif text-3xl leading-tight">{data.heading}</h2>
              {data.subheading && (
                <p className="mt-2 text-sm leading-6 text-soft">{data.subheading}</p>
              )}
            </header>

            <div className="min-h-0 overflow-auto rounded-sm border border-sepia/10 bg-[#f8f1e6]/65 p-3">
              <PhotoAlbum
                layout={data.layout ?? "rows"}
                photos={photos}
                targetRowHeight={110}
                spacing={8}
                padding={0}
                columns={3}
                rowConstraints={{ singleRowMaxHeight: 180 }}
                render={{
                  extras: (_, { photo, index }) => {
                    const caption = data.photos[index]?.caption;
                    if (!caption) return null;
                    return (
                      <span className="pointer-events-none absolute inset-x-1 bottom-1 rounded bg-black/35 px-1.5 py-1 text-[10px] leading-3 text-white/95">
                        {caption}
                      </span>
                    );
                  },
                }}
              />
            </div>
          </div>
        </MagazinePageFrame>
      </div>
    );
  },
);

AlbumGalleryPage.displayName = "AlbumGalleryPage";
