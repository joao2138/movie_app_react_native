export const parseDateToYear = (dataString: string): number => {
  const data = new Date(dataString);

  if (isNaN(data.getTime())) {
    return NaN; 
  }

  return data.getFullYear();
}
