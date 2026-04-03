import { FC, SVGProps } from "react";

export type HeaderPageUIProps = {
  pageTitle: string;
  pageTitleButton?: string;
  icon: FC<SVGProps<SVGSVGElement>>;
  iconLabel?: FC<SVGProps<SVGSVGElement>>;
  onClick?: () => void;
};
