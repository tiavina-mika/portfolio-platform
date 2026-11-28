import { Card, CardEyebrow, CardTitle } from '@/components/ui/Card';
import Price from '@/containers/currency/Price';

type Props = {
  /**
   * The mono label above the title: "From"
   */
  eyebrow: string;
  title: string;
  /**
   * The price, written in euros like the other prices of the site (converted by `Price`)
   * @example '1 500 €'
   */
  price: string;
  /**
   * What the price covers, one line each (their prices are written in euros too)
   */
  features: string[];
  /**
   * `inverted` puts the plan forward: one per section
   * @default default
   */
  variant?: 'default' | 'inverted';
};

/**
 * One way in to the offer: what it is, its price, what the price covers
 */
const PlanCard = ({
  eyebrow, title, price, features, variant = 'default',
}: Props) => (
  <Card as="article" className="h-full gap-4 p-6" variant={variant}>
    <CardEyebrow className={`
      mb-0
      in-data-[variant=inverted]:text-primary-foreground/78
    `}
    >
      {eyebrow}
    </CardEyebrow>
    <CardTitle gutterBottom={false} level={3}>{title}</CardTitle>
    <b
      className={`
        font-display
        text-[length:clamp(36px,9vw,48px)]
        leading-none font-bold tracking-[-0.03em] tabular-nums
      `}
    >
      <Price text={price} />
    </b>
    <ul className="m-0 grid list-none gap-2 p-0 text-[15px] leading-[1.5] text-pretty">
      {features.map(feature => (
        <li
          key={feature}
          className={`
            relative pl-4.5
            before:absolute before:top-[0.6em] before:left-0.5 before:size-1.5 before:bg-brand
            before:content-['']
          `}
        >
          <Price text={feature} />
        </li>
      ))}
    </ul>
  </Card>
);

export default PlanCard;
