import IconButton from "@material-ui/core/IconButton";
import AddCircle from "@material-ui/icons/AddCircle";
import RemoveCircleIcon from "@material-ui/icons/RemoveCircle";
import React, { forwardRef, useEffect, useRef } from "react";

function ExpandBtn({ indeterminate, onClick }, ref) {
  const defaultRef = useRef();
  const resolvedRef = ref || defaultRef;

  const [value, setValue] = React.useState(false);

  useEffect(() => {
    resolvedRef.current.indeterminate = indeterminate;
  }, [resolvedRef, indeterminate]);

  const handleClick = () => {
    onClick();
    setValue(!value);
  };

  return (
    <IconButton ref={resolvedRef} onClick={handleClick} size="large">
      {value ? <RemoveCircleIcon /> : <AddCircle />}
    </IconButton>
  );
}

export default forwardRef(ExpandBtn);
