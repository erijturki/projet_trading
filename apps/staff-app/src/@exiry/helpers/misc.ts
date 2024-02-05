import _ from "lodash";

/**
 * Format bytes as human-readable text.
 *
 * @param bytes Number of bytes.
 * @param si True to use metric (SI) units, aka powers of 1000. False to use
 *           binary (IEC), aka powers of 1024.
 * @param dp Number of decimal places to display.
 *
 * @return Formatted string.
 */
export function formatFileSize(bytes: number, si = false, dp = 1) {
  const thresh = si ? 1000 : 1024;

  if (Math.abs(bytes) < thresh) {
    return bytes + " B";
  }

  const units = si
    ? ["kB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]
    : ["KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"];
  let u = -1;
  const r = 10 ** dp;

  do {
    bytes /= thresh;
    ++u;
  } while (
    Math.round(Math.abs(bytes) * r) / r >= thresh &&
    u < units.length - 1
  );

  return bytes.toFixed(dp) + " " + units[u];
}

export function remove__typename<K extends string | number | symbol>(
  v: Record<K, unknown> | Record<K, unknown>[]
) {
  if (!v) return v;
  if (Array.isArray(v)) {
    return v.map(remove__typename);
  }
  return _.omit(
    _.mapValues(v, function (o) {
      if (!_.isObject(o)) return o;
      return remove__typename(o);
    }),
    "__typename"
  );
}

export function handleEstimationValueClient(str: string | number) {
  const tmp = typeof str === "string" ? str : str.toString();
  const splitted = tmp.split(".");
  const first = splitted[0];
  let decimal = "00";
  if (splitted[1]) {
    if (splitted[1].length === 1) {
      decimal = `${splitted[1]}0`;
    } else {
      decimal = splitted[1];
    }
  }
  const second = Math.round((+decimal / 100) * 60) || "";
  return `${first}h${second.toString().padStart(2, "0")}`;
}

export function handleEstimationValueDB(str) {
  const splitted = str.split("h");
  const first = splitted[0];
  const second = splitted[1] && (parseInt(splitted[1]) / 60).toFixed(2);
  const finalSecond = second.toString().slice(2, 5) + second.slice(6);
  return splitted[1] ? `${first}.${finalSecond}` : `${first}.00`;
}

// remove tags from variable ( db source )
export function removeTags(str: string | null): string {
  if (str === null || str === "") return "";
  else str = str.toString();
  return str.replace(/(<([^>]+)>)/gi, "");
}
