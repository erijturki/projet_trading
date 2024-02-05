import { createStyles, keyframes } from "@mantine/core";
import { useOptions } from "../../context/OptionsContext";
import { useTableContext } from "../../context/TableContext";

const aniVertical = keyframes({
  "0%": { opacity: 0 },
  "50%": { opacity: 1 },
  "100%": { opacity: 0 },
});

const useStyles = createStyles(() => ({
  loadingRow: {
    animation: `${aniVertical} 4s ease-in-out`,
    animationIterationCount: "infinite",
    animationFillMode: "forwards",
    opacity: 0,
    animationDelay: "calc(.2s * var(--offset))",
    "& .datagrid__loader": {
      height: "5px",
      background: "#e2e2e2",
      borderRadius: "5px",
      padding: ".3rem 0",
      margin: ".2rem 0",
    },
    "& .datagrid__subrow_loader": {
      background: "#e2e2e2",
    },
  },
}));

function LoadingComponent() {
  const { options } = useOptions();
  const { colNumber, table } = useTableContext();
  const { classes } = useStyles();

  const length =
    options.loadingSkeletonCount || table.getState().pagination.pageSize || 6;
  const selectable = options.selectable || false;

  const columns = Array.from({ length: colNumber }).fill(null);

  return (
    <>
      {Array.from({ length })
        .fill(null)
        .map((i, k) => (
          <tr
            key={k}
            className={classes.loadingRow}
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            style={{ "--offset": k + 1 }}
          >
            {selectable && (
              <td>
                <div
                  className="datagrid__loader"
                  style={{
                    width: "20px",
                    height: "20px",
                    margin: "auto",
                  }}
                />
              </td>
            )}
            {typeof options.subRow === "function" && (
              <td>
                <div
                  className="datagrid__subrow_loader rounded-full"
                  style={{
                    width: "20px",
                    height: "20px",
                    margin: "auto",
                  }}
                />
              </td>
            )}
            {columns.map((_c, i) => {
              return (
                <td key={i}>
                  <div
                    className="datagrid__loader"
                    style={{
                      width: `${Math.floor(Math.random() * 51) + 50}%`,
                    }}
                  />
                </td>
              );
            })}
          </tr>
        ))}
    </>
  );
}

export default LoadingComponent;
