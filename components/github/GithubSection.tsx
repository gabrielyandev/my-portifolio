import { getGithubShowcaseData } from "@/lib/github";
import GithubShowcaseClient from "./GithubShowcaseClient";

export default async function GithubSection() {
  const data = await getGithubShowcaseData();
  return <GithubShowcaseClient initialData={data} />;
}
