import { useEffect, useState } from "react";

import { gql, useMutation } from "@apollo/client";
import { Checkbox, LoadingOverlay } from "@mantine/core";
import {
  MdOutlineCheckCircleOutline,
  MdOutlineErrorOutline,
} from "react-icons/md";

const gQl = gql`
  mutation privilege($roleId: ID!, $slug: String!, $privilege: Privileges!) {
    privilege(roleId: $roleId, slug: $slug, privilege: $privilege)
  }
`;

function SwitchComponent(props) {
  const { roleId, slug, privilege, disabled } = props;
  const [visible] = useState(false);

  const [checked, check] = useState(false);
  const [success, setSuccess] = useState(false);

  const [mutate, { loading, error }] = useMutation(gQl);

  let timer = null;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimeout(timer), []);

  useEffect(() => {
    check(props.value);
  }, [props.value]);

  function handleChange() {
    mutate({ variables: { roleId, slug, privilege } })
      .then(() => {
        check(!checked);
        setSuccess(true);
        timer = setTimeout(() => setSuccess(false), 3000);
      })
      .catch((err) => {
        if (process.env.NODE_ENV !== "production") console.error(err);
      });
  }

  if (loading)
    return (
      <LoadingOverlay className="mx-2" visible={visible} overlayBlur={2} />
    );
  if (error) return <MdOutlineErrorOutline />;
  if (success) return <MdOutlineCheckCircleOutline />;
  return (
    <Checkbox
      disabled={disabled}
      color="secondary"
      checked={disabled ? false : checked}
      onChange={handleChange}
    />
  );
}

export default SwitchComponent;
