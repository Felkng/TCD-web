import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";

type StudentDetailLayoutProps = {
  children: ReactNode;
};

export default function StudentDetailLayout({
  children,
}: StudentDetailLayoutProps) {
  return (
    <div className="space-y-4">
      <div>
        <Link
          href="/students"
          className={buttonVariants({ variant: "secondary", size: "sm" })}
        >
          Voltar para a listagem
        </Link>
      </div>
      <div>{children}</div>
    </div>
  );
}
