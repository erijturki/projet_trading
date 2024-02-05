import { Avatar, FileButton, Group, Text, UnstyledButton } from "@mantine/core";
import { useState } from "react";
function ProfilePictureForm() {
  const [file, setFile] = useState<File | null>(null);
  return (
    <>
      <Group position="center">
        <FileButton onChange={setFile} accept="image/png,image/jpeg">
          {(props) => (
            <UnstyledButton>
              <Avatar size={40} src="avatar.png" {...props}></Avatar>
            </UnstyledButton>
          )}
        </FileButton>
      </Group>
      {file && (
        <Text size="sm" align="center" mt="sm">
          Picked file: {file.name}
        </Text>
      )}
    </>
  );
}

export default ProfilePictureForm;
