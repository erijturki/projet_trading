export function saveFile(blob: Blob | MediaSource, filename: string) {
  const a = document.createElement("a");
  document.body.appendChild(a);
  const blobUrl = window.URL.createObjectURL(blob);
  a.href = blobUrl;
  a.download = filename || "filename";
  a.click();
  setTimeout(() => {
    window.URL.revokeObjectURL(blobUrl);
    document.body.removeChild(a);
  }, 0);
}

// /**
//  * Convert BASE64 to BLOB
//  * @param base64Image Pass Base64 image data to convert into the BLOB
//  */
// export function b64toBlob(base64Image: string) {
//   // Split into two parts
//   const parts = base64Image.split(";base64,");

//   // Hold the content type
//   const contentType = parts[0].split(":")[1];
//   console.log({ contentType });

//   // Decode Base64 string
//   const decodedData = window.atob(parts[1]);

//   // Create UNIT8ARRAY of size same as row data length
//   const uInt8Array = new Uint8Array(decodedData.length);

//   // Insert all character code into uInt8Array
//   for (let i = 0; i < decodedData.length; ++i) {
//     uInt8Array[i] = decodedData.charCodeAt(i);
//   }

//   // Return BLOB image after conversion
//   return new Blob([uInt8Array], { type: contentType });
// }

export const b64toBlob = (
  b64Data: string,
  contentType = "application/pdf",
  sliceSize = 512
) => {
  const byteCharacters = atob(b64Data);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize);

    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    byteArrays.push(byteArray);
  }

  return new Blob(byteArrays, { type: contentType });
};

export const toBase64 = (file: Blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
