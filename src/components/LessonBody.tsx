import type { LessonBlock } from "../content/courses";
import { withFasheek } from "../lib/publicCopy";

export function LessonBody({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="lesson-body" data-testid="lesson-body">
      {blocks.map((block, index) => {
        if (block.type === "h") return <h2 key={index}>{withFasheek(block.text)}</h2>;
        if (block.type === "quote") return <blockquote key={index}>{withFasheek(block.text)}</blockquote>;
        if (block.type === "list") {
          return (
            <div className="practice" key={index}>
              <h3>{withFasheek(block.title)}</h3>
              <ol>
                {block.items.map((item) => (
                  <li key={item}>{withFasheek(item)}</li>
                ))}
              </ol>
            </div>
          );
        }
        return <p key={index}>{withFasheek(block.text)}</p>;
      })}
    </div>
  );
}
