import Swal from "sweetalert2";

export const welcomeMessageConnectionSuccess = async (
  title: string,
  description: string,
  minutes: number,
  logo: string,
  buttonText: string,
  buttonColor: string,
  allowEscapeKey: boolean = true,
  background: string = "#fff",
  color: string = "#000",
  fontFamily: string = "Roboto"
) => {
  const result = await Swal.fire({
    title: title,
    html: `<p>${description.replace("%m", String(minutes))}</p>`,
    allowOutsideClick: allowEscapeKey,
    imageUrl: logo,
    imageWidth: 180,
    allowEscapeKey: allowEscapeKey,
    showConfirmButton: true,
    confirmButtonText: buttonText,
    confirmButtonColor: buttonColor,
    background,
    color,
    didOpen: () => {
      setTimeout(() => {
        // get div.swal2-container
        const container = document.querySelector(
          ".swal2-container"
        ) as HTMLElement;
        // add style to div.swal2-container
        container.style.fontFamily = fontFamily;
      }, 250);
    },
  });
  return result;
};

export const validateFileAdvertisingIsValid = (file: string) => {
  let fileType: "video" | "image" | "other" = "other" 
  let fileValid: boolean = true
  const isUrl = ["http://", "https://"].some((protocol) =>
    file.includes(protocol)
  );
  if (!isUrl) {
    // validate if base64 is an image or video
    const base64 = file.split(",")[0];
    if (base64.includes("image")) {
      fileType = "image";
    } else if (base64.includes("video")) {
      fileType = "video";
    } else {
      fileType = "other";
      fileValid = false;
    }
  } else {
    const fileExtension = file.split(".").pop();

    // if file is a video mp4
    if (fileExtension === "mp4") {
      fileType = "video";
    } else if (
      ["png", "jpg", "jpeg", "svg"].some((ext) => ext === fileExtension)
    ) {
      fileType = "image";
    } else {
      fileType = "other";
      fileValid = false;
    }
  }

  return {
    type: fileType,
    isValid: fileValid
  }
};
