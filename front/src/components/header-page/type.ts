import { FC, SVGProps } from "react";

export type HeaderPageProps = {
  pageTitle: string;
  pageTitleButton?: string;
  icon: FC<SVGProps<SVGSVGElement>>;
  iconLabel?: FC<SVGProps<SVGSVGElement>>;
  onClick?: () => void;
};
