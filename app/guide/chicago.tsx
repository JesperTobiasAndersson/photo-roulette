import { GuideScreen } from "../../src/components/GuideScreen";
import { guide } from "../../src/content/guides/chicago";

export default function ChicagoGuide() {
  return <GuideScreen guide={guide} />;
}
