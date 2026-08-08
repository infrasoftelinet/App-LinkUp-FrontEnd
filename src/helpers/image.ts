export const createUrlImage = (imagePathServer: string) => {
  let path = `${import.meta.env.VITE_APP_URL}`;
  if (imagePathServer) {
    const part = imagePathServer.split("\\");
    part.forEach(p => {
      path += `/${p}`
    })
  }
  return path;
};
