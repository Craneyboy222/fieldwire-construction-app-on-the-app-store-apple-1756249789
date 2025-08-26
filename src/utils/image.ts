/* Image utilities */

import sharp from 'sharp';

export const resizeImage = async (inputPath: string, outputPath: string, width: number, height: number): Promise<void> => {
  try {
    await sharp(inputPath)
      .resize(width, height)
      .toFile(outputPath);
  } catch (error) {
    console.error('Error resizing image:', error);
    throw new Error('Image resize failed');
  }
};

export const convertToWebP = async (inputPath: string, outputPath: string): Promise<void> => {
  try {
    await sharp(inputPath)
      .webp()
      .toFile(outputPath);
  } catch (error) {
    console.error('Error converting image to WebP:', error);
    throw new Error('Image conversion failed');
  }
};