import { Card, CardContent } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

const SkeletonCard = () => {
  return (
    <Card className="overflow-hidden rounded-2xl">
      {/* Image skeleton */}
      <Skeleton className="aspect-2/3 w-full" />

      <CardContent className="p-0 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-1/3" />

        <div className="flex gap-2">
          <Skeleton className="h-5 w-10 rounded-full" />
          <Skeleton className="h-5 w-12 rounded-full" />
          <Skeleton className="h-5 w-8 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
};

export default SkeletonCard;
