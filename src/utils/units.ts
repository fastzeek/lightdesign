const PIXELS_PER_INCH = 10;

export const parseInputToInches = (input: string): number => {
  const trimmed = input.trim();
  if (!isNaN(Number(trimmed)) && trimmed !== '') return Number(trimmed);
  const regex = /^(?:(\d+)\s*')?\s*(?:(\d+(?:\.\d+)?)\s*")?$/;
  const match = trimmed.match(regex);
  if (match) {
    const feet = match[1] ? parseInt(match[1], 10) : 0;
    const inches = match[2] ? parseFloat(match[2]) : 0;
    return (feet * 12) + inches;
  }
  return NaN;
};

export const inchesToPixels = (inches: number): number => inches * PIXELS_PER_INCH;
export const pixelsToInches = (pixels: number): number => pixels / PIXELS_PER_INCH;

export const formatInchesToDisplay = (inches: number): string => {
  const feet = Math.floor(inches / 12);
  const remainingInches = inches % 12;
  if (feet === 0) return `${remainingInches}"`;
  if (remainingInches === 0) return `${feet}'`;
  return `${feet}' ${remainingInches}"`;
};
