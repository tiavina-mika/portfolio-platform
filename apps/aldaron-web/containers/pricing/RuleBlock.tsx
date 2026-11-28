import {
  Card, CardContent, CardDescription, CardTitle,
} from '@/components/ui/Card';
import Price from '@/containers/currency/Price';

type Props = {
  title: string;
  /**
   * The sentence of the rule; its prices are written in euros (converted by `Price`)
   */
  description: string;
};

/**
 * A rule of scope or billing: its name, then the sentence that states it
 */
const RuleBlock = ({ title, description }: Props) => (
  <Card as="article" className="h-full">
    <CardContent className="gap-4">
      <CardTitle gutterBottom={false} level={3}>{title}</CardTitle>
      <CardDescription className={`
        mt-0 text-[15px] leading-[1.5] text-pretty
        max-md:leading-[1.5]
        md:text-[15px]
      `}
      >
        <Price text={description} />
      </CardDescription>
    </CardContent>
  </Card>
);

export default RuleBlock;
