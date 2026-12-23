import { GuideScreen } from "../../src/components/GuideScreen";
import { guide } from "../../src/content/guides/charades";

export default function CharadesGuide() {
  return <GuideScreen guide={guide} />;
}
