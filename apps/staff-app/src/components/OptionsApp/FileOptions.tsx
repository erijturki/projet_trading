import * as v from "@exiry/helpers/formValidators";
import { Button, MultiSelect, Select, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { GroupComponentProps } from "pages/admin/options/[group]";
import { useOptionLabel } from "./helpers";
import { OptionInput, useOptionMutation } from "./queris";

export default function FileOptions(props: GroupComponentProps) {
  const { options } = props;
  const { t } = useTranslation("options");
  const label = useOptionLabel();

  const [mutate, { loading }] = useOptionMutation();
  const maxFileSize = (parseInt(options.get("max-upload-file-size")) / 8388608)
    .toString()
    .slice(0, 4);
  const allowedTypes = options.get("allowed-upload-types");
  const allowedTypesTable = allowedTypes.split(" ");

  const form = useForm({
    initialValues: {
      "azure-storage-connection-string":
        options.get("azure-storage-connection-string") || "",
      "storage-type": options.get("storage-type") || "",
      "upload-folder": options.get("upload-folder") || "",
      "allowed-upload-types": allowedTypesTable || [],
      "max-upload-file-size": maxFileSize,
    },
    validate: {
      "azure-storage-connection-string": v.required,
      "storage-type": v.required,
      "upload-folder": v.required,
      // "allowed-upload-types": v.required,
      "max-upload-file-size": v.required,
    },
  });

  const onSubmit = (model: typeof form.values) => {
    const data: OptionInput[] = [];
    for (const name of Object.keys(model)) {
      if (name === "allowed-upload-types") {
        data.push({ name, value: model[name].join(" ") });
      } else if (name === "max-upload-file-size") {
        data.push({
          name,
          value: (8388608 * parseFloat(model[name])).toString(),
        });
      } else {
        data.push({ name, value: model[name].toString() });
      }
    }

    let variant = "success";
    mutate({ variables: { data } })
      .catch((error) => {
        variant = "error";
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        const message = t(`${variant}.save`);
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: message,
          icon: <IconCheck size={16} />,
        });
      });
  };

  const StorageType = [
    { value: "fs", label: "FS" },
    { value: "azure", label: "Azure" },
  ];
  const data = [
    { value: "application/pdf,", label: "PDF" },
    {
      value:
        "application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv,",
      label: "Excel",
    },
    {
      value:
        "application/vnd.oasis.opendocument.text,application/vnd.oasis.opendocument.spreadsheet,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,",
      label: "Text/document",
    },
    {
      value:
        "image/avif,image/bmp,image/gif,image/vnd.microsoft.icon,image/jpeg,image/jpg,image/png,image/svg+xml,image/tiff",
      label: "Image",
    },
  ];

  return (
    <form
      onSubmit={form.onSubmit(onSubmit)}
      className="flex flex-col gap-1 lg:max-w-2xl"
    >
      <TextInput
        type="password"
        withAsterisk
        {...label("azure-storage-connection-string")}
        {...form.getInputProps("azure-storage-connection-string")}
      />
      <Select
        withAsterisk
        data={StorageType}
        {...label("storage-type")}
        {...form.getInputProps("storage-type")}
      />
      <TextInput
        disabled={form.values["storage-type"] === "azure"}
        withAsterisk
        {...label("upload-folder")}
        {...form.getInputProps("upload-folder")}
      />
      <MultiSelect
        data={data}
        withAsterisk
        {...label("allowed-upload-types")}
        {...form.getInputProps("allowed-upload-types")}
      />

      <TextInput
        type="number"
        step="0.01"
        min="0"
        withAsterisk
        rightSection={
          <Text size="xs" color="dimmed" mr="xl">
            MB
          </Text>
        }
        {...label("max-upload-file-size")}
        {...form.getInputProps("max-upload-file-size")}
      />

      <Button type="submit" loading={loading} className="mt-3 self-end">
        {t("common:save")}
      </Button>
    </form>
  );
}
