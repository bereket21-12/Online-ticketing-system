import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  Body,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileuploadService } from './fileupload.service';
import { Public } from 'src/auth/public.decorator';

@Controller('fileupload')
export class FileuploadController {
  constructor(private readonly fileuploadService: FileuploadService) {}
  @Public()
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadImage(
    @UploadedFile() file: Express.Multer.File,
    @Body('folderName') folderName: string,
  ): Promise<{ url: string }> {
    console.log('Request body:', folderName);
    console.log('Uploaded file:', file);
    if (!file) {
      throw new Error('No file uploaded');
    }
    const url = await this.fileuploadService.uploadImage(file, folderName);
    return { url };
  }
}
