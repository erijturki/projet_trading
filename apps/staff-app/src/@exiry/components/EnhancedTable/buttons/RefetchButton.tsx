import { ApolloQueryResult, OperationVariables } from "@apollo/client";
import { ActionIcon, Indicator } from "@mantine/core";
import { IconRefresh } from "@tabler/icons-react";
import React, { useState } from "react";

interface Props {
  loading: boolean;
  refetch: (
    variables?: Partial<OperationVariables>
  ) => Promise<ApolloQueryResult<unknown>>;
}

function RefetchButton(props: Props) {
  const ref = React.useRef<SVGSVGElement>(null);
  const angle = React.useRef(360);

  const [loading, setLoading] = useState(false);

  const handleOnclick = () => {
    try {
      setLoading(true);
      props.refetch().finally(() => setLoading(false));
      ref.current.style.transform = "rotate(" + angle.current + "deg)";
      angle.current = angle.current + 360;
    } catch (error) {}
  };

  return (
    <ActionIcon
      disabled={props.loading || loading}
      size="lg"
      onClick={handleOnclick}
    >
      <Indicator disabled={!loading} processing withBorder color="green">
        <div>
          <IconRefresh ref={ref} className="transition-transform" />
        </div>
      </Indicator>
    </ActionIcon>
  );
}

export default RefetchButton;
