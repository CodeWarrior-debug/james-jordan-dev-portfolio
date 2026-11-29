declare module "react-easy-emoji" {
  import type { ReactNode } from "react";
  export default function emoji(input: string, options?: { baseUrl?: string }): ReactNode;
}
