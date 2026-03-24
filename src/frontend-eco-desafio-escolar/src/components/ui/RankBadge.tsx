import { forwardRef } from 'react';

import rank1 from '@/assets/rank-badges/golden-badge.png';
import rank2 from '@/assets/rank-badges/silver-badge.png';
import rank3 from '@/assets/rank-badges/bronze-badge.png';

interface RankBadgeProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  rankNumber: 1 | 2 | 3;
}

export const RankBadge = forwardRef<HTMLImageElement, RankBadgeProps>(
  (props, ref) => (
    <img
      ref={ref}
      src={
        props.rankNumber === 1 ? rank1 : props.rankNumber === 2 ? rank2 : rank3
      }
      alt="Logo Faculdade"
      {...props}
    />
  ),
);
