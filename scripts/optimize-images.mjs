import sharp from 'sharp';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const inputDir = 'src/lib/images';
const outputDir = 'static/images/optimized';
const widths = [400, 800, 1200, 2000];
const formats = ['avif', 'webp'];

await mkdir(outputDir, { recursive: true });

const files = await readdir(inputDir);
const imageFiles = files.filter(
	(file) =>
		!file.startsWith('.') &&
		!file.endsWith('.svg') &&
		!file.startsWith('optimized') &&
		(file.endsWith('.webp') ||
			file.endsWith('.png') ||
			file.endsWith('.jpg') ||
			file.endsWith('.jpeg'))
);

const manifest = {};

for (const file of imageFiles) {
	const input = path.join(inputDir, file);
	const metadata = await sharp(input).metadata();
	const name = path.parse(file).name;
	manifest[name] = [];

	for (const width of widths) {
		if (width > (metadata.width || width)) continue;

		for (const format of formats) {
			const output = path.join(outputDir, `${name}-${width}w.${format}`);
			await sharp(input)
				.resize({ width, withoutEnlargement: true })
				.toFormat(format, { quality: 80, effort: 6 })
				.toFile(output);
		}

		manifest[name].push(width);
	}

	const originalOutput = path.join(outputDir, file);
	await sharp(input).toFile(originalOutput);

	console.log(`Optimized: ${file} (${manifest[name].join(', ')}w, avif/webp)`);
}

await writeFile(path.join(inputDir, 'optimized-manifest.json'), JSON.stringify(manifest, null, 2));

console.log(`\nOptimized ${imageFiles.length} images to ${outputDir}/`);
