import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const INPUT_DIR = '../large-files/cnn-others/dec11'; // Change this to the directory containing your images
const OUTPUT_DIR = '../public/assets/img/cnn-others'; // Change this to the directory where you want to save the converted images
const WIDTH = 700; // Desired width for the output images

/*
 * Uses Sharp to convert image to WebP.
 */
export async function convertToWebP(inputPath, outputPath, width) {
  try {
    await sharp(inputPath)
      .resize({ width })
      // to prevent the rotation of certain images.
      .webp({ quality: 100 }) // Set quality as needed (0-100, higher is better quality)
      .withMetadata()
      .toFile(outputPath);
    console.log(`Converted ${inputPath} to ${path.basename(outputPath)}`);
  } catch (err) {
    console.error(`Error converting ${inputPath}: ${err}`);
  }
}

function processImagesInDirectory(inputDir, outputDir, width) {
  // Create output directory if it doesn't exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Read all files in the input directory
  const files = fs.readdirSync(inputDir);

  files.forEach((file) => {
    const outName = `${path.parse(file).name}`;
    const inputFile = path.join(inputDir, file);

    const outputFile = path.join(outputDir, `${outName}.webp`);
    convertToWebP(inputFile, outputFile, width);
  });
}

processImagesInDirectory(INPUT_DIR, OUTPUT_DIR, WIDTH);