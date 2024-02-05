import { Tooltip } from "@mantine/core";
import clsx from "clsx";
import React from "react";

interface TextTrimmerProps {
  text: string;
  max?: number;
  className?: string;
}

function TextTrimmer({ text = "", max, className }: TextTrimmerProps) {
  const maxLength = max || 25;

  let displayableText = text;
  const isTrimmed = text.length > maxLength;
  if (isTrimmed) {
    displayableText = text.slice(0, maxLength);
  }

  if (isTrimmed) {
    return (
      <Tooltip label={text}>
        <span className={clsx(className)}>{displayableText}...</span>
      </Tooltip>
    );
  }

  return <span className={clsx(className)}>{displayableText}</span>;
}

export default TextTrimmer;
