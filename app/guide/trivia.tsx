import { GuideScreen } from "../../src/components/GuideScreen";
import { guide } from "../../src/content/guides/trivia";

export default function TriviaGuide() {
  return <GuideScreen guide={guide} />;
}
