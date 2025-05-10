import { Injectable } from '@nestjs/common';
import { SERVER_URL } from 'config/config';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class FileuploadService {
  async uploadImage(
    file: Express.Multer.File,
    folderName: string,
  ): Promise<string> {
    console.log('FileuploadService initialized', SERVER_URL);

    try {
      if (!file || (!file.path && !file.buffer)) {
        throw new Error('Invalid file: Path or buffer is missing');
      }

      if (file.buffer) {
        const uploadDir = path.join('public', folderName);
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }

        const fileName = `${Date.now()}-${file.originalname}`;
        const newFilePath = path.join(uploadDir, fileName);
        fs.writeFileSync(newFilePath, file.buffer);
        file.path = newFilePath;
      }

      const uploadDir = path.join('public', folderName);
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = path.basename(file.path);
      const newFilePath = path.join(uploadDir, fileName);
      fs.renameSync(file.path, newFilePath);

      const serverUrl = SERVER_URL;
      const relativePath = newFilePath.split('public')[1].replace(/\\/g, '/');
      const fileUrl = `${serverUrl}${relativePath}`;

      return Promise.resolve(fileUrl);
    } catch (error) {
      console.error('Failed to upload image:', error);
      throw new Error('Image upload failed');
    }
  }
}
