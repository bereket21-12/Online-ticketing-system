import { BadRequestException, Injectable } from '@nestjs/common';
import { SERVER_URL } from '../config/config';
import * as fs from 'fs';
import * as path from 'path';
import { randomUUID } from 'crypto';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

@Injectable()
export class FileuploadService {
  uploadImage(file: Express.Multer.File, folderName: string): Promise<string> {
    if (!file || (!file.path && !file.buffer)) {
      throw new BadRequestException('Invalid file: Path or buffer is missing');
    }

    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      throw new BadRequestException(
        `Unsupported file type: ${file.mimetype}. Allowed: ${[...ALLOWED_MIME_TYPES].join(', ')}`,
      );
    }

    const size = file.buffer?.length ?? this.getFileSize(file.path);
    if (size > MAX_FILE_SIZE_BYTES) {
      throw new BadRequestException(
        `File is too large. Maximum size is ${MAX_FILE_SIZE_BYTES} bytes`,
      );
    }

    try {
      const uploadDir = path.join('public', folderName);
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      // Generate a random, collision-free filename preserving the extension.
      const ext = path.extname(file.originalname).toLowerCase();
      const fileName = `${randomUUID()}${ext}`;
      const newFilePath = path.join(uploadDir, fileName);

      if (file.buffer) {
        fs.writeFileSync(newFilePath, file.buffer);
      } else {
        fs.renameSync(file.path, newFilePath);
      }

      const relativePath = newFilePath.split('public')[1].replace(/\\/g, '/');
      return Promise.resolve(`${SERVER_URL}${relativePath}`);
    } catch {
      throw new BadRequestException('Image upload failed');
    }
  }

  private getFileSize(filePath: string): number {
    return fs.statSync(filePath).size;
  }
}
