interface Props {
  id: string;
  creationDate: number;
}

export function formatId(id: string, creationDate: number) {
  const year = new Date(creationDate).getFullYear();
  return `${year}${id.padStart(5, "0")}`;
}

export default function IdFormatter(props: Props) {
  const { id, creationDate } = props;
  return <>{formatId(id, creationDate)}</>;
}
