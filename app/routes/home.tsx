import type { Route } from "./+types/home";
import { Mypage } from "~/welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portofolio" },
    // { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <Mypage />;
}
