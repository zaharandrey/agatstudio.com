import Image from "next/image";
import CoverArt from "@/components/CoverArt";
import type { ProjectMeta } from "@/lib/content/projects";

// Shows the project's screenshot when it has one, otherwise the generated
// gradient cover. Screenshots are 1440×900, cropped from the top.
export default function ProjectCover({
  project,
  alt,
  className = "",
  priority = false,
}: {
  project: Pick<ProjectMeta, "image" | "cover">;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  if (!project.image) return <CoverArt {...project.cover} className={className} />;
  return (
    <div className={`relative overflow-hidden bg-bg-elevated ${className}`}>
      <Image
        src={project.image}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover object-top"
      />
    </div>
  );
}
