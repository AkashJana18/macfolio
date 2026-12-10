import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";
import clsx from "clsx";
import { useMemo, useState } from "react";
import {
  BookImage,
  Clock3,
  Heart,
  MapPin,
  Search,
  UsersRound,
} from "lucide-react";

const photoSections = [
  { id: "library", name: "Library", icon: BookImage },
  { id: "memories", name: "Memories", icon: Clock3 },
  { id: "places", name: "Places", icon: MapPin },
  { id: "people", name: "People", icon: UsersRound },
  { id: "favorites", name: "Favorites", icon: Heart },
];

const galleryImages = [
  {
    id: 1,
    src: "/images/formal-me.jpg",
    alt: "Formal portrait at event",
    tags: ["library", "memories", "people", "favorites"],
  },
  {
    id: 2,
    src: "/images/MFB.png",
    alt: "JavaScript branding visual",
    tags: ["library", "memories", "places"],
  },
  {
    id: 3,
    src: "/images/casual-me.jpg",
    alt: "Casual profile shot",
    tags: ["library", "people"],
  },
  {
    id: 4,
    src: "/images/foodie-me.jpg",
    alt: "Food portrait photo",
    tags: ["library", "places", "favorites"],
  },
  {
    id: 5,
    src: "/images/dp.jpg",
    alt: "Profile portrait with nature background",
    tags: ["library", "memories", "people"],
  },
  {
    id: 6,
    src: "/images/projects/consensus.jpg",
    alt: "Solana Consensus Lab interface",
    tags: ["library", "places", "memories"],
  },
  {
    id: 7,
    src: "/images/projects/solean.jpg",
    alt: "solean conformance harness preview",
    tags: ["library", "places"],
  },
  {
    id: 8,
    src: "/images/projects/ghost.jpg",
    alt: "Ghost prepaid gas app preview",
    tags: ["library", "places", "favorites"],
  },
];

const Photos = () => {
  const [activeSection, setActiveSection] = useState("library");
  const { openWindow } = useWindowStore();
  const displayedImages = useMemo(
    () => galleryImages.filter(({ tags }) => tags.includes(activeSection)),
    [activeSection]
  );

  return (
    <>
      <div id="window-header">
        <WindowControls target="photos" />
        <Search className="icon" />
      </div>

      <div className="photos-body bg-white">
        <div className="sidebar">
          <h2>Photos</h2>
          <ul>
            {photoSections.map((section) => {
              const SectionIcon = section.icon;
              const isActive = section.id === activeSection;
              return (
                <li
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={clsx(isActive ? "active" : "not-active")}
                >
                  <SectionIcon className="size-4" />
                  <p>{section.name}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="gallery flex-1">
          <ul>
            {displayedImages.map(({ id, src, alt }, index) => (
              <li
                key={id}
                className="photo-tile"
                style={{ animationDelay: `${index * 90}ms` }}
                onClick={() =>
                  openWindow("imgfile", {
                    name: alt,
                    imageUrl: src,
                  })
                }
              >
                <img src={src} alt={alt} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

const PhotosWindow = WindowWrapper(Photos, "photos");

export default PhotosWindow;
