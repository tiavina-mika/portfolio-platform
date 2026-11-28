import Image from 'next/image';

import ScreenshotPlaceholder from '@/components/ScreenshotPlaceholder';
import { CARD_IMAGE_SIZES } from '@/utils/constants';

type Props = {
  /**
   * The screenshot of the product. Without it a striped box stands in
   */
  imageUrl?: string;
  /**
   * What the screenshot shows, e.g. "Screenshot of Tsara Livraison"
   */
  alt: string;
  /**
   * What the box says when there is no screenshot: "Product screenshot"
   */
  placeholder: string;
};

/**
 * The 16:10 screenshot of a project card
 */
const ProjectScreenshot = ({ imageUrl, alt, placeholder }: Props) => {
  if (!imageUrl) return <ScreenshotPlaceholder label={placeholder} />;

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border">
      <Image
        fill
        alt={alt}
        className="object-cover"
        sizes={CARD_IMAGE_SIZES}
        src={imageUrl}
      />
    </div>
  );
};

export default ProjectScreenshot;
