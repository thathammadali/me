import { RichText as PayloadRichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "lexical";

export default function RichText({
  data,
  className = "",
}: {
  data?: SerializedEditorState | null;
  className?: string;
}) {
  if (!data?.root?.children?.length) return null;
  return (
    <div className={`prose-studio ${className}`}>
      <PayloadRichText data={data} />
    </div>
  );
}
