import { Text } from "@mantine/core";
import { Link, RichTextEditor } from "@mantine/tiptap";
import Highlight from "@tiptap/extension-highlight";
import SubScript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import clsx from "clsx";
import { useEffect } from "react";

interface Props {
  label: string;
  required?: boolean;
  value: string;
  error?: string | null;
  onChange?: (v: string) => void;
  onFocus?: (v: string) => void;
  onBlur?: (v: string) => void;
}

export default function ExiryRichTextEditor(props: Props) {
  const editor = useEditor({
    content: props.value,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      if (typeof props.onChange === "function") {
        props.onChange(html);
      }
    },
    onFocus: ({ editor }) => {
      const html = editor.getHTML();
      if (typeof props.onFocus === "function") {
        props.onFocus(html);
      }
    },
    onBlur: ({ editor }) => {
      const html = editor.getHTML();
      if (typeof props.onBlur === "function") {
        props.onBlur(html);
      }
    },
    extensions: [
      StarterKit,
      Underline,
      Link,
      Superscript,
      SubScript,
      Highlight,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
  });

  useEffect(() => {
    if (editor && props.value !== editor.getHTML()) {
      editor.commands.clearContent();
      editor.commands.insertContent(props.value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.value]);

  return (
    <div>
      <Text className="font-medium text-sm mb-1">
        {props.label}{" "}
        {props.required && <span className="text-red-600">*</span>}
      </Text>

      <RichTextEditor
        editor={editor}
        classNames={{
          root: clsx("!mt-0", {
            "border-red-500": props.error,
          }),
        }}
      >
        <RichTextEditor.Toolbar>
          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Bold />
            <RichTextEditor.Italic />
            <RichTextEditor.Underline />
            <RichTextEditor.Strikethrough />
            <RichTextEditor.ClearFormatting />
            <RichTextEditor.Highlight />
            <RichTextEditor.Code />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.H1 />
            <RichTextEditor.H2 />
            <RichTextEditor.H3 />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Blockquote />
            <RichTextEditor.Hr />
            <RichTextEditor.BulletList />
            <RichTextEditor.OrderedList />
            <RichTextEditor.Subscript />
            <RichTextEditor.Superscript />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.Link />
            <RichTextEditor.Unlink />
          </RichTextEditor.ControlsGroup>

          <RichTextEditor.ControlsGroup>
            <RichTextEditor.AlignLeft />
            <RichTextEditor.AlignCenter />
            <RichTextEditor.AlignJustify />
            <RichTextEditor.AlignRight />
          </RichTextEditor.ControlsGroup>
        </RichTextEditor.Toolbar>

        <RichTextEditor.Content />
      </RichTextEditor>
      {props.error ? (
        <Text color="red" size="xs" className="font-bold pl-1 mt-0.5">
          {props.error}
        </Text>
      ) : null}
    </div>
  );
}
